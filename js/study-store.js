/* TaxTami study store: what a learner has done, kept in this browser only.
 *
 * Written by js/lesson-tracker.js (lesson opened, lesson completed, time) and js/mcq-widget.js
 * (answers, finished quizzes). Read by dashboard.html. Nothing here is sent to a server.
 *
 * The rules are the Android app's (dashboard/StudyStats.kt and dashboard/Dashboard.kt), so the app
 * and the site describe the same study in the same words. Change a threshold in both places.
 *
 * One localStorage key, "tt-study":
 *   days  { <day number>: { read: s, quiz: s, audio: s, video: s } }   seconds by kind of study
 *   pages { <slug>: { o: <last opened, ms>, c: <completed, ms> } }
 *   ans   { <qid>: [ <lesson slug>, 1|0, <answered, ms> ] }           latest answer to each question
 *   quiz  [ { l: <lesson slug>, c: <right>, n: <questions>, t: <finished, ms> } ]   newest last
 *   qn    quizzes finished in all (the list above keeps the latest QUIZ_KEPT)
 * A day number is days since 1 January 1970 in the visitor's own time zone.
 *
 * Audio and video lessons, when they come: the player calls TTStudy.track("audio") while it plays
 * (or TTStudy.addTime("audio", seconds)); the time joins the same totals.
 */
(function (root) {
  "use strict";

  var KEY = "tt-study";
  var KINDS = ["read", "quiz", "audio", "video"];
  var QUIZ_KEPT = 200;

  var RULES = {
    ACTIVE_SECONDS: 60,            // a study day needs this much time, or an answer, or a lesson finished
    STRETCH_CAP_SECONDS: 45 * 60,  // one unbroken stretch counts for at most this
    MIN_ANSWERS: 10,               // fewer answers than this in a subject: Getting started
    ON_TRACK_PERCENT: 60,          // under this: Needs work
    STRONG_PERCENT: 80,            // this or more, with half the subject's questions answered: Strong
    WEAK_LESSON_MIN_ANSWERS: 5,
    WEAK_LESSON_BELOW_PERCENT: 70,
    WEAK_LESSONS_SHOWN: 5,
    MAX_SUGGESTIONS: 3,
    RECENT_QUIZZES_SHOWN: 10
  };

  var READINESS = {
    NOT_STARTED: "Not started",
    GETTING_STARTED: "Getting started",
    NEEDS_WORK: "Needs work",
    ON_TRACK: "On track",
    STRONG: "Strong"
  };

  function div(a, b) { return Math.floor(a / b); }
  function pct(part, whole) { return whole <= 0 ? 0 : div(part * 100, whole); }

  /** The day number of a moment, in local time. */
  function dayOf(ms) {
    return Math.floor((ms - new Date(ms).getTimezoneOffset() * 60000) / 86400000);
  }

  // ── Storage ────────────────────────────────────────────────────────────
  function blank() { return { v: 1, days: {}, pages: {}, ans: {}, quiz: [], qn: 0 }; }

  function ls() { try { return root.localStorage || null; } catch (e) { return null; } }

  function read() {
    var s = null, store = ls();
    try { s = store ? JSON.parse(store.getItem(KEY)) : null; } catch (e) { s = null; }
    if (!s || typeof s !== "object") s = blank();
    s.days = s.days || {}; s.pages = s.pages || {}; s.ans = s.ans || {}; s.quiz = s.quiz || [];
    s.qn = s.qn || s.quiz.length;
    if (!s.imp && store) { importOldAnswers(s, store); s.imp = 1; write(s); }
    return s;
  }

  function write(s) {
    var store = ls();
    try { if (store) store.setItem(KEY, JSON.stringify(s)); } catch (e) { /* full or private mode */ }
  }

  /** Read, change, write. Re-reading each time keeps two open tabs from overwriting each other. */
  function update(change) { var s = read(); change(s); write(s); }

  /**
   * Answers given before this store existed sit in the quiz widget's own keys ("ttmcq:<lesson>")
   * with no date. They are brought in once so they count towards questions answered and standing;
   * having no date, they never count towards a study day.
   */
  function importOldAnswers(s, store) {
    try {
      for (var i = 0; i < store.length; i++) {
        var k = store.key(i);
        if (!k || k.indexOf("ttmcq:") !== 0) continue;
        var lesson = k.slice(6), old = JSON.parse(store.getItem(k)) || {};
        var answers = old.answers || {};
        for (var qid in answers) {
          if (!s.ans[qid] && answers[qid]) s.ans[qid] = [lesson, answers[qid].is_correct ? 1 : 0, 0];
        }
      }
    } catch (e) { /* leave whatever was read */ }
  }

  // ── Recording ──────────────────────────────────────────────────────────
  function addTime(kind, seconds, when) {
    seconds = Math.round(seconds);
    if (KINDS.indexOf(kind) < 0 || !(seconds > 0)) return;
    update(function (s) {
      var d = dayOf(when || Date.now());
      var day = s.days[d] || (s.days[d] = {});
      day[kind] = (day[kind] || 0) + seconds;
    });
  }

  function opened(slug, when) {
    if (!slug) return;
    update(function (s) { (s.pages[slug] || (s.pages[slug] = {})).o = when || Date.now(); });
  }

  function completed(slug, when) {
    if (!slug) return;
    update(function (s) {
      var p = s.pages[slug] || (s.pages[slug] = {});
      if (!p.o) p.o = when || Date.now();
      if (!p.c) p.c = when || Date.now();          // the first time stands
    });
  }

  function answer(lesson, qid, isCorrect, when) {
    if (!lesson || qid == null) return;
    update(function (s) { s.ans[String(qid)] = [lesson, isCorrect ? 1 : 0, when || Date.now()]; });
  }

  function quizDone(lesson, correct, total, when) {
    if (!lesson || !(total > 0)) return;
    update(function (s) {
      s.quiz.push({ l: lesson, c: correct, n: total, t: when || Date.now() });
      if (s.quiz.length > QUIZ_KEPT) s.quiz = s.quiz.slice(-QUIZ_KEPT);
      s.qn = (s.qn || 0) + 1;
    });
  }

  /**
   * Count time of one kind while this page is in front. Stops when the tab is hidden. One unbroken
   * stretch counts for at most 45 minutes; coming back to the tab starts a new stretch.
   * Returns { stop() }.
   */
  function track(kind) {
    var doc = root.document;
    if (!doc || KINDS.indexOf(kind) < 0) return { stop: function () {} };
    var stretch = 0, pending = 0, timer = null, stopped = false;

    function flush() { if (pending > 0) { addTime(kind, pending); pending = 0; } }
    function tick() {
      if (stretch >= RULES.STRETCH_CAP_SECONDS) return;
      stretch++; pending++;
      if (pending >= 15) flush();
    }
    function start() { if (!timer && !stopped) { stretch = 0; timer = root.setInterval(tick, 1000); } }
    function pause() { if (timer) { root.clearInterval(timer); timer = null; } flush(); }
    function onVisibility() { if (doc.visibilityState === "visible") start(); else pause(); }

    doc.addEventListener("visibilitychange", onVisibility);
    root.addEventListener("pagehide", pause);
    if (doc.visibilityState === "visible") start();

    return {
      stop: function () {
        stopped = true; pause();
        doc.removeEventListener("visibilitychange", onVisibility);
        root.removeEventListener("pagehide", pause);
      }
    };
  }

  function clear() { var store = ls(); try { if (store) store.removeItem(KEY); } catch (e) {} }

  // ── Rules ──────────────────────────────────────────────────────────────
  function readiness(lessonsDone, answered, correct, questionsTotal) {
    if (answered === 0 && lessonsDone === 0) return READINESS.NOT_STARTED;
    if (answered < RULES.MIN_ANSWERS) return READINESS.GETTING_STARTED;
    if (div(correct * 100, answered) < RULES.ON_TRACK_PERCENT) return READINESS.NEEDS_WORK;
    if (div(correct * 100, answered) >= RULES.STRONG_PERCENT && answered * 2 >= questionsTotal) return READINESS.STRONG;
    return READINESS.ON_TRACK;
  }

  /**
   * Everything the dashboard shows. `data` is window.TT_DASH_DATA (js/dashboard-data.js), `store`
   * is read(), `now` is the present moment in ms. No side effects, so it can be tested.
   */
  function stats(data, store, now) {
    var today = dayOf(now), k, i;

    // Time and activity by day.
    var seconds = {}, totalSeconds = 0, secondsByKind = {};
    for (k in store.days) {
      var sum = 0;
      for (i = 0; i < KINDS.length; i++) {
        var part = store.days[k][KINDS[i]] || 0;
        sum += part; secondsByKind[KINDS[i]] = (secondsByKind[KINDS[i]] || 0) + part;
      }
      seconds[k] = sum; totalSeconds += sum;
    }
    var answersByDay = {}, active = {};
    var lessonStats = {}, attempted = 0, correct = 0;
    for (k in store.ans) {
      var a = store.ans[k];
      attempted++; if (a[1]) correct++;
      var ls1 = lessonStats[a[0]] || (lessonStats[a[0]] = { lesson: a[0], attempted: 0, correct: 0 });
      ls1.attempted++; if (a[1]) ls1.correct++;
      if (a[2] > 0) { var d = dayOf(a[2]); answersByDay[d] = (answersByDay[d] || 0) + 1; active[d] = true; }
    }
    for (k in seconds) if (seconds[k] >= RULES.ACTIVE_SECONDS) active[k] = true;
    for (k in store.pages) if (store.pages[k].c) active[dayOf(store.pages[k].c)] = true;

    // A streak is not broken by a day that is still in progress.
    var end = active[today] ? today : today - 1, streak = 0;
    while (active[end]) { streak++; end--; }

    var week = [];
    for (i = today - 6; i <= today; i++) {
      week.push({ day: i, minutes: div(seconds[i] || 0, 60), questions: answersByDay[i] || 0 });
    }
    var activeDaysLast30 = 0;
    for (i = today - 29; i <= today; i++) if (active[i]) activeDaysLast30++;

    // The site's pages.
    var modules = (data && data.modules) || [];
    var pageBySlug = {}, lessonBySlug = {}, lessons = [], lessonModules = [];
    modules.forEach(function (m) {
      if (m.kind === "lessons") lessonModules.push(m);
      m.items.forEach(function (it) {
        var page = { slug: it.slug, title: it.title, questions: it.q, module: m.title, moduleId: m.id };
        pageBySlug[it.slug] = page;
        if (m.kind === "lessons") { lessonBySlug[it.slug] = page; lessons.push(page); }
      });
    });

    // By subject.
    var subjects = [];
    modules.forEach(function (m) {
      if (!m.items.length) return;
      var isCourse = m.kind === "lessons", done = 0, ans = 0, cor = 0, total = 0;
      m.items.forEach(function (it) {
        if (isCourse && store.pages[it.slug] && store.pages[it.slug].c) done++;
        var st = lessonStats[it.slug];
        if (st) { ans += st.attempted; cor += st.correct; }
        total += it.q;
      });
      var lessonsTotal = isCourse ? m.items.length : 0;
      if (lessonsTotal === 0 && total === 0) return;
      subjects.push({
        id: m.id, title: m.title, colour: m.colour, link: m.link,
        lessonsDone: done, lessonsTotal: lessonsTotal,
        questionsAnswered: ans, questionsTotal: total, questionsCorrect: cor,
        percentCorrect: pct(cor, ans),
        readiness: readiness(done, ans, cor, total)
      });
    });

    // Needs attention.
    function weakOnes(stat) {
      return stat.attempted >= RULES.WEAK_LESSON_MIN_ANSWERS &&
             div(stat.correct * 100, stat.attempted) < RULES.WEAK_LESSON_BELOW_PERCENT &&
             pageBySlug[stat.lesson];
    }
    function weakestFirst(x, y) {
      return (div(x.correct * 100, x.attempted) - div(y.correct * 100, y.attempted)) || (y.attempted - x.attempted);
    }
    var statList = Object.keys(lessonStats).map(function (s) { return lessonStats[s]; });
    var weakStats = statList.filter(weakOnes).sort(weakestFirst);
    var weakLessons = weakStats.slice(0, RULES.WEAK_LESSONS_SHOWN).map(function (s) {
      return { page: pageBySlug[s.lesson], attempted: s.attempted, correct: s.correct, percent: div(s.correct * 100, s.attempted) };
    });

    // Lessons read, continue reading, suggestions.
    var read = [], completedList = [];
    for (k in store.pages) {
      if (!lessonBySlug[k]) continue;
      var p = { slug: k, o: store.pages[k].o || 0, c: store.pages[k].c || 0 };
      read.push(p); if (p.c) completedList.push(p);
    }
    var unfinished = read.filter(function (p) { return !p.c; }).sort(function (x, y) { return y.o - x.o; });
    var resume = unfinished.length ? lessonBySlug[unfinished[0].slug] : null;
    var isNew = read.length === 0 && attempted === 0;

    var suggestions = [];
    if (isNew) {
      if (lessons.length) suggestions.push({ kind: "Start here", opensQuiz: false, page: lessons[0], reason: "The first lesson in " + lessons[0].module });
    } else {
      weakStats.slice(0, 2).forEach(function (s) {
        suggestions.push({ kind: "Practise again", opensQuiz: true, page: pageBySlug[s.lesson], reason: "You got " + s.correct + " of " + s.attempted + " right" });
      });

      var test = completedList.slice().sort(function (x, y) { return y.c - x.c; })
        .map(function (p) { return lessonBySlug[p.slug]; })
        .filter(function (pg) { return pg.questions > 0 && !lessonStats[pg.slug]; })[0];
      if (test) suggestions.push({ kind: "Test yourself", opensQuiz: true, page: test, reason: "You have read this lesson. " + test.questions + " questions to try" });

      var next = nextLesson(lessonModules, lessonBySlug, read, completedList, resume);
      if (next) suggestions.push({ kind: "Next lesson", opensQuiz: false, page: next, reason: "Next in " + next.module });
    }

    var recent = store.quiz.slice().sort(function (x, y) { return y.t - x.t; }).slice(0, RULES.RECENT_QUIZZES_SHOWN).map(function (q) {
      var page = pageBySlug[q.l];
      return { slug: q.l, title: page ? page.title : q.l, correct: q.c, total: q.n, percent: pct(q.c, q.n), finishedAt: q.t };
    });

    var weekMinutes = 0, weekQuestions = 0;
    week.forEach(function (w) { weekMinutes += w.minutes; weekQuestions += w.questions; });

    return {
      streak: streak,
      totalMinutes: div(totalSeconds, 60),
      secondsByKind: secondsByKind,
      quizzesFinished: store.qn || store.quiz.length,
      lessonsCompleted: completedList.length,
      lessonsTotal: lessons.length,
      lessonsPercent: pct(completedList.length, lessons.length),
      questionsAttempted: attempted,
      questionsCorrect: correct,
      questionsWrong: attempted - correct,
      questionsTotal: (data && data.questionsTotal) || 0,
      percentCorrect: pct(correct, attempted),
      week: week, weekMinutes: weekMinutes, weekQuestions: weekQuestions,
      activeDaysLast30: activeDaysLast30,
      subjects: subjects,
      weakLessons: weakLessons,
      resume: resume,
      suggestions: suggestions.slice(0, RULES.MAX_SUGGESTIONS),
      recent: recent,
      isNewLearner: isNew
    };
  }

  /** The next unfinished lesson in the course last read, then the courses after it, then round to the start. */
  function nextLesson(lessonModules, lessonBySlug, read, completedList, resume) {
    if (!lessonModules.length) return null;
    var done = {}; completedList.forEach(function (p) { done[p.slug] = true; });
    var last = read.slice().sort(function (x, y) { return y.o - x.o; })[0];
    var start = 0;
    if (last) lessonModules.forEach(function (m, i) {
      if (m.items.some(function (it) { return it.slug === last.slug; })) start = i;
    });
    var order = lessonModules.slice(start).concat(lessonModules.slice(0, start));
    for (var i = 0; i < order.length; i++) {
      for (var j = 0; j < order[i].items.length; j++) {
        var slug = order[i].items[j].slug;
        if (!done[slug] && !(resume && resume.slug === slug)) return lessonBySlug[slug];
      }
    }
    return null;
  }

  /** "1 h 20 min", "45 min" or "0 min". */
  function studyTime(minutes) {
    return minutes >= 60 ? div(minutes, 60) + " h " + (minutes % 60) + " min" : minutes + " min";
  }

  var api = {
    RULES: RULES, READINESS: READINESS, KINDS: KINDS,
    dayOf: dayOf, read: read, clear: clear,
    addTime: addTime, track: track, opened: opened, completed: completed, answer: answer, quizDone: quizDone,
    readiness: readiness, stats: stats, studyTime: studyTime
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.TTStudy = api;
})(typeof window !== "undefined" ? window : globalThis);
