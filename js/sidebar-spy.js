/* ============================================================
   TaxTami Lesson Sidebar — sticky header + family scroll-spy
   ------------------------------------------------------------
   Behaviour only — does NOT restyle the existing header block.
   • Pins the .dom-sidebar-header to the top of the sidebar's
     scrollable area, leaving its current spacing and borders
     untouched.
   • Updates the family list <p> to show ONLY the family of the
     module currently in view (Income Tax / VAT / CGT / Debt /
     TaRMS / Calculators / Customs).
   ============================================================ */
(function () {
    'use strict';

    var DEFAULT_FAMILIES = 'Income Tax \u00b7 VAT \u00b7 CGT \u00b7 Debt \u00b7 TaRMS \u00b7 Calculators \u00b7 Customs';

    var FAMILY_MAP = [
        { test: /income\s*tax/i,        label: 'Income Tax' },
        { test: /value\s*added\s*tax/i, label: 'VAT' },
        { test: /\bvat\b/i,             label: 'VAT' },
        { test: /capital\s*gains/i,     label: 'CGT' },
        { test: /\bcgt\b/i,             label: 'CGT' },
        { test: /debt/i,                label: 'Debt' },
        { test: /tarms/i,               label: 'TaRMS' },
        { test: /calculator/i,          label: 'Calculators' },
        { test: /customs/i,             label: 'Customs' }
    ];

    function injectStyles() {
        if (document.getElementById('tt-sidebar-spy-styles')) return;
        // The sidebar has padding-top: 18px which sits INSIDE the scroll
        // viewport. Sticky top:0 lands on the padding edge, leaving a
        // gap where lesson rows leak through above the header. Re-home
        // that 18px from the sidebar onto the header padding-top so the
        // header covers the sidebar all the way to its rounded top edge.
        var css = ''
            + '.dom-sidebar { padding-top: 0 !important; }'
            + '.dom-sidebar-header {'
            +   ' position: sticky;'
            +   ' top: 0;'
            +   ' z-index: 5;'
            +   ' background: #ffffff;'
            +   ' padding-top: 22px !important;'
            + '}'
            + '.dom-sidebar-module {'
            +   ' top: var(--tt-spy-h, 0px) !important;'
            +   ' z-index: 3;'
            + '}'
            + '.dom-sidebar-submodule {'
            +   ' position: sticky;'
            +   ' top: calc(var(--tt-spy-h, 0px) + 30px);'
            +   ' z-index: 2;'
            +   ' background: #f0f7f3;'
            + '}';
        var style = document.createElement('style');
        style.id = 'tt-sidebar-spy-styles';
        style.appendChild(document.createTextNode(css));
        document.head.appendChild(style);
    }

    function shortFamilyFromLabel(raw) {
        if (!raw) return '';
        var t = String(raw).trim();
        for (var i = 0; i < FAMILY_MAP.length; i++) {
            if (FAMILY_MAP[i].test.test(t)) return FAMILY_MAP[i].label;
        }
        return t;
    }

    function moduleLabel(moduleEl) {
        var clone = moduleEl.cloneNode(true);
        var num = clone.querySelector('.mod-num');
        if (num) num.remove();
        return clone.textContent.replace(/\s+/g, ' ').trim();
    }

    function setStickyOffset(sidebar, headerEl) {
        var h = headerEl.getBoundingClientRect().height;
        sidebar.style.setProperty('--tt-spy-h', Math.round(h) + 'px');
    }

    function initSpy() {
        var sidebar = document.querySelector('aside.dom-sidebar');
        if (!sidebar) return;
        var headerEl = sidebar.querySelector('.dom-sidebar-header');
        if (!headerEl) return;
        var headerP = headerEl.querySelector('p');
        if (!headerP) return;

        var modules = Array.prototype.slice.call(
            sidebar.querySelectorAll('.dom-sidebar-module')
        );
        if (!modules.length) return;

        if (!headerP.dataset.ttDefault) {
            headerP.dataset.ttDefault = headerP.textContent || DEFAULT_FAMILIES;
        }

        setStickyOffset(sidebar, headerEl);

        function update() {
            setStickyOffset(sidebar, headerEl);
            var headerRect = headerEl.getBoundingClientRect();
            var activeY = headerRect.bottom + 4;
            var current = null;
            for (var i = 0; i < modules.length; i++) {
                var r = modules[i].getBoundingClientRect();
                if (r.top <= activeY) current = modules[i];
                else break;
            }
            var label;
            if (!current) {
                label = headerP.dataset.ttDefault;
            } else {
                label = shortFamilyFromLabel(moduleLabel(current));
            }
            if (headerP.textContent !== label) {
                headerP.textContent = label;
            }
        }

        var rafId = 0;
        function onScroll() {
            if (rafId) return;
            rafId = window.requestAnimationFrame(function () {
                rafId = 0;
                update();
            });
        }

        sidebar.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        window.setTimeout(update, 80);
        window.setTimeout(update, 250);
        update();
    }

    function init() {
        injectStyles();
        initSpy();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
