/* XR Safety Training demo: "Day 1 on Site"
   Plain JavaScript, no dependencies. Open index.html in any browser. */
(() => {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- content ---------- */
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

  const DECISION = {
    options: {
      A: { points: 300, tone: 'good', label: 'Excellent call',
           text: 'You shout "STOP!", give the stop signal to the crane operator and pull Sam out of the drop zone. The load halts and swings clear.',
           lesson: 'Everyone on site has stop-work authority. Stopping the hazard first and clearing the area is exactly what you want to practise.' },
      B: { points: 0, tone: 'bad', label: 'Dangerous assumption',
           text: 'You keep inspecting, assuming the operator and rigger have it covered. The load swings low and clips Sam.',
           lesson: '"Someone else has it" is how incidents happen. If you see a hazard, you act, because nobody else may have noticed.' },
      C: { points: 100, tone: 'ok', label: 'Brave, but risky',
           text: 'You sprint under the load and shove Sam clear. He is safe, but you were in the drop zone too, and the load was still moving.',
           lesson: 'The instinct is good, but a second person under the load doubles the risk. Stop the crane first, then clear people.' }
    },
    prompts: {
      A: 'Shout "STOP!", signal the crane operator to halt and pull Sam out from under the load.',
      B: 'Keep inspecting. The operator and rigger should have it under control.',
      C: 'Run under the load and push Sam out of the way yourself.'
    }
  };

  const TRAD = [
    { title: 'Section 1: Introduction and Scope',
      body: '<p>This orientation applies to all personnel, subcontractors and visitors entering the premises as defined in Appendix A(i). The employer shall ensure, so far as is reasonably practicable, that all persons are made aware of the obligations set out in the relevant regulations.</p><ul><li>1.1 Purpose of this document</li><li>1.2 Definitions and abbreviations</li><li>1.3 Roles and responsibilities (see Table 1.3.2)</li></ul>' },
    { title: 'Section 4.2.1: Personal Protective Equipment',
      body: '<p>Personnel shall wear protective equipment in accordance with the hazard assessment completed pursuant to Section 3.8. Where the assessment identifies a risk of head injury, head protection conforming to the applicable standard shall be worn, maintained and replaced in accordance with the manufacturer\'s instructions and Section 9.4.</p><p>Exceptions are listed in Appendix C(ii).</p>' },
    { title: 'Knowledge Check',
      body: '<p><b>Q1.</b> Which of the following is NOT a requirement listed in Appendix C(ii), sub-clause 4?</p><ul><li>(a) The thing from Section 3.8</li><li>(b) The other thing from Section 9.4</li><li>(c) Both of the above</li><li>(d) None of the above, except where noted</li></ul>' }
  ];

  /* ---------- state ---------- */
  const state = { found: new Set(), hints: 0, misses: 0, choice: null, seconds: 0, locked: false, timer: null, tradIndex: 0, hintTimer: null };

  const scene = $('#scene');

  /* ---------- helpers ---------- */
  function show(id) {
    $$('.screen').forEach(s => s.classList.toggle('active', s.id === id));
    window.scrollTo(0, 0);
  }
  const fmtTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const hazard = id => HAZARDS.find(h => h.id === id);

  function currentScore() {
    const decision = state.choice ? DECISION.options[state.choice].points : 0;
    return Math.max(0, state.found.size * 100 + decision - state.hints * 25 - state.misses * 5);
  }

  /* ---------- traditional briefing ---------- */
  function renderTrad() {
    const s = TRAD[state.tradIndex];
    const n = state.tradIndex + 1;
    $('#trad-slide').innerHTML =
      `<h2>${s.title}</h2>${s.body}
       <div class="tradmeta"><span>Slide ${n} of 47 &middot; ${47 - n} remaining</span><span>Estimated time: 6 hours</span></div>
       <div class="tradbar"><i style="width:${Math.round(n / 47 * 100)}%"></i></div>`;
    const last = state.tradIndex === TRAD.length - 1;
    $('#trad-next').textContent = last ? 'Next slide (44 more...)' : 'Next slide';
  }

  /* ---------- simulation ---------- */
  function resetSim() {
    clearInterval(state.timer);
    clearTimeout(state.hintTimer);
    Object.assign(state, { found: new Set(), hints: 0, misses: 0, choice: null, seconds: 0, locked: false });
    $('#markers').innerHTML = '';
    $('#ripples').innerHTML = '';
    $$('.hz').forEach(g => g.classList.remove('hint'));
    $('#load-group').classList.remove('swing');
    $('#decision').classList.remove('open');
    $('#decision').setAttribute('aria-hidden', 'true');
    $('#timer').textContent = '0:00';
    $('#found-total').textContent = HAZARDS.length;
    $('#checklist').innerHTML = HAZARDS.map(h => `<li data-id="${h.id}">? ? ?</li>`).join('');
    setFeedback('<h3 class="neon">Start scanning</h3><p>Click anything in the scene that could hurt someone. You will see why it matters and how to fix it.</p>');
    updateUI();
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
    } else {
      state.misses++;
      addRipple(toSvg(e));
      const left = HAZARDS.length - state.found.size;
      setFeedback(`<h3 class="neon">Nothing dangerous there</h3><p>That area looks fine. Keep scanning: <b>${left}</b> hazard${left === 1 ? '' : 's'} still hiding.</p>`);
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
    updateUI();
  }

  /* ---------- decision ---------- */
  function openDecision() {
    clearInterval(state.timer);
    clearTimeout(state.hintTimer);
    $$('.hz').forEach(g => g.classList.remove('hint'));
    state.locked = true;
    $('#load-group').classList.add('swing');
    $('#choices').innerHTML = Object.keys(DECISION.prompts)
      .map(k => `<button class="choice" data-k="${k}"><b>${k}.</b>${DECISION.prompts[k]}</button>`).join('');
    $('#outcome').className = 'outcome';
    $('#outcome').innerHTML = '';
    $('#btn-results').hidden = true;
    const ov = $('#decision');
    ov.classList.add('open');
    ov.setAttribute('aria-hidden', 'false');
  }

  function pickChoice(k) {
    if (state.choice) return;
    state.choice = k;
    const o = DECISION.options[k];
    $$('.choice').forEach(b => { b.disabled = true; b.classList.toggle('picked', b.dataset.k === k); });
    $('#outcome').className = 'outcome show';
    $('#outcome').innerHTML = `<strong class="${o.tone}">${o.label} (+${o.points})</strong><br>${o.text}<br><br><em>${o.lesson}</em>`;
    $('#load-group').classList.remove('swing');
    $('#btn-results').hidden = false;
    updateUI();
  }

  /* ---------- results ---------- */
  function showResults() {
    $('#decision').classList.remove('open');
    $('#decision').setAttribute('aria-hidden', 'true');
    const total = currentScore();
    const rating = total >= 900 ? 'Site Safety Champion' : total >= 600 ? 'Safety Ready' : 'Needs More Practice';
    $('#rating').textContent = rating;
    $('#r-found').textContent = `${state.found.size}/${HAZARDS.length}`;
    $('#r-decision').textContent = state.choice ? DECISION.options[state.choice].label : '-';
    $('#r-hints').textContent = state.hints;
    $('#r-time').textContent = fmtTime(state.seconds);

    const missed = HAZARDS.filter(h => !state.found.has(h.id));
    $('#missed').hidden = missed.length === 0;
    $('#missed-list').innerHTML = missed.map(h => `<li><b>${h.title}.</b> ${h.fix}</li>`).join('');

    show('results');
    const el = $('#final-score');
    const t0 = performance.now(), dur = 1100;
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(total * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- wiring ---------- */
  scene.addEventListener('click', onSceneClick);
  $('#btn-hint').addEventListener('click', giveHint);
  $('#btn-continue').addEventListener('click', openDecision);
  $('#choices').addEventListener('click', e => { const b = e.target.closest('.choice'); if (b) pickChoice(b.dataset.k); });
  $('#btn-results').addEventListener('click', showResults);
  $('#btn-start').addEventListener('click', startSim);
  $('#btn-again').addEventListener('click', startSim);
  $('#btn-restart').addEventListener('click', startSim);
  $('#btn-home').addEventListener('click', () => { clearInterval(state.timer); show('intro'); });
  $('#btn-trad').addEventListener('click', () => { state.tradIndex = 0; renderTrad(); show('trad'); });
  $('#trad-next').addEventListener('click', () => {
    if (state.tradIndex < TRAD.length - 1) { state.tradIndex++; renderTrad(); } else { startSim(); }
  });
  $('#trad-skip').addEventListener('click', startSim);
  $('#presenter').addEventListener('change', e => document.body.classList.toggle('presenter', e.target.checked));

  resetSim();
})();
