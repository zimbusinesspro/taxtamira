/* TaxTami in-lesson MCQ widget — one-question-at-a-time edition.
   <div id="mcq-widget" data-lesson="<slug>"></div> + this script.
   - One question at a time; answer -> instant green/red reveal + explanation.
   - Progress saved per lesson in localStorage (resume where you left off); per-lesson Reset.
   LIVE: grades via /mcq-api.php (answers stay server-side).
   LOCAL (localhost / 127.0.0.1 / file://): reads questions/<slug>.json directly and
   grades in the browser, so you can preview with no PHP/MySQL.  Init is deferred. */
(function () {
  /* The study store (js/study-store.js) keeps each answer and each finished quiz in this
     browser for dashboard.html. Lesson pages get it from lesson-tracker.js; pages without the
     tracker get it here. Only whether an answer was right is kept, never the answer key. */
  var HERE = document.currentScript && document.currentScript.src;
  function loadStudyStore() {
    if (window.TTStudy || document.querySelector('script[data-tt-study]')) return;
    var tag = document.createElement('script');
    tag.src = HERE ? HERE.replace(/mcq-widget\.js.*$/, 'study-store.js') : 'js/study-store.js';
    tag.async = true; tag.setAttribute('data-tt-study', '1');
    document.head.appendChild(tag);
  }
  function study(fn) { try { if (window.TTStudy) fn(window.TTStudy); } catch (e) {} }

  var STYLED = false;
  function styles() {
    if (STYLED) return; STYLED = true;
    var G1='#1a5038', G2='#2c724f', GOLD='#c97a37';
    var css = document.createElement('style');
    css.textContent =
      '#mcq-widget{font-family:inherit}'
    + '.mcqh{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 12px}'
    + '.mcqh .pos{font-weight:800;color:'+G1+';font-size:14px}'
    + '.mcqh .sc{font-size:12.5px;color:#5a6b62}'
    + '.mcqh .rst{margin-left:auto;background:#dfe9e3;color:'+G1+';border:0;border-radius:8px;padding:7px 12px;font-weight:700;cursor:pointer;font-size:12.5px}'
    + '.mcqh .rst:hover{background:#cfe0d6}'
    + '.mcqbar{height:7px;background:#e6ebe8;border-radius:20px;overflow:hidden;margin:0 0 14px}'
    + '.mcqbar>i{display:block;height:100%;background:'+G2+';border-radius:20px;transition:width .3s}'
    + '.mcqq{border:1px solid #e6ebe8;border-radius:12px;padding:16px;background:#fff}'
    + '.mcqmeta{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:9px}'
    + '.mcqb{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.4px;padding:3px 8px;border-radius:20px}'
    + '.mb-n{background:'+G1+';color:#fff}.mb-easy{background:#e6f4ec;color:#1a8a4f}.mb-medium{background:#fdf0e2;color:'+GOLD+'}.mb-hard{background:#fbe9e7;color:#c0392b}.mb-t{background:#eef2f0;color:#5a6b62}'
    + '.mcqstem{font-weight:600;margin:0 0 12px;font-size:15.5px;line-height:1.5}'
    + '.mcqo{display:flex;gap:10px;align-items:flex-start;border:1.5px solid #e6ebe8;border-radius:10px;padding:11px 13px;margin-bottom:8px;cursor:pointer;transition:.12s}'
    + '.mcqo:hover{border-color:'+G2+';background:#f6faf7}'
    + '.mcqo .l{font-weight:800;color:'+G1+'}'
    + '.mcqo.ok{border-color:#1a8a4f;background:#eafaf0}.mcqo.ok .l{color:#1a8a4f}'
    + '.mcqo.no{border-color:#c0392b;background:#fdecea}.mcqo.no .l{color:#c0392b}'
    + '.mcqo.lock{cursor:default}'
    + '.mcqtick{margin-left:auto;font-weight:800}'
    + '.mcqexp{margin-top:12px;border-left:4px solid '+GOLD+';background:#fffdf8;padding:11px 13px;border-radius:0 8px 8px 0;font-size:13.5px;line-height:1.55}'
    + '.mcqexp .ref{display:block;margin-top:7px;color:#6b7670;font-size:12px;font-style:italic}'
    + '.mcqnav{display:flex;gap:10px;margin-top:14px;align-items:center}'
    + '.mcqbtn{background:'+G1+';color:#fff;border:0;border-radius:8px;padding:11px 20px;font-weight:700;cursor:pointer;font-size:15px}'
    + '.mcqbtn.alt{background:#dfe9e3;color:'+G1+'}'
    + '.mcqbtn[disabled]{opacity:.45;cursor:default}'
    + '.mcqnav .grow{margin-left:auto}'
    + '.mcqdone{text-align:center;padding:22px 16px;border:1px solid #cfe3d6;background:#eef6f1;border-radius:12px}'
    + '.mcqdone h3{margin:0 0 6px;color:'+G1+';font-size:20px}'
    + '.mcqdone .big{font-size:30px;font-weight:800;color:'+G1+';margin:6px 0}'
    + '.mcqnote{font-size:12.5px;color:#5a6b62;margin-top:10px;text-align:center}'
    + '.mcqlocal{font-size:11px;color:#8a6d3b;background:#fcf3e3;border:1px solid #f0e0bf;border-radius:6px;padding:2px 7px}';
    document.head.appendChild(css);
  }

  function init(el) {
    var slug = el.getAttribute('data-lesson');
    if (!slug) { el.innerHTML = '<p>Practice questions unavailable (no lesson id).</p>'; return; }
    styles();
    loadStudyStore();
    var API = '/mcq-api.php';
    var LSKEY = 'ttmcq2:' + slug;   // ttmcq2: answer letters were reshuffled on 28 Nov 2026, so old saved picks no longer match
    var host = location.hostname || '';
    var LOCAL = location.protocol === 'file:' || host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0' || host === '::1' || /\.local$/.test(host);
    var qs = [], state = load();
    el.innerHTML = '<p style="color:#6b7670">Loading practice questions…</p>';

    if (!LOCAL) {
      fetch('/me.php', {credentials:'same-origin'}).then(function(r){return r.json()}).then(function(d){ window.__mcqUser = d && d.user ? d.user : null; }).catch(function(){});
    }

    var qUrl = LOCAL ? ('questions/' + encodeURIComponent(slug) + '.json')
                     : (API + '?action=questions&lesson=' + encodeURIComponent(slug));
    fetch(qUrl, {credentials:'same-origin'})
      .then(function(r){ if(!r.ok) throw new Error('http '+r.status); return r.json(); })
      .then(function(d){
        qs = (d && d.questions) || [];
        if (!qs.length) { el.innerHTML = box('📝 Practice questions for this lesson are <strong>coming soon</strong>. Check back shortly.'); return; }
        var live = {}; qs.forEach(function(q){ live[q.qid]=1; });
        Object.keys(state.answers).forEach(function(k){ if(!live[k]) delete state.answers[k]; });
        if (state.idx == null || state.idx < 0 || state.idx >= qs.length) state.idx = firstUnanswered();
        save();
        render(state.idx);
      })
      .catch(function(){
        var msg = LOCAL
          ? 'Could not load <code>questions/'+slug+'.json</code>. Serve the folder with a local server (e.g. <code>php -S localhost:8000</code> or VS Code Live Server) and open the page via http://localhost, not file://.'
          : 'Practice questions are temporarily unavailable. Please refresh in a moment.';
        el.innerHTML = box(msg);
      });

    function box(msg){ return '<p style="color:#6b7670;background:#eef6f1;border:1px solid #cfe3d6;border-radius:10px;padding:14px">'+msg+'</p>'; }
    function load(){ try { return JSON.parse(localStorage.getItem(LSKEY)) || {answers:{},idx:0,submitted:false}; } catch(e){ return {answers:{},idx:0,submitted:false}; } }
    function save(){ try { localStorage.setItem(LSKEY, JSON.stringify(state)); } catch(e){} }
    function answeredCount(){ return Object.keys(state.answers).length; }
    function correctCount(){ var n=0; for (var k in state.answers) if (state.answers[k].is_correct) n++; return n; }
    function firstUnanswered(){ for (var i=0;i<qs.length;i++) if (!state.answers[qs[i].qid]) return i; return qs.length; }

    function header(){
      var ans = answeredCount(), n = qs.length, cor = correctCount();
      var pct = n ? Math.round(100*ans/n) : 0;
      var pos = (state.idx < n) ? ('Question '+(state.idx+1)+' of '+n) : ('Lesson complete · '+n+' questions');
      return '<div class="mcqh"><span class="pos">'+pos+'</span>'
        + '<span class="sc">'+ans+'/'+n+' answered · '+cor+' correct'+(LOCAL?' <span class="mcqlocal">local preview</span>':'')+'</span>'
        + '<button class="rst" id="mcq-reset">Reset</button></div>'
        + '<div class="mcqbar"><i style="width:'+pct+'%"></i></div>';
    }

    function render(i){
      state.idx = i; save();
      if (i >= qs.length) { return done(); }
      var q = qs[i], saved = state.answers[q.qid] || null;
      var h = header();
      h += '<div class="mcqq"><div class="mcqmeta">'
        + '<span class="mcqb mb-n">Q'+(i+1)+'</span>'
        + '<span class="mcqb mb-'+q.difficulty+'">'+q.difficulty+'</span>'
        + '<span class="mcqb mb-t">'+q.type+'</span>'
        + '<span class="mcqb mb-t">'+q.qref+'</span></div>'
        + '<div class="mcqstem">'+q.stem+'</div>';
      ['A','B','C'].forEach(function(L){
        h += '<div class="mcqo" data-l="'+L+'"><span class="l">'+L+'</span><span>'+q.options[L]+'</span><span class="mcqtick" data-tick="'+L+'"></span></div>';
      });
      h += '<div class="mcqexp" style="display:none"></div>';
      h += '<div class="mcqnav">'
        + '<button class="mcqbtn alt" id="mcq-prev"'+(i===0?' disabled':'')+'>‹ Previous</button>'
        + '<button class="mcqbtn grow" id="mcq-next" disabled>Next ›</button></div>';
      h += '</div>';
      el.innerHTML = h;

      document.getElementById('mcq-reset').onclick = reset;
      document.getElementById('mcq-prev').onclick = function(){ if (i>0) render(i-1); };
      document.getElementById('mcq-next').onclick = function(){ render(i+1); };

      if (saved) { reveal(q, saved.chosen, saved.is_correct, saved.correct, saved.explanation, saved.source_ref); document.getElementById('mcq-next').disabled = false; }
      else {
        el.querySelectorAll('.mcqo').forEach(function(o){ o.onclick = function(){ choose(q, o.getAttribute('data-l')); }; });
      }
    }

    function applyResult(q, letter, d){
      state.answers[q.qid] = {chosen:letter, is_correct:!!d.is_correct, correct:d.correct, explanation:d.explanation, source_ref:d.source_ref};
      study(function (S) {
        S.answer(slug, q.qid, !!d.is_correct);
        // One finished quiz per run through the lesson; Reset starts a new run.
        if (!state.logged && answeredCount() >= qs.length) { S.quizDone(slug, correctCount(), qs.length); state.logged = true; }
      });
      save(); maybeSubmit();
      reveal(q, letter, d.is_correct, d.correct, d.explanation, d.source_ref);
      var tmp=document.createElement('div'); tmp.innerHTML=header();
      var hOld=el.querySelector('.mcqh'), bOld=el.querySelector('.mcqbar');
      if(hOld) hOld.replaceWith(tmp.querySelector('.mcqh'));
      if(bOld) bOld.replaceWith(tmp.querySelector('.mcqbar'));
      var rb=document.getElementById('mcq-reset'); if(rb) rb.onclick=reset;
      var nb=document.getElementById('mcq-next'); if(nb) nb.disabled=false;
    }

    function choose(q, letter){
      el.querySelectorAll('.mcqo').forEach(function(o){ o.onclick=null; o.classList.add('lock'); });
      if (LOCAL) {
        applyResult(q, letter, {is_correct: letter===q.correct, correct:q.correct, explanation:q.explanation, source_ref:q.source_ref});
        return;
      }
      var picked = el.querySelector('.mcqo[data-l="'+letter+'"]'); if (picked) picked.style.opacity='.8';
      fetch(API + '?action=grade&qid=' + q.qid + '&chosen=' + letter, {credentials:'same-origin'})
        .then(function(r){return r.json()})
        .then(function(d){ if(picked) picked.style.opacity=''; applyResult(q, letter, d); })
        .catch(function(){
          el.querySelectorAll('.mcqo').forEach(function(o){ o.classList.remove('lock'); o.onclick=function(){ choose(q,o.getAttribute('data-l')); }; });
          if (picked) picked.style.opacity='';
          alert('Could not check that answer. Please try again.');
        });
    }

    function reveal(q, chosen, isCorrect, correct, explanation, source){
      el.querySelectorAll('.mcqo').forEach(function(o){
        o.onclick=null; o.classList.add('lock'); o.style.opacity='';
        var L=o.getAttribute('data-l'), tick=o.querySelector('[data-tick]');
        if (L===correct){ o.classList.add('ok'); if(tick) tick.textContent='✓'; }
        if (L===chosen && !isCorrect){ o.classList.add('no'); if(tick) tick.textContent='✗'; }
      });
      var e=el.querySelector('.mcqexp');
      if (e){
        e.innerHTML = (isCorrect?'<b style="color:#1a8a4f">Correct.</b> ':'<b style="color:#c0392b">Not quite — the answer is '+correct+'.</b> ')
          + (explanation||'') + (source?'<span class="ref">Source: '+source+'</span>':'');
        e.style.display='block';
      }
      var nb = document.getElementById('mcq-next');
      if (nb && state.idx === qs.length-1 && firstUnanswered() >= qs.length) nb.textContent = 'See results ›';
    }

    function done(){
      var n=qs.length, cor=correctCount(), pct=n?Math.round(100*cor/n):0;
      var h = header();
      h += '<div class="mcqdone"><h3>Lesson practice complete 🎉</h3>'
        + '<div class="big">'+cor+' / '+n+'  ('+pct+'%)</div>'
        + '<div class="mcqnav" style="justify-content:center">'
        + '<button class="mcqbtn alt" id="mcq-review">Review questions</button>'
        + '<button class="mcqbtn" id="mcq-restart">Reset &amp; start over</button></div>'
        + '<div class="mcqnote">Your progress on this lesson is saved on this device, so you can pick up where you left off.</div></div>';
      el.innerHTML = h;
      document.getElementById('mcq-reset').onclick = reset;
      document.getElementById('mcq-review').onclick = function(){ render(0); };
      document.getElementById('mcq-restart').onclick = reset;
    }

    function reset(){
      if (!confirm('Reset your progress and score for this lesson? This clears your answers so you can start fresh.')) return;
      state = {answers:{}, idx:0, submitted:false};
      save(); render(0);
    }

    function maybeSubmit(){
      if (LOCAL || state.submitted) return;
      if (answeredCount() < qs.length) return;
      state.submitted = true; save();
      var answers = qs.map(function(q){ return {qid:q.qid, chosen:(state.answers[q.qid]||{}).chosen||''}; });
      try { fetch(API + '?action=submit', {method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},
        body: JSON.stringify({lesson:slug, difficulty:'all', answers:answers})}).catch(function(){}); } catch(e){}
    }
  } /* end init */

  function boot(){
    var el = document.getElementById('mcq-widget');
    if (!el) return false;
    if (el.getAttribute('data-mcq-init')) return true;
    el.setAttribute('data-mcq-init','1');
    init(el);
    return true;
  }
  function start(){ if (boot()) return; var n=0, t=setInterval(function(){ if (boot() || ++n>40) clearInterval(t); }, 150); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
