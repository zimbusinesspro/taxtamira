/* ==========================================================================
   TaxTami — "The Zimbabwe that is seen" map timeline
   --------------------------------------------------------------------------
   Drives about.html. A date axis along the bottom selects one of the
   eleven stops of the About essay; the map paints that stop and the panel
   shows the chapter in full.

   The map is not a measurement. Each milestone from independence onward
   claims one province, so Zimbabwe assembles as the reader advances. A
   milestone carrying an adverse figure claims its province in red and keeps
   it red — the bad years do not stop counting — and those two milestones are
   given the country's largest provinces, so the bad news holds the most
   ground. The closing chapter heals them: what is foreseen is a country with
   the informal sector brought down everywhere, so the map finishes green.

   Content comes from js/about-zimbabwe-data.js, generated out of _essay-source/about-essay.html.
   ========================================================================== */

(function () {
  'use strict';

  var stops = window.TT_ZW_STOPS;
  var root = document.getElementById('zw-app');
  if (!stops || !stops.length || !root) return;

  var stage = root.closest('.zw-stage') || root.parentNode;

  var els = {
    map:      root.querySelector('.zw-map'),
    svg:      root.querySelector('.zw-map svg'),
    readNum:  root.querySelector('.zw-readout b'),
    readLbl:  root.querySelector('.zw-readout span'),
    legend:   root.querySelector('.zw-legend-note'),
    keys:     root.querySelector('.zw-legend-keys'),
    panel:    root.querySelector('.zw-panel'),
    place:    root.querySelector('.zw-panel-place'),
    year:     root.querySelector('.zw-panel-year'),
    heading:  root.querySelector('.zw-panel-heading'),
    body:     root.querySelector('.zw-panel-body'),
    track:    root.querySelector('.zw-scrub-track'),
    progress: root.querySelector('.zw-scrub-progress'),
    autobar:  root.querySelector('.zw-autobar i'),
    scroller: root.querySelector('.zw-panel-scroller')
  };

  // the arrows live outside the frame, so they are found from the deck
  var deck = root.parentNode;
  els.navPrev = deck.querySelector('.zw-nav-prev');
  els.navNext = deck.querySelector('.zw-nav-next');

  var reduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var current = -1;
  var ticks = [];
  var touched = false;      // has the reader driven the timeline yet

  function settle() {
    if (touched) return;
    touched = true;
    [els.navPrev, els.navNext].forEach(function (b) {
      if (b) b.classList.remove('is-idle');
    });
  }

  var TITLE = {
    'matabeleland-north': 'Matabeleland North',
    'matabeleland-south': 'Matabeleland South',
    'mashonaland-west': 'Mashonaland West',
    'mashonaland-east': 'Mashonaland East',
    'mashonaland-central': 'Mashonaland Central',
    'masvingo': 'Masvingo',
    'midlands': 'Midlands',
    'manicaland': 'Manicaland',
    'harare': 'Harare',
    'bulawayo': 'Bulawayo'
  };
  var title = function (p) { return TITLE[p] || p; };

  /* ── Theme ──────────────────────────────────────────────────────────────
     Light is the default, to sit with the rest of the site. The choice is
     remembered, because someone who prefers the dark treatment should not
     have to set it on every visit. */

  var THEME_KEY = 'tt-zw-theme';

  function setTheme(name, remember) {
    if (name === 'dark') stage.setAttribute('data-zw-theme', 'dark');
    else stage.removeAttribute('data-zw-theme');
    if (remember) {
      try { window.localStorage.setItem(THEME_KEY, name); } catch (e) { /* private mode */ }
    }
  }

  // The visible toggle has been removed: the page ships light, with the rest of
  // the site. A reader who had chosen dark before keeps it, and the dark token
  // block stays in the stylesheet, so setting data-zw-theme="dark" on the stage
  // still works if the switch is ever wanted back.
  var saved = null;
  try { saved = window.localStorage.getItem(THEME_KEY); } catch (e) { /* ignore */ }
  setTheme(saved === 'dark' ? 'dark' : 'light', false);

  /* ── Ticks ──────────────────────────────────────────────────────────────
     Positioned as a percentage of the track. Below 700px the stylesheet lays
     them out in a scrolling row and `left` is ignored. */

  stops.forEach(function (s, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'zw-tick' + (s.tone === 'red' ? ' is-adverse' : '');
    b.textContent = s.year;
    b.style.left = (stops.length === 1 ? 50 : (i / (stops.length - 1)) * 100) + '%';
    b.setAttribute('aria-label', s.place + ', ' + s.year + ' — ' + s.heading);
    b.addEventListener('click', function () { show(i); });
    els.track.appendChild(b);
    ticks.push(b);
  });

  /* ── Map ────────────────────────────────────────────────────────────────
     One pass over the ten paths, setting every state class each time, so a
     province can never keep a class from the stop before. */

  function paintMap(i) {
    if (!els.svg) return;
    var s = stops[i];

    var pre = function (list) {
      return (list || []).map(function (p) { return 'zw-' + p; });
    };
    var green = pre(s.green);
    var red = pre(s.red);
    var adds = pre(s.adds);

    Array.prototype.forEach.call(
      els.svg.querySelectorAll('.zw-provinces path'), function (path) {
        var id = path.id;
        path.classList.toggle('is-lit', green.indexOf(id) !== -1);
        path.classList.toggle('is-red', red.indexOf(id) !== -1);
        path.classList.toggle('is-new', adds.indexOf(id) !== -1);
      });

    var claimed = green.length + red.length;
    els.map.classList.toggle('is-adverse', s.tone === 'red');

    els.readNum.textContent = claimed + ' / 10';
    if (s.heals) {
      els.readLbl.textContent = 'the whole country in the counted economy';
    } else if (!s.adds.length) {
      els.readLbl.textContent = claimed
        ? 'provinces claimed'
        : 'before Zimbabwe enters the story';
    } else {
      els.readLbl.textContent = s.adds.map(title).join(' and ') +
        (s.tone === 'red' ? ' — an adverse year' : '');
    }

    paintLegend(s);
  }

  function paintLegend(s) {
    if (!els.keys) return;
    els.keys.textContent = '';

    var add = function (cls, label) {
      var sp = document.createElement('span');
      var i = document.createElement('i');
      i.className = cls;
      sp.appendChild(i);
      sp.appendChild(document.createTextNode(label));
      els.keys.appendChild(sp);
    };

    add('k-fill', s.heals ? 'Inside the counted economy' : 'Milestone reached');
    if (s.red && s.red.length) add('k-red', 'Milestone with an adverse figure');
    if (!s.heals) add('k-off', 'Still ahead');

    els.legend.textContent = s.note ||
      'One milestone, one province: the country assembles as you read. It marks ' +
      'progress through the essay, not anything measured about the province ' +
      'itself.';
  }

  /* ── Panel ──────────────────────────────────────────────────────────── */

  function paintPanel(i) {
    var s = stops[i];
    els.place.textContent = s.place;
    els.year.textContent = s.year;
    els.heading.textContent = s.heading;

    els.body.textContent = '';

    if (s.stats && s.stats.length) {
      var row = document.createElement('div');
      row.className = 'zw-stats';
      s.stats.forEach(function (st) {
        var d = document.createElement('div');
        d.className = 'zw-stat';
        var b = document.createElement('b');
        // "roughly", "reached", "close to" — the qualifier sits above the
        // figure at a smaller weight so the number still leads the tile
        if (st.qual) {
          var q = document.createElement('em');
          q.className = 'zw-qual';
          q.textContent = st.qual;
          b.appendChild(q);
          // a real space, so the tile reads "roughly 10%" when copied or read
          // aloud, not "roughly10%"
          b.appendChild(document.createTextNode(' '));
        }
        b.appendChild(document.createTextNode(st.n));
        var sp = document.createElement('span');
        sp.textContent = st.l;
        d.appendChild(b);
        d.appendChild(sp);
        row.appendChild(d);
      });
      els.body.appendChild(row);
    }

    // The chapter markup is generated from this site's own about.html by
    // _skill/scripts/build_zw_timeline_data.py — it is not user input.
    var wrap = document.createElement('div');
    wrap.className = 'zw-chapter';
    wrap.innerHTML = s.html;
    els.body.appendChild(wrap);

    els.body.scrollTop = 0;
  }

  /* ── How long a chapter needs ────────────────────────────────────────────
     200 words a minute is the usual estimate for careful reading of unfamiliar
     material, and these chapters are dense — statute references, case names,
     figures. Four seconds are added for the heading and the map change, and the
     result is clamped so a short chapter still gets a fair look and a long one
     does not strand a reader who has already finished.

     The timer alone is not the rule, though. Where the chapter is taller than
     the panel, the timeline will not advance until it has actually been
     scrolled to the end: time elapsed is not the same as having read it. */

  var WPM = 200;
  var MIN_MS = 14000;
  var MAX_MS = 90000;

  function readingTime(i) {
    var words = (stops[i].html || "").replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
    return Math.min(MAX_MS, Math.max(MIN_MS, (words / WPM) * 60000 + 4000));
  }

  function atEnd() {
    var el = els.body;
    if (!el) return true;
    // no overflow means there is nothing left to read
    if (el.scrollHeight - el.clientHeight < 8) return true;
    return el.scrollTop + el.clientHeight >= el.scrollHeight - 24;
  }

  function markRead() {
    els.panel.classList.toggle('is-read', atEnd());
  }

  /* ── Auto-advance ───────────────────────────────────────────────────────
     On by default, because the page is meant to play itself, but it yields to
     the reader at every turn: it waits while the pointer is over the chapter,
     while focus is inside it, and while there is still text below the fold. An
     explicit pause is remembered. */

  var AUTO_KEY = 'tt-zw-autoplay';
  var wanted = true;                 // the reader's preference
  var running = false;               // actually counting down right now
  var timer = null;
  var held = false;                  // pointer or focus inside the chapter

  // The Pause / Auto-play button is gone, so a stored 'off' from an earlier
  // visit is deliberately ignored — it would leave the reader with a timeline
  // that never advances and nothing on screen to switch it back on. The
  // countdown still yields to the reader: it holds while the pointer or focus
  // is in the chapter and while any text remains below the fold.
  if (reduced) wanted = false;

  function clearTimer() {
    if (timer) { window.clearTimeout(timer); timer = null; }
    running = false;
    els.panel.classList.remove('is-auto');
    if (els.autobar) els.autobar.style.animationDuration = '';
  }

  function armTimer() {
    clearTimer();
    if (!wanted || reduced || held || current >= stops.length - 1) return;

    var ms = readingTime(current);
    running = true;
    if (els.autobar) els.autobar.style.animationDuration = (ms / 1000) + 's';
    // reflow so the countdown restarts from zero on every stop
    els.panel.classList.remove('is-auto');
    void els.panel.offsetWidth;
    els.panel.classList.add('is-auto');

    timer = window.setTimeout(function () {
      // Time is up, but if the chapter still has text below the fold the reader
      // has not finished it. Wait another beat rather than pulling the page out
      // from under them.
      if (!atEnd()) { timer = null; running = false; window.setTimeout(armTimer, 4000); return; }
      show(current + 1);
    }, ms);
  }

  function hold(on) {
    // A pointer resting over the panel is common on a desktop, and treating
    // that alone as "still reading" would stop the timeline from ever moving.
    // So hovering only suspends the countdown while there is text below the
    // fold; once the chapter is read to its end, hovering no longer blocks it.
    if (on && atEnd()) return;
    held = on;
    if (on) clearTimer();
    else armTimer();
  }

  ['pointerenter', 'focusin'].forEach(function (ev) {
    els.panel.addEventListener(ev, function () { hold(true); });
  });
  ['pointerleave', 'focusout'].forEach(function (ev) {
    els.panel.addEventListener(ev, function () { hold(false); });
  });
  if (els.body) {
    els.body.addEventListener('scroll', function () { markRead(); }, { passive: true });
  }

  /* ── Selection ──────────────────────────────────────────────────────── */

  function show(i) {
    i = Math.max(0, Math.min(stops.length - 1, i));
    if (i === current) return;
    current = i;

    ticks.forEach(function (t, n) {
      t.classList.toggle('is-current', n === i);
      t.classList.toggle('is-past', n < i);
      t.setAttribute('aria-current', n === i ? 'true' : 'false');
    });

    if (els.progress) {
      var f = stops.length === 1 ? 1 : i / (stops.length - 1);
      els.progress.style.transform = 'scaleX(' + f + ')';
    }

    if (els.navPrev) els.navPrev.disabled = i === 0;
    if (els.navNext) els.navNext.disabled = i === stops.length - 1;

    paintMap(i);

    if (reduced) {
      paintPanel(i);
    } else {
      els.panel.classList.add('is-swapping');
      window.setTimeout(function () {
        paintPanel(i);
        els.panel.classList.remove('is-swapping');
      }, 180);
    }

    // a new chapter: nothing read yet, and the clock starts again
    els.panel.classList.remove('is-read');
    window.setTimeout(markRead, reduced ? 0 : 200);
    armTimer();

    els.track.setAttribute('aria-valuenow', String(i + 1));
    els.track.setAttribute('aria-valuetext', stops[i].place + ', ' + stops[i].year);

    if (history.replaceState) history.replaceState(null, '', '#stop-' + stops[i].n);
  }

  /* ── Dragging ───────────────────────────────────────────────────────── */

  var dragging = false;

  function isFlowLayout() {
    // On phones the ticks lay out in a scrolling row, where an x position no
    // longer maps to a date. Dragging is meaningless there.
    return ticks.length && window.getComputedStyle(ticks[0]).position === 'static';
  }

  function fromPointer(clientX) {
    var r = els.track.getBoundingClientRect();
    if (!r.width) return;
    var f = (clientX - r.left) / r.width;
    show(Math.round(Math.max(0, Math.min(1, f)) * (stops.length - 1)));
  }

  els.track.addEventListener('pointerdown', function (e) {
    if (isFlowLayout()) return;
    settle();
    dragging = true;
    els.track.setPointerCapture(e.pointerId);
    fromPointer(e.clientX);
  });
  els.track.addEventListener('pointermove', function (e) {
    if (dragging) fromPointer(e.clientX);
  });
  ['pointerup', 'pointercancel'].forEach(function (ev) {
    els.track.addEventListener(ev, function () { dragging = false; });
  });

  /* ── Keyboard and step buttons ──────────────────────────────────────── */

  els.track.setAttribute('tabindex', '0');
  els.track.setAttribute('role', 'slider');
  els.track.setAttribute('aria-label', 'Timeline stop');
  els.track.setAttribute('aria-valuemin', '1');
  els.track.setAttribute('aria-valuemax', String(stops.length));

  els.track.addEventListener('keydown', function (e) {
    var k = e.key;
    settle();
    if (k === 'ArrowRight' || k === 'ArrowUp') show(current + 1);
    else if (k === 'ArrowLeft' || k === 'ArrowDown') show(current - 1);
    else if (k === 'Home') show(0);
    else if (k === 'End') show(stops.length - 1);
    else return;
    e.preventDefault();
  });

  [[els.navPrev, -1], [els.navNext, 1]].forEach(function (pair) {
    if (!pair[0]) return;
    pair[0].addEventListener('click', function () { settle(); show(current + pair[1]); });
  });

  /* ── Start ──────────────────────────────────────────────────────────── */

  var m = /^#stop-(\d+)$/.exec(window.location.hash);
  show(m ? Math.max(0, Math.min(stops.length - 1, parseInt(m[1], 10) - 1)) : 0);
}());
