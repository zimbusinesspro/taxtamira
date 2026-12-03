/**
 * keyterms-hover.js — TaxTami plain-English key-word tooltips
 *
 * Wires <span class="tt-key"> / <span class="key-term"> to a tooltip built from
 * KEYTERMS_DATA (js/keyterms-data.js). Deliberately a different skin from the
 * statutory tooltip in definitions-hover.js:
 *
 *   statutory (.def-ref)  green,  "Act definition", the Act's own words in serif
 *   key word  (.tt-key)   amber,  "In plain terms",  our explainer in sans
 *
 * Where a key word is ALSO defined by an Act, the statutory wording leads and our
 * explainer follows under a divider — one tooltip, never two fighting over a word.
 * Styles are injected here because 358 pages carry key spans while only the lesson
 * pages load css/lesson-consistency.css.
 */
(function () {
  "use strict";

  // Registers are read on demand: most pages list this script before the data files.
  function KT() { return (typeof window !== "undefined" && window.KEYTERMS_DATA) || (typeof KEYTERMS_DATA !== "undefined" && KEYTERMS_DATA) || null; }
  function KA() { return (typeof window !== "undefined" && window.KEYTERMS_ALIASES) || (typeof KEYTERMS_ALIASES !== "undefined" && KEYTERMS_ALIASES) || null; }
  function DD() { return (typeof window !== "undefined" && window.DEFINITIONS_DATA) || (typeof DEFINITIONS_DATA !== "undefined" && DEFINITIONS_DATA) || null; }

  var tip = null, hideTimer = null, pinned = false, index = null, indexedFrom = null;

  // "Arm's-Length" and "arms-length" must both find "arm's-length": punctuation is dropped
  // on both sides of the comparison, which the register keys cannot be.
  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[‘’“”"']/g, "")
      .replace(/[‐-―]/g, "-")
      .replace(/\s+/g, " ")
      .trim();
  }

  function buildIndex() {
    var kt = KT(), dd = DD(), ka = KA() || {};
    if (!kt && !dd) return null;
    if (index && indexedFrom === (kt ? Object.keys(kt).length : 0) + (dd ? Object.keys(dd).length : 0)) return index;
    var ix = {};
    if (dd) for (var d in dd) if (dd.hasOwnProperty(d)) ix[norm(d)] = { statutory: dd[d], term: d };
    if (kt) for (var k in kt) if (kt.hasOwnProperty(k)) {
      var n = norm(k);
      ix[n] = ix[n] ? { statutory: ix[n].statutory, plain: kt[k], term: k } : { plain: kt[k], term: k };
    }
    for (var a in ka) if (ka.hasOwnProperty(a)) {
      var target = ix[norm(ka[a])];
      if (target && !ix[norm(a)]) ix[norm(a)] = target;
    }
    index = ix;
    indexedFrom = (kt ? Object.keys(kt).length : 0) + (dd ? Object.keys(dd).length : 0);
    return ix;
  }

  function lookup(el) {
    var ix = buildIndex();
    if (!ix) return null;
    return ix[norm(el.getAttribute("data-term") || el.textContent)] || null;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function titleCase(s) {
    return String(s || "").replace(/[A-Za-z’']+/g, function (w) { return w.charAt(0).toUpperCase() + w.slice(1); });
  }
  // Never abbreviate a citation: "s 15" → "Section 15"
  function fullRef(s) {
    return String(s || "")
      .replace(/\bss\s*(?=\d)/gi, "Sections ")
      .replace(/\bs\s*(?=\d)/gi, "Section ")
      .replace(/\bsec\.?\s*(?=\d)/gi, "Section ")
      .replace(/\s{2,}/g, " ")
      .trim();
  }
  function lessonName(file) {
    return String(file || "").replace(/\.html?$/i, "");
  }

  function styles() {
    if (document.getElementById("tt-key-tip-css")) return;
    var css = [
      ".tt-key-tip{position:fixed;z-index:4300;width:330px;max-width:calc(100vw - 24px);background:#fff;",
      "border:1px solid #e6dcc7;box-shadow:0 8px 26px rgba(60,44,16,.18);padding:11px 13px 12px;",
      "opacity:0;transform:translateY(3px);pointer-events:none;transition:opacity .13s ease,transform .13s ease;}",
      ".tt-key-tip.is-visible{opacity:1;transform:translateY(0);pointer-events:auto;}",
      ".tt-key-tip__head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;",
      "margin-bottom:7px;padding-bottom:6px;border-bottom:1px solid #f2eadb;}",
      ".tt-key-tip__term{color:#854f0b;font-weight:700;font-size:14px;}",
      ".tt-key-tip__tag{font-size:10.5px;font-weight:700;letter-spacing:.2px;white-space:nowrap;flex-shrink:0;",
      "padding:2px 7px;background:#faeeda;color:#633806;}",
      ".tt-key-tip__body{color:#35423b;font-size:12.5px;line-height:1.55;}",
      /* same face and size as __body: the green rule and the label do the signalling */
      ".tt-key-tip__quote{font-size:12.5px;line-height:1.5;",
      "color:#35423b;border-left:2px solid #5dcaa5;padding-left:10px;margin:0;}",
      ".tt-key-tip__also{margin-top:9px;padding-top:8px;border-top:1px dashed #e6dcc7;}",
      ".tt-key-tip__alsotag{display:block;font-size:10.5px;font-weight:700;color:#854f0b;margin-bottom:3px;}",
      ".tt-key-tip__foot{margin-top:9px;font-size:11px;color:#6b7670;}",
      ".tt-key-tip__foot a{color:#1a5038;text-decoration:none;border-bottom:1px solid #cfe0d6;}",
      /* statutory skin: the term is one an Act defines, so the tooltip turns green */
      ".tt-key-tip.is-statutory{border-color:#d7e2db;box-shadow:0 8px 26px rgba(20,50,35,.18);}",
      ".tt-key-tip.is-statutory .tt-key-tip__head{border-bottom-color:#eef3f0;}",
      ".tt-key-tip.is-statutory .tt-key-tip__term{color:#1a5038;}",
      ".tt-key-tip.is-statutory .tt-key-tip__tag{background:#e1f5ee;color:#085041;}",
      ".tt-key-tip.is-statutory .tt-key-tip__also{border-top-color:#e4ece7;}",
      ".tt-key-tip.is-statutory .tt-key-tip__alsotag{color:#2c724f;}",
      ".tt-key:focus,.key-term:focus{outline:2px solid #ba7517;outline-offset:1px;}",
      /* A highlight with nothing behind it is a false promise: the amber fill and the dotted
         underline both read as "hover me". Unmatched spans keep the author's bold, lose the cue. */
      ".tt-key.kt-silent{background:none;box-shadow:none;padding:0;margin:0;color:inherit;cursor:auto;}",
      ".key-term.kt-silent{border-bottom:0;cursor:auto;}",
      ".tt-key[data-kt-live],.key-term[data-kt-live]{cursor:help;}",
      "html[data-theme=\"dark\"] .tt-key-tip{background:#1b2420;border-color:#3a4740;color:#e8efe9;}",
      "html[data-theme=\"dark\"] .tt-key-tip__body{color:#dfe8e1;}",
      "html[data-theme=\"dark\"] .tt-key-tip__quote{color:#e8efe9;}",
      "html[data-theme=\"dark\"] .tt-key-tip__term{color:#f0b455;}",
      "html[data-theme=\"dark\"] .tt-key-tip.is-statutory .tt-key-tip__term{color:#7fd8b4;}",
      "@media print{.tt-key-tip{display:none;}}"
    ].join("");
    var st = document.createElement("style");
    st.id = "tt-key-tip-css";
    st.appendChild(document.createTextNode(css));
    (document.head || document.documentElement).appendChild(st);
  }

  function ensureTip() {
    if (tip) return tip;
    styles();
    tip = document.createElement("div");
    tip.className = "tt-key-tip";
    tip.setAttribute("role", "tooltip");
    document.body.appendChild(tip);
    tip.addEventListener("mouseenter", function () { clearTimeout(hideTimer); });
    tip.addEventListener("mouseleave", scheduleHide);
    return tip;
  }

  function render(el, hit) {
    ensureTip();
    // data-term is a lookup key ("reconstruction (audit)"); the heading shows the word as written
    var term = (el.textContent || "").replace(/\s+/g, " ").trim() || el.getAttribute("data-term");
    var statutory = hit.statutory, plain = hit.plain;
    var head, body, foot = "";

    if (statutory) {
      // An Act defines it: its words lead, ours follow.
      head = '<span class="tt-key-tip__tag">Act definition</span>';
      body = '<p class="tt-key-tip__quote">' + esc(statutory.def) + "</p>";
      if (plain) {
        body += '<div class="tt-key-tip__also"><span class="tt-key-tip__alsotag">In plain terms</span>' +
          '<div class="tt-key-tip__body">' + esc(plain.def) + "</div></div>";
      }
      foot = esc(fullRef(statutory.ref));
    } else {
      head = '<span class="tt-key-tip__tag">In plain terms</span>';
      body = '<div class="tt-key-tip__body">' + esc(plain.def) + "</div>";
      foot = plain.anchor ? esc(fullRef(plain.anchor)) : "";
    }
    var see = (plain && plain.see) || null;
    var here = (location.pathname.split("/").pop() || "").toLowerCase();
    if (see && see.toLowerCase() === here) see = null;           // no "learn it in" the page you are on
    if (see) foot +=(foot ? " &middot; " : "") + 'learn it in <a href="' + esc(see) + '">' + esc(lessonName(see)) + "</a>";

    tip.className = "tt-key-tip" + (statutory ? " is-statutory" : "");
    tip.innerHTML =
      '<div class="tt-key-tip__head"><span class="tt-key-tip__term">' + esc(titleCase(term)) + "</span>" + head + "</div>" +
      body + (foot ? '<div class="tt-key-tip__foot">' + foot + "</div>" : "");
  }

  function position(anchor) {
    var r = anchor.getBoundingClientRect();
    var w = tip.offsetWidth, h = tip.offsetHeight, gap = 8;
    var left = r.left + r.width / 2 - w / 2;
    if (left < 8) left = 8;
    if (left + w > window.innerWidth - 8) left = window.innerWidth - w - 8;
    var top = r.top - h - gap;              // prefer above
    if (top < 8) top = r.bottom + gap;      // else below
    if (top + h > window.innerHeight - 8) top = window.innerHeight - h - 8;
    tip.style.left = Math.round(left) + "px";
    tip.style.top = Math.round(Math.max(8, top)) + "px";
  }
  function show(el, pin) {
    var hit = lookup(el);
    if (!hit) return;
    clearTimeout(hideTimer);
    render(el, hit);
    tip.style.left = "-9999px"; tip.style.top = "0px";
    tip.classList.add("is-visible");
    pinned = !!pin;
    position(el);
  }
  function hide() { if (tip) { tip.classList.remove("is-visible"); pinned = false; } }
  function scheduleHide() { if (!pinned) hideTimer = setTimeout(hide, 120); }

  function keyFrom(t) { return (t && t.closest) ? t.closest(".tt-key, .key-term") : null; }

  function attach() {
    styles();                                  // demotion CSS must be in place before any hover
    function mark() {
      var els = document.querySelectorAll(".tt-key:not([data-kt]), .key-term:not([data-kt])");
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        el.setAttribute("data-kt", "1");
        var hit = lookup(el);
        if (!hit) { el.classList.add("kt-silent"); continue; }   // emphasis only, no hover cue
        el.setAttribute("data-kt-live", "1");
        el.setAttribute("tabindex", "0");
        el.setAttribute("aria-label", (hit.statutory ? "Act definition: " : "Key term: ") +
          (el.textContent || "").replace(/\s+/g, " ").trim());
      }
    }
    mark(); setTimeout(mark, 200); setTimeout(mark, 800);

    document.addEventListener("mouseover", function (e) {
      var el = keyFrom(e.target); if (!el || !lookup(el)) return;
      if (!pinned) show(el, false);
    });
    document.addEventListener("mouseout", function (e) {
      var el = keyFrom(e.target); if (!el) return;
      var to = e.relatedTarget;
      if (to && (keyFrom(to) || (tip && tip.contains(to)))) return;
      scheduleHide();
    });
    document.addEventListener("click", function (e) {
      var el = keyFrom(e.target);
      if (el && lookup(el)) { e.preventDefault(); show(el, true); return; }
      if (pinned && tip && !tip.contains(e.target)) hide();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { hide(); return; }
      var el = keyFrom(e.target);
      if (!el || !lookup(el)) return;
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(el, true); }
    });
    window.addEventListener("scroll", function () { if (!pinned) hide(); }, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attach);
  } else { attach(); }
})();
