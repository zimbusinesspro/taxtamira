/**
 * lesson-preview-hover.js — TaxTami sidebar lesson-preview flyout
 *
 * On desktop, hovering (or keyboard-focusing) a sidebar lesson link shows a
 * floating panel with the lesson's summary, objectives and key terms, read
 * from LESSON_PREVIEWS (js/lesson-previews.js). Touch / small screens are
 * skipped — the tap just opens the lesson.
 *
 * Dependencies: js/lesson-previews.js must load first. No libraries.
 */
(function () {
  "use strict";

  if (typeof LESSON_PREVIEWS === "undefined") return;
  // Skip on touch / coarse pointers — a hover panel is useless there.
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  var SHOW_DELAY = 140;   // ms before showing
  var HIDE_DELAY = 120;   // ms grace before hiding
  var flyout = null;
  var showTimer = null;
  var hideTimer = null;

  function slugFromAnchor(a) {
    var ds = a.getAttribute("data-slug");
    if (ds) return ds.toLowerCase();
    var href = a.getAttribute("href");
    if (!href) return null;
    var file = href.split("/").pop().split("#")[0].split("?")[0];
    return file.replace(/\.html$/i, "").toLowerCase();
  }
  function isSidebar(a) {
    return a.classList.contains("dom-sidebar-item") ||
           a.classList.contains("customs-sidebar-item");
  }

  function buildFlyout() {
    var el = document.createElement("div");
    el.className = "tt-lesson-flyout";
    el.setAttribute("role", "tooltip");
    document.body.appendChild(el);
    // Keep it open while the pointer is on the panel itself.
    el.addEventListener("mouseenter", function () { clearTimeout(hideTimer); });
    el.addEventListener("mouseleave", scheduleHide);
    return el;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function render(data) {
    var html = "";
    if (data.tag) html += '<span class="tt-lesson-flyout__tag">' + esc(data.tag) + "</span>";
    html += '<h4 class="tt-lesson-flyout__title">' + esc(data.title) + "</h4>";
    if (data.summary) html += '<p class="tt-lesson-flyout__summary">' + esc(data.summary) + "</p>";
    if (data.objectives && data.objectives.length) {
      // "In this lesson" rather than "What you'll learn": the bullets are the
      // lesson's own section descriptions, which are statements of content,
      // not outcome verbs.
      html += '<p class="tt-lesson-flyout__label">In this lesson</p><ul class="tt-lesson-flyout__objectives">';
      for (var i = 0; i < data.objectives.length; i++) {
        html += "<li>" + esc(data.objectives[i]) + "</li>";
      }
      html += "</ul>";
    }
    if (data.terms && data.terms.length) {
      html += '<p class="tt-lesson-flyout__label">Key terms</p><div class="tt-lesson-flyout__terms">';
      for (var j = 0; j < data.terms.length; j++) {
        html += '<span class="tt-lesson-flyout__term">' + esc(data.terms[j]) + "</span>";
      }
      html += "</div>";
    }
    flyout.innerHTML = html;
  }

  function position(anchor) {
    var r = anchor.getBoundingClientRect();
    var fw = flyout.offsetWidth, fh = flyout.offsetHeight;
    var gap = 12, left, top;
    if (isSidebar(anchor)) {
      // Sidebar: sit to the LEFT of the menu; fall back to the right.
      left = r.left - fw - gap;
      if (left < 8) left = r.right + gap;
      top = r.top + r.height / 2 - fh / 2;
    } else {
      // Inline lesson link: centre under (or above) the link.
      left = r.left + r.width / 2 - fw / 2;
      top = r.bottom + gap;
      if (top + fh > window.innerHeight - 8) top = r.top - fh - gap;
    }
    if (left < 8) left = 8;
    if (left + fw > window.innerWidth - 8) left = window.innerWidth - fw - 8;
    if (top < 8) top = 8;
    if (top + fh > window.innerHeight - 8) top = window.innerHeight - fh - 8;
    flyout.style.left = Math.round(left) + "px";
    flyout.style.top = Math.round(top) + "px";
  }

  function show(anchor) {
    var slug = slugFromAnchor(anchor);
    if (!slug) return;
    var data = LESSON_PREVIEWS[slug];
    if (!data) return;
    // Pull the L-tag from the sidebar item if present.
    var tagEl = anchor.querySelector(".lesson-tag");
    var merged = {};
    for (var k in data) if (data.hasOwnProperty(k)) merged[k] = data[k];
    if (tagEl && !merged.tag) merged.tag = tagEl.textContent.trim();
    if (!flyout) flyout = buildFlyout();
    render(merged);
    flyout.style.left = "-9999px";
    flyout.style.top = "0px";
    flyout.classList.add("is-visible");
    position(anchor);
  }

  function hide() {
    if (flyout) flyout.classList.remove("is-visible");
  }
  function scheduleHide() {
    clearTimeout(showTimer);
    hideTimer = setTimeout(hide, HIDE_DELAY);
  }
  function scheduleShow(anchor) {
    clearTimeout(hideTimer);
    clearTimeout(showTimer);
    showTimer = setTimeout(function () { show(anchor); }, SHOW_DELAY);
  }

  function attach() {
    var items = document.querySelectorAll(".dom-sidebar-item[href], .customs-sidebar-item[href], .lesson-link[href]");
    for (var i = 0; i < items.length; i++) {
      (function (item) {
        item.addEventListener("mouseenter", function () { scheduleShow(item); });
        item.addEventListener("mouseleave", scheduleHide);
        item.addEventListener("focus", function () { show(item); });
        item.addEventListener("blur", hide);
      })(items[i]);
    }
    window.addEventListener("scroll", hide, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attach);
  } else {
    attach();
  }
})();
