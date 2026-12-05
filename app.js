/* XR Safety Training demo: "Day 1 on Site"
   Plain JavaScript, no dependencies. Open index.html in any browser. */
(() => {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ================= CONTENT ================= */
  const HAZARDS = [
    { id: 'hat', short: 'No hard hat', cx: 170, cy: 343,
      title: 'Worker without a hard hat',
      why: 'Tools, bolts and debris can fall from above at any time on an active site. A head injury from a falling object can be fatal.',
      fix: 'Hard hat on every time you pass the gate. Stop the work and fit one before anyone carries on.' },
    { id: 'rail', short: 'Missing guardrail', cx: 560, cy: 200,
      title: 'Missing guardrail on an upper floor',
      why: 'An open edge is a fall waiting to happen. Falls from height are a leading cause of serious construction injuries.',
      fix: 'Fit top rail, mid rail and toe board before anyone works near the edge, or use fall arrest. Barricade it until then.' },
    { id: 'ladder', short: 'Unsecured ladder', cx: 450, cy: 372,
      title: 'Unsecured ladder',
      why: 'It is not tied off, it sits on loose bricks and it stops short of the landing. It can slip or tip with someone on it.',
      fix: 'Firm, level footing. Tie it off at the top, extend it about 1 m (3 ft) above the landing, and keep a safe angle.' },
    { id: 'cable', short: 'Damaged cable in water', cx: 345, cy: 472,
      title: 'Damaged cable in a puddle',
      why: 'Exposed wires and water together mean electric shock, burns or fire.',
      fix: 'Do not touch it. Isolate the power, tag it out and report it. Replace damaged cords and use GFCI protection.' },
    { id: 'trip', short: 'Debris across walkway', cx: 610, cy: 490,
      title: 'Debris and hose across the walkway',
      why: 'Boards, bricks and hoses in a walking route cause trips and falls, often while someone is carrying a load.',
      fix: 'Keep walkways clear. Stack lumber, coil hoses and clean up as you go.' },
    { id: 'trench', short: 'Open trench', cx: 850, cy: 497,
      title: 'Open trench with no barricade',
      why: 'Anyone can walk or fall into an unprotected excavation, and unsupported walls can collapse.',
      fix: 'Barricade and sign the edge, shore or slope the walls, keep spoil back from the edge and provide a safe way in and out.' },
    { id: 'load', short: 'Worker under a load', cx: 330, cy: 244,
      title: 'Worker under a suspended load',
      why: 'If a sling slips or the load swings, whoever is underneath takes the full weight. Nobody belongs in the drop zone.',
      fix: 'Keep the area under loads clear and barricaded, use a signal person, and keep everyone outside the swing path.' }
  ];

  /* Two decision moments. Best = 150, risky = 50, poor = 0 (hazards 7 x 100 + 2 x 150 = 1000 max). */
  const DECISIONS = [
    { id: 'crane', anim: 'load-group', animClass: 'swing', danger: 'Something just went wrong', title: 'Decision time',
      scenario: 'While you finish your walk-through, the crane operator starts to swing the pipe bundle across the site. Your coworker <strong>Sam</strong> is still standing underneath it, looking at his phone. You have about three seconds. <strong>What do you do?</strong>',
      prompts: {
        A: 'Shout "STOP!", signal the crane operator to halt and pull Sam out from under the load.',
        B: 'Keep inspecting. The operator and rigger should have it under control.',
        C: 'Run under the load and push Sam out of the way yourself.' },
      options: {
        A: { points: 150, tone: 'good', label: 'Excellent call',
             text: 'You shout "STOP!", give the stop signal to the crane operator and pull Sam out of the drop zone. The load halts and swings clear.',
             lesson: 'Everyone on site has stop-work authority. Stopping the hazard first and clearing the area is exactly what you want to practise.' },
        B: { points: 0, tone: 'bad', label: 'Dangerous assumption',
             text: 'You keep inspecting, assuming the operator and rigger have it covered. The load swings low and clips Sam.',
             lesson: '"Someone else has it" is how incidents happen. If you see a hazard, you act, because nobody else may have noticed.' },
        C: { points: 50, tone: 'ok', label: 'Brave, but risky',
             text: 'You sprint under the load and shove Sam clear. He is safe, but you were in the drop zone too, and the load was still moving.',
             lesson: 'The instinct is good, but a second person under the load doubles the risk. Stop the crane first, then clear people.' } } },
    { id: 'ladder', anim: 'ladder-group', animClass: 'wobble', danger: 'Another situation', title: 'Decision time',
      scenario: 'Your coworker <strong>Jordan</strong> picks up a heavy box of tiles and heads for the ladder you flagged, aiming for the top floor where the guardrail is missing. Jordan is one rung from starting to climb. <strong>What do you do?</strong>',
      prompts: {
        A: 'Stop Jordan, tell the supervisor, and barricade the ladder until it is secured and the edge is guarded.',
        B: 'Hold the bottom of the ladder while Jordan climbs.',
        C: 'Say nothing. Jordan has done this plenty of times.' },
      options: {
        A: { points: 150, tone: 'good', label: 'Excellent call',
             text: 'Jordan holds off, the supervisor tags the ladder out and a crew fits the guardrail. Nobody climbs until the fix is in.',
             lesson: 'Flagging a hazard only helps if the work stops until it is fixed. Report, stop and secure beats a workaround.' },
        B: { points: 50, tone: 'ok', label: 'Helpful, but not enough',
             text: 'You steady the base and Jordan makes it up. But the ladder is still not tied off, still short of the landing, and the edge is still unguarded.',
             lesson: 'Holding a ladder helps, but it does not remove the hazard. You still need the proper fix and a stop-work call.' },
        C: { points: 0, tone: 'bad', label: 'Familiarity is a hazard',
             text: 'Jordan climbs with both hands full, the ladder shifts on the loose bricks, and Jordan slips close to the open edge.',
             lesson: 'Experience does not remove a hazard. Getting used to a risk is how people stop seeing it.' } } }
  ];

  const QUIZ = [
    { q: 'How far should a ladder extend above the landing it leads to?',
      opts: [['About 1 m (3 ft) above it', true], ['Flush with the landing', false], ['It does not matter if it is tied off', false], ['About 10 cm (4 in)', false]],
      why: 'About 1 m (3 ft) gives you something to hold when stepping on and off.' },
    { q: 'You see a coworker standing under a suspended load. What is your first move?',
      opts: [['Signal the crane operator to stop and clear the area', true], ['Finish your task first', false], ['Wait for the supervisor to notice', false], ['Take a photo for the incident report', false]],
      why: 'Anyone can call a stop. Halt the lift, then clear the drop zone.' },
    { q: 'A damaged cable with exposed wires is lying in a puddle. What do you do?',
      opts: [['Do not touch it. Isolate power, tag it out and report it', true], ['Move it with a dry stick', false], ['Step over it carefully', false], ['Cover it with a board', false]],
      why: 'Water plus live wires means shock or fire. Make it safe at the source, and tell someone.' }
  ];

  const TRAD = [
    { title: 'Section 1: Introduction and Scope',
      body: '<p>This orientation applies to all personnel, subcontractors and visitors entering the premises as defined in Appendix A(i). The employer shall ensure, so far as is reasonably practicable, that all persons are made aware of the obligations set out in the relevant regulations.</p><ul><li>1.1 Purpose of this document</li><li>1.2 Definitions and abbreviations</li><li>1.3 Roles and responsibilities (see Table 1.3.2)</li></ul>' },
    { title: 'Section 4.2.1: Personal Protective Equipment',
      body: '<p>Personnel shall wear protective equipment in accordance with the hazard assessment completed pursuant to Section 3.8. Where the assessment identifies a risk of head injury, head protection conforming to the applicable standard shall be worn, maintained and replaced in accordance with the manufacturer\'s instructions and Section 9.4.</p><p>Exceptions are listed in Appendix C(ii).</p>' },
    { title: 'Knowledge Check',
      body: '<p><b>Q1.</b> Which of the following is NOT a requirement listed in Appendix C(ii), sub-clause 4?</p><ul><li>(a) The thing from Section 3.8</li><li>(b) The other thing from Section 9.4</li><li>(c) Both of the above</li><li>(d) None of the above, except where noted</li></ul>' }
  ];

  /* ================= SOUND (Web Audio, no files) ================= */
  const audio = { ctx: null, muted: false };
  function audioCtx() {
    if (audio.muted) return null;
    try {
      if (!audio.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audio.ctx = new AC();
      }
      if (audio.ctx.state === 'suspended') audio.ctx.resume();
      return audio.ctx;
    } catch (e) { return null; }
  }
  function tone(freq, start, dur, type = 'sine', vol = 0.14) {
    const c = audioCtx();
    if (!c) return;
    const t = c.currentTime + start;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  const sfx = {
    select: () => tone(440, 0, 0.06, 'sine', 0.08),
    found: () => { tone(660, 0, 0.12, 'triangle'); tone(990, 0.09, 0.22, 'triangle'); },
    miss: () => tone(170, 0, 0.16, 'sawtooth', 0.06),
    hint: () => { tone(520, 0, 0.1); tone(520, 0.14, 0.1); },
    siren: () => { for (let i = 0; i < 6; i++) tone(i % 2 ? 620 : 880, i * 0.32, 0.3, 'square', 0.05); },
    good: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.28, 'triangle')),
    ok: () => { tone(440, 0, 0.18, 'triangle'); tone(523, 0.16, 0.25, 'triangle'); },
    bad: () => { tone(230, 0, 0.25, 'sawtooth', 0.09); tone(150, 0.22, 0.4, 'sawtooth', 0.09); },
    win: () => [523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.3, 'triangle'))
  };
  const play = name => { try { sfx[name](); } catch (e) { /* audio is optional */ } };

  /* ================= STATE ================= */
  const state = {
    found: new Set(), hints: 0, misses: 0, choices: [], decIndex: 0,
    seconds: 0, locked: false, timer: null, tradIndex: 0, hintTimer: null,
    pre: null, post: null, quizMode: 'pre', quizOrder: [], answers: [], revealed: false
  };
  const scene = $('#scene');

  /* ================= HELPERS ================= */
  function show(id) {
    $$('.screen').forEach(s => s.classList.toggle('active', s.id === id));
    window.scrollTo(0, 0);
  }
  const fmtTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const hazard = id => HAZARDS.find(h => h.id === id);
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function currentScore() {
    const decisions = state.choices.reduce((sum, k, i) => sum + DECISIONS[i].options[k].points, 0);
    return Math.max(0, state.found.size * 100 + decisions - state.hints * 25 - state.misses * 5);
  }

  /* ================= TRADITIONAL BRIEFING ================= */
  function renderTrad() {
    const s = TRAD[state.tradIndex];
    const n = state.tradIndex + 1;
    $('#trad-slide').innerHTML =
      `<h2>${s.title}</h2>${s.body}
       <div class="tradmeta"><span>Slide ${n} of 47 &middot; ${47 - n} remaining</span><span>Estimated time: 6 hours</span></div>
       <div class="tradbar"><i style="width:${Math.round(n / 47 * 100)}%"></i></div>`;
    $('#trad-next').textContent = state.tradIndex === TRAD.length - 1 ? 'Next slide (44 more...)' : 'Next slide';
  }

  /* ================= QUIZ (before / after) ================= */
  function renderQuiz(mode) {
    state.quizMode = mode;
    state.revealed = false;
    state.answers = QUIZ.map(() => null);
    state.quizOrder = QUIZ.map(q => shuffle(q.opts.map((_, i) => i)));
    const pre = mode === 'pre';
    $('#quiz-tag').textContent = pre ? 'Quick knowledge check' : 'Knowledge check, round two';
    $('#quiz-title').textContent = pre ? 'Before you start' : 'Same 3 questions';
    $('#quiz-sub').textContent = pre
      ? 'Three questions, no pressure. We will ask them again after the simulation.'
      : 'Let us see what stuck after the hands-on training.';
    $('#quiz-skip').hidden = false;
    $('#quiz-next').textContent = pre ? 'Start the simulation →' : 'Check my answers';
    $('#quiz-next').disabled = true;
    $('#quiz-score').hidden = true;

    const host = $('#quiz-qs');
    host.innerHTML = '';
    QUIZ.forEach((item, qi) => {
      const card = document.createElement('div');
      card.className = 'card qcard';
      card.innerHTML = `<h3><span class="qn">${qi + 1}</span>${item.q}</h3><div class="qopts"></div><p class="qwhy" hidden>${item.why}</p>`;
      const opts = $('.qopts', card);
      state.quizOrder[qi].forEach(oi => {
        const b = document.createElement('button');
        b.className = 'qopt';
        b.textContent = item.opts[oi][0];
        b.dataset.q = qi; b.dataset.o = oi;
        b.addEventListener('click', () => pickAnswer(qi, oi));
        opts.appendChild(b);
      });
      host.appendChild(card);
    });
    show('quiz');
  }

  function pickAnswer(qi, oi) {
    if (state.revealed) return;
    state.answers[qi] = oi;
    $$(`.qopt[data-q="${qi}"]`).forEach(b => b.classList.toggle('sel', Number(b.dataset.o) === oi));
    $('#quiz-next').disabled = state.answers.some(a => a === null);
    play('select');
  }

  const quizScore = () => state.answers.reduce((n, a, qi) => n + (a !== null && QUIZ[qi].opts[a][1] ? 1 : 0), 0);

  function onQuizNext() {
    if (state.quizMode === 'pre') {
      state.pre = quizScore();
      startSim();
      return;
    }
    if (!state.revealed) {
      state.revealed = true;
      state.post = quizScore();
      QUIZ.forEach((item, qi) => {
        $$(`.qopt[data-q="${qi}"]`).forEach(b => {
          const ok = item.opts[Number(b.dataset.o)][1];
          b.disabled = true;
          if (ok) b.classList.add('right');
          else if (Number(b.dataset.o) === state.answers[qi]) b.classList.add('wrong');
        });
        $$('.qwhy')[qi].hidden = false;
      });
      const score = $('#quiz-score');
      score.hidden = false;
      score.textContent = `You got ${state.post} of ${QUIZ.length}.`;
      $('#quiz-skip').hidden = true;
      $('#quiz-next').textContent = 'See my results →';
      play(state.post === QUIZ.length ? 'good' : 'ok');
      return;
    }
    showResults();
  }

  function onQuizSkip() {
    if (state.quizMode === 'pre') { state.pre = null; startSim(); }
    else { state.post = null; showResults(); }
  }

  /* ================= SIMULATION ================= */
  function resetSim() {
    clearInterval(state.timer);
    clearTimeout(state.hintTimer);
    Object.assign(state, { found: new Set(), hints: 0, misses: 0, choices: [], decIndex: 0, seconds: 0, locked: false });
    $('#markers').innerHTML = '';
    $('#ripples').innerHTML = '';
    $$('.hz').forEach(g => g.classList.remove('hint'));
    $('#load-group').classList.remove('swing');
    $('#ladder-group').classList.remove('wobble');
    $('#decision').classList.remove('open');
    $('#decision').setAttribute('aria-hidden', 'true');
    $('#timer').textContent = '0:00';
    $('#found-total').textContent = HAZARDS.length;
    $('#checklist').innerHTML = HAZARDS.map(h => `<li data-id="${h.id}">? ? ?</li>`).join('');
    setFeedback('<h3 class="neon">Start scanning</h3><p>Click anything in the scene that could hurt someone. You will see why it matters and how to fix it.</p>');
    updateUI();
  }

  function startFlow() {
    resetSim();
    state.pre = null; state.post = null;
    renderQuiz('pre');
  }

  function startSim() {
    resetSim();
    show('sim');
    state.timer = setInterval(() => {
      state.seconds++;
      $('#timer').textContent = fmtTime(state.seconds);
    }, 1000);
  }

  function setFeedback(html) {
    const fb = $('#feedback');
    fb.innerHTML = html;
    fb.classList.remove('bump');
    void fb.offsetWidth;
    fb.classList.add('bump');
  }

  function updateUI() {
    const all = state.found.size === HAZARDS.length;
    $('#found-count').textContent = state.found.size;
    $('#score').textContent = currentScore();
    $('#btn-hint').disabled = all;
    const cont = $('#btn-continue');
    cont.textContent = all ? 'All found! Continue →' : "I'm done looking →";
    cont.classList.toggle('glow', all);
    cont.classList.toggle('ghost', !all);
    $('#scenehint').textContent = all
      ? 'Every hazard found. Nice work!'
      : 'Call out anything that looks dangerous, then click it.';
  }

  function toSvg(e) {
    const p = scene.createSVGPoint();
    p.x = e.clientX; p.y = e.clientY;
    return p.matrixTransform(scene.getScreenCTM().inverse());
  }

  function showHazardFeedback(h, repeat) {
    setFeedback(
      `<h3 class="neon">${repeat ? 'Already found: ' : ''}${h.title}</h3>
       <p><span class="tag why">Why</span>${h.why}</p>
       <p><span class="tag fix">Fix</span>${h.fix}</p>`);
  }

  function addMarker(h, n) {
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'marker');
    g.innerHTML = `<circle class="ring" cx="${h.cx}" cy="${h.cy}" r="30"/>
      <circle class="badge" cx="${h.cx + 24}" cy="${h.cy - 24}" r="13"/>
      <text x="${h.cx + 24}" y="${h.cy - 23}">${n}</text>`;
    $('#markers').appendChild(g);
  }

  function addRipple(pt) {
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('class', 'ripple');
    c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); c.setAttribute('r', 10);
    $('#ripples').appendChild(c);
    setTimeout(() => c.remove(), 750);
  }

  function onSceneClick(e) {
    if (state.locked) return;
    const g = e.target.closest('.hz');
    if (g) {
      const h = hazard(g.dataset.id);
      if (state.found.has(h.id)) { showHazardFeedback(h, true); return; }
      state.found.add(h.id);
      g.classList.remove('hint');
      addMarker(h, state.found.size);
      const li = $(`#checklist li[data-id="${h.id}"]`);
      li.textContent = '✔ ' + h.short;
      li.classList.add('done');
      showHazardFeedback(h, false);
      play('found');
    } else {
      state.misses++;
      addRipple(toSvg(e));
      const left = HAZARDS.length - state.found.size;
      setFeedback(`<h3 class="neon">Nothing dangerous there</h3><p>That area looks fine. Keep scanning: <b>${left}</b> hazard${left === 1 ? '' : 's'} still hiding.</p>`);
      play('miss');
    }
    updateUI();
  }

  function giveHint() {
    const next = HAZARDS.find(h => !state.found.has(h.id));
    if (!next) return;
    state.hints++;
    $$('.hz').forEach(g => g.classList.remove('hint'));
    $(`.hz[data-id="${next.id}"]`).classList.add('hint');
    clearTimeout(state.hintTimer);
    state.hintTimer = setTimeout(() => $$('.hz').forEach(g => g.classList.remove('hint')), 4000);
    play('hint');
    updateUI();
  }

  /* ================= DECISIONS ================= */
  function openDecision(i) {
    state.decIndex = i;
    const d = DECISIONS[i];
    if (i === 0) { clearInterval(state.timer); clearTimeout(state.hintTimer); $$('.hz').forEach(g => g.classList.remove('hint')); }
    state.locked = true;
    $('#load-group').classList.remove('swing');
    $('#ladder-group').classList.remove('wobble');
    $('#' + d.anim).classList.add(d.animClass);
    $('#dec-danger').innerHTML = `&#9888; ${d.danger}`;
    $('#dec-title').textContent = `${d.title} (${i + 1} of ${DECISIONS.length})`;
    $('#dec-scenario').innerHTML = d.scenario;
    $('#choices').innerHTML = Object.keys(d.prompts)
      .map(k => `<button class="choice" data-k="${k}"><b>${k}.</b>${d.prompts[k]}</button>`).join('');
    $('#outcome').className = 'outcome';
    $('#outcome').innerHTML = '';
    $('#btn-results').hidden = true;
    const ov = $('#decision');
    ov.classList.add('open');
    ov.setAttribute('aria-hidden', 'false');
    ov.scrollTop = 0;
    play('siren');
  }

  function pickChoice(k) {
    if (state.choices.length > state.decIndex) return;
    const d = DECISIONS[state.decIndex];
    state.choices.push(k);
    const o = d.options[k];
    $$('.choice').forEach(b => { b.disabled = true; b.classList.toggle('picked', b.dataset.k === k); });
    $('#outcome').className = 'outcome show';
    $('#outcome').innerHTML = `<strong class="${o.tone}">${o.label} (+${o.points})</strong><br>${o.text}<br><br><em>${o.lesson}</em>`;
    $('#' + d.anim).classList.remove(d.animClass);
    const last = state.decIndex === DECISIONS.length - 1;
    $('#btn-results').textContent = last ? 'Knowledge check →' : 'Next situation →';
    $('#btn-results').hidden = false;
    play(o.tone);
    updateUI();
  }

  function afterDecision() {
    if (state.decIndex < DECISIONS.length - 1) { openDecision(state.decIndex + 1); return; }
    $('#decision').classList.remove('open');
    $('#decision').setAttribute('aria-hidden', 'true');
    renderQuiz('post');
  }

  /* ================= RESULTS ================= */
  function showResults() {
    $('#decision').classList.remove('open');
    const total = currentScore();
    const rating = total >= 900 ? 'Site Safety Champion' : total >= 600 ? 'Safety Ready' : 'Needs More Practice';
    $('#rating').textContent = rating;
    $('#r-found').textContent = `${state.found.size}/${HAZARDS.length}`;
    $('#r-decision').textContent = `${state.choices.filter(c => c === 'A').length}/${DECISIONS.length}`;
    $('#r-hints').textContent = state.hints;
    $('#r-time').textContent = fmtTime(state.seconds);

    const missed = HAZARDS.filter(h => !state.found.has(h.id));
    $('#missed').hidden = missed.length === 0;
    $('#missed-list').innerHTML = missed.map(h => `<li><b>${h.title}.</b> ${h.fix}</li>`).join('');

    const qc = $('#quizcompare');
    if (state.post === null) {
      qc.hidden = true;
    } else {
      qc.hidden = false;
      const hasPre = state.pre !== null;
      $('#qc-pre').textContent = hasPre ? `${state.pre}/${QUIZ.length}` : '-';
      $('#qc-post').textContent = `${state.post}/${QUIZ.length}`;
      let msg;
      if (!hasPre) msg = 'You skipped the first check, so there is nothing to compare yet.';
      else if (state.post > state.pre) msg = `${state.post - state.pre} more correct after the hands-on training.`;
      else if (state.post === state.pre) msg = 'Same score both times. Try a different path next round.';
      else msg = 'Fewer correct this time. That is what repeat practice is for.';
      $('#qc-msg').textContent = msg + ' This is one quick run, not a study.';
    }

    show('results');
    play('win');
    const el = $('#final-score');
    const t0 = performance.now(), dur = 1100;
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(total * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ================= WIRING ================= */
  scene.addEventListener('click', onSceneClick);
  $('#btn-hint').addEventListener('click', giveHint);
  $('#btn-continue').addEventListener('click', () => openDecision(0));
  $('#choices').addEventListener('click', e => { const b = e.target.closest('.choice'); if (b) pickChoice(b.dataset.k); });
  $('#btn-results').addEventListener('click', afterDecision);
  $('#btn-start').addEventListener('click', startFlow);
  $('#btn-again').addEventListener('click', startFlow);
  $('#btn-restart').addEventListener('click', startFlow);
  $('#btn-home').addEventListener('click', () => { clearInterval(state.timer); show('intro'); });
  $('#btn-vr').addEventListener('click', () => show('vr'));
  $('#vr-back').addEventListener('click', () => show('results'));
  $('#btn-trad').addEventListener('click', () => { state.tradIndex = 0; renderTrad(); show('trad'); });
  $('#trad-next').addEventListener('click', () => {
    if (state.tradIndex < TRAD.length - 1) { state.tradIndex++; renderTrad(); } else { startFlow(); }
  });
  $('#trad-skip').addEventListener('click', startFlow);
  $('#quiz-next').addEventListener('click', onQuizNext);
  $('#quiz-skip').addEventListener('click', onQuizSkip);
  $('#presenter').addEventListener('change', e => document.body.classList.toggle('presenter', e.target.checked));
  $('#btn-mute').addEventListener('click', () => {
    audio.muted = !audio.muted;
    $('#btn-mute').textContent = audio.muted ? '🔇 Sound off' : '🔊 Sound on';
    $('#btn-mute').setAttribute('aria-pressed', String(audio.muted));
    if (!audio.muted) play('select');
  });

  resetSim();
})();
