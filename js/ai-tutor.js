/**
 * ai-tutor.js — TaxTami "Ask this lesson" chat widget
 *
 * A launcher button + chat panel that answers questions grounded in the
 * current lesson. It sends the lesson text as context to the server-side
 * proxy (ai-tutor.php), which holds the Anthropic API key — the key is NEVER
 * in the page. Endpoint override: set window.TT_TUTOR_ENDPOINT before load.
 *
 * No per-page HTML needed. Degrades to nothing on non-lesson pages.
 */
(function () {
  "use strict";

  var ARTICLE = document.querySelector(".lesson-content-wrapper") ||
                document.querySelector(".service-detail");
  if (!ARTICLE) return;

  var ENDPOINT = window.TT_TUTOR_ENDPOINT || "ai-tutor.php";
  var titleEl = document.querySelector(".lesson-name");
  var lessonTitle = titleEl ? titleEl.textContent.trim() : document.title;
  var context = ARTICLE.textContent.replace(/\s+/g, " ").trim().slice(0, 14000);
  var history = [];

  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  var launch = el("button", "tt-tutor-launch", "✦ Ask this lesson");
  document.body.appendChild(launch);

  var panel = el("div", "tt-tutor");
  panel.innerHTML =
    '<div class="tt-tutor__head"><span><strong>Ask this lesson</strong>' +
    '<small>' + esc(lessonTitle) + '</small></span><button class="tt-tutor__close" aria-label="Close">✕</button></div>' +
    '<div class="tt-tutor__log"></div>' +
    '<div class="tt-tutor__disclaimer">Educational help, grounded in this lesson. Not professional tax advice.</div>' +
    '<div class="tt-tutor__foot"><textarea class="tt-tutor__input" rows="2" placeholder="Ask about this lesson…"></textarea>' +
    '<button class="tt-tutor__send">Send</button></div>';
  document.body.appendChild(panel);

  var log = panel.querySelector(".tt-tutor__log");
  var input = panel.querySelector(".tt-tutor__input");
  var sendBtn = panel.querySelector(".tt-tutor__send");

  function open() {
    panel.classList.add("is-open"); launch.style.display = "none"; input.focus();
    if (!log.childElementCount) addBot("Hi! Ask me anything about “" + lessonTitle + "”. For example: what's the difference between zero-rated and exempt supplies?");
  }
  function close() { panel.classList.remove("is-open"); launch.style.display = ""; }
  launch.addEventListener("click", open);
  panel.querySelector(".tt-tutor__close").addEventListener("click", close);

  function addMsg(text, who, cls) {
    var m = el("div", "tt-msg " + who + (cls ? " " + cls : ""), esc(text));
    log.appendChild(m); log.scrollTop = log.scrollHeight; return m;
  }
  function addBot(t) { return addMsg(t, "bot"); }

  function send() {
    var q = input.value.trim();
    if (!q) return;
    input.value = "";
    addMsg(q, "user");
    history.push({ role: "user", content: q });
    var thinking = addMsg("Thinking…", "bot", "thinking");
    sendBtn.disabled = true;

    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history, lesson: { title: lessonTitle, context: context } })
    })
    .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
    .then(function (res) {
      thinking.remove();
      if (!res.ok || res.j.error) { addBot("⚠ " + (res.j.error || "Something went wrong.")); }
      else { addBot(res.j.answer); history.push({ role: "assistant", content: res.j.answer }); }
    })
    .catch(function () { thinking.remove(); addBot("⚠ Couldn't reach the tutor. Check your connection and try again."); })
    .finally(function () { sendBtn.disabled = false; input.focus(); });
  }
  sendBtn.addEventListener("click", send);
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  });
})();
