/**
 * concept-map.js — TaxTami inter-lesson concept map
 *
 * Builds a clickable SVG graph of how this lesson connects to others, using
 * the .lesson-link[data-slug] cross-references already on the page. The centre
 * node is the current lesson; spokes are the lessons it references. Node
 * titles/summaries come from LESSON_PREVIEWS when available.
 *
 * Adds a "Map" button to the .tt-toolbar (from lesson-features.js) if present,
 * otherwise a small standalone launcher. No per-page HTML needed.
 */
(function () {
  "use strict";

  var links = document.querySelectorAll(".lesson-link[data-slug]");
  if (!links.length) return;

  var slug = (location.pathname.split("/").pop() || "").replace(/\.html$/i, "").toLowerCase();
  var preview = (typeof LESSON_PREVIEWS !== "undefined") ? LESSON_PREVIEWS : {};

  // Collect unique targets (exclude self)
  var seen = {}, targets = [];
  [].forEach.call(links, function (a) {
    var s = a.getAttribute("data-slug");
    if (!s || s === slug || seen[s]) return;
    seen[s] = true;
    targets.push({ slug: s, title: (preview[s] && preview[s].title) || a.textContent.trim() });
  });
  if (!targets.length) return;

  // 22 lessons carry no .lesson-name element, so fall back through the page
  // heading before resorting to the slug — a raw slug in the centre of the map
  // reads as a bug to a learner.
  function firstText() {
    var sel = [".lesson-name", ".lesson-page-header h1", "h1"];
    for (var i = 0; i < sel.length; i++) {
      var n = document.querySelector(sel[i]);
      if (n && n.textContent.trim()) return n.textContent.trim();
    }
    return (document.title || "").split("|")[0].trim() || slug;
  }
  var centreTitle = (preview[slug] && preview[slug].title) || firstText();

  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function wrap(t, n) { return t.length > n ? t.slice(0, n - 1) + "…" : t; }

  function buildSVG() {
    var W = 800, H = 520, cx = W / 2, cy = H / 2, R = Math.min(200, 120 + targets.length * 6);
    var parts = ['<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" xmlns="http://www.w3.org/2000/svg">'];
    // edges first
    targets.forEach(function (t, i) {
      var ang = (i / targets.length) * Math.PI * 2 - Math.PI / 2;
      var x = cx + R * Math.cos(ang), y = cy + R * Math.sin(ang);
      parts.push('<line x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + y + '" stroke="#cfe0d6" stroke-width="2"/>');
    });
    // outer nodes
    targets.forEach(function (t, i) {
      var ang = (i / targets.length) * Math.PI * 2 - Math.PI / 2;
      var x = cx + R * Math.cos(ang), y = cy + R * Math.sin(ang);
      parts.push('<a href="' + t.slug + '.html" class="tt-map-node">' +
        '<circle cx="' + x + '" cy="' + y + '" r="30" fill="#f0f7f3" stroke="#2c724f" stroke-width="2"/>' +
        '<text x="' + x + '" y="' + (y + 46) + '" text-anchor="middle" font-size="11" fill="#26332c">' + esc(wrap(t.title, 22)) + '</text>' +
        '</a>');
    });
    // centre node
    parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="46" fill="#2c724f"/>');
    parts.push('<text x="' + cx + '" y="' + cy + '" text-anchor="middle" dy="0.35em" font-size="12" font-weight="700" fill="#fff">' + esc(wrap(centreTitle, 16)) + '</text>');
    parts.push("</svg>");
    return parts.join("");
  }

  var overlay = document.createElement("div");
  overlay.className = "tt-map-overlay";
  overlay.innerHTML =
    '<div class="tt-map"><div class="tt-map__head"><h3>How this lesson connects</h3>' +
    '<button class="tt-map__close" aria-label="Close">✕</button></div>' +
    '<div class="tt-map__body">' + buildSVG() + "</div></div>";
  document.body.appendChild(overlay);

  function open() { overlay.classList.add("is-open"); }
  function close() { overlay.classList.remove("is-open"); }
  overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
  overlay.querySelector(".tt-map__close").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

  function addButton() {
    var tb = document.querySelector(".tt-toolbar");
    var btn = document.createElement("button");
    btn.className = "tt-tool-btn";
    btn.title = "Concept map";
    // Inline SVG rather than an emoji, so it takes the toolbar's green/white.
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" ' +
      'stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="2.6"></circle><circle cx="5" cy="6" r="2.2"></circle>' +
      '<circle cx="19" cy="6" r="2.2"></circle><circle cx="5" cy="18" r="2.2"></circle>' +
      '<circle cx="19" cy="18" r="2.2"></circle><line x1="10.2" y1="10.4" x2="6.6" y2="7.4"></line>' +
      '<line x1="13.8" y1="10.4" x2="17.4" y2="7.4"></line>' +
      '<line x1="10.2" y1="13.6" x2="6.6" y2="16.6"></line>' +
      '<line x1="13.8" y1="13.6" x2="17.4" y2="16.6"></line></svg>';
    btn.addEventListener("click", open);
    if (tb) { tb.appendChild(btn); }
    else {
      btn.style.cssText = "position:fixed;right:18px;bottom:120px;z-index:4600;width:44px;height:44px;border-radius:50%;box-shadow:0 6px 22px rgba(20,50,35,.16);";
      document.body.appendChild(btn);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addButton);
  else setTimeout(addButton, 60);   // let lesson-features.js build the toolbar first
})();
