/* ────────────────────────────────────────────────────────────────────────
 * TaxTami — lesson tracker
 *
 * Auto-included on every lesson page. Pings /progress-set.php so we know:
 *   - which lessons the user has opened (status "in_progress")
 *   - which lessons they've actually read through (status "completed")
 *   - how long they spent on each one (time_spent_seconds)
 *
 * Lesson slug = filename minus ".html" (e.g. "itcadministration.html"
 * → "itcadministration"). If you ever introduce sub-paths, override by
 * setting <body data-lesson-slug="custom-slug"> in the lesson HTML.
 *
 * Completion rule
 *   The lesson is marked "completed" when BOTH happen:
 *     1. The footer (or any element with id="lesson-end-marker") has
 *        entered the viewport at least once (scroll-past-end).
 *     2. The user has been actively on the page for ≥ 60 seconds
 *        (dwell counter; pauses while the tab is hidden).
 *   Hidden tabs don't tick the dwell clock — opening a tab and walking
 *   away doesn't count as reading.
 *
 * What it does NOT do
 *   - It doesn't render any UI. No buttons, banners, or toasts.
 *   - It doesn't try to be clever about course IDs — the server buckets
 *     lessons into courses by slug prefix in /progress-summary.php.
 *   - It doesn't run on the calculator pages (they aren't lessons).
 *     Pages can opt out by setting <body data-no-tracker="1">.
 *
 * Failure mode
 *   The tracker is fire-and-forget. If /progress-set.php returns an
 *   error or the network drops, we log to console and move on — we never
 *   block page interaction on tracker calls.
 * ──────────────────────────────────────────────────────────────────── */
(function () {
  "use strict";

  // ── Bail-out checks ────────────────────────────────────────────────────
  if (document.body && document.body.dataset.noTracker === "1") return;

  var COMPLETION_DWELL_SECONDS = 60;     // tweakable: minimum reading time
  var PING_INTERVAL_MS         = 30000;  // background dwell sync (30s)

  // ── Lesson slug ────────────────────────────────────────────────────────
  var slug = (document.body && document.body.dataset.lessonSlug) || "";
  if (!slug) {
    var path = location.pathname.split("/").pop() || "";
    slug = path.replace(/\.html?$/i, "");
  }
  if (!slug) return;                     // give up — page has no identity

  // Slug must match what /progress-set.php accepts.
  if (!/^[a-z0-9][a-z0-9_-]{0,149}$/i.test(slug)) return;

  // ── This browser's own record (js/study-store.js) ──────────────────────
  // The server calls below only work for a signed-in learner. The study
  // store keeps the same facts in this browser for everyone, signed in or
  // not, and is what dashboard.html reads. It is loaded from here so that
  // no lesson page needs a new <script> tag.
  var studyQueue = [];
  function study(fn) {
    if (window.TTStudy) { try { fn(window.TTStudy); } catch (_) {} }
    else studyQueue.push(fn);
  }
  (function loadStudyStore() {
    if (window.TTStudy) return;
    var me = document.currentScript;
    var src = me && me.src ? me.src.replace(/lesson-tracker\.js.*$/, "study-store.js") : "js/study-store.js";
    var tag = document.querySelector('script[data-tt-study]');
    if (!tag) {
      tag = document.createElement("script");
      tag.src = src; tag.async = true; tag.setAttribute("data-tt-study", "1");
      document.head.appendChild(tag);
    }
    tag.addEventListener("load", function () {
      var q = studyQueue; studyQueue = [];
      q.forEach(function (fn) { try { fn(window.TTStudy); } catch (_) {} });
    });
  })();
  study(function (S) {
    S.opened(slug);
    S.track("read");           // counts time while this tab is in front
  });

  // ── State ──────────────────────────────────────────────────────────────
  var sessionDwell    = 0;     // seconds counted this page-load
  var pendingDwell    = 0;     // seconds we haven't yet sent to the server
  var dwellTimer      = null;
  var reachedEnd      = false;
  var hasMarkedDone   = false;

  // ── Network helper ─────────────────────────────────────────────────────
  function send(payload, useBeacon) {
    var body = JSON.stringify(payload);
    try {
      if (useBeacon && navigator.sendBeacon) {
        // Beacon must use a Blob with the right type — fetch() during
        // unload is unreliable.
        var blob = new Blob([body], { type: "application/json" });
        navigator.sendBeacon("/progress-set.php", blob);
        return;
      }
      fetch("/progress-set.php", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: body,
        keepalive: true
      }).catch(function (err) {
        // Most likely the user is signed out. Stay quiet; the dashboard
        // surface will look the same to the user regardless.
        if (window.console && console.debug) console.debug("[tracker] " + err);
      });
    } catch (_) { /* tracker should never throw */ }
  }

  // ── Mark "opened" immediately (status = in_progress, dwell = 0) ───────
  send({ slug: slug, status: "in_progress" }, false);

  // ── Dwell counter ──────────────────────────────────────────────────────
  function tick() {
    sessionDwell++;
    pendingDwell++;
    if (sessionDwell >= COMPLETION_DWELL_SECONDS && reachedEnd) {
      markCompleted();
    }
  }
  function startDwell() {
    if (dwellTimer) return;
    dwellTimer = window.setInterval(tick, 1000);
  }
  function stopDwell() {
    if (!dwellTimer) return;
    window.clearInterval(dwellTimer);
    dwellTimer = null;
  }
  if (document.visibilityState === "visible") startDwell();

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") startDwell(); else stopDwell();
  });

  // ── End-of-lesson detector ─────────────────────────────────────────────
  // Prefer an explicit marker if the lesson template includes one,
  // otherwise watch the footer. Anything that enters the viewport from
  // BELOW the fold counts as "reached the end".
  function watchEnd() {
    var target = document.getElementById("lesson-end-marker")
              || document.querySelector(".tt-footer")
              || document.querySelector("footer");
    if (!target) return;                 // no marker — completion stays manual
    if (!("IntersectionObserver" in window)) {
      // Fallback for ancient browsers: poll scroll position.
      window.addEventListener("scroll", function () {
        if (reachedEnd) return;
        var bottom = window.scrollY + window.innerHeight;
        if (bottom >= document.documentElement.scrollHeight - 200) {
          reachedEnd = true;
          if (sessionDwell >= COMPLETION_DWELL_SECONDS) markCompleted();
        }
      }, { passive: true });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && !reachedEnd) {
          reachedEnd = true;
          if (sessionDwell >= COMPLETION_DWELL_SECONDS) markCompleted();
        }
      });
    }, { threshold: 0.1 });
    io.observe(target);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", watchEnd);
  } else {
    watchEnd();
  }

  // ── Periodic background ping so time-spent isn't lost if the user
  //    closes the tab cleanly ────────────────────────────────────────────
  window.setInterval(function () {
    if (!pendingDwell) return;
    send({ slug: slug, status: "in_progress", dwell: pendingDwell }, false);
    pendingDwell = 0;
  }, PING_INTERVAL_MS);

  // ── Final ping on page unload — beacon survives navigation ───────────
  window.addEventListener("pagehide", function () {
    stopDwell();
    if (pendingDwell > 0 && !hasMarkedDone) {
      send({ slug: slug, status: "in_progress", dwell: pendingDwell }, true);
      pendingDwell = 0;
    }
  });

  // ── Mark complete ──────────────────────────────────────────────────────
  function markCompleted() {
    if (hasMarkedDone) return;
    hasMarkedDone = true;
    study(function (S) { S.completed(slug); });
    send({ slug: slug, status: "completed", percent: 100, dwell: pendingDwell }, false);
    pendingDwell = 0;
    // Fire a custom event so lesson UI can react if it wants to (badge,
    // confetti, etc.) without coupling itself to this tracker.
    try {
      document.dispatchEvent(new CustomEvent("tt:lesson-completed", {
        detail: { slug: slug, timeSeconds: sessionDwell }
      }));
    } catch (_) {}
  }
})();
