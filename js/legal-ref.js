/**
 * legal-ref.js — TaxTami Legislation Reference Preview
 *
 * Wires up .leg-ref spans with:
 *   - Desktop: hover tooltip (quick preview, first 4 lines of text)
 *   - Click / tap: accessible modal overlay with full provision text
 *   - Keyboard: Enter/Space opens modal; Escape closes; focus-trapped inside modal
 *   - ARIA: role="dialog", aria-modal, aria-labelledby, aria-describedby
 *
 * Dependencies (must be loaded before this script):
 *   - js/legislation-data.js  (LEGISLATION_DATA, PAGE_CONTEXT_MAP)
 *
 * No external libraries required.
 */

(function () {
    'use strict';

    /* ── Helpers ──────────────────────────────────────────────────────── */

    var isTouchDevice = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    /** Derive page-context key from the current page filename. */
    function getPageContext() {
        var path = window.location.pathname;
        var filename = path.split('/').pop().toLowerCase().replace('.html', '');
        if (!filename) return null;
        var keys = Object.keys(PAGE_CONTEXT_MAP);
        for (var i = 0; i < keys.length; i++) {
            if (filename.indexOf(keys[i]) === 0) {
                return PAGE_CONTEXT_MAP[keys[i]];
            }
        }
        return null;
    }

    /* ── Resolver ─────────────────────────────────────────────────────── */

    /**
     * Normalise a raw span text string into a lookup key.
     * Returns an object: { actKey, provisionKey } or null.
     *
     * Resolution order:
     *   1. Full act name match (e.g. "VAT Act [Chapter 23:12]")
     *   2. Short act name match (e.g. "VAT Act", "Income Tax Act")
     *   3. Section reference with explicit act clue (e.g. "section 6 of the VAT Act")
     *   4. Bare section reference — resolved against page context
     *   5. Schedule reference
     *   6. SI reference
     */
    function resolveRef(rawText, pageContext) {
        if (!rawText || typeof LEGISLATION_DATA === 'undefined') return null;

        var text = rawText.toLowerCase().trim();

        // ── 1 & 2: Act name match ───────────────────────────────────────
        var actKeys = Object.keys(LEGISLATION_DATA);
        for (var i = 0; i < actKeys.length; i++) {
            var actKey = actKeys[i];
            var act = LEGISLATION_DATA[actKey];
            if (!act.aliases) continue;
            for (var j = 0; j < act.aliases.length; j++) {
                if (text === act.aliases[j] || text.indexOf(act.aliases[j]) !== -1) {
                    // Look for an embedded section clue ("section 6 of the vat act")
                    var sectionClue = extractSectionKey(text);
                    if (sectionClue && act.provisions[sectionClue]) {
                        return { actKey: actKey, provisionKey: sectionClue };
                    }
                    // Return act overview
                    if (act.provisions['overview']) {
                        return { actKey: actKey, provisionKey: 'overview' };
                    }
                }
            }
        }

        // ── 3 & 4: Section / Schedule / SI reference ────────────────────
        var sectionKey = extractSectionKey(text);
        if (sectionKey) {
            // Try page context first
            if (pageContext && LEGISLATION_DATA[pageContext] &&
                LEGISLATION_DATA[pageContext].provisions[sectionKey]) {
                return { actKey: pageContext, provisionKey: sectionKey };
            }
            // Try all acts
            for (var k = 0; k < actKeys.length; k++) {
                if (LEGISLATION_DATA[actKeys[k]].provisions[sectionKey]) {
                    return { actKey: actKeys[k], provisionKey: sectionKey };
                }
            }
        }

        return null;
    }

    /**
     * Extract a normalised provision key from a text string.
     * Returns a string like 's6', 's15_2_a', 'third_schedule', 'si273', or null.
     */
    function extractSectionKey(text) {
        // SI reference: si 273/2003, si273
        if (/\bsi\s*273/.test(text)) return 'si273';

        // Schedule references (word form and numeric form)
        if (/\bfirst\s+schedule/.test(text)  || /\bschedule\s+1\b/.test(text))  return 'first_schedule';
        if (/\bsecond\s+schedule/.test(text) || /\bschedule\s+2\b/.test(text))  return 'second_schedule';
        if (/\bthird\s+schedule/.test(text)  || /\bschedule\s+3\b/.test(text))  return 'third_schedule';
        if (/\bfourth\s+schedule/.test(text) || /\bschedule\s+4\b/.test(text))  return 'fourth_schedule';
        if (/\bfifth\s+schedule/.test(text)  || /\bschedule\s+5\b/.test(text))  return 'fifth_schedule';
        if (/\bsixth\s+schedule/.test(text)  || /\bschedule\s+6\b/.test(text))  return 'sixth_schedule';

        // Section with subsections: section 15(2)(a), s 15(2)(a), s15(2)(a)
        // [a-z]{0,3} captures multi-letter suffixes like 22FA, 22FA, 30A
        var subMatch = text.match(/\b(?:section|sec|s\.?)\s*(\d+[a-z]{0,3})\s*\((\d+)\)\s*\(([a-z])\)/i);
        if (subMatch) {
            // Return parent section key — subsection-specific data not stored separately
            return 's' + subMatch[1].toLowerCase();
        }

        // Section with subsection: section 15(2), s 15(2)
        var subMatch2 = text.match(/\b(?:section|sec|s\.?)\s*(\d+[a-z]{0,3})\s*\((\d+)\)/i);
        if (subMatch2) {
            // Return parent section since subsection data is not stored separately
            return 's' + subMatch2[1].toLowerCase();
        }

        // Plain section: section 22FA, section 30A, section 13, s6, sec 6
        var sMatch = text.match(/\b(?:section|sec|s\.?)\s*(\d+[a-z]{0,3})\b/i);
        if (sMatch) {
            return 's' + sMatch[1].toLowerCase().replace(/\s/g, '');
        }

        // Regulation with nested subsections: regulation 4(1)(a), regulation 11A(2)(b)
        var regSubMatch = text.match(/\b(?:regulation|reg)\s*(\d+[a-z]{0,2})\s*\(\d+\)\s*\([a-z]\)/i);
        if (regSubMatch) {
            return 'r' + regSubMatch[1].toLowerCase();
        }

        // Regulation with single subsection: regulation 4(1), regulation 4(a)
        var regSubMatch2 = text.match(/\b(?:regulation|reg)\s*(\d+[a-z]{0,2})\s*\([^)]+\)/i);
        if (regSubMatch2) {
            return 'r' + regSubMatch2[1].toLowerCase();
        }

        // Plain regulation: regulation 4A, regulation 21, regulation 11A, reg 23C
        var rMatch = text.match(/\b(?:regulation|reg)\s*(\d+[a-z]{0,2})\b/i);
        if (rMatch) {
            return 'r' + rMatch[1].toLowerCase();
        }

        return null;
    }

    /* ── Provision lookup ─────────────────────────────────────────────── */

    function lookupProvision(rawText, pageContext) {
        var resolved = resolveRef(rawText, pageContext);
        if (!resolved) return null;
        var act = LEGISLATION_DATA[resolved.actKey];
        if (!act) return null;
        var provision = act.provisions[resolved.provisionKey];
        if (!provision) return null;
        return {
            actName: act.shortName || act.name,
            actFull: act.name + ' [' + act.chapter + ']',
            section: provision.section,
            title: provision.title,
            text: provision.text
        };
    }

    /* ── Annotate spans ───────────────────────────────────────────────── */

    var pageContext = getPageContext();

    function annotateSpans() {
        var spans = document.querySelectorAll('.leg-ref');
        spans.forEach(function (span) {
            var rawText = span.textContent || '';
            var provision = lookupProvision(rawText, pageContext);
            if (provision) {
                span.setAttribute('data-provision', '1');
                span.setAttribute('tabindex', '0');
                span.setAttribute('role', 'button');
                span.setAttribute('aria-label',
                    'View provision: ' + provision.title);
                // Store for quick access
                span._legalRefData = provision;
            }
        });
    }

    /* ── Tooltip ──────────────────────────────────────────────────────── */

    var tooltip = null;
    var tooltipTimer = null;

    function createTooltip() {
        if (tooltip) return;
        tooltip = document.createElement('div');
        tooltip.className = 'leg-tooltip';
        tooltip.setAttribute('aria-hidden', 'true');
        tooltip.setAttribute('role', 'tooltip');
        tooltip.innerHTML =
            '<div class="leg-tooltip__act"></div>' +
            '<div class="leg-tooltip__section"></div>' +
            '<div class="leg-tooltip__text"></div>' +
            '<div class="leg-tooltip__hint">Click for full provision text</div>';
        document.body.appendChild(tooltip);
    }

    function showTooltip(span, provision) {
        if (isTouchDevice) return;
        createTooltip();
        tooltip.querySelector('.leg-tooltip__act').textContent = provision.actName;
        tooltip.querySelector('.leg-tooltip__section').textContent = provision.title;
        tooltip.querySelector('.leg-tooltip__text').textContent = provision.text;

        positionTooltip(span);
        tooltip.classList.add('leg-tooltip--visible');
    }

    function positionTooltip(span) {
        var rect = span.getBoundingClientRect();
        var viewW = window.innerWidth;
        var viewH = window.innerHeight;
        var tipW = 360;
        var margin = 10;

        var left = rect.left;
        var top = rect.bottom + margin;

        // Flip above if not enough room below
        if (top + 180 > viewH) {
            top = rect.top - margin - 160;
        }

        // Keep within horizontal bounds
        if (left + tipW > viewW - margin) {
            left = viewW - tipW - margin;
        }
        if (left < margin) left = margin;

        tooltip.style.left = left + 'px';
        tooltip.style.top = top + 'px';
        tooltip.style.maxWidth = Math.min(tipW, viewW - margin * 2) + 'px';
    }

    function hideTooltip() {
        if (tooltip) tooltip.classList.remove('leg-tooltip--visible');
    }

    /* ── Modal ────────────────────────────────────────────────────────── */

    var modal = null;
    var modalBackdrop = null;
    var lastFocusedElement = null;
    var focusableSelectors = 'button, [href], [tabindex]:not([tabindex="-1"])';

    function buildModal() {
        if (modal) return;

        modalBackdrop = document.createElement('div');
        modalBackdrop.className = 'leg-modal-backdrop';
        modalBackdrop.setAttribute('role', 'presentation');

        modal = document.createElement('div');
        modal.className = 'leg-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'leg-modal-title');
        modal.setAttribute('aria-describedby', 'leg-modal-desc');
        modal.setAttribute('tabindex', '-1');

        modal.innerHTML =
            '<div class="leg-modal__header">' +
              '<div class="leg-modal__heading">' +
                '<div class="leg-modal__act-badge" id="leg-modal-act"></div>' +
                '<h2 class="leg-modal__title" id="leg-modal-title"></h2>' +
              '</div>' +
              '<button class="leg-modal__close" aria-label="Close provision preview">' +
                '&#x2715;' +
              '</button>' +
            '</div>' +
            '<div class="leg-modal__body">' +
              '<p class="leg-modal__text" id="leg-modal-desc"></p>' +
            '</div>' +
            '<div class="leg-modal__footer">' +
              '<span class="leg-modal__chapter" id="leg-modal-chapter"></span>' +
              '<span class="leg-modal__disclaimer">Educational summary &mdash; not verbatim legislation</span>' +
            '</div>';

        modalBackdrop.appendChild(modal);
        document.body.appendChild(modalBackdrop);

        // Close on backdrop click
        modalBackdrop.addEventListener('click', function (e) {
            if (e.target === modalBackdrop) closeModal();
        });

        // Close button
        modal.querySelector('.leg-modal__close').addEventListener('click', closeModal);

        // Focus trap
        modal.addEventListener('keydown', trapFocus);
    }

    function trapFocus(e) {
        if (e.key !== 'Tab') return;
        var focusable = Array.from(modal.querySelectorAll(focusableSelectors))
            .filter(function (el) { return !el.disabled; });
        if (!focusable.length) { e.preventDefault(); return; }
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (e.shiftKey) {
            if (document.activeElement === first) {
                e.preventDefault();
                last.focus();
            }
        } else {
            if (document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    }

    function openModal(provision) {
        buildModal();
        lastFocusedElement = document.activeElement;

        modal.querySelector('#leg-modal-act').textContent = provision.actName;
        modal.querySelector('#leg-modal-title').textContent = provision.title;
        modal.querySelector('#leg-modal-desc').textContent = provision.text;
        modal.querySelector('#leg-modal-chapter').textContent = provision.actFull;

        document.body.style.overflow = 'hidden';
        modalBackdrop.style.display = 'flex';

        // Trigger transition on next frame
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                modalBackdrop.classList.add('leg-modal--open');
                modal.focus();
            });
        });
    }

    function openFallbackModal(rawText) {
        buildModal();
        lastFocusedElement = document.activeElement;

        modal.querySelector('#leg-modal-act').textContent = 'Reference';
        modal.querySelector('#leg-modal-title').textContent = '"' + rawText + '"';
        modal.querySelector('#leg-modal-desc').textContent =
            'A detailed provision summary for this reference is not yet available in the preview database. ' +
            'Please refer to the full text of the relevant Zimbabwean tax legislation or ZIMRA guidance.';
        modal.querySelector('#leg-modal-chapter').textContent = '';

        document.body.style.overflow = 'hidden';
        modalBackdrop.style.display = 'flex';

        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                modalBackdrop.classList.add('leg-modal--open');
                modal.focus();
            });
        });
    }

    function closeModal() {
        if (!modalBackdrop) return;
        modalBackdrop.classList.remove('leg-modal--open');

        // Wait for CSS transition
        setTimeout(function () {
            modalBackdrop.style.display = 'none';
            document.body.style.overflow = '';
            if (lastFocusedElement && lastFocusedElement.focus) {
                lastFocusedElement.focus();
            }
        }, 240);
    }

    /* ── Global keyboard handler ──────────────────────────────────────── */

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeModal();
    });

    /* ── Event wiring ─────────────────────────────────────────────────── */

    function wireSpans() {
        document.querySelectorAll('.leg-ref[data-provision]').forEach(function (span) {
            var provision = span._legalRefData;
            var rawText = span.textContent || '';

            // Hover: show tooltip (desktop only)
            if (!isTouchDevice) {
                span.addEventListener('mouseenter', function () {
                    clearTimeout(tooltipTimer);
                    tooltipTimer = setTimeout(function () {
                        if (provision) showTooltip(span, provision);
                    }, 200);
                });

                span.addEventListener('mouseleave', function () {
                    clearTimeout(tooltipTimer);
                    tooltipTimer = setTimeout(hideTooltip, 150);
                });

                // Reposition on scroll
                span.addEventListener('mousemove', function () {
                    if (tooltip && tooltip.classList.contains('leg-tooltip--visible')) {
                        positionTooltip(span);
                    }
                });
            }

            // Click: open modal
            span.addEventListener('click', function (e) {
                e.stopPropagation();
                hideTooltip();
                clearTimeout(tooltipTimer);
                if (provision) {
                    openModal(provision);
                } else {
                    openFallbackModal(rawText);
                }
            });

            // Keyboard: Enter or Space opens modal
            span.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    hideTooltip();
                    if (provision) {
                        openModal(provision);
                    } else {
                        openFallbackModal(rawText);
                    }
                }
            });
        });
    }

    /* ── Init ─────────────────────────────────────────────────────────── */

    function init() {
        if (typeof LEGISLATION_DATA === 'undefined') {
            console.warn('[legal-ref] LEGISLATION_DATA not found. Ensure legislation-data.js is loaded first.');
            return;
        }
        annotateSpans();
        wireSpans();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

}());
