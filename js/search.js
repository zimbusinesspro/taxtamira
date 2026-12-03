/* ============================================================
   TaxTami Search v4 — full-featured client-side search.

   Features:
   • Floating green button + ⌘K / Ctrl+K / "/" shortcuts
   • Modal overlay with categorised results
   • Type-ahead autocomplete suggestions
   • Statute-reference instant-jump card
   • Calculator-aware routing card (with optional pre-fill)
   • Fuzzy "Did you mean" via Levenshtein
   • Voice search (Web Speech API)
   • Reading-time + difficulty quick filters
   • Multi-language synonyms (English + Shona + Ndebele)
   • Recent searches in localStorage
   • Bookmarks / reading list (star to pin, persisted)
   • Random lesson "Surprise me"
   • Trending queries (most-searched in the last 30 days)
   • AI-style synthesised answer card (top excerpt)
   • Hover snippet preview
   • Shareable search URL via #tt-search=query
   ============================================================ */
(function () {
    'use strict';

    var INDEX_URL = 'search-index.json';
    var INDEX_JS_URL = 'search-index.js';
    var indexPromise = null;
    var RECENT_KEY = 'tt-recent-searches';
    var BOOKMARKS_KEY = 'tt-bookmarks';
    var TRENDS_KEY = 'tt-trends';
    var RECENT_MAX = 5;
    var BOOKMARK_MAX = 50;

    var FAMILY_LABELS = {
        itc: 'Income Tax', vat: 'VAT', cgt: 'Capital Gains Tax',
        debt: 'Debt Mgmt', tarms: 'TaRMS', customs: 'Customs', misc: 'Site',
        fiscalisation: 'Fiscalisation',
        tp: 'Transfer Pricing', inttax: 'International Tax', wht: 'Withholding Taxes',
        taxfs: 'Tax in Financial Statements', mining: 'Mining Taxation', dispute: 'Audits & Disputes'
    };
    var TYPE_LABELS = {
        lesson: 'Lesson', calculator: 'Calculator',
        notice: 'Public Notice', 'deep-dive': 'Deep Dive', hub: 'Course Menu'
    };

    var ALIASES = {
        'ita':'income tax act','vata':'vat act value added tax','cgta':'capital gains tax act',
        'fa':'finance act','cgt':'capital gains tax','paye':'pay as you earn employment',
        'fbt':'fringe benefits tax','imtt':'intermediated money transfer',
        'tarms':'tax revenue management self service portal','ssp':'self service portal tarms',
        'fdms':'fiscalisation data management','aeo':'authorised economic operator',
        'pca':'post clearance audit','ipr':'inward processing rebate','rib':'removal in bond',
        'rit':'removal in transit','tfa':'trade facilitation agreement','rkc':'revised kyoto convention',
        'mea':'multilateral environmental agreement','sez':'special economic zone',
        'asycuda':'asycuda world automated customs','zimra':'zimbabwe revenue authority',
        'mutero':'tax','mutongi':'commissioner','muripi':'taxpayer','mubhadharo':'payment',
        'kutenga':'buy purchase','kutengesa':'sell sale disposal','mhindu':'penalty fine',
        'imari':'money cash','mhuri':'family household','bhanga':'bank',
        'mukweremba':'director','chibvumirano':'agreement contract','intengo':'price value',
        'umuntu':'person individual','umsebenzi':'work employment','intela':'tax',
        'umlandu':'liability obligation','ihofisi':'office'
    };

    var CALCULATOR_KEYS = {
        'paye':'calculator-paye.html','bonus':'calculator-bonus.html',
        'cgt':'calculator-cgt.html','capital gains':'calculator-cgt.html',
        'vat':'calculator-vat7.html','fbt':'calculator-fbt.html','fringe':'calculator-fbt.html',
        'imtt':'calculator-imtt.html','corporate':'calculator-corporate.html','qpd':'calculator-corporate.html',
        'mining royalty':'calculator-mining-royalties.html','royalty':'calculator-mining-royalties.html',
        'excise':'calculator-excise.html','customs duty':'calculator-customs-duty.html',
        'dividend':'calculator-dividend-resident.html','estate duty':'calculator-estate-duty.html',
        'stamp duty':'calculator-stamp-duty.html','penalty':'calculator-penalty.html',
        'refund':'calculator-refund.html','fx':'calculator-fx.html','forex':'calculator-fx.html',
        'itf1':'calculator-itf1.html','itf12c':'calculator-itf1.html',
        'wht':'calculator-wht-tenders.html','withholding':'calculator-wht-tenders.html',
        'presumptive':'calculator-presumptive.html','apportionment':'calculator-vat-apportionment.html'
    };

    var state = {
        query: '', filter: 'all', quickFilter: '',
        results: [], activeIndex: -1, entries: []
    };

    function loadIndex() {
        if (indexPromise) return indexPromise;
        // If a preloader or earlier injection already populated the global, use it.
        if (window.TT_SEARCH_INDEX && window.TT_SEARCH_INDEX.entries) {
            state.entries = window.TT_SEARCH_INDEX.entries;
            indexPromise = Promise.resolve(state.entries);
            return indexPromise;
        }
        // Strategy 1 (file:// safe): inject <script src="search-index.js"> which
        // sets window.TT_SEARCH_INDEX. Strategy 2: fetch JSON (works on http(s)).
        indexPromise = new Promise(function (resolve) {
            var done = false;
            function finish(entries) {
                if (done) return; done = true;
                state.entries = entries || [];
                resolve(state.entries);
            }
            var s = document.createElement('script');
            s.src = INDEX_JS_URL;
            s.async = true;
            s.onload = function () {
                if (window.TT_SEARCH_INDEX && window.TT_SEARCH_INDEX.entries) {
                    finish(window.TT_SEARCH_INDEX.entries);
                } else {
                    finish([]);
                }
            };
            s.onerror = function () {
                // Fallback to fetch (works on local dev server / http(s))
                try {
                    fetch(INDEX_URL, { cache: 'default' })
                        .then(function (r) { return r.json(); })
                        .then(function (data) { finish((data && data.entries) || []); })
                        .catch(function () { finish([]); });
                } catch (e) { finish([]); }
            };
            (document.head || document.documentElement).appendChild(s);
        });
        return indexPromise;
    }

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
            .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
    }
    function normalize(s) {
        return String(s || '').toLowerCase().replace(/[^a-z0-9() ]+/g,' ').replace(/\s+/g,' ').trim();
    }
    function expandQuery(q) {
        var tokens = normalize(q).split(' ').filter(Boolean);
        var expanded = tokens.slice();
        tokens.forEach(function (t) { if (ALIASES[t]) expanded.push.apply(expanded, ALIASES[t].split(' ')); });
        return expanded;
    }

    function lsGet(key, fallback) {
        try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
        catch (e) { return fallback; }
    }
    function lsSet(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
    }
    function lsRemove(key) {
        try { localStorage.removeItem(key); } catch (e) {}
    }

    function getRecent() { return lsGet(RECENT_KEY, []); }
    function saveRecent(query) {
        if (!query || query.length < 2) return;
        var list = getRecent().filter(function (q) { return q.toLowerCase() !== query.toLowerCase(); });
        list.unshift(query);
        if (list.length > RECENT_MAX) list = list.slice(0, RECENT_MAX);
        lsSet(RECENT_KEY, list);
        var trends = lsGet(TRENDS_KEY, {});
        var key = query.toLowerCase();
        if (!trends[key]) trends[key] = { count: 0, last: 0 };
        trends[key].count += 1;
        trends[key].last = Date.now();
        var cutoff = Date.now() - 30 * 24 * 3600 * 1000;
        Object.keys(trends).forEach(function (k) { if (trends[k].last < cutoff) delete trends[k]; });
        lsSet(TRENDS_KEY, trends);
    }
    function clearRecent() { lsRemove(RECENT_KEY); }

    function getTrending(limit) {
        var trends = lsGet(TRENDS_KEY, {});
        var list = Object.keys(trends).map(function (k) {
            return { query: k, count: trends[k].count };
        });
        list.sort(function (a, b) { return b.count - a.count; });
        return list.slice(0, limit || 5);
    }

    function getBookmarks() { return lsGet(BOOKMARKS_KEY, []); }
    function isBookmarked(url) {
        return getBookmarks().some(function (b) { return b.url === url; });
    }
    function toggleBookmark(url, title) {
        var list = getBookmarks();
        var idx = list.findIndex(function (b) { return b.url === url; });
        if (idx >= 0) {
            list.splice(idx, 1);
        } else {
            list.unshift({ url: url, title: title, ts: Date.now() });
            if (list.length > BOOKMARK_MAX) list = list.slice(0, BOOKMARK_MAX);
        }
        lsSet(BOOKMARKS_KEY, list);
        return idx < 0;
    }

    function levenshtein(a, b) {
        if (a === b) return 0;
        if (!a.length) return b.length;
        if (!b.length) return a.length;
        var prev = new Array(b.length + 1);
        for (var i = 0; i <= b.length; i++) prev[i] = i;
        for (var i2 = 1; i2 <= a.length; i2++) {
            var cur = [i2];
            for (var j = 1; j <= b.length; j++) {
                var cost = a.charCodeAt(i2-1) === b.charCodeAt(j-1) ? 0 : 1;
                cur[j] = Math.min(cur[j-1]+1, prev[j]+1, prev[j-1]+cost);
            }
            prev = cur;
        }
        return prev[b.length];
    }
    function fuzzyCorrect(query, entries) {
        var terms = {};
        entries.forEach(function (e) {
            (e.title || '').toLowerCase().split(/[^a-z0-9]+/).forEach(function (t) {
                if (t && t.length >= 4) terms[t] = (terms[t] || 0) + 1;
            });
            (e.keywords || []).forEach(function (k) {
                String(k).toLowerCase().split(/[^a-z0-9]+/).forEach(function (t) {
                    if (t && t.length >= 4) terms[t] = (terms[t] || 0) + 1;
                });
            });
        });
        var tokens = normalize(query).split(' ').filter(function (t) { return t.length >= 4; });
        var changed = false;
        var corrected = tokens.map(function (t) {
            if (terms[t]) return t;
            var best = null, bestDist = 3;
            for (var k in terms) {
                if (Math.abs(k.length - t.length) > 2) continue;
                var d = levenshtein(t, k);
                if (d < bestDist) { best = k; bestDist = d; }
            }
            if (best && bestDist <= 2 && best !== t) { changed = true; return best; }
            return t;
        });
        return changed ? corrected.join(' ') : null;
    }

    function scoreEntry(entry, queryTokens, fullQuery) {
        if (!queryTokens.length) return 0;
        var title = normalize(entry.title);
        var excerpt = normalize(entry.excerpt || '');
        var lessonNo = normalize(entry.lesson_no || '');
        var body = normalize(entry.body || '');
        var keywords = (entry.keywords || []).map(normalize);
        var sections = (entry.sections || []).map(function (s) { return normalize(s.label); });
        var score = 0, matched = 0;
        if (title.indexOf(fullQuery) >= 0) score += 30;
        if (keywords.some(function (k) { return k.indexOf(fullQuery) >= 0; })) score += 20;
        if (sections.some(function (s) { return s.indexOf(fullQuery) >= 0; })) score += 15;
        queryTokens.forEach(function (t) {
            if (!t) return;
            var found = false;
            if (title.indexOf(t) >= 0) { score += 10; found = true; }
            if (lessonNo.indexOf(t) >= 0) { score += 8; found = true; }
            if (keywords.some(function (k) { return k.indexOf(t) >= 0; })) { score += 7; found = true; }
            if (sections.some(function (s) { return s.indexOf(t) >= 0; })) { score += 5; found = true; }
            if (excerpt.indexOf(t) >= 0) { score += 4; found = true; }
            if (body.indexOf(t) >= 0) { score += 1; found = true; }
            if (found) matched += 1;
        });
        if (matched === 0) return 0;
        if (matched === queryTokens.length) score += 8;
        if (entry.type === 'lesson') score += 1;
        return score;
    }
    function findSectionAnchor(entry, queryTokens) {
        if (!entry.sections || !entry.sections.length) return '';
        var best = null, bestScore = 0;
        entry.sections.forEach(function (s) {
            var lab = normalize(s.label);
            var sc = 0;
            queryTokens.forEach(function (t) { if (t && lab.indexOf(t) >= 0) sc += 1; });
            if (sc > bestScore) { bestScore = sc; best = s; }
        });
        return best && bestScore > 0 ? ('#' + best.id) : '';
    }
    function highlight(text, tokens) {
        if (!text) return '';
        var s = esc(text);
        tokens.forEach(function (t) {
            if (!t || t.length < 2) return;
            var pat = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            s = s.replace(new RegExp('(' + pat + ')', 'gi'), '<mark>$1</mark>');
        });
        return s;
    }
    function search(entries, query) {
        if (!query || query.length < 2) return [];
        var tokens = expandQuery(query);
        var full = normalize(query);
        var scored = [];
        for (var i = 0; i < entries.length; i++) {
            var sc = scoreEntry(entries[i], tokens, full);
            if (sc > 0) scored.push({ entry: entries[i], score: sc });
        }
        scored.sort(function (a, b) { return b.score - a.score; });
        return scored.slice(0, 50);
    }
    function filterByQuick(entry, qf) {
        if (!qf) return true;
        if (qf === 'short') return entry.reading_time && entry.reading_time <= 15;
        if (qf === 'medium-time') return entry.reading_time && entry.reading_time > 15 && entry.reading_time <= 35;
        if (qf === 'long') return entry.reading_time && entry.reading_time > 35;
        if (qf === 'beginner') return entry.difficulty === 'beginner';
        if (qf === 'intermediate-diff') return entry.difficulty === 'intermediate';
        if (qf === 'advanced') return entry.difficulty === 'advanced';
        return true;
    }
    function groupResults(results, filter, quickFilter) {
        var groups = { lesson:[], calculator:[], notice:[], 'deep-dive':[], hub:[] };
        results.forEach(function (r) {
            if (filter && filter !== 'all') {
                var map = { lessons:'lesson', calculators:'calculator', notices:'notice', 'deep-dives':'deep-dive', hubs:'hub' };
                if (map[filter] !== r.entry.type) return;
            }
            if (!filterByQuick(r.entry, quickFilter)) return;
            if (groups[r.entry.type]) groups[r.entry.type].push(r);
        });
        return groups;
    }

    function autocomplete(entries, query) {
        if (!query || query.length < 2) return [];
        var qn = normalize(query);
        var out = [], used = {};
        for (var i = 0; i < entries.length && out.length < 5; i++) {
            var t = normalize(entries[i].title || '');
            if (t.indexOf(qn) === 0) { out.push(entries[i]); used[entries[i].url] = true; }
        }
        if (out.length < 5) {
            for (var i2 = 0; i2 < entries.length && out.length < 5; i2++) {
                var t2 = normalize(entries[i2].title || '');
                if (t2.indexOf(qn) > 0 && !used[entries[i2].url]) {
                    out.push(entries[i2]); used[entries[i2].url] = true;
                }
            }
        }
        return out;
    }

    function detectStatuteRef(query) {
        var q = query.trim();
        var m = q.match(/^(?:s\.?|sec(?:tion)?)\s*(\d+[A-Z]?(?:\([A-Za-z0-9]+\))?(?:\([A-Za-z0-9]+\))?)$/i);
        if (m) return { type:'section', ref:'section ' + m[1] };
        m = q.match(/^(?:reg\.?|regulation)\s*(\d+(?:\(\d+\))?(?:\([a-z]\))?)$/i);
        if (m) return { type:'regulation', ref:'Regulation ' + m[1] };
        m = q.match(/^(?:s\.?i\.?|si)\s*(\d+[A-Z]?)\s*(?:\/|of|\s+of\s+)\s*(\d{4})$/i);
        if (m) return { type:'si', ref:'SI ' + m[1] + ' of ' + m[2] };
        m = q.match(/^(?:public notice|p\.?n\.?)\s+(?:no\.?\s*)?(\d+)(?:\s+of\s+(\d{4}))?$/i);
        if (m) return { type:'pn', ref:'Public Notice ' + m[1] + (m[2] ? ' of ' + m[2] : '') };
        return null;
    }
    function buildStatuteJumpCard(detected, entries) {
        var refLower = detected.ref.toLowerCase();
        var safe = refLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        var rx = new RegExp(safe, 'g');
        var best = null, bestScore = 0;
        entries.forEach(function (e) {
            var allText = ((e.title||'') + ' ' + (e.keywords||[]).join(' ') + ' ' + (e.body||'')).toLowerCase();
            var c = (allText.match(rx) || []).length;
            if (c > bestScore) { bestScore = c; best = e; }
        });
        if (!best) return '';
        var anchor = '';
        if (best.sections && detected.type === 'section') {
            var match = best.sections.find(function (s) { return s.label.toLowerCase().indexOf('legislative') >= 0; });
            if (match) anchor = '#' + match.id;
        }
        var url = best.url + anchor;
        var secLabel = '';
        if (anchor && best.sections) {
            var sec = best.sections.find(function(s){ return ('#'+s.id) === anchor; });
            if (sec) secLabel = ' &middot; ' + esc(sec.label);
        }
        return '<a class="tt-jump-card" href="' + esc(url) + '">' +
            '<div class="tt-jump-card-label">JUMP TO</div>' +
            '<div class="tt-jump-card-title">' + esc(detected.ref) + '</div>' +
            '<div class="tt-jump-card-meta">in <strong>' + esc(best.title) + '</strong>' + secLabel + '</div>' +
        '</a>';
    }

    function detectCalculator(query) {
        var qn = normalize(query);
        var numMatch = qn.match(/([0-9][0-9,. ]*)/);
        var amount = numMatch ? numMatch[1].trim() : '';
        var qNoNum = qn.replace(/[0-9][0-9,. ]*/g, '').trim();
        var sortedKeys = Object.keys(CALCULATOR_KEYS).sort(function (a, b) { return b.length - a.length; });
        for (var i = 0; i < sortedKeys.length; i++) {
            var key = sortedKeys[i];
            if (qNoNum.indexOf(key) >= 0) {
                var name = key.replace(/\b\w/g, function(c){ return c.toUpperCase(); }) + ' Calculator';
                return { url: CALCULATOR_KEYS[key], name: name, amount: amount };
            }
        }
        return null;
    }
    function buildCalcJumpCard(detected) {
        var url = detected.url;
        if (detected.amount) url += '#prefill=' + encodeURIComponent(detected.amount);
        return '<a class="tt-jump-card tt-jump-card-calc" href="' + esc(url) + '">' +
            '<div class="tt-jump-card-label">OPEN CALCULATOR</div>' +
            '<div class="tt-jump-card-title">' + esc(detected.name) + '</div>' +
            '<div class="tt-jump-card-meta">' +
                (detected.amount ? 'Pre-filled with <strong>' + esc(detected.amount) + '</strong>' : 'Click to open') +
            '</div>' +
        '</a>';
    }

    function buildAnswerCard(query, results) {
        if (results.length < 2) return '';
        var top = results.slice(0, 3).map(function (r) { return r.entry; });
        var pieces = top.map(function (e) {
            var ex = (e.excerpt || '').replace(/\s+/g, ' ').trim();
            return ex ? ex.slice(0, 200) + (ex.length > 200 ? '…' : '') : null;
        }).filter(Boolean);
        if (!pieces.length) return '';
        var titlesHtml = top.slice(0, 3).map(function (e) {
            return '<a href="' + esc(e.url) + '">' + esc(e.title) + '</a>';
        }).join(' &middot; ');
        return '<div class="tt-answer-card">' +
            '<div class="tt-answer-label"><span class="tt-answer-icon">★</span> Quick answer</div>' +
            '<div class="tt-answer-body">' + esc(pieces[0]) + '</div>' +
            '<div class="tt-answer-sources">Drawn from: ' + titlesHtml + '</div>' +
        '</div>';
    }

    function snippetAroundMatch(body, tokens, maxLen) {
        body = (body || '').replace(/\s+/g, ' ');
        if (!body) return '';
        var lowerBody = body.toLowerCase();
        var pos = -1;
        for (var i = 0; i < tokens.length; i++) {
            var p = lowerBody.indexOf(tokens[i]);
            if (p >= 0) { pos = p; break; }
        }
        if (pos < 0) return body.slice(0, maxLen) + (body.length > maxLen ? '…' : '');
        var start = Math.max(0, pos - Math.floor(maxLen / 3));
        var end = Math.min(body.length, start + maxLen);
        return (start > 0 ? '…' : '') + body.slice(start, end) + (end < body.length ? '…' : '');
    }

    function buildResultHTML(r, queryTokens) {
        var e = r.entry;
        var anchor = findSectionAnchor(e, queryTokens);
        var url = e.url + anchor;
        var typeLabel = TYPE_LABELS[e.type] || e.type;
        var familyLabel = FAMILY_LABELS[e.family] || '';
        var sectionLabel = '';
        if (anchor) {
            var sec = (e.sections || []).find(function (s) { return ('#' + s.id) === anchor; });
            if (sec) sectionLabel = ' &middot; ' + esc(sec.label);
        }
        var preview = snippetAroundMatch(e.body, queryTokens, 280);
        var bookmarked = isBookmarked(e.url);
        var star = '<button class="tt-bookmark-star' + (bookmarked ? ' is-bookmarked' : '') +
                   '" data-url="' + esc(e.url) + '" data-title="' + esc(e.title) +
                   '" type="button" aria-label="' + (bookmarked ? 'Remove bookmark' : 'Add bookmark') +
                   '" title="' + (bookmarked ? 'Bookmarked' : 'Bookmark this lesson') + '">' +
                   (bookmarked ? '★' : '☆') + '</button>';
        return '<div class="tt-search-result-wrap">' +
            star +
            '<a class="tt-search-result" href="' + esc(url) + '" data-preview="' + esc(preview) + '">' +
                '<div class="tt-search-result-title">' + highlight(e.title, queryTokens) + '</div>' +
                '<div class="tt-search-result-meta">' +
                    '<span class="tt-badge tt-badge-' + e.family + '">' + esc(familyLabel) + '</span>' +
                    '<span class="tt-badge tt-badge-type">' + esc(typeLabel) + '</span>' +
                    (e.lesson_no ? '<span>' + esc(e.lesson_no) + '</span>' : '') +
                    (sectionLabel ? '<span>' + sectionLabel + '</span>' : '') +
                '</div>' +
                (e.excerpt ? '<div class="tt-search-result-excerpt">' + highlight(e.excerpt, queryTokens) + '</div>' : '') +
            '</a>' +
        '</div>';
    }

    function buildAutocompleteHTML(suggestions, query) {
        if (!suggestions.length) return '';
        return '<div class="tt-autocomplete">' +
            '<div class="tt-autocomplete-label">Suggestions</div>' +
            suggestions.map(function (e) {
                return '<a class="tt-autocomplete-item" href="' + esc(e.url) + '">' +
                    '<span class="tt-autocomplete-icon">↗</span>' +
                    '<span>' + highlight(e.title, [normalize(query)]) + '</span>' +
                    '<span class="tt-autocomplete-type">' + esc(TYPE_LABELS[e.type] || e.type) + '</span>' +
                '</a>';
            }).join('') +
        '</div>';
    }

    function buildNoResultsHTML(query, didYouMean) {
        var dym = '';
        if (didYouMean) {
            dym = '<div class="tt-did-you-mean">Did you mean: <a href="#" data-query="' + esc(didYouMean) + '">' + esc(didYouMean) + '</a>?</div>';
        }
        return '<div class="tt-search-no-results">' + dym +
            '<strong>No results for "' + esc(query) + '"</strong>' +
            'Try a section number (e.g. <em>section 15(2)</em>), an Act name (e.g. <em>VAT Act</em>), or a topic like <em>gross income</em> or <em>ASYCUDA</em>.' +
        '</div>';
    }

    function buildEmptyHTML() {
        var recent = getRecent();
        var trending = getTrending(5);
        var bookmarks = getBookmarks().slice(0, 8);

        var html = '<div class="tt-search-empty">';
        html += '<p>Type to search lessons, calculators, public notices and deep-dive articles. Press <kbd>↑</kbd><kbd>↓</kbd> to navigate, <kbd>Enter</kbd> to open.</p>';
        html += '<div class="tt-empty-actions"><button class="tt-action-btn" data-action="random"><span>🎲</span> Surprise me — random lesson</button></div>';

        if (bookmarks.length) {
            html += '<h4>★ Your bookmarks <a href="#" class="tt-clear-link" data-action="clear-bookmarks">Clear all</a></h4>';
            html += '<ul class="tt-bookmark-list">';
            bookmarks.forEach(function (b) {
                html += '<li><a href="' + esc(b.url) + '"><span class="tt-star">★</span>' + esc(b.title) + '</a></li>';
            });
            html += '</ul>';
        }
        if (recent.length) {
            html += '<h4>Recent searches <a href="#" class="tt-clear-link" data-action="clear-recent">Clear</a></h4><ul>';
            recent.forEach(function (q) {
                html += '<li><a href="#" data-query="' + esc(q) + '">' + esc(q) + '</a></li>';
            });
            html += '</ul>';
        }
        if (trending.length) {
            html += '<h4>Trending this month</h4><ul>';
            trending.forEach(function (t) {
                html += '<li><a href="#" data-query="' + esc(t.query) + '">' + esc(t.query) +
                        ' <span class="tt-trend-count">×' + t.count + '</span></a></li>';
            });
            html += '</ul>';
        }
        html += '<h4>Popular topics</h4><ul>';
        ['gross income','section 15(2)','PAYE calculator','ASYCUDA','bonded warehouse','capital gains tax','Finance Act','public notice 2026'].forEach(function (q) {
            html += '<li><a href="#" data-query="' + esc(q) + '">' + esc(q) + '</a></li>';
        });
        html += '</ul>';
        html += '<h4>Or browse by course</h4><ul>';
        [['itcmenu.html','Income Tax'],['vatmenu.html','VAT'],['cgtmenu.html','CGT'],['debtmenu.html','Debt Management'],['tarmsmenu.html','TaRMS'],['customsmenu.html','Customs'],['calculators.html','Calculators']].forEach(function (p) {
            html += '<li><a href="' + p[0] + '">' + esc(p[1]) + '</a></li>';
        });
        html += '</ul></div>';
        return html;
    }

    function buildResultsHTML(query, results, filter, entries) {
        var queryTokens = expandQuery(query);
        var jumpHTML = '';
        var statute = detectStatuteRef(query);
        if (statute) {
            var card = buildStatuteJumpCard(statute, entries);
            if (card) jumpHTML += card;
        }
        var calc = detectCalculator(query);
        if (calc) jumpHTML += buildCalcJumpCard(calc);

        var ac = autocomplete(entries, query);
        var acHTML = buildAutocompleteHTML(ac, query);

        if (!results.length) {
            var dym = fuzzyCorrect(query, entries);
            return jumpHTML + acHTML + buildNoResultsHTML(query, dym);
        }

        var answerHTML = buildAnswerCard(query, results);
        var grouped = groupResults(results, filter, state.quickFilter);
        var html = jumpHTML + answerHTML + acHTML;
        ['lesson','calculator','notice','deep-dive','hub'].forEach(function (k) {
            var items = grouped[k];
            if (!items || !items.length) return;
            html += '<div class="tt-search-group">' +
                '<div class="tt-search-group-header">' + (TYPE_LABELS[k] || k) + 's' +
                ' <span style="color:#6b7670;font-weight:600;">(' + items.length + ')</span></div>';
            items.forEach(function (r) { html += buildResultHTML(r, queryTokens); });
            html += '</div>';
        });
        return html;
    }

    function ensureModal() {
        var existing = document.getElementById('tt-search-overlay');
        if (existing) return existing;
        var overlay = document.createElement('div');
        overlay.id = 'tt-search-overlay';
        overlay.className = 'tt-search-overlay';
        overlay.innerHTML =
            '<div class="tt-search-panel" role="dialog" aria-modal="true" aria-label="Search TaxTami">' +
                '<div class="tt-search-header">' +
                    '<span class="tt-search-icon"><i class="fa fa-search"></i></span>' +
                    '<input class="tt-search-input" type="search" placeholder="Search lessons, calculators, notices, deep-dives…" autocomplete="off" aria-label="Search TaxTami" />' +
                    '<button class="tt-search-mic" type="button" aria-label="Voice search" title="Voice search"><i class="fa fa-microphone" aria-hidden="true"></i></button>' +
                    '<button class="tt-search-close" type="button" aria-label="Close">Esc</button>' +
                '</div>' +
                '<div class="tt-search-filters">' +
                    '<button class="tt-search-chip is-active" data-filter="all">All</button>' +
                    '<button class="tt-search-chip" data-filter="lessons">Lessons</button>' +
                    '<button class="tt-search-chip" data-filter="calculators">Calculators</button>' +
                    '<button class="tt-search-chip" data-filter="notices">Public Notices</button>' +
                    '<button class="tt-search-chip" data-filter="deep-dives">Deep Dives</button>' +
                    '<button class="tt-search-chip" data-filter="hubs">Course Menus</button>' +
                    '<span class="tt-chip-divider"></span>' +
                    '<button class="tt-search-chip tt-chip-quick" data-filter-quick="short">&lt;15 min</button>' +
                    '<button class="tt-search-chip tt-chip-quick" data-filter-quick="medium-time">15&ndash;35 min</button>' +
                    '<button class="tt-search-chip tt-chip-quick" data-filter-quick="long">35+ min</button>' +
                    '<button class="tt-search-chip tt-chip-quick" data-filter-quick="beginner">Beginner</button>' +
                    '<button class="tt-search-chip tt-chip-quick" data-filter-quick="intermediate-diff">Intermediate</button>' +
                    '<button class="tt-search-chip tt-chip-quick" data-filter-quick="advanced">Advanced</button>' +
                '</div>' +
                '<div class="tt-search-body" id="tt-search-body"></div>' +
                '<div class="tt-search-footer">' +
                    '<span><kbd>↑</kbd><kbd>↓</kbd> navigate &middot; <kbd>Enter</kbd> open &middot; <kbd>Esc</kbd> close &middot; <kbd>⌘</kbd><kbd>K</kbd> toggle</span>' +
                    '<span>Powered by TaxTami</span>' +
                '</div>' +
            '</div>' +
            '<div id="tt-result-preview" class="tt-result-preview" aria-hidden="true"></div>';
        document.body.appendChild(overlay);
        attachModalHandlers(overlay);
        return overlay;
    }

    function renderBody() {
        var body = document.getElementById('tt-search-body');
        if (!body) return;
        if (!state.query) {
            body.innerHTML = buildEmptyHTML();
        } else {
            body.innerHTML = buildResultsHTML(state.query, state.results, state.filter, state.entries);
        }
        state.activeIndex = -1;
    }

    function showPreview(target, text) {
        var pv = document.getElementById('tt-result-preview');
        if (!pv) return;
        pv.innerHTML = '<div class="tt-result-preview-inner">' + esc(text) + '</div>';
        var rect = target.getBoundingClientRect();
        var pvWidth = 360;
        var left = rect.right + 12;
        if (left + pvWidth > window.innerWidth - 12) left = rect.left - pvWidth - 12;
        pv.style.left = Math.max(12, left) + 'px';
        pv.style.top = Math.max(12, rect.top) + 'px';
        pv.classList.add('is-visible');
    }
    function hidePreview() {
        var pv = document.getElementById('tt-result-preview');
        if (pv) pv.classList.remove('is-visible');
    }

    var debounceTimer = null;
    function performSearch() {
        loadIndex().then(function (entries) {
            state.entries = entries;
            state.results = search(entries, state.query);
            renderBody();
        });
    }
    function debouncedSearch() {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(performSearch, 80);
    }
    var saveTimer = null;
    function deferredSaveRecent() {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(function () {
            if (state.query && state.results.length > 0) saveRecent(state.query);
        }, 1500);
    }

    function setActive(i) {
        var nodes = document.querySelectorAll('.tt-search-result');
        if (!nodes.length) return;
        if (i < 0) i = nodes.length - 1;
        if (i >= nodes.length) i = 0;
        nodes.forEach(function (n, idx) {
            n.classList.toggle('is-active', idx === i);
            if (idx === i) {
                n.scrollIntoView({ block: 'nearest' });
                var preview = n.getAttribute('data-preview');
                if (preview) showPreview(n, preview);
            }
        });
        state.activeIndex = i;
    }

    function openSearch() {
        var overlay = ensureModal();
        overlay.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        var input = overlay.querySelector('.tt-search-input');
        if (input) { input.focus(); input.select(); }
        renderBody();
        try {
            var hash = '#tt-search' + (state.query ? '=' + encodeURIComponent(state.query) : '');
            if (window.location.hash !== hash) {
                history.replaceState(null, '', window.location.pathname + window.location.search + hash);
            }
        } catch (e) {}
    }
    function closeSearch() {
        var overlay = document.getElementById('tt-search-overlay');
        if (!overlay) return;
        overlay.classList.remove('is-open');
        document.body.style.overflow = '';
        hidePreview();
        try {
            if (String(window.location.hash || '').indexOf('#tt-search') === 0) {
                history.replaceState(null, '', window.location.pathname + window.location.search);
            }
        } catch (e) {}
    }
    function toggleSearch() {
        var overlay = document.getElementById('tt-search-overlay');
        if (overlay && overlay.classList.contains('is-open')) closeSearch();
        else openSearch();
    }

    function attachModalHandlers(overlay) {
        var input = overlay.querySelector('.tt-search-input');
        var closeBtn = overlay.querySelector('.tt-search-close');
        var body = overlay.querySelector('#tt-search-body');

        if (input) {
            input.addEventListener('input', function () {
                state.query = input.value.trim();
                debouncedSearch();
                deferredSaveRecent();
                try {
                    var hash = state.query ? '#tt-search=' + encodeURIComponent(state.query) : '#tt-search';
                    history.replaceState(null, '', window.location.pathname + window.location.search + hash);
                } catch (e) {}
            });
            input.addEventListener('keydown', function (ev) {
                if (ev.key === 'Escape') { closeSearch(); return; }
                var nodes = document.querySelectorAll('.tt-search-result');
                if (ev.key === 'ArrowDown') { ev.preventDefault(); if (nodes.length) setActive(state.activeIndex + 1); }
                else if (ev.key === 'ArrowUp') { ev.preventDefault(); if (nodes.length) setActive(state.activeIndex - 1); }
                else if (ev.key === 'Enter') {
                    ev.preventDefault();
                    if (!nodes.length) return;
                    var active = overlay.querySelector('.tt-search-result.is-active') || nodes[0];
                    if (active) {
                        saveRecent(state.query);
                        window.location.href = active.getAttribute('href');
                    }
                }
            });
        }
        if (closeBtn) closeBtn.addEventListener('click', closeSearch);
        overlay.addEventListener('click', function (ev) {
            if (ev.target === overlay) closeSearch();
        });
        overlay.querySelectorAll('.tt-search-chip').forEach(function (chip) {
            chip.addEventListener('click', function () {
                if (chip.classList.contains('tt-chip-quick')) {
                    var qf = chip.getAttribute('data-filter-quick');
                    if (state.quickFilter === qf) {
                        state.quickFilter = '';
                        chip.classList.remove('is-active');
                    } else {
                        overlay.querySelectorAll('.tt-chip-quick').forEach(function (c) { c.classList.remove('is-active'); });
                        chip.classList.add('is-active');
                        state.quickFilter = qf;
                    }
                } else {
                    overlay.querySelectorAll('.tt-search-chip:not(.tt-chip-quick)').forEach(function (c) { c.classList.remove('is-active'); });
                    chip.classList.add('is-active');
                    state.filter = chip.getAttribute('data-filter');
                }
                renderBody();
            });
        });
        if (body) {
            body.addEventListener('click', function (ev) {
                var t = ev.target;
                var star = t.closest && t.closest('.tt-bookmark-star');
                if (star) {
                    ev.preventDefault(); ev.stopPropagation();
                    var url = star.getAttribute('data-url');
                    var title = star.getAttribute('data-title');
                    var added = toggleBookmark(url, title);
                    star.classList.toggle('is-bookmarked', added);
                    star.textContent = added ? '★' : '☆';
                    star.setAttribute('title', added ? 'Bookmarked' : 'Bookmark this lesson');
                    return;
                }
                var qLink = t.closest && t.closest('[data-query]');
                if (qLink) {
                    ev.preventDefault();
                    if (input) {
                        input.value = qLink.getAttribute('data-query');
                        state.query = input.value;
                        input.focus();
                        performSearch();
                    }
                    return;
                }
                var act = t.closest && t.closest('[data-action]');
                if (act) {
                    ev.preventDefault();
                    var action = act.getAttribute('data-action');
                    if (action === 'random') {
                        var lessons = state.entries.filter(function (e) { return e.type === 'lesson'; });
                        if (lessons.length) window.location.href = lessons[Math.floor(Math.random() * lessons.length)].url;
                    } else if (action === 'clear-recent') {
                        clearRecent(); renderBody();
                    } else if (action === 'clear-bookmarks') {
                        lsRemove(BOOKMARKS_KEY); renderBody();
                    }
                    return;
                }
                var resultLink = t.closest && t.closest('.tt-search-result');
                if (resultLink && state.query) saveRecent(state.query);
            });
            body.addEventListener('mouseover', function (ev) {
                var r = ev.target.closest && ev.target.closest('.tt-search-result');
                if (r) {
                    var preview = r.getAttribute('data-preview');
                    if (preview) showPreview(r, preview);
                }
            });
            body.addEventListener('mouseout', function (ev) {
                var r = ev.target.closest && ev.target.closest('.tt-search-result');
                if (r) hidePreview();
            });
        }
        // Voice search
        var micBtn = overlay.querySelector('.tt-search-mic');
        var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR && micBtn) {
            micBtn.style.display = 'none';
        } else if (micBtn && SR) {
            var rec = new SR();
            rec.lang = 'en-ZW'; rec.continuous = false; rec.interimResults = false;
            var listening = false;
            micBtn.addEventListener('click', function (ev) {
                ev.preventDefault();
                if (listening) { try { rec.stop(); } catch (e) {} return; }
                try { rec.start(); listening = true; micBtn.classList.add('is-listening'); } catch (e) {}
            });
            rec.onresult = function (event) {
                var transcript = (event.results[0] && event.results[0][0] && event.results[0][0].transcript) || '';
                if (transcript && input) {
                    input.value = transcript;
                    state.query = transcript;
                    input.dispatchEvent(new Event('input'));
                }
            };
            rec.onerror = function () { listening = false; micBtn.classList.remove('is-listening'); };
            rec.onend = function () { listening = false; micBtn.classList.remove('is-listening'); };
        }
    }

    function wireSearchButtons() {
        document.querySelectorAll('.search-box-btn, .search-box-outer').forEach(function (b) {
            b.style.cursor = 'pointer';
            b.addEventListener('click', function (ev) { ev.preventDefault(); openSearch(); });
        });
        var legacyForm = document.querySelector('.search-popup form');
        if (legacyForm) {
            legacyForm.addEventListener('submit', function (ev) {
                ev.preventDefault();
                var inp = legacyForm.querySelector('input[type="search"]');
                openSearch();
                if (inp) {
                    var newInput = document.querySelector('.tt-search-input');
                    if (newInput && inp.value) { newInput.value = inp.value; state.query = inp.value; newInput.dispatchEvent(new Event('input')); }
                }
            });
        }
        if (!document.getElementById('tt-floating-search')) {
            var fab = document.createElement('button');
            fab.id = 'tt-floating-search';
            fab.type = 'button';
            fab.className = 'is-pulsing';
            fab.setAttribute('aria-label', 'Search TaxTami');
            fab.setAttribute('data-tooltip', 'Search (Ctrl+K or /)');
            fab.innerHTML = '<i class="fa fa-search" aria-hidden="true"></i>';
            fab.addEventListener('click', function (ev) {
                ev.preventDefault();
                fab.classList.remove('is-pulsing');
                openSearch();
            });
            document.body.appendChild(fab);
            setTimeout(function () { fab.classList.remove('is-pulsing'); }, 8000);
        }
        document.addEventListener('keydown', function (ev) {
            if ((ev.metaKey || ev.ctrlKey) && (ev.key === 'k' || ev.key === 'K')) {
                ev.preventDefault();
                toggleSearch();
                return;
            }
            if (ev.key === 'Escape') closeSearch();
            if (ev.key === '/') {
                var tag = document.activeElement ? document.activeElement.tagName : '';
                var overlay = document.getElementById('tt-search-overlay');
                var open = overlay && overlay.classList.contains('is-open');
                if (!open && tag !== 'INPUT' && tag !== 'TEXTAREA') {
                    ev.preventDefault();
                    openSearch();
                }
            }
        });
    }

    // Expose globals so the hardcoded floating button (inline HTML) can call us
    window.__ttOpenSearch = function () { try { openSearch(); } catch(e) {} };
    window.__ttToggleSearch = function () { try { toggleSearch(); } catch(e) {} };

    function init() {
        wireSearchButtons();
        try { loadIndex(); } catch (e) {}
        setTimeout(loadIndex, 1200);
        var hash = window.location.hash || '';
        if (hash.indexOf('#tt-search') === 0) {
            var q = '';
            var eq = hash.indexOf('=');
            if (eq > 0) { try { q = decodeURIComponent(hash.slice(eq + 1)); } catch (e) {} }
            setTimeout(function () {
                openSearch();
                if (q) {
                    var input = document.querySelector('.tt-search-input');
                    if (input) { input.value = q; state.query = q; input.dispatchEvent(new Event('input')); }
                }
            }, 200);
        }
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
