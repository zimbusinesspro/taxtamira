/* TaxTami study plan: what a learner asked for, and the plan built from it.
 *
 * The planner is the Android app's (dashboard/StudyPlan.kt, data/StudyProfile.kt), so the app and
 * the site lay the same lessons over the same weeks. Change a rule in both places.
 *
 * The plan covers every lesson of the chosen courses, in the order the courses teach them, except
 * lessons already finished before the plan began. Lessons are shared out over the weeks so each
 * week carries about the same amount of time, not the same number of lessons. A lesson's time is
 * its reading time plus a minute for each of its practice questions. The plan does not move when
 * a learner falls behind; it says how far behind.
 *
 * One localStorage key, "tt-profile":
 *   courses [module ids]   weeks   days (study days a week)   start (day number the plan began)
 *   role, org              "about you" answers; only ever filled in for a signed-in learner
 *   saved                  true once the learner agreed to keep the answers on their account
 * The plan itself works in the browser alone. Saving to the account is study-plan.html's job
 * (study-profile.php) and happens only with the learner's consent.
 */
(function (root) {
  "use strict";

  var KEY = "tt-profile";
  var SHORTEST_LESSON_MINUTES = 10;

  var CHOICES = {
    ROLES: ["Student", "Accountant or tax practitioner", "Business owner", "Employee", "Other"],
    ORGANISATIONS: ["Own business", "Company", "Accounting or tax firm", "Public sector", "NGO", "School or university", "None"],
    WEEKS: [2, 4, 6, 8, 12, 16],
    DAYS: [3, 4, 5, 6, 7]
  };

  function div(a, b) { return Math.floor(a / b); }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function ls() { try { return root.localStorage || null; } catch (e) { return null; } }

  // ── Profile ────────────────────────────────────────────────────────────
  function blankProfile() { return { courses: [], weeks: 0, days: 5, start: 0, role: "", org: "", saved: false }; }

  /** Anything not in the fixed lists is dropped, wherever the profile came from. */
  function clean(p) {
    var out = blankProfile();
    if (!p || typeof p !== "object") return out;
    if (Array.isArray(p.courses)) out.courses = p.courses.filter(function (c) { return /^M\d{1,2}$/.test(c); });
    if (CHOICES.WEEKS.indexOf(p.weeks) >= 0) out.weeks = p.weeks;
    if (CHOICES.DAYS.indexOf(p.days) >= 0) out.days = p.days;
    if (typeof p.start === "number" && p.start > 0) out.start = Math.floor(p.start);
    if (CHOICES.ROLES.indexOf(p.role) >= 0) out.role = p.role;
    if (CHOICES.ORGANISATIONS.indexOf(p.org) >= 0) out.org = p.org;
    out.saved = p.saved === true;
    return out;
  }

  function readProfile() {
    var store = ls(), p = null;
    try { p = store ? JSON.parse(store.getItem(KEY)) : null; } catch (e) { p = null; }
    return clean(p);
  }

  function saveProfile(p) {
    var store = ls();
    try { if (store) store.setItem(KEY, JSON.stringify(clean(p))); } catch (e) { /* full or private mode */ }
  }

  function hasPlan(p) { return !!p && p.courses.length > 0 && p.weeks > 0; }

  // ── Planner ────────────────────────────────────────────────────────────
  function lessonMinutes(item) { return Math.max(item.min || 0, SHORTEST_LESSON_MINUTES) + (item.q || 0); }

  /** The lessons a plan for these courses would cover, in teaching order. */
  function lessonsFor(data, courses) {
    var out = [];
    ((data && data.modules) || []).forEach(function (m) {
      if (m.kind !== "lessons" || courses.indexOf(m.id) < 0) return;
      m.items.forEach(function (it) {
        out.push({ slug: it.slug, title: it.title, tag: it.tag || "", difficulty: it.diff || "", questions: it.q || 0,
                   module: m.title, moduleId: m.id, minutes: lessonMinutes(it) });
      });
    });
    return out;
  }

  /**
   * `pages` is the study store's record of lessons opened and completed ({slug: {o, c}}), `today`
   * a day number, `dayOf` turns a moment into a day number. Returns null when there is no plan.
   */
  function build(data, profile, pages, today, dayOf) {
    if (!hasPlan(profile)) return null;
    pages = pages || {};
    var lessons = lessonsFor(data, profile.courses).filter(function (l) {
      var c = pages[l.slug] && pages[l.slug].c;
      return !(c && dayOf(c) < profile.start);            // finished before the plan began: left out
    }).map(function (l) { l.done = !!(pages[l.slug] && pages[l.slug].c); return l; });
    if (!lessons.length) return null;

    var total = 0; lessons.forEach(function (l) { total += l.minutes; });
    var weeks = [], i;
    for (i = 0; i < profile.weeks; i++) weeks.push({ number: i + 1, startDay: profile.start + i * 7, lessons: [] });
    var before = 0;
    lessons.forEach(function (l) {
      // The week in which the middle of this lesson falls, if the time were spread evenly.
      var w = clamp(div((before + div(l.minutes, 2)) * profile.weeks, total), 0, profile.weeks - 1);
      weeks[w].lessons.push(l);
      before += l.minutes;
    });
    weeks.forEach(function (w) {
      w.minutes = 0; w.doneCount = 0; w.courses = [];
      w.lessons.forEach(function (l) {
        w.minutes += l.minutes; if (l.done) w.doneCount++;
        if (w.courses.indexOf(l.module) < 0) w.courses.push(l.module);
      });
    });

    var currentIndex = clamp(div(today - profile.start, 7), 0, profile.weeks);
    var behindBy = 0, done = 0;
    weeks.forEach(function (w, n) { done += w.doneCount; if (n < currentIndex) behindBy += w.lessons.length - w.doneCount; });
    var current = currentIndex < weeks.length ? weeks[currentIndex] : null;
    var daysPerWeek = Math.max(profile.days, 1);

    return {
      weeks: weeks,
      currentIndex: currentIndex,
      current: current,
      daysPerWeek: profile.days,
      behindBy: behindBy,
      total: lessons.length,
      done: done,
      finished: done === lessons.length,
      timeIsUp: currentIndex >= weeks.length,
      endDay: weeks[weeks.length - 1].startDay + 6,
      totalMinutes: total,
      // Roughly how long to study on each study day this week (or in an average week when none is current).
      minutesPerStudyDay: div(current ? current.minutes : div(total, weeks.length), daysPerWeek)
    };
  }

  /** Where a plan stands, in one line. */
  function status(plan) {
    if (plan.finished) return "Plan finished. Every lesson is done.";
    if (plan.timeIsUp) return "The plan's time is up with " + (plan.total - plan.done) + " lessons to go.";
    if (plan.behindBy === 0) return "On schedule";
    if (plan.behindBy === 1) return "1 lesson behind";
    return plan.behindBy + " lessons behind";
  }

  /** A day number (days since 1 January 1970, local time) as a date in words. */
  function dayText(day) {
    return new Date(day * 86400000).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  }

  var api = {
    CHOICES: CHOICES, SHORTEST_LESSON_MINUTES: SHORTEST_LESSON_MINUTES,
    readProfile: readProfile, saveProfile: saveProfile, cleanProfile: clean, blankProfile: blankProfile, hasPlan: hasPlan,
    lessonMinutes: lessonMinutes, lessonsFor: lessonsFor, build: build, status: status, dayText: dayText
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.TTPlan = api;
})(typeof window !== "undefined" ? window : globalThis);
