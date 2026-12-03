/**
 * list-formatter.js — TaxTami inline-enumeration reflow
 *
 * Turns dense inline lists — "... : (i) foo; (ii) bar; (iii) baz. Trailing." —
 * into one item per line with a marker chip, for readability. Handles roman
 * (i, ii, iii …) and lettered (a, b, c …) runs. Legislation refs like
 * "6(1)(a)" are left alone (markers preceded by a digit or ')' are ignored).
 *
 * Runtime only: no permanent HTML change, preserves inner markup (em/strong/
 * def-ref/leg-ref/highlights). Defensive per-paragraph — a bad split is skipped.
 */
(function () {
  "use strict";

  var ROMAN = ["i","ii","iii","iv","v","vi","vii","viii","ix","x","xi","xii"];
  var ALPHA = "abcdefghijkl".split("");
  // Standalone marker: not preceded by a word char or ')', followed by a space.
  var RE = /(?:^|[\s(])\((i{1,3}|iv|v|vi{0,3}|ix|xi{0,2}|x|[a-l])\)(?=\s)/g;

  function seqOk(labels) {
    if (labels.length < 2) return 0;
    // longest leading run matching roman OR alpha sequence from the start
    function runLen(seq) {
      var n = 0;
      for (var k = 0; k < labels.length; k++) {
        if (labels[k] === seq[k]) n++; else break;
      }
      return n;
    }
    return Math.max(runLen(ROMAN), runLen(ALPHA));
  }

  function process(p) {
    var html = p.innerHTML;
    if (html.indexOf("tt-enum") !== -1) return;
    RE.lastIndex = 0;
    var ms = [], m;
    while ((m = RE.exec(html))) {
      // index of the "(" (the match may include a leading space/paren)
      var paren = html.indexOf("(", m.index);
      ms.push({ i: paren, end: RE.lastIndex, label: m[1] });
    }
    if (ms.length < 2) return;
    var runN = seqOk(ms.map(function (x) { return x.label; }));
    if (runN < 2) return;
    ms = ms.slice(0, runN);

    var lead = html.slice(0, ms[0].i).replace(/[\s;:—-]+$/, "");
    var items = [];
    for (var k = 0; k < ms.length; k++) {
      var start = ms[k].end;
      var end;
      if (k < ms.length - 1) end = ms[k + 1].i;
      else {
        // last item ends at first sentence break ". X" after it, else paragraph end
        var rest = html.slice(start);
        var mm = /\.\s+(?=[A-Z“"‘])/.exec(rest);
        end = mm ? start + mm.index + 1 : html.length;
      }
      var body = html.slice(start, end).replace(/^[\s;:.—-]+/, "").replace(/[\s;]+$/, "");
      items.push({ label: ms[k].label, body: body });
    }
    var trailing = html.slice(
      (function () {
        var start = ms[ms.length - 1].end, rest = html.slice(start);
        var mm = /\.\s+(?=[A-Z“"‘])/.exec(rest);
        return mm ? start + mm.index + 1 : html.length;
      })()
    ).replace(/^\s+/, "");

    var out = "";
    if (lead) out += '<span class="tt-enum-lead" style="display:block">' + lead + "</span>";
    out += '<span class="tt-enum">';
    items.forEach(function (it) {
      out += '<span class="tt-enum-item"><span class="tt-enum-mark">(' + it.label + ')</span>' + it.body + "</span>";
    });
    out += "</span>";
    if (trailing) out += '<span style="display:block;margin-top:8px">' + trailing + "</span>";

    p.innerHTML = out;
  }

  function run() {
    var ps = document.querySelectorAll(".section-content p");
    for (var i = 0; i < ps.length; i++) {
      try { process(ps[i]); } catch (e) { /* leave paragraph untouched */ }
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
