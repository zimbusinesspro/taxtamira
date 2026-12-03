/**
 * definitions-hover.js — TaxTami statutory-definition tooltips
 *
 * Wires <span class="def-ref"> elements to a floating tooltip showing the
 * term's statutory definition from DEFINITIONS_DATA (js/definitions-data.js).
 *   - Desktop: hover or keyboard-focus shows the definition.
 *   - Touch / click: tap toggles the definition (so it works on mobile).
 * No libraries. Independent of legal-ref.js (legislation) but styled to match.
 */
(function () {
  "use strict";
  // Read the register when a tooltip is actually needed, not at load time: most pages list this script
  // before js/definitions-data.js, so checking up front would switch every tooltip off.
  function DATA() {
    if (typeof window.DEFINITIONS_DATA !== "undefined" && window.DEFINITIONS_DATA) return window.DEFINITIONS_DATA;
    return (typeof DEFINITIONS_DATA !== "undefined" && DEFINITIONS_DATA) || null;
  }

  var tip = null, hideTimer = null, pinned = false;

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[‘’“”"']/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  // Many terms are defined differently in different Acts ("goods" in the VAT Act, the Customs Act and
  // the Income Tax Act). Show the definition from the Act the page is about: the Act its citations
  // name most often. Within that Act, the general interpretation section beats a definition that
  // applies to one section only.
  var ACT_NAME = { ITA: "Income Tax Act", VAT: "VAT Act", CGT: "Capital Gains Tax Act", CUST: "Customs and Excise Act",
    FA: "Finance Act", RAA: "Revenue Authority Act", MMA: "Mines and Minerals Act" };
  var pageAct;
  function pageActName() {
    if (pageAct !== undefined) return pageAct;
    var count = {}, best = null, n = 0, els = document.querySelectorAll(".leg-ref[data-act]");
    for (var i = 0; i < els.length; i++) {
      var c = els[i].getAttribute("data-act");
      if (!ACT_NAME[c]) continue;
      count[c] = (count[c] || 0) + 1;
      if (count[c] > n) { n = count[c]; best = c; }
    }
    pageAct = best ? ACT_NAME[best] : null;
    return pageAct;
  }
  function secNum(ref) { var m = /Section\s+(\d+)/.exec(ref || ""); return m ? parseInt(m[1], 10) : 9999; }
  function pickVariant(entry) {
    var act = pageActName();
    if (!act || !entry.variants || !entry.variants.length) return entry;
    var all = [entry].concat(entry.variants), fits = [];
    for (var i = 0; i < all.length; i++) if ((all[i].ref || "").indexOf(act) === 0) fits.push(all[i]);
    if (!fits.length) return entry;
    fits.sort(function (a, b) { return secNum(a.ref) - secNum(b.ref); });
    return { ref: fits[0].ref, def: fits[0].def, variants: entry.variants };
  }
  function lookup(el) {
    var key = norm(el.getAttribute("data-term") || el.textContent);
    var D = DATA();
    var hit = (D && D[key]) || null;
    return hit ? pickVariant(hit) : null;
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function ensureTip() {
    if (tip) return tip;
    tip = document.createElement("div");
    tip.className = "tt-def-tip";
    tip.setAttribute("role", "tooltip");
    document.body.appendChild(tip);
    tip.addEventListener("mouseenter", function () { clearTimeout(hideTimer); });
    tip.addEventListener("mouseleave", scheduleHide);
    return tip;
  }
  // "registered operator" → "Registered Operator"
  function titleCase(s) {
    return String(s || "").replace(/[A-Za-z’']+/g, function (w) {
      return w.charAt(0).toUpperCase() + w.slice(1);
    });
  }
  // Never abbreviate: "VAT Act s 2" → "VAT Act Section 2"; "s 2(2)" → "Section 2(2)"
  function fullRef(s) {
    return String(s || "")
      .replace(/\bss\s*(?=\d)/gi, "Sections ")
      .replace(/\bs\s*(?=\d)/gi, "Section ")
      .replace(/\bsec\.?\s*(?=\d)/gi, "Section ")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  // The plain-English register (js/keyterms-data.js) is optional: where it also covers the
  // term, our explainer is shown under the Act's words rather than in a second tooltip.
  function plainFor(key) {
    var K = (typeof window !== "undefined" && window.KEYTERMS_DATA) || (typeof KEYTERMS_DATA !== "undefined" && KEYTERMS_DATA) || null;
    var A = (typeof window !== "undefined" && window.KEYTERMS_ALIASES) || (typeof KEYTERMS_ALIASES !== "undefined" && KEYTERMS_ALIASES) || null;
    if (!K) return null;
    if (K[key]) return K[key];
    return (A && A[key] && K[A[key]]) || null;
  }

  function render(el, data) {
    ensureTip();
    var term = el.getAttribute("data-term") || el.textContent;
    var plain = plainFor(norm(term));
    tip.innerHTML =
      '<div class="tt-def-tip__head"><span class="tt-def-tip__term">' + esc(titleCase(term)) +
      '</span><span class="tt-def-tip__tag">Act definition</span></div>' +
      '<p class="tt-def-tip__quote">' + esc(data.def) + "</p>" +
      (plain ? '<div class="tt-def-tip__also"><span class="tt-def-tip__alsotag">In plain terms</span>' +
        '<div class="tt-def-tip__body">' + esc(plain.def) + "</div></div>" : "") +
      '<div class="tt-def-tip__foot"><span class="tt-def-tip__ref">' + esc(fullRef(data.ref)) + "</span></div>";
  }
  function position(anchor) {
    var r = anchor.getBoundingClientRect();
    var w = tip.offsetWidth, h = tip.offsetHeight, gap = 8;
    var left = r.left + r.width / 2 - w / 2;
    if (left < 8) left = 8;
    if (left + w > window.innerWidth - 8) left = window.innerWidth - w - 8;
    var top = r.top - h - gap;            // prefer above
    if (top < 8) top = r.bottom + gap;    // else below
    if (top + h > window.innerHeight - 8) top = window.innerHeight - h - 8;
    // position: fixed → viewport coords only (no scroll offsets)
    tip.style.left = Math.round(left) + "px";
    tip.style.top = Math.round(Math.max(8, top)) + "px";
  }
  function show(el, pin) {
    var data = lookup(el);
    if (!data) return;
    clearTimeout(hideTimer);
    render(el, data);
    tip.style.left = "-9999px"; tip.style.top = "0px";
    tip.classList.add("is-visible");
    pinned = !!pin;
    position(el);
  }
  function hide() { if (tip) { tip.classList.remove("is-visible"); pinned = false; } }
  function scheduleHide() { if (!pinned) hideTimer = setTimeout(hide, 120); }

  // Delegated: other scripts rewrite paragraph innerHTML after load, which
  // would destroy per-element listeners. Document-level keeps them all live.
  function defFrom(t){ return (t && t.closest) ? t.closest(".def-ref") : null; }

  function attach() {
    function mark(){
      var els = document.querySelectorAll(".def-ref:not([data-dr])");
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        el.setAttribute("data-dr", "1");
        if (!lookup(el)) continue;             // no data → leave as plain text
        el.setAttribute("tabindex", "0");
        el.setAttribute("aria-label", "Definition: " + (el.getAttribute("data-term") || el.textContent));
      }
    }
    mark(); setTimeout(mark, 200); setTimeout(mark, 800);

    document.addEventListener("mouseover", function (e) {
      var el = defFrom(e.target); if (!el || !lookup(el)) return;
      if (!pinned) show(el, false);
    });
    document.addEventListener("mouseout", function (e) {
      var el = defFrom(e.target); if (!el) return;
      var to = e.relatedTarget;
      if (to && (defFrom(to) || (tip && tip.contains(to)))) return;
      scheduleHide();
    });
    document.addEventListener("click", function (e) {
      var el = defFrom(e.target); if (!el || !lookup(el)) return;
      e.preventDefault(); show(el, true);
    });
    document.addEventListener("keydown", function (e) {
      var el = defFrom(e.target);
      if (e.key === "Escape") { hide(); return; }
      if (!el || !lookup(el)) return;
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(el, true); }
    });
    document.addEventListener("click", function (e) {
      if (pinned && tip && !tip.contains(e.target) && !e.target.classList.contains("def-ref")) hide();
    });
    window.addEventListener("scroll", function () { if (!pinned) hide(); }, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attach);
  } else { attach(); }
})();
