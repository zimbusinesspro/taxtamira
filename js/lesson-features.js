/**
 * lesson-features.js — TaxTami lesson experience layer
 *
 * Self-injecting: including this file (after lesson-previews.js /
 * definitions-data.js / legislation-data.js if present) adds, with NO per-page
 * HTML changes:
 *   • reading progress bar + reading-time badge
 *   • floating reader toolbar
 *   • per-section read-ticks + completion ring (localStorage per lesson)
 *   • scroll-spy active state on the A–I nav
 *   • command palette (Ctrl/⌘-K): lessons, defined terms, legislation
 *   • dark mode + font scaling (localStorage, site-wide)
 *   • listen-to-lesson (Web Speech API)
 *
 * Degrades gracefully: any missing hook/module simply does nothing.
 */
(function () {
  "use strict";

  var ARTICLE = document.querySelector(".lesson-content-wrapper") ||
                document.querySelector(".service-detail");
  if (!ARTICLE) return;              // not a lesson page

  var slug = (location.pathname.split("/").pop() || "").replace(/\.html$/i, "").toLowerCase();
  var LS = window.localStorage;
  function get(k, d) { try { return LS.getItem(k) == null ? d : LS.getItem(k); } catch (e) { return d; } }
  function set(k, v) { try { LS.setItem(k, v); } catch (e) {} }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  /* ── Global prefs: dark mode + font scale (apply ASAP) ──────────────── */
  var root = document.documentElement;
  if (get("tt-theme", "") === "dark") root.setAttribute("data-theme", "dark");
  var fs = get("tt-fontscale", "normal"); if (fs !== "normal") root.setAttribute("data-fontscale", fs);

  /* ── Reading progress bar ───────────────────────────────────────────── */
  var bar = el("div", "tt-readbar");
  document.body.appendChild(bar);
  function onScroll() {
    var rect = ARTICLE.getBoundingClientRect();
    var total = ARTICLE.offsetHeight - window.innerHeight;
    var done = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
    bar.style.width = (total > 0 ? (done / total) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ── Reading-time badge ─────────────────────────────────────────────── */
  var words = (ARTICLE.textContent || "").trim().split(/\s+/).length;
  var mins = Math.max(1, Math.round(words / 200));
  var header = document.querySelector(".lesson-page-header");
  if (header) { var rt = el("div", "tt-readtime", mins + " min read · " + words.toLocaleString() + " words"); header.appendChild(rt); }

  /* ── Sections + per-section read ticks + completion ring ────────────── */
  var sections = [].slice.call(document.querySelectorAll("details.lesson-details"));
  var ring, ringInner;
  function pctDone() {
    if (!sections.length) return 0;
    var d = 0; sections.forEach(function (s) { if (get("tt-read:" + slug + ":" + s.id, "") === "1") d++; });
    return Math.round((d / sections.length) * 100);
  }
  function refreshRing() {
    if (!ring) return;
    var p = pctDone(); ring.style.setProperty("--pct", p); ringInner.textContent = p + "%";
  }
  sections.forEach(function (sec) {
    var sum = sec.querySelector("summary"); if (!sum || !sec.id) return;
    var tick = el("span", "tt-tick", "✓");
    tick.title = "Mark section read";
    if (get("tt-read:" + slug + ":" + sec.id, "") === "1") tick.classList.add("is-done");
    tick.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      var done = tick.classList.toggle("is-done");
      set("tt-read:" + slug + ":" + sec.id, done ? "1" : "0");
      refreshRing();
    });
    sum.insertBefore(tick, sum.firstChild);
  });

  /* ── Floating toolbar ───────────────────────────────────────────────── */
  var tb = el("div", "tt-toolbar");
  ring = el("div", "tt-ring"); ringInner = el("div", "tt-ring__inner"); ring.appendChild(ringInner);
  ring.title = "Lesson completion";
  var bListen = el("button", "tt-tool-btn", "▶"); bListen.title = "Listen to lesson";
  var bDark = el("button", "tt-tool-btn", "◐"); bDark.title = "Toggle dark mode";
  var bFont = el("button", "tt-tool-btn tt-font-btn", "A"); bFont.title = "Text size";
  // Inline SVG (not the 🔍 emoji, which renders blue-glass and cannot be
  // recoloured). stroke="currentColor" so it follows the button's green/white.
  var SEARCH_SVG = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" ' +
    'stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
    '<circle cx="11" cy="11" r="7"></circle><line x1="16.5" y1="16.5" x2="21" y2="21"></line></svg>';
  var bSearch = el("button", "tt-tool-btn tt-search-btn", SEARCH_SVG); bSearch.title = "Search TaxTami";
  tb.appendChild(ring); tb.appendChild(bListen); tb.appendChild(bDark); tb.appendChild(bFont); tb.appendChild(bSearch);
  document.body.appendChild(tb);
  refreshRing();

  if (root.getAttribute("data-theme") === "dark") bDark.classList.add("is-active");
  bDark.addEventListener("click", function () {
    var dark = root.getAttribute("data-theme") === "dark";
    if (dark) { root.removeAttribute("data-theme"); set("tt-theme", "light"); bDark.classList.remove("is-active"); }
    else { root.setAttribute("data-theme", "dark"); set("tt-theme", "dark"); bDark.classList.add("is-active"); }
  });
  var scales = ["normal", "large", "xlarge"];
  bFont.addEventListener("click", function () {
    var cur = root.getAttribute("data-fontscale") || "normal";
    var next = scales[(scales.indexOf(cur) + 1) % scales.length];
    if (next === "normal") root.removeAttribute("data-fontscale"); else root.setAttribute("data-fontscale", next);
    set("tt-fontscale", next);
  });

  /* ── Listen (Web Speech API) ────────────────────────────────────────── */
  var speaking = false;
  bListen.addEventListener("click", function () {
    if (!("speechSynthesis" in window)) { alert("Text-to-speech isn't supported in this browser."); return; }
    if (speaking) { window.speechSynthesis.cancel(); speaking = false; bListen.classList.remove("is-active"); bListen.innerHTML = "▶"; return; }
    var text = ARTICLE.textContent.replace(/\s+/g, " ").trim().slice(0, 30000);
    var u = new SpeechSynthesisUtterance(text); u.rate = 1; u.lang = "en-GB";
    u.onend = function () { speaking = false; bListen.classList.remove("is-active"); bListen.innerHTML = "▶"; };
    window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
    speaking = true; bListen.classList.add("is-active"); bListen.innerHTML = "⏸";
  });

  /* ── Scroll-spy on the A–I nav ──────────────────────────────────────── */
  var navLinks = {};
  document.querySelectorAll(".lesson-nav a[href^='#']").forEach(function (a) {
    navLinks[a.getAttribute("href").slice(1)] = a;
  });
  if (sections.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          Object.keys(navLinks).forEach(function (id) { navLinks[id].classList.remove("tt-current"); });
          var id = en.target.id;
          // match nav link whose target id starts the section id (nav uses short anchors)
          Object.keys(navLinks).forEach(function (nid) { if (id.indexOf(nid) === 0) navLinks[nid].classList.add("tt-current"); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* ── Command palette (Ctrl/⌘-K) ─────────────────────────────────────── */
  var index = [];
  if (typeof LESSON_PREVIEWS !== "undefined") {
    Object.keys(LESSON_PREVIEWS).forEach(function (s) {
      var p = LESSON_PREVIEWS[s];
      index.push({ kind: "Lesson", cls: "", title: p.title || s, sub: p.summary || "", act: function () { location.href = s + ".html"; } });
    });
  }
  if (typeof DEFINITIONS_DATA !== "undefined") {
    Object.keys(DEFINITIONS_DATA).forEach(function (t) {
      var d = DEFINITIONS_DATA[t];
      index.push({ kind: "Term", cls: "k-term", title: t, sub: d.ref + " — " + d.def, act: function () { jumpToTerm(t); } });
    });
  }
  if (typeof LEGISLATION_DATA !== "undefined") {
    Object.keys(LEGISLATION_DATA).forEach(function (a) {
      var act = LEGISLATION_DATA[a];
      if (act && act.provisions) Object.keys(act.provisions).forEach(function (pk) {
        var pr = act.provisions[pk];
        index.push({ kind: "Law", cls: "k-leg", title: pr.title || pk, sub: (pr.text || "").slice(0, 90), act: function () {} });
      });
    });
  }
  function jumpToTerm(t) {
    var els = document.querySelectorAll(".def-ref");
    for (var i = 0; i < els.length; i++) {
      if ((els[i].getAttribute("data-term") || els[i].textContent).toLowerCase().trim() === t) {
        els[i].scrollIntoView({ behavior: "smooth", block: "center" });
        els[i].style.background = "#fff3d6"; setTimeout(function () { els[i].style.background = ""; }, 1600);
        return;
      }
    }
  }
  var ov = el("div", "tt-palette-overlay");
  ov.innerHTML =
    '<div class="tt-palette"><input class="tt-palette__input" placeholder="Search lessons, definitions, legislation…" />' +
    '<div class="tt-palette__results"></div><div class="tt-palette__hint">↑↓ to move · Enter to open · Esc to close</div></div>';
  document.body.appendChild(ov);
  var pin = ov.querySelector(".tt-palette__input"), pres = ov.querySelector(".tt-palette__results");
  var active = 0, shown = [];
  function renderResults(q) {
    q = q.toLowerCase().trim();
    shown = (!q ? index.slice(0, 12) : index.filter(function (it) {
      return (it.title + " " + it.sub).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 30));
    active = 0;
    pres.innerHTML = shown.map(function (it, i) {
      return '<a class="tt-palette__item' + (i === 0 ? " is-active" : "") + '" data-i="' + i + '">' +
        '<span class="tt-palette__kind ' + it.cls + '">' + it.kind + '</span>' +
        '<span><span class="tt-palette__title">' + esc(it.title) + '</span><br><span class="tt-palette__sub">' + esc(it.sub).slice(0, 110) + '</span></span></a>';
    }).join("");
    [].forEach.call(pres.children, function (c) {
      c.addEventListener("click", function () { run(+c.getAttribute("data-i")); });
    });
  }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function run(i) { var it = shown[i]; if (it) { closeP(); it.act(); } }
  function openP() { ov.classList.add("is-open"); pin.value = ""; renderResults(""); pin.focus(); }
  function closeP() { ov.classList.remove("is-open"); }
  function setActive(n) {
    if (!shown.length) return;
    active = (n + shown.length) % shown.length;
    [].forEach.call(pres.children, function (c, i) { c.classList.toggle("is-active", i === active); });
    pres.children[active].scrollIntoView({ block: "nearest" });
  }
  pin.addEventListener("input", function () { renderResults(pin.value); });
  pin.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(active + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(active - 1); }
    else if (e.key === "Enter") { e.preventDefault(); run(active); }
    else if (e.key === "Escape") closeP();
  });
  ov.addEventListener("click", function (e) { if (e.target === ov) closeP(); });
  // The toolbar search button uses the SITE search (js/search.js), which is the
  // same overlay the header magnifier opens. Falls back to the in-page command
  // palette only if the site search isn't present on this page.
  function openSiteSearch() {
    if (typeof window.__ttOpenSearch === "function") { window.__ttOpenSearch(); return true; }
    var btn = document.querySelector(".search-box-btn, .search-box-outer");
    if (btn) { btn.click(); return true; }
    return false;
  }
  bSearch.addEventListener("click", function () { if (!openSiteSearch()) openP(); });
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
      e.preventDefault();
      if (openSiteSearch()) return;
      ov.classList.contains("is-open") ? closeP() : openP();
    }
  });

  onScroll();
})();
