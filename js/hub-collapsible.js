/* ============================================================
   TaxTami Hub & Sub-Course Menu Pages
   Collapsible sections + Card CTAs + Bookmarks + Filters
   ============================================================ */
(function () {
    'use strict';

    var BANNER_SELECTOR =
        '.hub-module-header,' +
        '.tarms-module-header,' +
        '.domestic-module-header,' +
        '.customs-module-header,' +
        '.calc-module-header';

    var BOOKMARKS_KEY = 'tt-bookmarks';   // shared with search modal

    function init() {
        wireModuleBanners();
        openHashSection();
        wireFlatSecTitle();
        wireCardCtas();
        wireBookmarks();
        wireFilters();
        refreshAllCounts();
    }

    // ---------------- ARRIVING ON AN ANCHOR ----------------
    // The Domestic dropdown links straight to a course section, e.g.
    // domestictaxesmenu.html#course-mining. Sections ship collapsed, so
    // without this the visitor lands on a closed banner and sees nothing —
    // which reads as a broken link rather than a collapsed panel.
    function openHashSection() {
        function open() {
            var id = (window.location.hash || '').replace('#', '');
            if (!id) return;
            var target = document.getElementById(id);
            if (!target) return;
            var section = target.classList.contains('tt-feat-section')
                ? target
                : (target.closest && target.closest('section.tt-feat-section'));
            if (!section) return;
            section.classList.remove('is-collapsed');
            var header = section.querySelector(BANNER_SELECTOR);
            if (header) header.setAttribute('aria-expanded', 'true');
            // the header is sticky on this hub, so scroll after the expand has
            // been laid out or the section lands underneath it
            window.requestAnimationFrame(function () {
                section.scrollIntoView({ block: 'start', behavior: 'smooth' });
            });
        }
        open();
        window.addEventListener('hashchange', open);
    }

    // ---------------- COLLAPSE: module banners ----------------
    function wireModuleBanners() {
        var headers = document.querySelectorAll(BANNER_SELECTOR);
        if (!headers.length) return;
        headers.forEach(function (header) {
            var innerLink = header.querySelector('a.module-link');
            if (innerLink) {
                innerLink.addEventListener('click', function (ev) { ev.stopPropagation(); });
            }
            header.setAttribute('role', 'button');
            header.setAttribute('tabindex', '0');
            (function () {
                var sec = header.closest('section.tt-feat-section') || header.closest('section');
                var startCollapsed = sec && sec.classList.contains('is-collapsed');
                header.setAttribute('aria-expanded', String(!startCollapsed));
            })();
            function toggle() {
                var section = header.closest('section.tt-feat-section') || header.closest('section');
                if (!section) return;
                var nowCollapsed = section.classList.toggle('is-collapsed');
                header.setAttribute('aria-expanded', String(!nowCollapsed));
            }
            header.addEventListener('click', toggle);
            header.addEventListener('keydown', function (ev) {
                var k = ev.key;
                if (k === 'Enter' || k === ' ' || ev.keyCode === 13 || ev.keyCode === 32) {
                    ev.preventDefault();
                    toggle();
                }
            });
        });
    }

    // ---------------- COLLAPSE: flat sec-title ----------------
    function wireFlatSecTitle() {
        var titles = document.querySelectorAll('.tt-feat-section .sec-title');
        titles.forEach(function (title) {
            var next = title.nextElementSibling;
            if (!next || !next.classList.contains('tt-feat-grid')) return;
            title.classList.add('tt-flat-collapsible');
            title.setAttribute('role', 'button');
            title.setAttribute('tabindex', '0');
            title.setAttribute('aria-expanded', 'true');
            function toggle() {
                var section = title.closest('.tt-feat-section');
                if (!section) return;
                var nowCollapsed = section.classList.toggle('is-collapsed');
                title.setAttribute('aria-expanded', String(!nowCollapsed));
            }
            title.addEventListener('click', toggle);
            title.addEventListener('keydown', function (ev) {
                var k = ev.key;
                if (k === 'Enter' || k === ' ' || ev.keyCode === 13 || ev.keyCode === 32) {
                    ev.preventDefault();
                    toggle();
                }
            });
        });
    }

    // ---------------- CTA + NEXT navigation ----------------
    function wireCardCtas() {
        document.querySelectorAll('.tt-feat-cta, .tt-feat-next').forEach(function (cta) {
            function go(ev) {
                ev.stopPropagation();
                ev.preventDefault();
                var href = cta.getAttribute('data-href');
                if (href) window.location.href = href;
            }
            cta.addEventListener('click', go);
            cta.addEventListener('keydown', function (ev) {
                var k = ev.key;
                if (k === 'Enter' || k === ' ' || ev.keyCode === 13 || ev.keyCode === 32) {
                    go(ev);
                }
            });
        });
    }

    // ---------------- BOOKMARKS ----------------
    function readBookmarks() {
        try {
            var raw = localStorage.getItem(BOOKMARKS_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (e) { return []; }
    }
    function writeBookmarks(list) {
        try { localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(list)); } catch (e) {}
    }
    function isBookmarked(url, list) {
        list = list || readBookmarks();
        return list.some(function (b) { return b.url === url; });
    }
    function toggleBookmark(url, title) {
        var list = readBookmarks();
        var idx = list.findIndex(function (b) { return b.url === url; });
        if (idx >= 0) list.splice(idx, 1);
        else { list.unshift({ url: url, title: title, ts: Date.now() }); }
        writeBookmarks(list);
        return idx < 0;
    }

    function wireBookmarks() {
        var btns = document.querySelectorAll('.tt-feat-bookmark');
        var bookmarks = readBookmarks();
        // Initial state
        btns.forEach(function (btn) {
            var url = btn.getAttribute('data-bookmark-url');
            if (isBookmarked(url, bookmarks)) {
                btn.classList.add('is-bookmarked');
                btn.innerHTML = '★';
                btn.setAttribute('aria-pressed', 'true');
            } else {
                btn.innerHTML = '☆';
                btn.setAttribute('aria-pressed', 'false');
            }
        });
        // Click handler
        btns.forEach(function (btn) {
            btn.addEventListener('click', function (ev) {
                ev.stopPropagation();
                ev.preventDefault();
                var url = btn.getAttribute('data-bookmark-url');
                var title = btn.getAttribute('data-bookmark-title') || url;
                var nowOn = toggleBookmark(url, title);
                btn.classList.toggle('is-bookmarked', nowOn);
                btn.innerHTML = nowOn ? '★' : '☆';
                btn.setAttribute('aria-pressed', String(nowOn));
                refreshAllCounts();
                // Re-apply current filter so a newly bookmarked card stays visible
                // when 'bookmarked' filter is active and toggled off becomes invisible.
                var activeChip = document.querySelector('.tt-hub-filter-chip.is-active');
                if (activeChip) applyFilter(activeChip.getAttribute('data-filter'));
            });
        });
    }

    // ---------------- FILTERS ----------------
    function applyFilter(filterKey) {
        var cards = document.querySelectorAll('.tt-feat-card');
        var bookmarks = readBookmarks();
        cards.forEach(function (card) {
            var keep = true;
            var url = card.getAttribute('href');
            if (filterKey === 'bookmarked') {
                keep = isBookmarked(url, bookmarks);
            } else if (filterKey === 'quick') {
                var t = parseInt((card.querySelector('.tt-feat-meta-time') || {}).textContent || '0', 10);
                keep = t > 0 && t < 30;
            } else if (filterKey === 'long') {
                var t2 = parseInt((card.querySelector('.tt-feat-meta-time') || {}).textContent || '0', 10);
                keep = t2 >= 60;
            } else if (filterKey === 'easier' || filterKey === 'moderate' || filterKey === 'harder') {
                // all-lessons.html: derived from each lesson's own practice questions
                // (_skill/scripts/apply_tile_meta.py). The three keys below are the older
                // hand-set labels still used on the course menu pages.
                keep = !!card.querySelector('.tt-feat-meta-diff-' + filterKey);
            } else if (filterKey === 'beginner') {
                keep = !!card.querySelector('.tt-feat-meta-diff-beginner');
            } else if (filterKey === 'intermediate') {
                keep = !!card.querySelector('.tt-feat-meta-diff-intermediate');
            } else if (filterKey === 'advanced') {
                keep = !!card.querySelector('.tt-feat-meta-diff-advanced');
            } else {
                keep = true; // 'all'
            }
            card.classList.toggle('is-filtered', !keep);
        });
    }
    function wireFilters() {
        var chips = document.querySelectorAll('.tt-hub-filter-chip');
        chips.forEach(function (chip) {
            chip.addEventListener('click', function () {
                chips.forEach(function (c) { c.classList.remove('is-active'); });
                chip.classList.add('is-active');
                applyFilter(chip.getAttribute('data-filter'));
            });
        });
    }

    // ---------------- COUNTS (page-level + per-module) ----------------
    function refreshAllCounts() {
        var bookmarks = readBookmarks();
        var allCards = document.querySelectorAll('.tt-feat-card');
        var bookmarkedCards = 0;
        allCards.forEach(function (card) {
            var url = card.getAttribute('href');
            if (isBookmarked(url, bookmarks)) bookmarkedCards += 1;
        });

        // Page-level chip counts
        var allCount = document.querySelector('[data-count-all]');
        if (allCount) allCount.textContent = allCards.length;
        var bmCount = document.querySelector('[data-count-bookmarked]');
        if (bmCount) bmCount.textContent = bookmarkedCards;

        // Per-module bookmark counts
        document.querySelectorAll('.tt-feat-section').forEach(function (sec) {
            var badge = sec.querySelector('[data-module-bookmark-count]');
            if (!badge) return;
            var cards = sec.querySelectorAll('.tt-feat-card');
            var c = 0;
            cards.forEach(function (card) {
                var url = card.getAttribute('href');
                if (isBookmarked(url, bookmarks)) c += 1;
            });
            badge.innerHTML = '★ ' + c;
            badge.classList.toggle('is-empty', c === 0);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
