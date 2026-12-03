/* ============================================================================
   TaxTami — on-demand loader for the Act section text
   ----------------------------------------------------------------------------
   The five Acts together are 1.8 MB. A lesson page cites two or three of them,
   and a reader may hover none of the citations at all, so loading any of it up
   front is a poor trade for an audience buying mobile data by the megabyte.

   This ships nothing until the first hover. js/legislation-viewer.js asks for
   an Act, the file arrives, and the panel re-renders with the full section —
   the summary card is what shows in the meantime, so nothing is ever blank.

   Sizes, for the record:
     income_tax_act 546 KB · vat_act 489 KB · customs_act 419 KB
     finance_act 162 KB · cgt_act 137 KB · mines_minerals_act 16 KB
     revenue_authority_act 15 KB · fiscal_appeal_court_act 9 KB
     vat_regulations 3 KB

   GENERATED list — _skill/scripts/split_legislation_sections.py keeps ACTS and
   VERSION in step with what is actually in js/leg/.
   ============================================================================ */
(function () {
  'use strict';

  var VERSION = '45';
  var ACTS = ['cgt_act',
              'constitution',
              'customs_act',
              'finance_act',
              'fiscal_appeal_court_act',
              'income_tax_act',
              'mines_minerals_act',
              'revenue_authority_act',
              'vat_act',
              'vat_regulations'];

  var state = {};        // act -> 'loading' | 'ready' | 'failed'
  var waiting = {};      // act -> [callbacks]

  /* Is there a file for this Act at all? The viewer asks before it decides
     whether to wait or fall straight through to the summary card. */
  window.ttLegHas = function (act) {
    return ACTS.indexOf(act) !== -1;
  };

  window.ttLegLoaded = function (act) {
    return state[act] === 'ready';
  };

  /* Fetch an Act once. Repeat calls while it is in flight queue up behind the
     same request rather than starting a second one. */
  window.ttLegLoad = function (act, done) {
    if (!window.ttLegHas(act)) { if (done) done(false); return; }
    if (state[act] === 'ready')  { if (done) done(true);  return; }
    if (state[act] === 'failed') { if (done) done(false); return; }

    if (done) (waiting[act] = waiting[act] || []).push(done);
    if (state[act] === 'loading') return;

    state[act] = 'loading';
    var s = document.createElement('script');
    s.src = 'js/leg/' + act + '.js?v=' + VERSION;
    s.async = true;
    s.onload = function () { settle(act, 'ready'); };
    s.onerror = function () {
      // A missing or blocked file must not leave the viewer waiting: mark it
      // failed so every later hover goes straight to the summary card.
      settle(act, 'failed');
    };
    document.head.appendChild(s);
  };

  function settle(act, how) {
    state[act] = how;
    var q = waiting[act] || [];
    waiting[act] = [];
    for (var i = 0; i < q.length; i++) {
      try { q[i](how === 'ready'); } catch (e) { /* one bad callback must not stop the rest */ }
    }
  }

  /* Warm the Act a page cites most, once the page is idle and only on a
     connection that looks willing. Makes the first hover instant without
     costing anything on a slow or metered link. */
  function prefetch() {
    var c = navigator.connection;
    if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return;

    var counts = {};
    var refs = document.querySelectorAll('.leg-ref[data-act]');
    var MAP = { VAT: 'vat_act', ITA: 'income_tax_act', CGT: 'cgt_act',
                FA: 'finance_act', CUST: 'customs_act', VATREG: 'vat_regulations',
                RAA: 'revenue_authority_act', MMA: 'mines_minerals_act',
                TFA: 'fiscal_appeal_court_act' };
    for (var i = 0; i < refs.length; i++) {
      var k = MAP[refs[i].getAttribute('data-act')];
      if (k) counts[k] = (counts[k] || 0) + 1;
    }
    var best = null;
    for (var a in counts) if (!best || counts[a] > counts[best]) best = a;
    if (best) window.ttLegLoad(best);
  }

  if (window.requestIdleCallback) {
    window.requestIdleCallback(prefetch, { timeout: 4000 });
  } else {
    window.addEventListener('load', function () { setTimeout(prefetch, 1500); });
  }
})();
