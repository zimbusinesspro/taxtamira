/* ==========================================================================
   TaxTami — about page timeline behaviour
   --------------------------------------------------------------------------
   css/about-modern.css already styles `.tt-tl-row.is-active` and
   `.tt-reveal.is-in`, but nothing on the page ever set those classes, so the
   dots never lit and nothing ever revealed. This file is what drives them.

   Two jobs:
     1. mark the timeline stop the reader is currently on
     2. reveal `.tt-reveal` elements once, as they enter the viewport

   Both are progressive: with JS off, or with IntersectionObserver missing, the
   page still reads correctly — the rows simply stay in their resting state and
   revealed elements are shown immediately.
   ========================================================================== */

(function () {
  'use strict';

  var rows = Array.prototype.slice.call(
    document.querySelectorAll('.tt-timeline-body .tt-tl-row'));

  var reduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 1. Active stop ─────────────────────────────────────────────────────
     A plain "is it visible" test lights several rows at once, because these
     rows are long essays and three of them can share the viewport. Instead we
     pick the single row whose top has most recently passed a reading line at
     38% of the viewport height — the same place the eye tends to sit. */

  var activeRow = null;

  function markActive() {
    if (!rows.length) return;
    var line = window.innerHeight * 0.38;
    var current = rows[0];

    for (var i = 0; i < rows.length; i++) {
      if (rows[i].getBoundingClientRect().top <= line) current = rows[i];
      else break;                       // rows are in document order
    }

    if (current === activeRow) return;  // nothing to repaint
    if (activeRow) activeRow.classList.remove('is-active');
    current.classList.add('is-active');
    activeRow = current;

    // Rows already behind the reader keep a settled state, so the rail reads
    // as a path travelled rather than a single lit point.
    var passed = true;
    for (var j = 0; j < rows.length; j++) {
      rows[j].classList.toggle('is-past', passed && rows[j] !== current);
      if (rows[j] === current) passed = false;
    }
  }

  /* Scroll fires far more often than the paint budget allows, so coalesce. */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      markActive();
      ticking = false;
    });
  }

  if (rows.length) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    markActive();
  }

  /* ── 2. Reveal on entry ─────────────────────────────────────────────────
     `.tt-reveal` starts at opacity 0. If this never runs the content would be
     invisible, so the no-support and reduced-motion paths both reveal
     everything immediately rather than leaving a blank page. */

  var reveals = Array.prototype.slice.call(document.querySelectorAll('.tt-reveal'));

  function revealAll() {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  if (!reveals.length) {
    /* nothing to do */
  } else if (reduced || !('IntersectionObserver' in window)) {
    revealAll();
  } else {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        obs.unobserve(entry.target);     // reveal once, never re-hide
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

    reveals.forEach(function (el) { io.observe(el); });
  }
}());
