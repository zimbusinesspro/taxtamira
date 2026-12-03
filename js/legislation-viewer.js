/**
 * legislation-viewer.js — TaxTami legislation hover/modal (full-section)
 *
 * Replaces legal-ref.js. For each .leg-ref citation:
 *   • If legislation-sections.js has the whole section, a HOVER shows the
 *     entire section in a scrollable panel with the referenced unit
 *     highlighted and auto-scrolled into view; CLICK/Enter opens the same in
 *     a larger modal.
 *   • Otherwise it falls back to the short summary in legislation-data.js.
 *
 * Deps (load first): legislation-sections.js, legislation-data.js.
 */
(function () {
  "use strict";

  // Read live rather than captured once. js/leg-loader.js fetches an Act's
  // text on first hover, so the global this script saw at startup is not the
  // one that matters by the time a panel is built.
  function S() {
    return (typeof window.LEGISLATION_SECTIONS !== "undefined" && window.LEGISLATION_SECTIONS)
      ? window.LEGISLATION_SECTIONS
      : (typeof LEGISLATION_SECTIONS !== "undefined" ? LEGISLATION_SECTIONS : {});
  }
  var DATA = (typeof LEGISLATION_DATA !== "undefined") ? LEGISLATION_DATA : {};
  var CTXMAP = (typeof PAGE_CONTEXT_MAP !== "undefined") ? PAGE_CONTEXT_MAP : {};

  function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}

  // Open the section AT the highlighted block: the target sits at the top of
  // the scroll area, so the reader can scroll UP for earlier subsections and
  // DOWN for the rest. Retried across frames because layout/fonts settle late.
  function openAtTarget(container){
    var body=container.querySelector(".tt-leg-body");
    var tgt=container.querySelector(".tt-leg-block.is-target");
    if(!body||!tgt) return;
    var tries=0;
    function place(){
      // distance from the top of the scrollable content to the target
      var delta = tgt.getBoundingClientRect().top - body.getBoundingClientRect().top;
      var want = body.scrollTop + delta - 8;           // 8px breathing room
      want = Math.max(0, Math.min(want, body.scrollHeight - body.clientHeight));
      body.scrollTop = want;
      if (++tries < 4 && Math.abs(body.scrollTop - want) > 2) requestAnimationFrame(place);
    }
    requestAnimationFrame(function(){ place(); setTimeout(place, 30); });
  }

  function pageAct() {
    var file = (location.pathname.split("/").pop()||"").replace(/\.html$/i,"").toLowerCase();
    var keys = Object.keys(CTXMAP);
    for (var i=0;i<keys.length;i++){ if (file.indexOf(keys[i])===0) return CTXMAP[keys[i]]; }
    // crude prefix fallback (keys match PAGE_CONTEXT_MAP / LEGISLATION_DATA)
    if (/^vat/.test(file)) return "vat_act";
    if (/^itc|^inttax|^wht|^tp-|^debt|^mining/.test(file)) return "income_tax_act";
    if (/^cgt/.test(file)) return "cgt_act";
    if (/^customs/.test(file)) return "customs_act";
    return "vat_act";
  }
  var ACT = pageAct();

  // data-act codes (as written by apply_lesson.py) → keys in legislation-sections.js
  var ACT_CODE = {
    VAT:"vat_act", VATREG:"vat_regulations",
    ITA:"income_tax_act", CGT:"cgt_act", FA:"finance_act",
    CUST:"customs_act", CUSTREG:"customs_regulations",
    RAA:"revenue_authority_act", MMA:"mines_minerals_act",
    TFA:"fiscal_appeal_court_act",
    // the Constitution is cited for the property clause and the
    // ultra vires cases the CGT lessons discuss
    CON:"constitution"
  };

  // Parse "Section 3(1)(b)" / "Section 12A(2)" → {sec:"3", path:"(1)(b)"}
  // `el` is the citation span; its data-act records which statute the sentence
  // actually named. That beats guessing from the page, which is wrong for every
  // cross-Act reference ("Section 216A of the Customs and Excise Act" inside a
  // VAT lesson).
  function parseRef(text, el) {
    // two capital letters allowed: Sections 37AA, 80FF, 22FA, 68CC exist
    var m = /[Ss][Ee][Cc][Tt][Ii][Oo][Nn][Ss]?\s+(\d+(?:[A-Z]{1,2}|[a-z])?)((?:\([0-9A-Za-z]+\))*)/.exec(text);
    // Pages carried over from the CLEAN build wrap only the number in a run
    // like "sections 21 and <span>22</span>", so the span text alone has no
    // "Section" to parse — but those spans carry data-sec.
    if (!m && el && el.getAttribute) {
      var ds = el.getAttribute("data-sec");
      if (ds) m = /^(\d+(?:[A-Z]{1,2}|[a-z])?)((?:\([0-9A-Za-z]+\))*)/.exec(ds);
    }
    if (!m) m = /^(\d+[A-Za-z]{0,2})((?:\([0-9A-Za-z]+\))*)$/.exec(String(text).trim());
    if (!m) return null;
    var act = null;
    var code = el && el.getAttribute && el.getAttribute("data-act");
    if (code && ACT_CODE[code]) act = ACT_CODE[code];
    if (!act) {                      // untagged span: fall back to the old scan
      var low = text.toLowerCase();
      if (low.indexOf("vat act")>=0) act="vat_act";
      else if (low.indexOf("income tax")>=0) act="income_tax_act";
      else if (low.indexOf("capital gains")>=0) act="cgt_act";
      else if (low.indexOf("customs")>=0) act="customs_act";
      else act = ACT;
    }
    return { act: act, sec: m[1], path: m[2]||"" };
  }

  /* Ranges and lists: "Sections 22A–22L", "Sections 11(2)(a)–11(2)(h)",
     "Sections 18 and 19", "Sections 30A/32". Returns null for a single
     citation, so those keep the one-section path above untouched. */
  var RANGE_SEP = /^(?:–|—|-|to)$/;
  function parseRefs(text, el) {
    var t = String(text).replace(/ /g, " ");
    var m = /sections?\s+/i.exec(t), rest;
    if (m) rest = t.slice(m.index + m[0].length);
    // menu lists highlight bare items ("10–12") after one "Sections" label
    else if (/^\s*\d{1,3}[A-Za-z]{0,2}(?:\([0-9A-Za-z]+\))*\s*(?:–|—|-|to|\/|,|and|or|&)\s*\d/.test(t)) rest = t.trim();
    else return null;
    var ITEM = /^(\d{1,3}[A-Za-z]{0,2})?((?:\([0-9A-Za-z]+\))*)/;
    var SEP = /^\s*(–|—|-|\bto\b|\/|,|\band\b|\bor\b|&)\s*/i;
    var items = [], seps = [];
    for (;;) {
      var im = ITEM.exec(rest);
      if (!im || (!im[1] && !im[2])) break;
      items.push({ sec: im[1] || null, path: im[2] || "" });
      rest = rest.slice(im[0].length);
      var sm = SEP.exec(rest);
      if (!sm) break;
      var after = rest.slice(sm[0].length), nm = ITEM.exec(after);
      if (!nm || (!nm[1] && !nm[2])) break;
      seps.push(sm[1].toLowerCase());
      rest = after;
    }
    if (items.length < 2 || !items[0].sec) return null;
    // a bare continuation "(d)" belongs to the item before it
    for (var i = 1; i < items.length; i++) if (!items[i].sec) {
      items[i].sec = items[i - 1].sec;
      var n = (items[i].path.match(/\(/g) || []).length;
      var prev = items[i - 1].path.match(/\([0-9A-Za-z]+\)/g) || [];
      items[i].path = prev.slice(0, Math.max(0, prev.length - n)).join("") + items[i].path;
    }
    var one = parseRef("Section " + items[0].sec, el);
    return { act: one ? one.act : ACT, items: items, seps: seps };
  }

  // the Act's sections in reading order: 22, 22A, 22B … 23 (not insertion order)
  function orderedSections(act) {
    var a = S()[act]; if (!a) return null;
    return Object.keys(a.sections).sort(function (x, y) {
      var nx = parseInt(x, 10), ny = parseInt(y, 10);
      if (nx !== ny) return nx - ny;
      return x.replace(/^\d+/, "").localeCompare(y.replace(/^\d+/, ""));
    });
  }

  // expand ranges into the sections to show, each with the units to highlight
  function expandRefs(p) {
    var order = orderedSections(p.act), out = [], bySec = {};
    function entry(sec) {
      if (!bySec[sec]) { bySec[sec] = { sec: sec, paths: [], ranges: [] }; out.push(bySec[sec]); }
      return bySec[sec];
    }
    p.items.forEach(function (it, i) {
      var sep = i ? p.seps[i - 1] : null, prev = i ? p.items[i - 1] : null;
      if (sep && RANGE_SEP.test(sep) && prev) {
        if (prev.sec === it.sec) { entry(it.sec).ranges.push([prev.path, it.path]); return; }
        if (order) {
          var a = order.indexOf(prev.sec), b = order.indexOf(it.sec);
          if (a >= 0 && b > a) { for (var k = a + 1; k < b; k++) entry(order[k]); }
        }
      }
      var e = entry(it.sec);
      if (it.path) e.paths.push(it.path);
    });
    return out;
  }

  // positions of the blocks to highlight: listed units, and every block from a
  // range's start to its end (with the end unit's own sub-items). Positions, not
  // ids: the Act text reuses ids such as "(2)(i)" under several paragraphs.
  function targetIds(secData, e) {
    var bl = secData.blocks, ids = bl.map(function (b) { return b.id; });
    function near(path) { var p = path; while (p && ids.indexOf(p) === -1) p = p.replace(/\([0-9A-Za-z]+\)$/, ""); return p; }
    var set = {};
    e.paths.forEach(function (p) { var n = near(p); if (n) set[ids.indexOf(n)] = 1; });
    e.ranges.forEach(function (r) {
      var a = ids.indexOf(near(r[0])), b = ids.indexOf(near(r[1]), Math.max(a, 0));
      if (a < 0 || b < a) return;
      var lvl = bl[b].lvl || 0;
      while (b + 1 < bl.length && (bl[b + 1].lvl || 0) > lvl) b++;
      for (var k = a; k <= b; k++) set[k] = 1;
    });
    return set;
  }

  function blocksHTML(secData, set, sec) {
    var h = "";
    secData.blocks.forEach(function (b, i) {
      var cls = set[i] ? " is-target" : "";
      var pad = b.lvl ? ' style="margin-left:' + (b.lvl * 18) + 'px"' : '';
      h += '<div class="tt-leg-block' + cls + '"' + pad + ' data-id="' + esc(b.id) + '" data-sec="' + esc(sec) + '">' +
           '<span class="tt-leg-id">' + esc(b.id) + '</span>' + esc(b.t) + '</div>';
    });
    return h;
  }

  function renderMulti(p, rawText) {
    var act = S()[p.act], entries = expandRefs(p);
    var label = String(rawText).replace(/\s+/g, " ").trim();
    var actName = (act && act.actName) || (DATA[p.act] && (DATA[p.act].name || DATA[p.act].shortName)) || "";
    var head = '<div class="tt-leg-head"><span><h4>' + esc(actName) + '</h4><small>' + esc(label) +
      '</small></span><button class="tt-leg-close" aria-label="Close">✕</button></div>';
    var jump = '<div class="tt-leg-jumprow">' + entries.map(function (e) {
      return '<button type="button" class="tt-leg-goto" data-goto="' + esc(e.sec) + '">' + esc(e.sec) + '</button>';
    }).join("") + '</div>';
    var body = '<div class="tt-leg-body">';
    entries.forEach(function (e) {
      var sd = act && act.sections[e.sec];
      body += '<div class="tt-leg-sechead" data-sechead="' + esc(e.sec) + '">Section ' + esc(e.sec) +
        (sd && sd.title ? ' — ' + esc(sd.title) : '') + '</div>';
      if (sd) body += blocksHTML(sd, targetIds(sd, e), e.sec);
      else body += elsewhereHTML({ act: p.act, sec: e.sec }) ||
        '<div class="tt-leg-block">' + (act ? 'Not in the ' + esc(actName) + '.' : 'Full text is loading…') + '</div>';
    });
    body += '</div>';
    return { html: head + (entries.length > 1 ? jump : '') + body, targetId: "" };
  }

  // Build the shared inner HTML (header + note + blocks) for a full section.
  function renderFull(ref, secData) {
    var target = ref.path;
    // deepest available id: exact, else drop trailing "(..)" groups
    var ids = secData.blocks.map(function(b){return b.id;});
    var tid = "";
    var probe = target;
    while (probe && ids.indexOf(probe)===-1) probe = probe.replace(/\([0-9A-Za-z]+\)$/,"");
    tid = probe;

    var head = '<div class="tt-leg-head"><span><h4>' + esc(S()[ref.act].actName) +
      '</h4><small>Section ' + esc(ref.sec) + (secData.title? " — " + esc(secData.title):"") +
      '</small></span><button class="tt-leg-close" aria-label="Close">✕</button></div>';
    var note = ref.path ? '<div class="tt-leg-note">Referenced: <b>Section ' + esc(ref.sec)+esc(ref.path) + '</b></div>' : '';

    // Amendment banner — RECENT amendments only (default: last 6 years).
    // Override with window.TT_AMENDMENT_YEARS before this script loads.
    var WINDOW_YEARS = (typeof window.TT_AMENDMENT_YEARS === "number")
                        ? window.TT_AMENDMENT_YEARS : 6;
    var cutoff = new Date().getFullYear() - WINDOW_YEARS;
    var all = secData.amendments || [];
    var ams = all.filter(function (a) { return (a.year || 0) >= cutoff; })
                 .sort(function (x, y) { return (y.year || 0) - (x.year || 0); });
    var amend = "";
    if (ams.length) {
      // One line each: action, amending Act, effective date. Falls back to the
      // verbatim note when the parse found neither Act nor date.
      function line(a) {
        var bits = [];
        if (a.action) bits.push("<b>" + esc(a.action) + "</b>");
        if (a.by)     bits.push("by " + esc(a.by));
        if (a.wef)    bits.push("effective " + esc(a.wef));
        if (!a.by && !a.wef) return esc(a.text);
        // keep the source note available on hover for verification
        return '<span title="' + esc(a.text) + '">' + bits.join(" ") + "</span>";
      }
      var shown  = ams.slice(0, 3).map(line).join("<br>");
      var extra  = ams.slice(3);
      var more   = extra.length
        ? '<details class="tt-leg-amend__more"><summary>+' + extra.length +
          ' further recent amendment' + (extra.length > 1 ? 's' : '') + '</summary>' +
          extra.map(line).join("<br>") + '</details>'
        : "";
      var asAt = (S()[ref.act] && S()[ref.act].asAt) || "";
      amend = '<div class="tt-leg-amend"><span class="tt-leg-amend__tag">Recently amended</span>' +
              shown + more +
              (asAt ? '<div class="tt-leg-amend__asat">Wording shown is as at ' + esc(asAt) +
                      ' — verify the current text.</div>' : "") +
              '</div>';
    }
    var body = '<div class="tt-leg-body">';
    secData.blocks.forEach(function(b){
      var cls = (b.id===tid && tid) ? " is-target" : "";
      var pad = b.lvl ? ' style="margin-left:'+(b.lvl*18)+'px"' : '';
      body += '<div class="tt-leg-block'+cls+'"'+pad+' data-id="'+esc(b.id)+'">'+
              '<span class="tt-leg-id">'+esc(b.id)+'</span>'+esc(b.t)+'</div>';
    });
    body += '</div>';
    return { html: head+note+amend+body, targetId: tid };
  }

  /* When the tagged Act has no such section, say which Act does.

     About 6% of citations carry a data-act that cannot be right — the CGT Act
     ends at section 32, yet 261 citations ask it for section 39A, which is the
     Finance Act's "Rates of capital gains tax". Rather than show a summary card
     and leave the reader guessing, offer the Act that actually has it and open
     it on click. js/leg-index.js carries titles only, so this costs ~29 KB and
     no extra request. */
  function elsewhereHTML(ref) {
    var IDX = window.TT_LEG_INDEX;
    if (!IDX || !ref || !ref.sec) return "";
    var hits = [];
    for (var act in IDX) {
      if (act === ref.act) continue;
      var t = IDX[act].s[ref.sec];
      if (t) hits.push({ act: act, name: IDX[act].name, title: t });
    }
    if (!hits.length) return "";
    var here = (S()[ref.act] && S()[ref.act].actName) ||
               (IDX[ref.act] && IDX[ref.act].name) || "this Act";
    var html = '<div class="tt-leg-elsewhere"><b>Section ' + esc(ref.sec) +
               '</b> is not in the ' + esc(here) + '. ';
    html += hits.length === 1 ? 'It is in:' : 'These have one:';
    html += "<ul>";
    for (var i = 0; i < hits.length && i < 4; i++) {
      html += '<li><button type="button" class="tt-leg-jump" data-act="' + esc(hits[i].act) +
              '" data-sec="' + esc(ref.sec) + '">' + esc(hits[i].name) + '</button> — ' +
              esc(hits[i].title) + "</li>";
    }
    return html + "</ul></div>";
  }

  // Fallback: short summary from legislation-data (best-effort resolve).
  function renderSummary(ref, rawText) {
    // no `|| DATA[ACT]`: falling back to the page's Act is exactly how a
    // cross-Act citation ends up showing the wrong statute.
    var act = DATA[ref.act];
    var title = rawText, text = "";
    if (act && act.provisions) {
      var cands = ["s"+ref.sec, "s "+ref.sec, "section "+ref.sec, "sec"+ref.sec, ref.sec];
      var prov = null;
      for (var i=0;i<cands.length && !prov;i++) prov = act.provisions[cands[i]];
      if (!prov) { // last resort: any key whose digits match this section
        var ks = Object.keys(act.provisions);
        for (var j=0;j<ks.length;j++){
          var d = ks[j].replace(/[^0-9A-Za-z]/g,"").replace(/^s/,"");
          if (d.toLowerCase() === String(ref.sec).toLowerCase()) { prov = act.provisions[ks[j]]; break; }
        }
      }
      if (prov){ title = prov.title||title; text = prov.text||""; }
    }
    // never abbreviate: "VAT Act s 6" → "VAT Act Section 6"
    title = String(title).replace(/\bss\s*(?=\d)/gi,"Sections ").replace(/\bs\s*(?=\d)/gi,"Section ");
    text  = String(text).replace(/\bss\s*(?=\d)/gi,"Sections ").replace(/\bs\s*(?=\d)/gi,"Section ");
    var actLabel = (S()[ref.act] && S()[ref.act].actName) ||
                   (act && (act.name || act.shortName)) || "";
    var head = '<div class="tt-leg-head"><span><h4>'+esc(title)+'</h4>'+
      (actLabel ? '<small>'+esc(actLabel)+'</small>' : '')+'</span>'+
      '<button class="tt-leg-close" aria-label="Close">✕</button></div>';
    var alt = elsewhereHTML(ref);
    var body = '<div class="tt-leg-body">' + alt +
      '<div class="tt-leg-block">' + esc(text || (alt ? "" : "Full text not yet loaded for this provision.")) +
      '</div></div>';
    return { html: head+body, targetId: "" };
  }

  // Act-level reference (no section number), e.g. "VAT Act [Chapter 23:12]".
  function renderAct(rawText, el) {
    var low = rawText.toLowerCase(), key = ACT;
    var code = el && el.getAttribute && el.getAttribute("data-act");
    if (code && ACT_CODE[code]) key = ACT_CODE[code];
    else if (low.indexOf("vat act")>=0) key="vat_act";
    else if (low.indexOf("income tax")>=0) key="income_tax_act";
    else if (low.indexOf("capital gains")>=0) key="cgt_act";
    else if (low.indexOf("finance act")>=0) key="finance_act";
    else if (low.indexOf("customs")>=0) key="customs_act";
    var actName = (S()[key] && S()[key].actName) ||
                  (DATA[key] && (DATA[key].name || DATA[key].shortName)) || rawText;
    var blurb = (DATA[key] && DATA[key].description) || "";
    if (!blurb && S()[key]) {
      var ks = Object.keys(S()[key].sections);
      blurb = "Full text loaded for " + ks.length + " sections. Hover a specific section reference to read it.";
    }
    var head = '<div class="tt-leg-head"><span><h4>Act</h4><small>'+esc(actName)+
      '</small></span><button class="tt-leg-close" aria-label="Close">✕</button></div>';
    var body = '<div class="tt-leg-body"><div class="tt-leg-block">'+esc(blurb||actName)+'</div></div>';
    return { html: head+body, targetId: "" };
  }

  // Acts TaxTami holds no text for (State Liabilities Act, Civil Evidence Act …): say what is cited, and that
  // the text is not in the library, rather than guessing a statute we do hold.
  function renderOther(rawText, el) {
    var name = el.getAttribute("data-actname") || "Another Act";
    var head = '<div class="tt-leg-head"><span><h4>' + esc(name) + '</h4><small>' +
      esc(String(rawText).replace(/\s+/g, " ").trim()) + '</small></span><button class="tt-leg-close" aria-label="Close">✕</button></div>';
    var body = '<div class="tt-leg-body"><div class="tt-leg-block">This provision of the ' + esc(name) +
      ' is not in the TaxTami legislation library, so its text cannot be shown here.</div></div>';
    return { html: head + body, targetId: "" };
  }

  function build(rawText, el) {
    if (el && el.getAttribute && el.getAttribute("data-act") === "OTHER") return renderOther(rawText, el);
    var many = parseRefs(rawText, el);
    if (many) return renderMulti(many, rawText);
    var ref = parseRef(rawText, el);
    if (ref && S()[ref.act] && S()[ref.act].sections[ref.sec]) {
      return renderFull(ref, S()[ref.act].sections[ref.sec]);
    }
    if (ref) return renderSummary(ref, rawText);
    // No section number → treat as an Act-level reference so hover still works.
    // Schedules are not sections; fall back to the Act-level card rather than
    // failing to resolve them at all.
    // Parts, Articles (treaty) and Regulations are real citations with no
    // section number. Route them to the Act-level card rather than failing to
    // resolve them at all.
    if (/act|chapter|\bsi\b|statutory instrument|schedule|\bpart\s+[IVXL\d]|\barticle\s+\d|\bregulation\s+\d/i.test(rawText))
      return renderAct(rawText, el);
    // Some spans hold only the Act's abbreviation ("ITA", "CGT") with no
    // section at all. The attribute still says which statute is meant.
    if (el && el.getAttribute && ACT_CODE[el.getAttribute("data-act")])
      return renderAct(rawText, el);
    return null;
  }

  /* ── hover panel ─────────────────────────────────────────────────────── */
  var panel = null, hideT = null, pinned = false;
  function ensurePanel(){ if(panel) return panel;
    panel=document.createElement("div"); panel.className="tt-leg-panel"; document.body.appendChild(panel);
    panel.addEventListener("mouseenter",function(){clearTimeout(hideT);});
    panel.addEventListener("mouseleave",function(){ if(!pinned) schedHide(); });
    return panel;
  }
  function schedHide(){ hideT=setTimeout(function(){ if(panel && !pinned) panel.classList.remove("is-visible"); },140); }
  function unpin(){ pinned=false; if(panel){ panel.classList.remove("is-pinned"); panel.classList.remove("is-visible"); } }
  // If the Act's full text is not in memory yet, fetch it and rebuild the panel
  // once it lands. The first render still happens immediately from whatever is
  // available, so a slow file shows the summary rather than an empty box.
  function needAct(anchor, after){
    if (anchor.getAttribute("data-act") === "OTHER") return;
    var ref = parseRef(anchor.textContent, anchor);
    if (!ref || S()[ref.act]) return;
    if (!window.ttLegHas || !window.ttLegHas(ref.act)) return;
    window.ttLegLoad(ref.act, function (ok) {
      if (ok) after(ref);
    });
  }

  function showPanel(anchor){
    var built = build(anchor.textContent, anchor); if(!built) return;
    ensurePanel(); panel.innerHTML = built.html; panel.dataset.src = anchor.textContent;
    panel.scrollTop=0; panel.style.left="-9999px"; panel.style.top="0"; panel.classList.add("is-visible");
    // position near anchor
    // position: fixed → viewport coordinates only (no scroll offsets), so the
    // panel can never land off-screen because of a positioned/transformed
    // ancestor. Mirrors the CGT tooltip approach.
    var r=anchor.getBoundingClientRect(), pw=panel.offsetWidth, ph=panel.offsetHeight, gap=8;
    var left=r.left;
    if(left+pw>window.innerWidth-8) left=window.innerWidth-pw-8;
    var top=r.bottom+gap;
    if(top+ph>window.innerHeight-8) top=r.top-ph-gap;   // flip above
    if(top<8) top=8;                                     // clamp to viewport
    panel.style.left=Math.max(8,left)+"px"; panel.style.top=top+"px";
    openAtTarget(panel);   // open at the highlighted block
    var cl=panel.querySelector(".tt-leg-close");
    if(cl) cl.addEventListener("click",function(e){ e.stopPropagation(); unpin(); });

    needAct(anchor, function () {
      // only redraw if this citation is still the one on screen
      if (!panel || !panel.classList.contains("is-visible")) return;
      if (panel.dataset.src !== anchor.textContent) return;
      var again = build(anchor.textContent, anchor);
      if (!again) return;
      panel.innerHTML = again.html;
      var c2 = panel.querySelector(".tt-leg-close");
      if (c2) c2.addEventListener("click", function(e){ e.stopPropagation(); unpin(); });
      openAtTarget(panel);
    });
  }

  /* ── modal ───────────────────────────────────────────────────────────── */
  var ov=null;
  function ensureModal(){ if(ov) return ov;
    ov=document.createElement("div"); ov.className="tt-leg-modal-overlay";
    ov.innerHTML='<div class="tt-leg-modal"></div>'; document.body.appendChild(ov);
    ov.addEventListener("click",function(e){ if(e.target===ov) closeModal(); });
    document.addEventListener("keydown",function(e){ if(e.key==="Escape") closeModal(); });
    return ov;
  }
  function openModal(anchor){
    var built=build(anchor.textContent, anchor); if(!built) return;
    ensureModal(); ov.querySelector(".tt-leg-modal").innerHTML=built.html;
    ov.classList.add("is-open");
    ov.querySelector(".tt-leg-close").addEventListener("click",closeModal);
    openAtTarget(ov);

    needAct(anchor, function () {
      if (!ov || !ov.classList.contains("is-open")) return;
      var again = build(anchor.textContent, anchor);
      if (!again) return;
      ov.querySelector(".tt-leg-modal").innerHTML = again.html;
      ov.querySelector(".tt-leg-close").addEventListener("click", closeModal);
      openAtTarget(ov);
    });
  }
  function closeModal(){ if(ov) ov.classList.remove("is-open"); }

  /* Jump to the Act that has the section. Delegated, so it works in the hover
     panel and in the modal without wiring each one. */
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest && e.target.closest(".tt-leg-jump");
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var act = b.getAttribute("data-act"), sec = b.getAttribute("data-sec");
    var host = b.closest(".tt-leg-modal") || b.closest(".tt-leg-panel");
    function draw() {
      var sd = S()[act] && S()[act].sections[sec];
      if (!sd || !host) return;
      var built = renderFull({ act: act, sec: sec, path: "" }, sd);
      host.innerHTML = built.html;
      var c = host.querySelector(".tt-leg-close");
      if (c) c.addEventListener("click", function (ev) { ev.stopPropagation(); unpin(); closeModal(); });
      openAtTarget(host);
    }
    pinned = true;                      // keep the panel open while it loads
    if (panel) panel.classList.add("is-pinned");
    if (S()[act]) draw();
    else if (window.ttLegLoad) window.ttLegLoad(act, function (ok) { if (ok) draw(); });
  });

  /* Range panels: the row of section numbers scrolls the body to that section. */
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest && e.target.closest(".tt-leg-goto");
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var host = b.closest(".tt-leg-modal") || b.closest(".tt-leg-panel"); if (!host) return;
    // choosing a section means the reader is exploring: keep the hover panel open
    if (host === panel) { pinned = true; panel.classList.add("is-pinned"); clearTimeout(hideT); }
    var cur = host.querySelector(".tt-leg-goto.is-current"); if (cur) cur.classList.remove("is-current");
    b.classList.add("is-current");
    var body = host.querySelector(".tt-leg-body");
    var h = host.querySelector('.tt-leg-sechead[data-sechead="' + b.getAttribute("data-goto") + '"]');
    if (body && h) body.scrollTop += h.getBoundingClientRect().top - body.getBoundingClientRect().top - 4;
  });

  (function styles() {
    if (document.getElementById("tt-leg-range-css")) return;
    var st = document.createElement("style"); st.id = "tt-leg-range-css";
    st.textContent =
      ".tt-leg-jumprow{display:flex;flex-wrap:wrap;gap:4px;padding:7px 15px;background:#f6faf8;border-bottom:1px solid #eef3f0}" +
      ".tt-leg-goto{font:600 11px/1.6 inherit;color:#1a5038;background:#fff;border:1px solid #cfe0d6;border-radius:4px;padding:0 7px;cursor:pointer}" +
      ".tt-leg-goto:hover,.tt-leg-goto:focus-visible{background:#1e5c3a;color:#fff;border-color:#1e5c3a;outline:none}" +
      ".tt-leg-goto.is-current{background:#fff2cf;color:#b5641f;border-color:#c97a37}" +
      ".tt-leg-sechead{font-weight:700;color:#1a5038;margin:14px 0 6px;padding-top:8px;border-top:1px solid #e4ece7}" +
      ".tt-leg-sechead:first-child{margin-top:0;padding-top:0;border-top:none}";
    (document.head || document.documentElement).appendChild(st);
  })();

  /* ── wire .leg-ref ───────────────────────────────────────────────────── */
  // DELEGATED events: other scripts (e.g. list-formatter) rewrite paragraph
  // innerHTML after load, which would destroy per-element listeners. Listening
  // on document keeps every .leg-ref live no matter how the DOM is rebuilt.
  function refFrom(t){ return (t && t.closest) ? t.closest(".leg-ref") : null; }

  function attach(){
    function mark(){
      var els=document.querySelectorAll(".leg-ref:not([data-lr])");
      for(var i=0;i<els.length;i++){
        els[i].setAttribute("data-lr","1");
        els[i].style.cursor="pointer";
        els[i].setAttribute("tabindex","0");
      }
    }
    mark();
    // re-mark after other scripts finish rewriting content
    setTimeout(mark, 200); setTimeout(mark, 800);

    document.addEventListener("mouseover", function(e){
      var el=refFrom(e.target); if(!el) return;
      clearTimeout(hideT);
      if(panel && panel.classList.contains("is-visible") && panel.dataset.src===el.textContent) return;
      pinned=false; if(panel) panel.classList.remove("is-pinned");
      showPanel(el);
    });
    document.addEventListener("mouseout", function(e){
      var el=refFrom(e.target); if(!el) return;
      var to=e.relatedTarget;
      if(to && (refFrom(to) || (panel && panel.contains(to)))) return;
      if(!pinned) schedHide();
    });
    // Click PINS the popup open (stays until close / Esc / click outside)
    document.addEventListener("click", function(e){
      var el=refFrom(e.target); if(!el) return;
      e.preventDefault(); e.stopPropagation();
      pinned=false; showPanel(el); pinned=true; panel.classList.add("is-pinned");
    }, true);
    document.addEventListener("keydown", function(e){
      var el=refFrom(e.target); if(!el) return;
      if(e.key==="Enter"||e.key===" "){
        e.preventDefault(); pinned=false; showPanel(el); pinned=true; panel.classList.add("is-pinned");
      }
    });
    document.addEventListener("click",function(e){
      if(pinned && panel && !panel.contains(e.target) && !e.target.classList.contains("leg-ref")) unpin();
    });
    document.addEventListener("keydown",function(e){ if(e.key==="Escape") unpin(); });
    // capture phase sees every element's scroll, including the panel's own body:
    // only a page scroll should close an unpinned panel
    window.addEventListener("scroll",function(e){
      if(panel && e.target && e.target.nodeType===1 && panel.contains(e.target)) return;
      if(panel && !pinned) panel.classList.remove("is-visible");
    }, true);
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",attach); else attach();
})();
