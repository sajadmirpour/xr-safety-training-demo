/* XR Safety Training demo: "Day 1 on Site"
   Plain JavaScript, no dependencies. Open index.html in any browser. */
(() => {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ================= CONTENT =================*/
  /* Each scenario is worth up to 1000: 7 hazards x 100, plus 300 from its decisions. */
  const SCENARIOS = [
    {
      id: 'construction', name: 'Construction site', where: 'on the construction site', svg: 'scene-construction',
      hazards: [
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
      ],
      decisions: [
        { anim: 'load-group', animClass: 'swing', danger: 'Something just went wrong',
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
        { anim: 'ladder-group', animClass: 'wobble', danger: 'Another situation',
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
      ]
    },
    {
      id: 'warehouse', name: 'Warehouse', where: 'in the warehouse', svg: 'scene-warehouse',
      hazards: [
        { id: 'forklift', short: 'Pedestrian behind forklift', cx: 640, cy: 330,
          title: 'Pedestrian in a reversing forklift\'s path',
          why: 'Forklift drivers have large blind spots, especially when reversing. Someone wearing earbuds may not hear the warning beeper.',
          fix: 'Keep pedestrians in marked walkways, make eye contact with drivers, and no earbuds on the warehouse floor.' },
        { id: 'rack', short: 'Overloaded racking', cx: 235, cy: 125,
          title: 'Overloaded racking',
          why: 'The top beam is bending and boxes hang over the edge. Overloaded racking can collapse or drop stock on people below.',
          fix: 'Follow the posted load limits, keep loads inside the shelf, and report bent beams or uprights so the bay can be unloaded and inspected.' },
        { id: 'climb', short: 'Standing on boxes', cx: 106, cy: 262,
          title: 'Worker standing on stacked boxes',
          why: 'Boxes are not built to stand on. They can crush or slide, and a fall from this height can cause serious injury.',
          fix: 'Use a proper step ladder or order picker. Never climb the racking or the stock.' },
        { id: 'exit', short: 'Blocked fire exit', cx: 866, cy: 330,
          title: 'Blocked fire exit',
          why: 'In a fire, every second counts. Boxes in front of the exit can trap people inside.',
          fix: 'Keep exits and the routes to them clear at all times. Move the boxes now.' },
        { id: 'spill', short: 'Oil spill', cx: 380, cy: 486,
          title: 'Unmarked oil spill',
          why: 'A slick floor causes slips and falls, and can make a forklift skid.',
          fix: 'Put out a warning sign straight away, then clean it up with the spill kit and find the leak.' },
        { id: 'lift', short: 'Unsafe lifting', cx: 735, cy: 480,
          title: 'Lifting with a bent back',
          why: 'Lifting a heavy box with a bent back and straight legs puts the strain on the spine. It is a common way to injure your back.',
          fix: 'Bend the knees, keep the back straight and the load close. Use a trolley or a second person for heavy items.' },
        { id: 'pallet', short: 'Damaged pallet', cx: 225, cy: 470,
          title: 'Damaged pallet with a leaning stack',
          why: 'Broken boards can give way, and the leaning stack can topple onto someone walking past.',
          fix: 'Take damaged pallets out of use, restack loads squarely and wrap them if needed.' }
      ],
      decisions: [
        { anim: 'forklift-group', animClass: 'reversing', danger: 'Something just went wrong',
          scenario: 'The forklift starts reversing down the aisle. Your coworker <strong>Priya</strong> is walking right behind it, wearing earbuds and looking at her phone. The reversing beeper is going, but she has not noticed. <strong>What do you do?</strong>',
          prompts: {
            A: 'Wave both arms and shout to the driver to stop, then call Priya out of the aisle.',
            B: 'Run behind the forklift and pull Priya out of the way.',
            C: 'Do nothing. The reversing beeper is warning enough.' },
          options: {
            A: { points: 300, tone: 'good', label: 'Excellent call',
                 text: 'The driver sees you and brakes. Priya pulls out an earbud, sees the forklift and steps into the marked walkway.',
                 lesson: 'Get the driver\'s attention and stop the vehicle first, then get people out of the aisle.' },
            B: { points: 100, tone: 'ok', label: 'Brave, but risky',
                 text: 'You reach Priya in time, but for a few seconds you were both in the blind spot of a moving forklift.',
                 lesson: 'Never walk behind a moving forklift. Stop the vehicle first, then deal with people.' },
            C: { points: 0, tone: 'bad', label: 'Alarms are not enough',
                 text: 'Priya cannot hear the beeper over her music. The forklift clips her trolley and knocks her off balance.',
                 lesson: 'An alarm only works if people can hear it. If you see the danger, you act.' } } }
      ]
    }
  ];

  /* How each demo hazard would become a VR interaction (flip cards on the VR page). */
  const VR_CARDS = [
    { site: 'Construction', name: 'No hard hat', today: 'Click the worker who is not wearing one.',
      vr: 'Pick a hard hat off the rack and put it on your own head. The site gate will not open until you do.' },
    { site: 'Construction', name: 'Missing guardrail', today: 'Click the open edge.',
      vr: 'Walk up to the edge and look down. Clip your harness to an anchor point before the game lets you closer.' },
    { site: 'Construction', name: 'Unsecured ladder', today: 'Click the ladder.',
      vr: 'Grab the ladder and feel it wobble. Move the base to firm ground and tie it off at the top.' },
    { site: 'Construction', name: 'Suspended load', today: 'Pick option A, B or C.',
      vr: 'The load swings overhead at full scale. Raise your arm to give the crane operator the stop signal.' },
    { site: 'Warehouse', name: 'Reversing forklift', today: 'Pick option A, B or C.',
      vr: 'Hear the beeper coming from behind you. Step into the marked walkway and wave the driver down.' },
    { site: 'Warehouse', name: 'Blocked fire exit', today: 'Click the boxes by the door.',
      vr: 'The fire alarm sounds and you have to get out. The boxes block the door until you clear them.' },
    { site: 'Warehouse', name: 'Unsafe lifting', today: 'Click the worker bending over.',
      vr: 'The headset tracks your posture as you lift. Bend your back instead of your knees and you get instant feedback.' },
    { site: 'Warehouse', name: 'Oil spill', today: 'Click the puddle.',
      vr: 'Grab a wet-floor sign and the spill kit from the shelf, and make the area safe yourself.' }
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
    plan: [0, 1], si: 0, results: [],
    found: new Set(), hints: 0, misses: 0, choices: [], decIndex: 0,
    seconds: 0, locked: false, timer: null, hintTimer: null, tradIndex: 0, vrReturn: 'results'
  };
  const scn = () => SCENARIOS[state.plan[state.si]];
  const svg = () => document.getElementById(scn().svg);

  /* ================= HELPERS ================= */
  function show(id) {
    $$('.screen').forEach(s => s.classList.toggle('active', s.id === id));
    window.scrollTo(0, 0);
  }
  const fmtTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const hazard = id => scn().hazards.find(h => h.id === id);

  function currentScore() {
    const decisions = state.choices.reduce((sum, k, i) => sum + scn().decisions[i].options[k].points, 0);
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

  /* ================= RUN / SCENARIO FLOW ================= */
  function startRun(plan) {
    state.plan = plan;
    state.si = 0;
    state.results = [];
    startScenario();
  }

  function resetScenario() {
    clearInterval(state.timer);
    clearTimeout(state.hintTimer);
    Object.assign(state, { found: new Set(), hints: 0, misses: 0, choices: [], decIndex: 0, seconds: 0, locked: false });
    const s = scn();
    $$('.scene').forEach(el => el.classList.toggle('off', el.id !== s.svg));
    $$('.markers, .ripples').forEach(g => { g.innerHTML = ''; });
    $$('.hz').forEach(g => g.classList.remove('hint'));
    SCENARIOS.forEach(sc => sc.decisions.forEach(d => $('#' + d.anim).classList.remove(d.animClass)));
    $('#decision').classList.remove('open');
    $('#decision').setAttribute('aria-hidden', 'true');
    $('#timer').textContent = '0:00';
    $('#found-total').textContent = s.hazards.length;
    $('#shift-label').textContent = state.plan.length > 1
      ? `Shift ${state.si + 1} of ${state.plan.length} · ${s.name}` : s.name;
    $('#checklist').innerHTML = s.hazards.map(h => `<li data-id="${h.id}">? ? ?</li>`).join('');
    setFeedback(`<h3 class="neon">Start scanning</h3><p>You are ${s.where}. Click anything that could hurt someone. You will see why it matters and how to fix it.</p>`);
    updateUI();
  }

  function startScenario() {
    resetScenario();
    show('sim');
    state.timer = setInterval(() => {
      state.seconds++;
      $('#timer').textContent = fmtTime(state.seconds);
    }, 1000);
  }

  function finishScenario() {
    $('#decision').classList.remove('open');
    $('#decision').setAttribute('aria-hidden', 'true');
    const s = scn();
    state.results.push({
      name: s.name,
      score: currentScore(),
      found: state.found.size,
      total: s.hazards.length,
      best: state.choices.filter((k, i) => s.decisions[i].options[k].tone === 'good').length,
      decisions: s.decisions.length,
      hints: state.hints,
      seconds: state.seconds,
      missed: s.hazards.filter(h => !state.found.has(h.id))
    });
    if (state.si < state.plan.length - 1) showShiftDone();
    else showResults();
  }

  function showShiftDone() {
    const r = state.results[state.results.length - 1];
    const next = SCENARIOS[state.plan[state.si + 1]];
    $('#sd-eyebrow').textContent = `Shift ${state.si + 1} complete`;
    $('#sd-title').textContent = `${r.name} done`;
    $('#sd-score').textContent = r.score;
    $('#sd-found').textContent = `${r.found}/${r.total}`;
    $('#sd-best').textContent = `${r.best}/${r.decisions}`;
    $('#sd-hints').textContent = r.hints;
    $('#sd-next-line').textContent = `Next placement: the ${next.name.toLowerCase()}.`;
    $('#sd-next').textContent = `Start Shift ${state.si + 2}: ${next.name} →`;
    show('shiftdone');
    play('good');
  }

  /* ================= SIMULATION ================= */
  function setFeedback(html) {
    const fb = $('#feedback');
    fb.innerHTML = html;
    fb.classList.remove('bump');
    void fb.offsetWidth;
    fb.classList.add('bump');
  }

  function updateUI() {
    const total = scn().hazards.length;
    const all = state.found.size === total;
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

  function toSvg(e, el) {
    const p = el.createSVGPoint();
    p.x = e.clientX; p.y = e.clientY;
    return p.matrixTransform(el.getScreenCTM().inverse());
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
    $('.markers', svg()).appendChild(g);
  }

  function addRipple(pt) {
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('class', 'ripple');
    c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); c.setAttribute('r', 10);
    $('.ripples', svg()).appendChild(c);
    setTimeout(() => c.remove(), 750);
  }

  function onSceneClick(e) {
    if (state.locked || e.currentTarget.id !== scn().svg) return;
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
      addRipple(toSvg(e, e.currentTarget));
      const left = scn().hazards.length - state.found.size;
      setFeedback(`<h3 class="neon">Nothing dangerous there</h3><p>That area looks fine. Keep scanning: <b>${left}</b> hazard${left === 1 ? '' : 's'} still hiding.</p>`);
      play('miss');
    }
    updateUI();
  }

  function giveHint() {
    const next = scn().hazards.find(h => !state.found.has(h.id));
    if (!next) return;
    state.hints++;
    $$('.hz').forEach(g => g.classList.remove('hint'));
    $(`.hz[data-id="${next.id}"]`, svg()).classList.add('hint');
    clearTimeout(state.hintTimer);
    state.hintTimer = setTimeout(() => $$('.hz').forEach(g => g.classList.remove('hint')), 4000);
    play('hint');
    updateUI();
  }

  /* ================= DECISIONS ================= */
  function openDecision(i) {
    const list = scn().decisions;
    const d = list[i];
    state.decIndex = i;
    if (i === 0) { clearInterval(state.timer); clearTimeout(state.hintTimer); $$('.hz').forEach(g => g.classList.remove('hint')); }
    state.locked = true;
    list.forEach(x => $('#' + x.anim).classList.remove(x.animClass));
    $('#' + d.anim).classList.add(d.animClass);
    $('#dec-danger').innerHTML = `&#9888; ${d.danger}`;
    $('#dec-title').textContent = list.length > 1 ? `Decision time (${i + 1} of ${list.length})` : 'Decision time';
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
    const list = scn().decisions;
    const d = list[state.decIndex];
    state.choices.push(k);
    const o = d.options[k];
    $$('.choice').forEach(b => { b.disabled = true; b.classList.toggle('picked', b.dataset.k === k); });
    $('#outcome').className = 'outcome show';
    $('#outcome').innerHTML = `<strong class="${o.tone}">${o.label} (+${o.points})</strong><br>${o.text}<br><br><em>${o.lesson}</em>`;
    $('#' + d.anim).classList.remove(d.animClass);
    const lastDecision = state.decIndex === list.length - 1;
    const lastShift = state.si === state.plan.length - 1;
    $('#btn-results').textContent = !lastDecision ? 'Next situation →'
      : lastShift ? 'See my results →' : 'Finish this shift →';
    $('#btn-results').hidden = false;
    play(o.tone);
    updateUI();
  }

  function afterDecision() {
    if (state.decIndex < scn().decisions.length - 1) openDecision(state.decIndex + 1);
    else finishScenario();
  }

  /* ================= RESULTS ================= */
  function showResults() {
    $('#decision').classList.remove('open');
    const rs = state.results;
    const sum = key => rs.reduce((n, r) => n + r[key], 0);
    const total = sum('score');
    const max = rs.length * 1000;
    const pct = max ? total / max : 0;
    $('#rating').textContent = pct >= 0.9 ? 'Site Safety Champion' : pct >= 0.6 ? 'Safety Ready' : 'Needs More Practice';
    $('#final-max').textContent = `/ ${max}`;
    $('#r-found').textContent = `${sum('found')}/${sum('total')}`;
    $('#r-decision').textContent = `${sum('best')}/${sum('decisions')}`;
    $('#r-hints').textContent = sum('hints');
    $('#r-time').textContent = fmtTime(sum('seconds'));

    $('#shift-scores').innerHTML = rs.length > 1 ? rs.map((r, i) =>
      `<div class="card shiftcard"><h3>Shift ${i + 1}: ${r.name}</h3><b>${r.score}</b> / 1000
       <p>${r.found}/${r.total} hazards &middot; ${r.best}/${r.decisions} best calls</p></div>`).join('') : '';

    const missed = rs.flatMap(r => r.missed.map(h => ({ site: r.name, h })));
    $('#missed').hidden = missed.length === 0;
    $('#missed-list').innerHTML = missed.map(m => `<li><b>${rs.length > 1 ? m.site + ': ' : ''}${m.h.title}.</b> ${m.h.fix}</li>`).join('');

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

  /* ================= VR PAGE ================= */
  function renderVrCards() {
    $('#flipgrid').innerHTML = VR_CARDS.map(c => `
      <div class="flip" role="button" tabindex="0" aria-pressed="false" aria-label="${c.name}: show how this works in VR">
        <span class="flip-inner">
          <span class="face front"><span class="site">${c.site}</span><h3>${c.name}</h3>
            <p><b>Today:</b> ${c.today}</p><span class="tap">Tap to see it in VR &#8635;</span></span>
          <span class="face back"><span class="site">${c.site} &middot; in VR</span><h3>${c.name}</h3>
            <p>${c.vr}</p><span class="tap">Tap to flip back &#8635;</span></span>
        </span>
      </div>`).join('');
  }

  function openVr(from) {
    state.vrReturn = from;
    $('#vr-back').innerHTML = from === 'results' ? '&larr; Back to results' : '&larr; Back to start';
    $$('.flip').forEach(f => { f.classList.remove('flipped'); f.setAttribute('aria-pressed', 'false'); });
    show('vr');
  }

  /* ================= WIRING ================= */
  renderVrCards();
  const toggleFlip = f => {
    const on = f.classList.toggle('flipped');
    f.setAttribute('aria-pressed', String(on));
    play('select');
  };
  $('#flipgrid').addEventListener('click', e => { const f = e.target.closest('.flip'); if (f) toggleFlip(f); });
  $('#flipgrid').addEventListener('keydown', e => {
    const f = e.target.closest('.flip');
    if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggleFlip(f); }
  });
  $$('.vrnav [data-target]').forEach(b => b.addEventListener('click', () => {
    const el = document.getElementById(b.dataset.target);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  $('#btn-vr-intro').addEventListener('click', () => openVr('intro'));
  $$('.scene').forEach(el => el.addEventListener('click', onSceneClick));
  $('#btn-hint').addEventListener('click', giveHint);
  $('#btn-continue').addEventListener('click', () => openDecision(0));
  $('#choices').addEventListener('click', e => { const b = e.target.closest('.choice'); if (b) pickChoice(b.dataset.k); });
  $('#btn-results').addEventListener('click', afterDecision);
  $('#btn-start').addEventListener('click', () => startRun([0, 1]));
  $('#btn-only-construction').addEventListener('click', () => startRun([0]));
  $('#btn-only-warehouse').addEventListener('click', () => startRun([1]));
  $('#btn-again').addEventListener('click', () => startRun(state.plan));
  $('#btn-restart').addEventListener('click', () => startRun(state.plan));
  $('#sd-next').addEventListener('click', () => { state.si++; startScenario(); });
  $('#sd-skip').addEventListener('click', showResults);
  $('#btn-home').addEventListener('click', () => { clearInterval(state.timer); show('intro'); });
  $('#btn-vr').addEventListener('click', () => openVr('results'));
  $('#vr-back').addEventListener('click', () => show(state.vrReturn === 'results' ? 'results' : 'intro'));
  $('#btn-trad').addEventListener('click', () => { state.tradIndex = 0; renderTrad(); show('trad'); });
  $('#trad-next').addEventListener('click', () => {
    if (state.tradIndex < TRAD.length - 1) { state.tradIndex++; renderTrad(); } else { startRun([0, 1]); }
  });
  $('#trad-skip').addEventListener('click', () => startRun([0, 1]));
  $('#presenter').addEventListener('change', e => document.body.classList.toggle('presenter', e.target.checked));
  $('#btn-mute').addEventListener('click', () => {
    audio.muted = !audio.muted;
    $('#btn-mute').textContent = audio.muted ? '🔇 Sound off' : '🔊 Sound on';
    $('#btn-mute').setAttribute('aria-pressed', String(audio.muted));
    if (!audio.muted) play('select');
  });

  resetScenario();
})();
