/* Armadurak · Armaduras — armaduren ezagutza-jokoa / juego de reconocimiento de armaduras */
(function () {
  'use strict';

  /* ================= Testuak / Textos ================= */
  const T = {
    eu: {
      title: 'Armadurak',
      subtitle: 'Armaduren ezagutza-jokoa · Sol giltza',
      players: 'Jokalariak', addPlayer: '+ Jokalaria gehitu', playerN: n => `Jokalaria ${n}`, namePh: 'Izena',
      settings: 'Ezarpenak', gameTime: 'Jokoaren iraupena', answerTime: 'Erantzuteko denbora',
      maxAcc: 'Gehienezko alterazioak', rebound: 'Errebotea',
      pts0: 'Puntuak, 0 alterazio', pts7: 'Puntuak, 7 alterazio', factorLbl: f => `Faktorea: ×${f} alterazio bakoitzeko`,
      rbNext: 'Hurrengo jokalariari', rbAll: 'Jokalari guztiei (txandaka)', rbNone: 'Errebote gabe',
      pointsTable: 'Puntuazio-taula', accRow: 'Alterazioak', ptsRow: 'Puntuak',
      rules: 'Jokoaren arauak',
      rulesList: (p0, p7, f) => [
        'Txanda bakoitzean, jokalari bati armadura bat eta modu bat (maiorra edo minorra) agertzen zaizkio, eta tonalitatea ozen esan behar du. Adibidez: hiru bemol eta minorra → Do minorra.',
        'Irakasleak zuzentzen du une berean: O tekla (Ongi) erantzuna zuzena bada, eta G tekla (Gaizki) okerra bada. Pantailako botoiak ere erabil daitezke.',
        `Puntuak alterazio kopuruaren araberakoak dira: 0 alterazio = ${p0} puntu, eta alterazio bakoitzak ×${f} biderkatzen du (7 alterazio = ${p7} puntu). Ezarpenetan alda daitezke.`,
        'Denbora aurrera joan ahala, lor daitekeen puntuazioa jaisten doa (azken unean %25 baino ez da geratzen).',
        'Huts egiten bada edo denbora agortzen bada, ez da punturik lortzen: erantzun zuzena erakusten da eta hurrengo jokalariaren txanda da.',
        'Txanden ordena beti bera da. Jokoaren denbora amaitzean, uneko erronda bukatzen da (azken jokalariak ere erantzuten du) eta emaitzak agertzen dira.',
        'Jokalari bakoitzak alterazio kopuru guztiak modu orekatuan jasotzen ditu, baina ordena aldakorrean, eta lor ditzakeen puntuen guztizkoa antzekoa da guztientzat.',
        'Partida batean jokalari bati ez zaio armadurarik errepikatzen (bi moduak barne), eta ezin dira bi armadura berdin jarraian agertu.'
      ],
      start: 'Hasi!',
      gameClock: 'Denbora', round: 'Erronda', sound: 'Soinua', pause: 'Gelditu', quit: 'Amaitu',
      lastRound: 'Azken erronda!', scores: 'Puntuazioak', turn: 'Txanda', reboundTag: 'Errebotea!',
      question: 'Zein tonalitate da?', possible: 'Puntu posibleak:',
      maj: 'maiorra', min: 'minorra', MAJ: 'MAIORRA', MIN: 'MINORRA',
      ok: 'Ongi!', ko: 'Gaizki!', timeout: 'Denbora agortu da!',
      okBtn: 'Ongi', koBtn: 'Gaizki', judgeHint: 'Jokalariak ozen erantzuten du · Irakasleak: O = Ongi · G = Gaizki',
      plus: p => `+${p} puntu`, answered: 'Erantzuna:', correctWas: 'Tonalitate zuzena:',
      reboundTo: 'Errebotea →', continue: 'Jarraitu',
      paused: 'Jokoa geldituta', resume: 'Jarraitu',
      quitConfirm: 'Jokoa orain amaitu eta emaitzak ikusi?', yes: 'Bai', no: 'Ez',
      results: 'Emaitzak', again: 'Berriro jokatu', home: 'Hasierara',
      thPlayer: 'Jokalaria', thPts: 'Puntuak', thHits: 'Asmatuak', thReb: 'Erreboteak', thTurns: 'Txandak', thMax: 'Puntu posibleak',
      resultsNote: (r, t) => `${r} erronda · jokalari bakoitzak ${t} txanda`,
      tie: 'Berdinketa!',
      sigAlt: (n, t) => n === 0 ? 'Alteraziorik gabeko armadura' : `${n} ${t === 's' ? 'diese' : 'bemol'}eko armadura`,
      footer: 'Armadurak · Sol giltzako armadurak · Euskaraz eta gaztelaniaz',
      needPlayers: 'Gutxienez jokalari bat behar da.'
    },
    es: {
      title: 'Armaduras',
      subtitle: 'Juego de reconocimiento de armaduras · Clave de sol',
      players: 'Jugadores', addPlayer: '+ Añadir jugador', playerN: n => `Jugador ${n}`, namePh: 'Nombre',
      settings: 'Ajustes', gameTime: 'Duración del juego', answerTime: 'Tiempo de respuesta',
      maxAcc: 'Alteraciones máximas', rebound: 'Rebote',
      pts0: 'Puntos con 0 alteraciones', pts7: 'Puntos con 7 alteraciones', factorLbl: f => `Factor: ×${f} por alteración`,
      rbNext: 'Al siguiente jugador', rbAll: 'A todos (por turnos)', rbNone: 'Sin rebote',
      pointsTable: 'Tabla de puntuación', accRow: 'Alteraciones', ptsRow: 'Puntos',
      rules: 'Reglas del juego',
      rulesList: (p0, p7, f) => [
        'En cada turno, a un jugador le aparece una armadura y un modo (mayor o menor), y debe decir la tonalidad en voz alta. Ejemplo: tres bemoles y menor → Do menor.',
        'El profesor o la profesora corrige sobre la marcha: tecla O (Ongi) si la respuesta es correcta y tecla G (Gaizki) si es incorrecta. También se pueden usar los botones de la pantalla.',
        `Los puntos dependen del número de alteraciones: 0 alteraciones = ${p0} puntos, y cada alteración multiplica por ×${f} (7 alteraciones = ${p7} puntos). Se pueden cambiar en los ajustes.`,
        'A medida que pasa el tiempo, la puntuación posible va bajando (en el último instante solo queda el 25 %).',
        'Si se falla o se agota el tiempo, no hay puntos: se muestra la respuesta correcta y pasa el turno al siguiente jugador.',
        'El orden de los turnos es siempre el mismo. Cuando se acaba el tiempo de juego, se termina la ronda en curso (responde también el último) y aparecen las puntuaciones.',
        'Cada jugador recibe todas las cantidades de alteraciones de forma equilibrada, pero en un orden variable, y el total de puntos posibles es parecido para todos.',
        'En una partida a ningún jugador se le repite una armadura (incluidos los dos modos), y nunca salen dos armaduras iguales seguidas.'
      ],
      start: '¡Empezar!',
      gameClock: 'Tiempo', round: 'Ronda', sound: 'Sonido', pause: 'Pausa', quit: 'Terminar',
      lastRound: '¡Última ronda!', scores: 'Puntuaciones', turn: 'Turno', reboundTag: '¡Rebote!',
      question: '¿Qué tonalidad es?', possible: 'Puntos posibles:',
      maj: 'mayor', min: 'menor', MAJ: 'MAYOR', MIN: 'MENOR',
      ok: '¡Bien!', ko: '¡Mal!', timeout: '¡Se acabó el tiempo!',
      okBtn: 'Bien (Ongi)', koBtn: 'Mal (Gaizki)', judgeHint: 'El jugador responde en voz alta · Profesor/a: O = Ongi (bien) · G = Gaizki (mal)',
      plus: p => `+${p} puntos`, answered: 'Respuesta:', correctWas: 'Tonalidad correcta:',
      reboundTo: 'Rebote →', continue: 'Continuar',
      paused: 'Juego en pausa', resume: 'Reanudar',
      quitConfirm: '¿Terminar ahora la partida y ver los resultados?', yes: 'Sí', no: 'No',
      results: 'Resultados', again: 'Jugar otra vez', home: 'Inicio',
      thPlayer: 'Jugador', thPts: 'Puntos', thHits: 'Aciertos', thReb: 'Rebotes', thTurns: 'Turnos', thMax: 'Puntos posibles',
      resultsNote: (r, t) => `${r} ${r === 1 ? 'ronda' : 'rondas'} · ${t} ${t === 1 ? 'turno' : 'turnos'} por jugador`,
      tie: '¡Empate!',
      sigAlt: (n, t) => n === 0 ? 'Armadura sin alteraciones' : `Armadura de ${n} ${t === 's' ? (n > 1 ? 'sostenidos' : 'sostenido') : (n > 1 ? 'bemoles' : 'bemol')}`,
      footer: 'Armaduras · Armaduras en clave de sol · En euskera y castellano',
      needPlayers: 'Hace falta al menos un jugador.'
    }
  };
  let lang = 'eu';
  try { const l = localStorage.getItem('armadurak-lang'); if (l === 'es' || l === 'eu') lang = l; } catch (e) {}
  const t = k => T[lang][k];

  /* ================= Datuak / Datos ================= */
  const LETTERS = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  const SEMI = [0, 2, 4, 5, 7, 9, 11];
  // [letra, alterazioa] maior eta minor, armadura bakoitzeko
  const SIGS = {
    '0': [['Do', 0], ['La', 0]],
    s1: [['Sol', 0], ['Mi', 0]], s2: [['Re', 0], ['Si', 0]], s3: [['La', 0], ['Fa', 1]],
    s4: [['Mi', 0], ['Do', 1]], s5: [['Si', 0], ['Sol', 1]], s6: [['Fa', 1], ['Re', 1]], s7: [['Do', 1], ['La', 1]],
    b1: [['Fa', 0], ['Re', 0]], b2: [['Si', -1], ['Sol', 0]], b3: [['Mi', -1], ['Do', 0]],
    b4: [['La', -1], ['Fa', 0]], b5: [['Re', -1], ['Si', -1]], b6: [['Sol', -1], ['Mi', -1]], b7: [['Do', -1], ['La', -1]]
  };
  const KEYS = [];
  Object.keys(SIGS).forEach(sig => {
    const n = sig === '0' ? 0 : +sig.slice(1), type = sig[0];
    ['maj', 'min'].forEach((mode, i) => {
      const [letter, acc] = SIGS[sig][i];
      KEYS.push({ id: sig + '-' + mode, sig, n, type, mode, letter: LETTERS.indexOf(letter), acc });
    });
  });
  // Puntuak: P0 · faktorea^n, 7 alteraziotan P7 / Puntos: P0 · factor^n, con 7 alteraciones = P7
  let PTS = { p0: 50, p7: 100 };
  const ptsFactor = (p0, p7) => Math.pow(p7 / p0, 1 / 7);
  const pointsFor = (n, p0, p7) => Math.round(p0 * Math.pow(ptsFactor(p0, p7), n));
  const basePoints = n => pointsFor(n, PTS.p0, PTS.p7);
  const fmtFactor = f => f.toFixed(3).replace('.', ',');
  const MIN_FRAC = 0.25;

  const TINCTURES = [
    ['#a62626', '#5e1010'], ['#2c4f8f', '#162a52'], ['#3b7d45', '#1d4423'], ['#6c3480', '#3b1747'],
    ['#d4a93a', '#7a5714'], ['#3a3330', '#141010'], ['#c4682a', '#6e3412'], ['#8f99a3', '#4a525a']
  ];
  const MAX_PLAYERS = 8;

  const accHTML = a => a === 1 ? '<span class="acc">♯</span>' : a === -1 ? '<span class="acc">♭</span>' : '';
  const noteHTML = (l, a) => LETTERS[l] + accHTML(a);
  const keyHTML = k => `${noteHTML(k.letter, k.acc)} ${t(k.mode)}`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let uid = 0;
  function shieldSVG(i, letter) {
    const [a, b] = TINCTURES[i % TINCTURES.length], g = 'g' + (uid++);
    return `<svg viewBox="-55 -62 110 132" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
      <path d="M-50,-58 H50 V-5 C50,35 20,55 0,65 C-20,55 -50,35 -50,-5 Z" fill="url(#${g})" stroke="#c99a2e" stroke-width="6"/>
      <path d="M-50,-58 H50 V-5 C50,35 20,55 0,65 C-20,55 -50,35 -50,-5 Z" fill="none" stroke="#2b1a0e" stroke-width="2"/>
      <text x="0" y="14" text-anchor="middle" font-family="Cinzel, serif" font-weight="700" font-size="50" fill="#fff4d0" stroke="#2b1a0e" stroke-width="1.2">${esc(letter || '')}</text></svg>`;
  }

  /* ================= DOM ================= */
  const $ = s => document.querySelector(s);
  const el = {
    playerList: $('#playerList'), addPlayer: $('#addPlayer'), start: $('#startBtn'),
    minutes: $('#setMinutes'), seconds: $('#setSeconds'), maxAcc: $('#setMaxAcc'), 
    pointsTable: $('#pointsTable'), rulesList: $('#rulesList'), p0: $('#setP0'), p7: $('#setP7'), factorLine: $('#factorLine'),
    gameClock: $('#gameClock'), clockBox: document.querySelector('.clock'), roundNo: $('#roundNo'), lastRound: $('#lastRound'),
    board: $('#scoreBoard'), turnShield: $('#turnShield'), turnName: $('#turnName'), reboundTag: $('#reboundTag'),
    sigImg: $('#sigImg'), modeLbl: $('#modeLbl'), timerFill: $('#timerFill'), timerSecs: $('#timerSecs'),
    possible: $('#possiblePts'),
    feedback: $('#feedback'), fbTitle: $('#fbTitle'), fb1: $('#fbLine1'), fb2: $('#fbLine2'), cont: $('#continueBtn'),
    soundBtn: $('#soundBtn'), pauseBtn: $('#pauseBtn'), quitBtn: $('#quitBtn'),
    pauseOv: $('#pauseOverlay'), resume: $('#resumeBtn'), quitOv: $('#quitOverlay'), quitYes: $('#quitYes'), quitNo: $('#quitNo'),
    podium: $('#podium'), rtable: $('#resultsTable'), rnote: $('#resultsNote'), again: $('#againBtn'), home: $('#homeBtn')
  };

  function show(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id));
    window.scrollTo(0, 0);
  }

  /* ================= Hizkuntza / Idioma ================= */
  function applyLang() {
    document.documentElement.lang = lang;
    document.title = lang === 'eu' ? 'Armadurak' : 'Armaduras';
    document.querySelectorAll('[data-i18n]').forEach(n => {
      const v = T[lang][n.dataset.i18n];
      if (typeof v === 'string') n.textContent = v;
    });
    document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
    renderPointsTable();
    refreshPlayerPlaceholders();
    if (game) { renderBoard(); refreshQuestionLang(); }
    if (lastResults) renderResults();
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.lang;
    try { localStorage.setItem('armadurak-lang', lang); } catch (e) {}
    track(`hizkuntza/${lang}`, 'Hizkuntza aldatu / Cambio de idioma');
    applyLang();
  }));

  function readPts() {
    let p0 = Math.round(+el.p0.value), p7 = Math.round(+el.p7.value);
    if (!(p0 >= 1)) p0 = 50;
    if (!(p7 >= 1)) p7 = 100;
    p0 = Math.min(1000, p0); p7 = Math.min(5000, Math.max(p0, p7));
    return { p0, p7 };
  }
  function renderPointsTable() {
    PTS = readPts();
    const max = +el.maxAcc.value, f = fmtFactor(ptsFactor(PTS.p0, PTS.p7));
    let h = `<tr><th>${t('accRow')}</th>`, p = `<tr><th>${t('ptsRow')}</th>`;
    for (let n = 0; n <= max; n++) { h += `<td>${n}</td>`; p += `<td>${basePoints(n)}</td>`; }
    el.pointsTable.innerHTML = h + '</tr>' + p + '</tr>';
    el.factorLine.textContent = t('factorLbl')(f);
    el.rulesList.innerHTML = t('rulesList')(PTS.p0, PTS.p7, f).map(r => `<li>${esc(r)}</li>`).join('');
  }
  el.maxAcc.addEventListener('change', renderPointsTable);
  [el.p0, el.p7].forEach(i => i.addEventListener('input', renderPointsTable));
  [el.p0, el.p7].forEach(i => i.addEventListener('change', () => {
    const v = readPts(); el.p0.value = v.p0; el.p7.value = v.p7; renderPointsTable();
    try { localStorage.setItem('armadurak-pts', JSON.stringify(v)); } catch (e) {}
  }));
  try {
    const v = JSON.parse(localStorage.getItem('armadurak-pts') || 'null');
    if (v && v.p0 > 0 && v.p7 > 0) { el.p0.value = v.p0; el.p7.value = v.p7; }
  } catch (e) {}

  /* ================= Jokalariak / Jugadores ================= */
  let savedNames = ['', ''];
  try { const s = JSON.parse(localStorage.getItem('armadurak-names') || 'null'); if (Array.isArray(s) && s.length) savedNames = s.slice(0, MAX_PLAYERS).map(String); } catch (e) {}

  function addPlayerRow(name) {
    const li = document.createElement('li');
    li.innerHTML = `<span class="mini-shield"></span><input type="text" maxlength="18" autocomplete="off"><button type="button" class="rm" aria-label="✕">✕</button>`;
    li.querySelector('input').value = name || '';
    li.querySelector('input').addEventListener('input', refreshPlayerPlaceholders);
    li.querySelector('.rm').addEventListener('click', () => { li.remove(); refreshPlayerPlaceholders(); });
    el.playerList.appendChild(li);
    refreshPlayerPlaceholders();
  }
  function refreshPlayerPlaceholders() {
    const rows = [...el.playerList.children];
    rows.forEach((li, i) => {
      const inp = li.querySelector('input');
      inp.placeholder = t('playerN')(i + 1);
      inp.setAttribute('aria-label', `${t('namePh')} ${i + 1}`);
      const nm = inp.value.trim() || t('playerN')(i + 1);
      li.querySelector('.mini-shield').innerHTML = shieldSVG(i, initial(nm));
      li.querySelector('.rm').disabled = rows.length <= 1;
    });
    el.addPlayer.disabled = rows.length >= MAX_PLAYERS;
    el.addPlayer.style.visibility = rows.length >= MAX_PLAYERS ? 'hidden' : '';
  }
  const initial = nm => { const m = nm.match(/[A-Za-zÀ-ÿ0-9]/); return m ? m[0].toUpperCase() : '?'; };
  el.addPlayer.addEventListener('click', () => { addPlayerRow(''); el.playerList.lastChild.querySelector('input').focus(); });

  /* ================= Soinua / Sonido ================= */
  let audio = null, soundOn = true;
  try { soundOn = localStorage.getItem('armadurak-sound') !== 'off'; } catch (e) {}
  function ctx() {
    if (!audio) { try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audio = null; } }
    if (audio && audio.state === 'suspended') audio.resume();
    return audio;
  }
  function tone(freq, start, dur, type, vol) {
    const a = ctx(); if (!a || !soundOn) return;
    const o = a.createOscillator(), g = a.createGain(), f = a.createBiquadFilter();
    o.type = type || 'triangle'; o.frequency.value = freq;
    f.type = 'lowpass'; f.frequency.value = 2400;
    const t0 = a.currentTime + start;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.22, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(f); f.connect(g); g.connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function playKey(k) {
    const root = 261.63 * Math.pow(2, (SEMI[k.letter] + k.acc) / 12);
    const iv = k.mode === 'maj' ? [0, 4, 7, 12] : [0, 3, 7, 12];
    iv.forEach((s, i) => tone(root * Math.pow(2, s / 12), i * 0.13, 1.1, 'triangle', 0.18));
    iv.slice(0, 3).forEach(s => tone(root * Math.pow(2, s / 12), 0.62, 1.6, 'sine', 0.1));
  }
  // Asmatzean: tonalitatearen arpegioa (1-3-5-8-5-3-1) / Al acertar: arpegio de la tonalidad
  function playArpeggio(k) {
    const root = 261.63 * Math.pow(2, (SEMI[k.letter] + k.acc) / 12);
    const third = k.mode === 'maj' ? 4 : 3;
    const seq = [0, third, 7, 12, 7, third, 0];
    const step = 0.17;
    seq.forEach((s, i) => {
      const f = root * Math.pow(2, s / 12), last = i === seq.length - 1;
      tone(f, i * step, last ? 1.4 : 0.55, 'triangle', 0.2);
      tone(f * 2, i * step, last ? 0.9 : 0.35, 'sine', 0.05);
    });
  }
  const playWrong = () => { tone(130, 0, 0.35, 'sawtooth', 0.12); tone(123, 0.18, 0.5, 'sawtooth', 0.12); };
  const playTick = () => tone(1320, 0, 0.06, 'square', 0.05);
  function setSoundBtn() { el.soundBtn.setAttribute('aria-pressed', String(soundOn)); }
  el.soundBtn.addEventListener('click', () => {
    soundOn = !soundOn; setSoundBtn();
    try { localStorage.setItem('armadurak-sound', soundOn ? 'on' : 'off'); } catch (e) {}
  });

  /* ================= Zuzenketa / Corrección (O · G) ================= */
  const okBtn = $('#okBtn'), koBtn = $('#koBtn');
  const setJudge = on => { okBtn.disabled = koBtn.disabled = !on; document.querySelector('#judge').classList.toggle('locked', !on); };
  okBtn.addEventListener('click', () => judge(true));
  koBtn.addEventListener('click', () => judge(false));
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    if (e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    if (k === 'o' || k === 'g') {
      if (!game || game.phase !== 'question' || game.paused) return;
      e.preventDefault();
      const b = k === 'o' ? okBtn : koBtn;
      b.classList.add('pressed'); setTimeout(() => b.classList.remove('pressed'), 180);
      judge(k === 'o');
    }
  });

  /* ================= Jarduera / Actividad (GoatCounter) ================= */
  function track(path, title) {
    try {
      if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path, title, event: true });
    } catch (e) {}
  }

  /* ================= Jokoa / Juego ================= */
  let game = null, lastResults = null;

  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function startGame() {
    const names = [...el.playerList.querySelectorAll('input')].map((inp, i) => inp.value.trim() || t('playerN')(i + 1));
    if (!names.length) { alert(t('needPlayers')); return; }
    try { localStorage.setItem('armadurak-names', JSON.stringify([...el.playerList.querySelectorAll('input')].map(i => i.value.trim()))); } catch (e) {}
    const minutes = Math.min(90, Math.max(1, +el.minutes.value || 5));
    const seconds = Math.min(120, Math.max(5, +el.seconds.value || 15));
    el.minutes.value = minutes; el.seconds.value = seconds;
    const maxAcc = +el.maxAcc.value;
    PTS = readPts();
    game = {
      players: names.map((name, i) => ({ name, idx: i, score: 0, hits: 0, rebHits: 0, rebPts: 0, turns: 0, maxPts: 0, seen: new Set(), usedSigs: new Set(), lastLevel: -1, modeBag: [] })),
      maxAcc, limit: seconds * 1000, rebound: 'none',
      remaining: minutes * 60 * 1000, total: minutes * 60 * 1000,
      round: 0, order: [], roundIdx: 0, lastSig: null, lastLevel: -1,
      lastRound: false, phase: 'idle', paused: false, q: null, lastTs: 0, lastTickSec: null
    };
    ctx();
    track(`partida-hasi/${lang}/${names.length}-jokalari`, 'Partida hasi / Partida iniciada');
    el.lastRound.hidden = true; el.clockBox.classList.remove('over');
    show('game');
    renderBoard();
    startRound();
    requestAnimationFrame(loop);
  }


  // ---- Armaduraren hautaketa / Selección de la armadura ----
  // · Jokalari bati ez zaio armadurarik errepikatzen (bi moduak barne).
  //   A un jugador no se le repite ninguna armadura (incluidos los dos modos).
  // · Ezin dira bi armadura berdin jarraian agertu. / Nunca salen dos armaduras iguales seguidas.
  // · Alterazioak jokalari bakoitzarentzat orekatuta, baina ordena ausazkoan: trantsizio-matrize
  //   estokastiko txiki bat (maila beretik edo ondokotik gutxiago) eta oreka-faktore bat
  //   (puntu posibleen ibilbidea denontzat berdina).
  //   Alteraciones equilibradas para cada jugador pero en orden aleatorio: una pequeña matriz
  //   de transición estocástica (menos probable repetir nivel o pasar al contiguo) y un factor
  //   de equilibrio (todos siguen la misma trayectoria de puntos posibles).
  const SIG_LIST = Object.keys(SIGS).map(sig => ({ sig, n: sig === '0' ? 0 : +sig.slice(1) }));
  const sigPool = () => SIG_LIST.filter(x => x.n <= game.maxAcc);
  const TRANS = d => d === 0 ? 0.25 : d === 1 ? 0.6 : d === 2 ? 0.9 : 1;   // matrize estokastikoa / matriz estocástica

  function pickSig(p) {
    const all = sigPool();
    if (all.every(x => p.usedSigs.has(x.sig))) p.usedSigs.clear();     // dena erabilita / todo usado
    let cands = all.filter(x => !p.usedSigs.has(x.sig) && x.sig !== game.lastSig);
    if (!cands.length) cands = all.filter(x => x.sig !== game.lastSig);
    if (!cands.length) cands = all;
    // Oreka: denek ibilbide bera / equilibrio: todos la misma trayectoria
    const pts = all.map(x => basePoints(x.n));
    const mean = pts.reduce((a, b) => a + b, 0) / pts.length;
    const sigma = Math.max(4, 0.45 * (Math.max(...pts) - Math.min(...pts)));
    const ideal = mean * (p.turns + 1);
    const w = cands.map(x => {
      const dev = (p.maxPts + basePoints(x.n) - ideal) / sigma;
      let v = Math.exp(-dev * dev);
      if (p.lastLevel >= 0) v *= TRANS(Math.abs(x.n - p.lastLevel));
      if (x.n === game.lastLevel) v *= 0.6;                             // aurreko txandaren maila / nivel del turno anterior
      return v + 1e-9;
    });
    let r = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < cands.length; i++) { r -= w[i]; if (r <= 0) return cands[i]; }
    return cands[cands.length - 1];
  }

  function pickMode(p) {
    if (!p.modeBag.length) p.modeBag = shuffle(['maj', 'min', 'maj', 'min']);
    return p.modeBag.pop();
  }

  function startRound() {
    game.round++;
    game.order = game.players.map((_, i) => i);   // ordena finkoa / orden fijo
    game.roundIdx = 0;
    el.roundNo.textContent = game.round;
    nextTurn();
  }

  function nextTurn() {
    if (game.roundIdx >= game.order.length) {
      if (game.remaining <= 0) return endGame();
      return startRound();
    }
    const owner = game.order[game.roundIdx++];
    const p = game.players[owner];
    const s = pickSig(p), mode = pickMode(p);
    const key = KEYS.find(k => k.sig === s.sig && k.mode === mode);
    p.usedSigs.add(key.sig);
    p.lastLevel = key.n;
    game.lastSig = key.sig; game.lastLevel = key.n;
    p.maxPts += basePoints(key.n);
    p.turns++;
    game.q = { key, owner, who: owner, rebound: false, tried: [owner] };
    askCurrent();
  }

  function askCurrent() {
    const q = game.q, p = game.players[q.who];
    p.seen.add(q.key.id);
    q.elapsed = 0;
    game.lastTickSec = null;
    el.turnName.textContent = p.name;
    el.turnShield.innerHTML = shieldSVG(p.idx, initial(p.name));
    el.reboundTag.hidden = !q.rebound;
    el.sigImg.src = `img/armaduras/${q.key.sig}.webp`;
    refreshQuestionLang();
    setJudge(true);
    el.feedback.hidden = true;
    renderBoard();
    game.phase = 'question';
    game.lastTs = performance.now();
    updateTimerUI();
  }

  function refreshQuestionLang() {
    if (!game || !game.q) return;
    const k = game.q.key;
    el.modeLbl.textContent = k.mode === 'maj' ? t('MAJ') : t('MIN');
    el.modeLbl.classList.toggle('min', k.mode === 'min');
    el.sigImg.alt = T[lang].sigAlt(k.n, k.type);
    if (game.fb && game.fb.shown) showFeedback(game.fb);
  }

  function currentPoints() {
    const q = game.q, base = basePoints(q.key.n);
    const frac = Math.max(0, 1 - q.elapsed / game.limit);
    let pts = Math.round(base * (MIN_FRAC + (1 - MIN_FRAC) * frac));
    if (q.rebound) pts = Math.max(1, Math.round(pts / 2));
    return pts;
  }

  function loop(now) {
    if (!game) return;
    if (game.phase === 'question' && !game.paused) {
      const dt = Math.min(1000, now - game.lastTs);
      game.q.elapsed += dt;
      if (game.remaining > 0) {
        game.remaining -= dt;
        if (game.remaining <= 0) { game.remaining = 0; game.lastRound = true; el.lastRound.hidden = false; el.clockBox.classList.add('over'); }
      }
      updateTimerUI();
      if (game.q.elapsed >= game.limit) timeUp();
    } else if (game.phase === 'feedback' && !game.paused && game.fb) {
      const info = game.fb;
      info.t += Math.min(1000, now - game.lastTs);
      if (!info.shown && info.t >= info.showAt) { info.shown = true; showFeedback(info); }
      if (info.t >= info.dur) continueGame();
    }
    if (!game) return;
    game.lastTs = now;
    if (game.phase !== 'ended') requestAnimationFrame(loop);
  }

  function fmtClock(ms) {
    const s = Math.ceil(ms / 1000), m = Math.floor(s / 60);
    return `${m}:${String(s % 60).padStart(2, '0')}`;
  }
  function updateTimerUI() {
    el.gameClock.textContent = fmtClock(game.remaining);
    if (!game.q) return;
    const left = Math.max(0, game.limit - game.q.elapsed), frac = left / game.limit;
    el.timerFill.style.transform = `scaleX(${frac})`;
    el.timerFill.classList.toggle('low', frac < 0.25);
    const secs = Math.ceil(left / 1000);
    el.timerSecs.textContent = secs;
    el.possible.textContent = currentPoints();
    if (game.phase === 'question' && secs <= 3 && secs > 0 && game.lastTickSec !== secs) { game.lastTickSec = secs; playTick(); }
  }

  function judge(correct) {
    if (!game || game.phase !== 'question' || game.paused) return;
    const q = game.q, k = q.key, p = game.players[q.who];
    setJudge(false);
    if (correct) {
      const pts = currentPoints();
      p.score += pts;
      if (q.rebound) { p.rebHits++; p.rebPts += pts; } else p.hits++;
      playArpeggio(k);
      finishQuestion({ kind: 'ok', pts, who: q.who });
      renderBoard();
      bump(q.who);
    } else {
      playWrong();
      fail({ kind: 'ko' });
    }
  }

  function timeUp() {
    setJudge(false);
    playWrong();
    fail({ kind: 'timeout' });
  }

  function nextRebounder() {
    const q = game.q, n = game.players.length;
    if (game.rebound === 'none' || n < 2) return -1;
    if (game.rebound === 'next' && q.tried.length >= 2) return -1;
    for (let d = 1; d < n; d++) {
      const i = (q.who + d) % n;
      if (!q.tried.includes(i)) return i;
    }
    return -1;
  }

  function fail(info) {
    const nxt = nextRebounder();
    info.next = nxt;
    if (nxt < 0) playKey(game.q.key);
    finishQuestion(info);
  }

  // Jokoa jarraian doa: emaitza une batez erakutsi eta hurrengo txandara pasa
  // El juego es continuo: se muestra el resultado un momento y se pasa al siguiente turno
  const FB_TIMES = { ok: 2300, rebound: 1800, reveal: 2800 };
  function finishQuestion(info) {
    game.phase = 'feedback';
    info.t = 0;
    info.shown = false;
    info.showAt = info.kind === 'ok' ? 350 : 500;
    info.dur = info.kind === 'ok' ? FB_TIMES.ok : info.next >= 0 ? FB_TIMES.rebound : FB_TIMES.reveal;
    game.fb = info;
  }

  function showFeedback(info) {
    const k = game.q.key;
    el.fbTitle.className = 'fb-title ' + (info.kind === 'ok' ? 'ok' : 'ko');
    el.fbTitle.textContent = info.kind === 'ok' ? t('ok') : info.kind === 'timeout' ? t('timeout') : t('ko');
    if (info.kind === 'ok') {
      el.fb1.innerHTML = `<b>${keyHTML(k)}</b>`;
      el.fb2.innerHTML = `${esc(game.players[info.who].name)}: <b>${t('plus')(info.pts)}</b>`;
    } else if (info.next >= 0) {
      el.fb1.innerHTML = '';
      el.fb2.innerHTML = `${t('reboundTo')} <b>${esc(game.players[info.next].name)}</b>`;
    } else {
      el.fb1.innerHTML = '';
      el.fb2.innerHTML = `${t('correctWas')} <b>${keyHTML(k)}</b>`;
    }
    el.feedback.hidden = false;
  }

  function continueGame() {
    if (!game || game.phase !== 'feedback' || !game.fb) return;
    const info = game.fb;
    game.fb = null;
    el.feedback.hidden = true;
    if (info.kind !== 'ok' && info.next >= 0) {
      const q = game.q;
      q.who = info.next; q.rebound = true; q.tried.push(info.next);
      askCurrent();
    } else {
      nextTurn();
    }
  }
  if (el.cont) el.cont.remove();

  function bump(i) {
    const li = el.board.querySelector(`[data-i="${i}"]`);
    if (li) { li.classList.remove('bump'); void li.offsetWidth; li.classList.add('bump'); }
  }

  function renderBoard() {
    if (!game) return;
    const active = game.q ? game.q.who : -1;
    el.board.innerHTML = game.players.map(p =>
      `<li data-i="${p.idx}" class="${p.idx === active && game.phase !== 'ended' ? 'active' : ''}">${shieldSVG(p.idx, initial(p.name))}<span class="nm">${esc(p.name)}</span><span class="sc">${p.score}</span></li>`
    ).join('');
  }

  /* ---- Pausa / amaitu ---- */
  function setPaused(v) {
    if (!game || game.phase === 'ended') return;
    game.paused = v;
    el.pauseOv.hidden = !v;
    game.lastTs = performance.now();
    if (v) el.resume.focus();
  }
  el.pauseBtn.addEventListener('click', () => setPaused(true));
  el.resume.addEventListener('click', () => setPaused(false));
  el.quitBtn.addEventListener('click', () => { if (!game) return; game.paused = true; el.quitOv.hidden = false; el.quitNo.focus(); });
  el.quitNo.addEventListener('click', () => { el.quitOv.hidden = true; if (game) { game.paused = false; game.lastTs = performance.now(); } });
  el.quitYes.addEventListener('click', () => { el.quitOv.hidden = true; endGame(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && game && game.phase === 'question' && !game.paused) setPaused(true); });

  function endGame() {
    if (!game) return;
    track(`partida-amaitu/${game.remaining > 0 ? 'eskuz' : 'denbora'}/${game.round}-erronda`, 'Partida amaitu / Partida terminada');
    game.phase = 'ended';
    lastResults = {
      players: game.players.map(p => ({ name: p.name, idx: p.idx, score: p.score, hits: p.hits, rebHits: p.rebHits, turns: p.turns, maxPts: p.maxPts })),
      rounds: game.round
    };
    game = null;
    el.pauseOv.hidden = true;
    renderResults();
    show('results');
  }

  function renderResults() {
    const r = lastResults;
    const ranked = r.players.slice().sort((a, b) => b.score - a.score || b.hits - a.hits || a.idx - b.idx);
    // Postuak (berdinketak kontuan) / posiciones con empates
    let pos = 0;
    ranked.forEach((p, i) => { if (i === 0 || p.score !== ranked[i - 1].score || p.hits !== ranked[i - 1].hits) pos = i + 1; p.pos = pos; });
    const top = ranked.slice(0, 3), orderPod = [top[1], top[0], top[2]].filter(Boolean);
    el.podium.innerHTML = orderPod.map(p => `
      <div class="pod p${Math.min(p.pos, 3)}">
        ${p.pos === 1 ? '<div class="crown">♛</div>' : ''}
        ${shieldSVG(p.idx, initial(p.name))}
        <div class="nm">${esc(p.name)}</div>
        <div class="pt">${p.score}</div>
        <div class="step">${p.pos}</div>
      </div>`).join('');
    el.rtable.innerHTML = `<tr><th>#</th><th>${t('thPlayer')}</th><th>${t('thPts')}</th><th>${t('thHits')}</th><th>${t('thTurns')}</th><th>${t('thMax')}</th></tr>` +
      ranked.map(p => `<tr><td>${p.pos}</td><td class="nm">${shieldSVG(p.idx, initial(p.name))}${esc(p.name)}</td><td class="pts">${p.score}</td><td>${p.hits}</td><td>${p.turns}</td><td>${p.maxPts}</td></tr>`).join('');
    const turns = Math.max(0, ...r.players.map(p => p.turns));
    const tie = ranked.length > 1 && ranked[1].pos === 1;
    el.rnote.textContent = (tie ? t('tie') + ' · ' : '') + T[lang].resultsNote(r.rounds, turns);
  }

  el.start.addEventListener('click', startGame);
  el.again.addEventListener('click', startGame);
  el.home.addEventListener('click', () => { lastResults = null; show('setup'); });

  /* ---- Irudiak aurrez kargatu / precarga ---- */
  Object.keys(SIGS).forEach(s => { const i = new Image(); i.src = `img/armaduras/${s}.webp`; });

  /* ---- Hasiera ---- */
  savedNames.forEach(n => addPlayerRow(n));
  setSoundBtn();
  applyLang();
})();
