/* Task Bowl – multiple named bowls, one random task at a time. */
(function () {
  'use strict';

  const STORAGE_KEY = 'taskbowl.v2';

  const COLORS = [
    { id: 'aqua',     tint: '#bfe3e0', chip: '#d9f1ee' },
    { id: 'yellow',   tint: '#ffe08a', chip: '#ffe58a' },
    { id: 'pink',     tint: '#ffc2d1', chip: '#ffd6e0' },
    { id: 'lavender', tint: '#cfc6f5', chip: '#e0daf9' },
    { id: 'mint',     tint: '#bfe9c3', chip: '#d6f3d8' },
    { id: 'peach',    tint: '#ffcfa8', chip: '#ffe0c7' },
    { id: 'sky',      tint: '#b9d8ff', chip: '#d4e6ff' },
  ];

  const I18N = {
    en: {
      tagline: "Throw tasks in.<br>Pull one out when you're ready.",
      placeholder: 'Write one task...',
      toss: 'CRUMPLE + TOSS',
      pick: 'PICK ONE',
      inTheBowl: 'In the Bowl',
      swipeHint: 'Swipe a task sideways to delete it.',
      emptyList: 'This bowl is empty.',
      yourTask: 'YOUR TASK',
      done: 'DONE',
      tossBack: 'TOSS BACK',
      bowlName: 'Name',
      bowlNamePlaceholder: 'e.g. Household',
      bowlColor: 'Colour',
      save: 'SAVE',
      create: 'CREATE BOWL',
      resetDone: 'RESET COMPLETED COUNT',
      deleteBowl: 'DELETE BOWL',
      newBowl: 'New Bowl',
      editBowl: 'Edit Bowl',
      tasksInBowl: (n) => n === 1 ? '1 task in the bowl' : `${n} tasks in the bowl`,
      tasksDone: (n) => n === 1 ? '1 task completed' : `${n} tasks completed`,
      emptyToast: 'The bowl is empty. Throw something in first!',
      writeFirst: 'Write a task first.',
      tossed: 'Crumpled and tossed!',
      deleted: 'Task deleted.',
      bowlCreated: (name) => `Bowl "${name}" created.`,
      bowlDeleted: (name) => `Bowl "${name}" deleted.`,
      confirmDelete: (name, n) => n ? `Delete "${name}" and its ${n} task(s)?` : `Delete "${name}"?`,
      lastBowl: 'You need at least one bowl.',
      nameRequired: 'Give the bowl a name.',
      defaultBowl: 'Everything',
      langBtn: 'D',
      langTitle: 'Auf Deutsch wechseln',
      delete: 'DELETE',
      viewSingle: 'ONE BOWL',
      viewMulti: 'ALL BOWLS',
      multiHint: 'Tap a bowl to pick from it, or pick from all of them at once.',
      pickAll: 'PICK FROM ALL BOWLS',
      openBowl: 'Open bowl',
      fromBowl: (name) => `from ${name}`,
      allStats: (n, b) => `${n} ${n === 1 ? 'task' : 'tasks'} in ${b} ${b === 1 ? 'bowl' : 'bowls'}`,
      allEmpty: 'All bowls are empty. Throw something in first!',
      arrange: 'ARRANGE',
      arrangeTitle: 'Arrange Bowls',
      arrangeHint: 'Drag to reorder. The switch decides whether a bowl shows up in the overview.',
      noneSelected: 'No bowls selected. Tap “Arrange” to choose some.',
      allStatsPartial: (n, shown, total) => `${n} ${n === 1 ? 'task' : 'tasks'} in ${shown} of ${total} bowls`,
      moveUp: 'Move up',
      moveDown: 'Move down',
      showInOverview: 'Show in overview',
    },
    de: {
      tagline: 'Wirf Aufgaben rein.<br>Zieh eine raus, wenn du bereit bist.',
      placeholder: 'Eine Aufgabe schreiben...',
      toss: 'KNÜLLEN + WERFEN',
      pick: 'EINE ZIEHEN',
      inTheBowl: 'In der Schüssel',
      swipeHint: 'Aufgabe zur Seite wischen, um sie zu löschen.',
      emptyList: 'Diese Schüssel ist leer.',
      yourTask: 'DEINE AUFGABE',
      done: 'ERLEDIGT',
      tossBack: 'ZURÜCKWERFEN',
      bowlName: 'Name',
      bowlNamePlaceholder: 'z. B. Haushalt',
      bowlColor: 'Farbe',
      save: 'SPEICHERN',
      create: 'SCHÜSSEL ANLEGEN',
      resetDone: 'ERLEDIGT-ZÄHLER ZURÜCKSETZEN',
      deleteBowl: 'SCHÜSSEL LÖSCHEN',
      newBowl: 'Neue Schüssel',
      editBowl: 'Bearbeiten',
      tasksInBowl: (n) => n === 1 ? '1 Aufgabe in der Schüssel' : `${n} Aufgaben in der Schüssel`,
      tasksDone: (n) => n === 1 ? '1 Aufgabe erledigt' : `${n} Aufgaben erledigt`,
      emptyToast: 'Die Schüssel ist leer. Wirf erst etwas rein!',
      writeFirst: 'Schreib zuerst eine Aufgabe.',
      tossed: 'Geknüllt und reingeworfen!',
      deleted: 'Aufgabe gelöscht.',
      bowlCreated: (name) => `Schüssel „${name}“ angelegt.`,
      bowlDeleted: (name) => `Schüssel „${name}“ gelöscht.`,
      confirmDelete: (name, n) => n ? `„${name}“ mit ${n} Aufgabe(n) löschen?` : `„${name}“ löschen?`,
      lastBowl: 'Du brauchst mindestens eine Schüssel.',
      nameRequired: 'Gib der Schüssel einen Namen.',
      defaultBowl: 'Alles',
      langBtn: 'E',
      langTitle: 'Switch to English',
      delete: 'LÖSCHEN',
      viewSingle: 'EINE SCHÜSSEL',
      viewMulti: 'ALLE SCHÜSSELN',
      multiHint: 'Tippe auf eine Schüssel, um daraus zu ziehen, oder ziehe aus allen gleichzeitig.',
      pickAll: 'AUS ALLEN SCHÜSSELN ZIEHEN',
      openBowl: 'Schüssel öffnen',
      fromBowl: (name) => `aus ${name}`,
      allStats: (n, b) => `${n} ${n === 1 ? 'Aufgabe' : 'Aufgaben'} in ${b} ${b === 1 ? 'Schüssel' : 'Schüsseln'}`,
      allEmpty: 'Alle Schüsseln sind leer. Wirf erst etwas rein!',
      arrange: 'ANORDNEN',
      arrangeTitle: 'Schüsseln anordnen',
      arrangeHint: 'Ziehen zum Sortieren. Der Schalter bestimmt, ob eine Schüssel in der Gesamtansicht erscheint.',
      noneSelected: 'Keine Schüssel ausgewählt. Tippe auf „Anordnen“, um welche zu wählen.',
      allStatsPartial: (n, shown, total) => `${n} ${n === 1 ? 'Aufgabe' : 'Aufgaben'} in ${shown} von ${total} Schüsseln`,
      moveUp: 'Nach oben',
      moveDown: 'Nach unten',
      showInOverview: 'In Gesamtansicht zeigen',
    },
  };

  /* ---------- State ---------- */

  const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

  function defaultState() {
    const lang = (navigator.language || 'en').toLowerCase().startsWith('de') ? 'de' : 'en';
    const bowl = { id: uid(), name: I18N[lang].defaultBowl, color: 'aqua', tasks: [], done: 0 };
    return { lang, view: 'single', activeBowl: bowl.id, bowls: [bowl] };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return migrateLegacy() || defaultState();
      const s = JSON.parse(raw);
      if (!s || !Array.isArray(s.bowls) || !s.bowls.length) return defaultState();
      s.lang = s.lang === 'de' ? 'de' : 'en';
      s.view = s.view === 'multi' ? 'multi' : 'single';
      s.bowls.forEach((b) => {
        b.id = b.id || uid();
        b.name = String(b.name || '').slice(0, 24) || '?';
        b.color = COLORS.some((c) => c.id === b.color) ? b.color : 'aqua';
        b.tasks = Array.isArray(b.tasks) ? b.tasks.filter((t) => t && t.text) : [];
        b.done = Number(b.done) || 0;
        b.hidden = b.hidden === true;
      });
      if (!s.bowls.some((b) => b.id === s.activeBowl)) s.activeBowl = s.bowls[0].id;
      return s;
    } catch (e) {
      return defaultState();
    }
  }

  // Older single-bowl builds may have stored a flat task list; pull it in if present.
  function migrateLegacy() {
    try {
      for (const key of ['taskbowl', 'taskBowl', 'tasks']) {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const old = JSON.parse(raw);
        const tasks = Array.isArray(old) ? old : (old && Array.isArray(old.tasks) ? old.tasks : null);
        if (!tasks) continue;
        const s = defaultState();
        s.bowls[0].tasks = tasks.map((t) => ({ id: uid(), text: typeof t === 'string' ? t : String(t.text || '') })).filter((t) => t.text);
        s.bowls[0].done = Number(old && old.done) || 0;
        return s;
      }
    } catch (e) { /* ignore */ }
    return null;
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  let state = load();
  const t = (key, ...args) => {
    const v = I18N[state.lang][key];
    return typeof v === 'function' ? v(...args) : v;
  };
  const activeBowl = () => state.bowls.find((b) => b.id === state.activeBowl) || state.bowls[0];
  const colorOf = (id) => COLORS.find((c) => c.id === id) || COLORS[0];

  /* ---------- DOM ---------- */

  const $ = (sel) => document.querySelector(sel);
  const el = {
    chips: $('#bowlChips'),
    addBowl: $('#addBowlBtn'),
    input: $('#taskInput'),
    toss: $('#tossBtn'),
    pick: $('#pickBtn'),
    bowlWrap: $('#bowlWrap'),
    papers: $('#papers'),
    bowlLabel: $('#bowlLabel'),
    tintStop: document.querySelector('.bowl-tint-stop'),
    bowlInner: document.querySelector('.bowl-inner'),
    statIn: $('#statInBowl'),
    statDone: $('#statDone'),
    settings: $('#settingsBtn'),
    lang: $('#langBtn'),
    list: $('#listBtn'),
    fly: $('#flyPaper'),
    toast: $('#toast'),
    listModal: $('#listModal'),
    taskList: $('#taskList'),
    listEmpty: $('#listEmpty'),
    pickModal: $('#pickModal'),
    pickedText: $('#pickedText'),
    done: $('#doneBtn'),
    tossBack: $('#tossBackBtn'),
    bowlModal: $('#bowlModal'),
    bowlModalTitle: $('#bowlModalTitle'),
    bowlName: $('#bowlNameInput'),
    swatches: $('#swatches'),
    saveBowl: $('#saveBowlBtn'),
    resetDone: $('#resetDoneBtn'),
    deleteBowl: $('#deleteBowlBtn'),
    viewSingle: $('#viewSingle'),
    viewMulti: $('#viewMulti'),
    viewSingleBtn: $('#viewSingleBtn'),
    viewMultiBtn: $('#viewMultiBtn'),
    grid: $('#bowlGrid'),
    pickAll: $('#pickAllBtn'),
    statAll: $('#statAll'),
    statAllDone: $('#statAllDone'),
    pickedFrom: $('#pickedFrom'),
    arrange: $('#arrangeBtn'),
    arrangeModal: $('#arrangeModal'),
    arrangeList: $('#arrangeList'),
    gridEmpty: $('#gridEmpty'),
  };
  const shownBowls = () => state.bowls.filter((b) => !b.hidden);

  /* ---------- Rendering ---------- */

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (I18N[state.lang][key] !== undefined) node.innerHTML = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
      node.placeholder = t(node.getAttribute('data-i18n-placeholder'));
    });
    el.lang.textContent = t('langBtn');
    el.lang.title = t('langTitle');
    el.lang.setAttribute('aria-label', t('langTitle'));
  }

  function renderChips() {
    el.chips.innerHTML = '';
    state.bowls.forEach((b) => {
      const c = colorOf(b.color);
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip' + (b.id === state.activeBowl ? ' active' : '');
      chip.style.setProperty('--chip', c.chip);
      chip.dataset.id = b.id;
      chip.innerHTML = `<span class="dot"></span><span class="name"></span><span class="count">${b.tasks.length}</span>`;
      chip.querySelector('.name').textContent = b.name;
      chip.addEventListener('click', () => selectBowl(b.id));
      el.chips.appendChild(chip);
    });
    const active = el.chips.querySelector('.chip.active');
    if (active) active.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  }

  // Deterministic pseudo-random placement so papers don't jump around on re-render.
  function seeded(n) {
    let x = Math.sin(n * 9301 + 49297) * 233280;
    return x - Math.floor(x);
  }

  function paperPath(seed) {
    // Irregular crumpled blob around origin, radius ~22
    const pts = [];
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const r = 18 + seeded(seed * 7 + i) * 9;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L') + ' Z';
  }

  function makePaper(task, index, total) {
    const seed = hashCode(task.id);
    const cols = Math.min(total, 5);
    const row = Math.floor(index / 5);
    const col = index % 5;
    const spread = cols === 1 ? 0 : 34;
    const cx = 160 + (col - (cols - 1) / 2) * spread + (seeded(seed) - 0.5) * 14;
    const cy = 168 - row * 22 - (seeded(seed + 1) - 0.5) * 8;
    const rot = (seeded(seed + 2) - 0.5) * 50;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.classList.add('paper');
    g.dataset.id = task.id;
    g.setAttribute('transform', `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(1)})`);
    g.innerHTML = `
      <path d="${paperPath(seed)}" fill="#f4f1ea" stroke="#1f1a17" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-10 -4 q5 -4 10 0 t10 0" fill="none" stroke="#9c948a" stroke-width="2" stroke-linecap="round"/>
      <path d="M-9 4 q5 -4 10 0 t9 0" fill="none" stroke="#9c948a" stroke-width="2" stroke-linecap="round"/>
      <path d="M-6 -10 l8 4" fill="none" stroke="#c6c0b6" stroke-width="2" stroke-linecap="round"/>
    `;
    return g;
  }

  function hashCode(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
    return Math.abs(h) % 10000;
  }

  function renderBowl(opts = {}) {
    const b = activeBowl();
    const c = colorOf(b.color);
    el.tintStop.setAttribute('stop-color', c.tint);
    el.bowlInner.setAttribute('fill', mix(c.tint, '#ffffff', 0.55));
    el.bowlLabel.textContent = b.name;
    el.papers.innerHTML = '';
    const shown = b.tasks.slice(-15); // visual cap
    shown.forEach((task, i) => {
      const p = makePaper(task, i, shown.length);
      if (opts.popId && task.id === opts.popId) p.classList.add('pop');
      el.papers.appendChild(p);
    });
    el.statIn.textContent = t('tasksInBowl', b.tasks.length);
    el.statDone.textContent = t('tasksDone', b.done);
    el.pick.disabled = b.tasks.length === 0;
  }

  function mix(hexA, hexB, amt) {
    const a = hexA.match(/\w\w/g).map((x) => parseInt(x, 16));
    const bb = hexB.match(/\w\w/g).map((x) => parseInt(x, 16));
    return '#' + a.map((v, i) => Math.round(v + (bb[i] - v) * amt).toString(16).padStart(2, '0')).join('');
  }

  function miniBowlSvg(b) {
    const c = colorOf(b.color);
    const gid = 'g-' + b.id;
    const cid = 'c-' + b.id;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'bowl');
    svg.setAttribute('viewBox', '0 0 320 220');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = `
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fbfefe"/>
          <stop offset="1" stop-color="${c.tint}"/>
        </linearGradient>
        <clipPath id="${cid}"><path d="M14 56 C14 150 70 212 160 212 C250 212 306 150 306 56 Z"/></clipPath>
      </defs>
      <path d="M14 56 C14 150 70 212 160 212 C250 212 306 150 306 56 Z" fill="url(#${gid})" stroke="#1f1a17" stroke-width="5" stroke-linejoin="round"/>
      <g class="mini-papers" clip-path="url(#${cid})"></g>
      <path d="M40 80 C44 130 70 170 110 190" fill="none" stroke="#ffffff" stroke-opacity=".8" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="160" cy="56" rx="146" ry="22" fill="#f8fdfc" stroke="#1f1a17" stroke-width="5"/>
      <ellipse cx="160" cy="56" rx="132" ry="14" fill="${mix(c.tint, '#ffffff', 0.55)}" stroke="#1f1a17" stroke-width="3" stroke-opacity=".35"/>`;
    const papers = svg.querySelector('.mini-papers');
    const shown = b.tasks.slice(-10);
    shown.forEach((task, i) => papers.appendChild(makePaper(task, i, shown.length)));
    return svg;
  }

  function renderMulti() {
    const bowls = shownBowls();
    el.grid.innerHTML = '';
    el.grid.classList.toggle('single-col', bowls.length === 1);
    el.grid.classList.toggle('three-col', bowls.length >= 7);
    el.gridEmpty.hidden = bowls.length > 0;
    bowls.forEach((b) => {
      const card = document.createElement('div');
      card.className = 'mini-bowl' + (b.tasks.length ? '' : ' empty');
      card.dataset.id = b.id;
      card.setAttribute('role', 'button');
      card.tabIndex = 0;
      card.appendChild(miniBowlSvg(b));
      const name = document.createElement('div');
      name.className = 'mini-name';
      name.textContent = b.name;
      const count = document.createElement('div');
      count.className = 'mini-count';
      count.textContent = t('tasksInBowl', b.tasks.length);
      const open = document.createElement('button');
      open.type = 'button';
      open.className = 'open-btn';
      open.title = t('openBowl');
      open.setAttribute('aria-label', t('openBowl'));
      open.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M9 7h8v8"/></svg>';
      open.addEventListener('click', (e) => {
        e.stopPropagation();
        state.activeBowl = b.id;
        save();
        setView('single');
      });
      card.append(name, count, open);
      card.addEventListener('click', () => pickFrom(b, card));
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickFrom(b, card); } });
      el.grid.appendChild(card);
    });
    const total = bowls.reduce((n, b) => n + b.tasks.length, 0);
    const doneTotal = bowls.reduce((n, b) => n + b.done, 0);
    el.statAll.textContent = bowls.length === state.bowls.length
      ? t('allStats', total, bowls.length)
      : t('allStatsPartial', total, bowls.length, state.bowls.length);
    el.statAllDone.textContent = t('tasksDone', doneTotal);
    el.pickAll.disabled = total === 0;
  }

  function setView(view) {
    state.view = view;
    save();
    el.viewSingle.hidden = view !== 'single';
    el.viewMulti.hidden = view !== 'multi';
    el.viewSingleBtn.classList.toggle('active', view === 'single');
    el.viewMultiBtn.classList.toggle('active', view === 'multi');
    el.viewSingleBtn.setAttribute('aria-selected', view === 'single');
    el.viewMultiBtn.setAttribute('aria-selected', view === 'multi');
    // The gear edits the active bowl, which only makes sense in single view.
    el.settings.hidden = view !== 'single';
    el.list.hidden = view !== 'single';
    if (view === 'single') { renderChips(); renderBowl(); } else { renderMulti(); }
  }

  function renderAll(opts) {
    applyI18n();
    renderChips();
    renderBowl(opts);
    renderMulti();
    setView(state.view);
  }

  /* ---------- Toast ---------- */

  let toastTimer = null;
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 1800);
  }

  /* ---------- Modals ---------- */

  function openModal(m) { m.hidden = false; document.body.style.overflow = 'hidden'; }
  function closeModal(m) { m.hidden = true; document.body.style.overflow = ''; }

  document.querySelectorAll('.modal-backdrop').forEach((m) => {
    m.addEventListener('click', (e) => { if (e.target === m) closeModal(m); });
    m.querySelectorAll('[data-close]').forEach((btn) => btn.addEventListener('click', () => closeModal(m)));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(closeModal);
  });

  /* ---------- Bowl selection ---------- */

  function selectBowl(id) {
    if (state.activeBowl === id) return;
    state.activeBowl = id;
    save();
    renderChips();
    renderBowl();
    el.bowlWrap.classList.remove('wobble');
    void el.bowlWrap.offsetWidth;
    el.bowlWrap.classList.add('wobble');
  }

  /* ---------- Toss ---------- */

  let tossing = false;
  function toss() {
    const text = el.input.value.trim().replace(/\s+/g, ' ');
    if (!text) { toast(t('writeFirst')); el.input.focus(); return; }
    if (tossing) return;
    tossing = true;

    const b = activeBowl();
    const task = { id: uid(), text };

    // Animate a paper from the textarea into the bowl.
    const from = el.input.getBoundingClientRect();
    const to = el.bowlWrap.getBoundingClientRect();
    const fp = el.fly;
    fp.textContent = text;
    fp.style.left = from.left + 'px';
    fp.style.top = from.top + 'px';
    fp.style.width = Math.min(from.width, window.innerWidth * 0.7) + 'px';
    const dx = (to.left + to.width / 2) - (from.left + Math.min(from.width, window.innerWidth * 0.7) / 2);
    const dy = (to.top + to.height * 0.72) - (from.top + from.height / 2);
    fp.style.setProperty('--dx', dx + 'px');
    fp.style.setProperty('--dy', dy + 'px');
    fp.style.setProperty('--dx-mid', dx * 0.4 + 'px');
    fp.style.setProperty('--dy-mid', (dy * 0.3 - 60) + 'px');
    fp.classList.remove('go');
    void fp.offsetWidth;
    fp.classList.add('go');

    el.input.value = '';
    el.input.focus();

    setTimeout(() => {
      fp.classList.remove('go');
      b.tasks.push(task);
      save();
      renderChips();
      renderBowl({ popId: task.id });
      el.bowlWrap.classList.remove('wobble');
      void el.bowlWrap.offsetWidth;
      el.bowlWrap.classList.add('wobble');
      tossing = false;
    }, 700);
  }

  /* ---------- Pick ---------- */

  let picked = null; // { bowlId, task }

  function shakeEl(node) {
    node.classList.remove('shake');
    void node.offsetWidth;
    node.classList.add('shake');
  }

  function showPicked(bowl, task, paperEl, showSource) {
    picked = { bowlId: bowl.id, task };
    if (paperEl) paperEl.classList.add('leave');
    el.pickedText.textContent = task.text;
    el.pickedFrom.innerHTML = '';
    if (showSource) {
      const dot = document.createElement('span');
      dot.className = 'from-dot';
      dot.style.background = colorOf(bowl.color).chip;
      el.pickedFrom.appendChild(dot);
      el.pickedFrom.appendChild(document.createTextNode(t('fromBowl', bowl.name)));
    }
    setTimeout(() => openModal(el.pickModal), paperEl ? 220 : 0);
  }

  function pick() {
    const b = activeBowl();
    if (!b.tasks.length) { toast(t('emptyToast')); shakeEl(el.bowlWrap); return; }
    const task = b.tasks[Math.floor(Math.random() * b.tasks.length)];
    showPicked(b, task, el.papers.querySelector(`[data-id="${task.id}"]`), false);
  }

  function pickFrom(bowl, card) {
    if (!bowl.tasks.length) { toast(t('emptyToast')); shakeEl(card); return; }
    const task = bowl.tasks[Math.floor(Math.random() * bowl.tasks.length)];
    showPicked(bowl, task, card.querySelector(`[data-id="${task.id}"]`), true);
  }

  // Every task across all bowls has the same chance, so fuller bowls come up more often.
  function pickAll() {
    const pool = [];
    shownBowls().forEach((b) => b.tasks.forEach((task) => pool.push({ b, task })));
    if (!pool.length) {
      toast(t('allEmpty'));
      el.grid.querySelectorAll('.mini-bowl').forEach(shakeEl);
      return;
    }
    const { b, task } = pool[Math.floor(Math.random() * pool.length)];
    const card = el.grid.querySelector(`.mini-bowl[data-id="${b.id}"]`);
    showPicked(b, task, card ? card.querySelector(`[data-id="${task.id}"]`) : null, true);
  }

  function finishPick(done) {
    if (!picked) { closeModal(el.pickModal); return; }
    const b = state.bowls.find((x) => x.id === picked.bowlId);
    if (done && b) {
      b.tasks = b.tasks.filter((x) => x.id !== picked.task.id);
      b.done += 1;
      save();
    }
    picked = null;
    closeModal(el.pickModal);
    renderChips();
    renderBowl();
    renderMulti();
  }

  /* ---------- List with swipe-to-delete ---------- */

  function renderList() {
    const b = activeBowl();
    el.taskList.innerHTML = '';
    el.listEmpty.hidden = b.tasks.length > 0;
    b.tasks.slice().reverse().forEach((task) => {
      const li = document.createElement('li');
      li.className = 'task-item';
      li.dataset.id = task.id;
      li.innerHTML = `<div class="behind"><span>${t('delete')}</span><span>${t('delete')}</span></div>
        <div class="front"><span class="ico">🧊</span><span class="txt"></span></div>`;
      li.querySelector('.txt').textContent = task.text;
      attachSwipe(li, () => deleteTask(task.id, li));
      el.taskList.appendChild(li);
    });
  }

  function deleteTask(id, li) {
    const b = activeBowl();
    b.tasks = b.tasks.filter((x) => x.id !== id);
    save();
    li.style.height = li.offsetHeight + 'px';
    li.classList.add('removing');
    setTimeout(() => {
      li.remove();
      el.listEmpty.hidden = b.tasks.length > 0;
    }, 240);
    renderChips();
    renderBowl();
    toast(t('deleted'));
  }

  function attachSwipe(li, onDelete) {
    const front = li.querySelector('.front');
    let startX = 0, startY = 0, dx = 0, active = false, horizontal = null;
    const threshold = 110;

    front.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      active = true; horizontal = null; dx = 0;
      startX = e.clientX; startY = e.clientY;
      front.classList.add('dragging');
    });
    front.addEventListener('pointermove', (e) => {
      if (!active) return;
      const mx = e.clientX - startX, my = e.clientY - startY;
      if (horizontal === null) {
        if (Math.abs(mx) < 6 && Math.abs(my) < 6) return;
        horizontal = Math.abs(mx) > Math.abs(my);
        if (horizontal) front.setPointerCapture(e.pointerId);
      }
      if (!horizontal) return;
      dx = mx;
      front.style.transform = `translateX(${dx}px)`;
      e.preventDefault();
    });
    const end = (e) => {
      if (!active) return;
      active = false;
      front.classList.remove('dragging');
      if (horizontal && Math.abs(dx) > threshold) {
        front.style.transform = `translateX(${dx > 0 ? 120 : -120}%)`;
        setTimeout(onDelete, 120);
      } else {
        front.style.transform = '';
      }
      try { front.releasePointerCapture(e.pointerId); } catch (_) { /* noop */ }
    };
    front.addEventListener('pointerup', end);
    front.addEventListener('pointercancel', end);
  }

  /* ---------- Bowl settings / create ---------- */

  let bowlModalMode = 'edit';
  let bowlModalColor = 'aqua';

  function renderSwatches() {
    el.swatches.innerHTML = '';
    COLORS.forEach((c) => {
      const s = document.createElement('button');
      s.type = 'button';
      s.className = 'swatch' + (c.id === bowlModalColor ? ' active' : '');
      s.style.background = `linear-gradient(180deg, #fff 0%, ${c.tint} 100%)`;
      s.setAttribute('aria-label', c.id);
      s.addEventListener('click', () => { bowlModalColor = c.id; renderSwatches(); });
      el.swatches.appendChild(s);
    });
  }

  function openBowlModal(mode) {
    bowlModalMode = mode;
    const b = activeBowl();
    if (mode === 'create') {
      el.bowlModalTitle.textContent = t('newBowl');
      el.bowlName.value = '';
      bowlModalColor = COLORS[state.bowls.length % COLORS.length].id;
      el.saveBowl.textContent = t('create');
      el.resetDone.hidden = true;
      el.deleteBowl.hidden = true;
    } else {
      el.bowlModalTitle.textContent = t('editBowl');
      el.bowlName.value = b.name;
      bowlModalColor = b.color;
      el.saveBowl.textContent = t('save');
      el.resetDone.hidden = false;
      el.deleteBowl.hidden = state.bowls.length <= 1;
    }
    renderSwatches();
    openModal(el.bowlModal);
    setTimeout(() => el.bowlName.focus(), 50);
  }

  function saveBowl() {
    const name = el.bowlName.value.trim().slice(0, 24);
    if (!name) { toast(t('nameRequired')); el.bowlName.focus(); return; }
    if (bowlModalMode === 'create') {
      const b = { id: uid(), name, color: bowlModalColor, tasks: [], done: 0 };
      state.bowls.push(b);
      state.activeBowl = b.id;
      toast(t('bowlCreated', name));
    } else {
      const b = activeBowl();
      b.name = name;
      b.color = bowlModalColor;
    }
    save();
    closeModal(el.bowlModal);
    renderAll();
  }

  function deleteBowl() {
    if (state.bowls.length <= 1) { toast(t('lastBowl')); return; }
    const b = activeBowl();
    if (!window.confirm(t('confirmDelete', b.name, b.tasks.length))) return;
    const idx = state.bowls.findIndex((x) => x.id === b.id);
    state.bowls.splice(idx, 1);
    state.activeBowl = state.bowls[Math.max(0, idx - 1)].id;
    save();
    closeModal(el.bowlModal);
    renderAll();
    toast(t('bowlDeleted', b.name));
  }

  /* ---------- Arrange bowls (order + visibility in overview) ---------- */

  function renderArrange() {
    el.arrangeList.innerHTML = '';
    state.bowls.forEach((b, i) => {
      const li = document.createElement('li');
      li.className = 'arrange-row' + (b.hidden ? ' off' : '');
      li.dataset.id = b.id;
      li.innerHTML = `
        <span class="handle" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M9 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm10 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM9 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm10 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM9 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm10 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0z"/></svg></span>
        <span class="arrange-dot"></span>
        <span class="arrange-name"></span>
        <span class="arrange-count">${b.tasks.length}</span>
        <span class="moves">
          <button type="button" class="move up" aria-label="${t('moveUp')}" ${i === 0 ? 'disabled' : ''}><svg viewBox="0 0 24 24" width="14" height="14"><path fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" d="M6 14l6-6 6 6"/></svg></button>
          <button type="button" class="move down" aria-label="${t('moveDown')}" ${i === state.bowls.length - 1 ? 'disabled' : ''}><svg viewBox="0 0 24 24" width="14" height="14"><path fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" d="M6 10l6 6 6-6"/></svg></button>
        </span>
        <button type="button" class="switch" role="switch" aria-checked="${!b.hidden}" aria-label="${t('showInOverview')}"></button>`;
      li.querySelector('.arrange-dot').style.background = colorOf(b.color).chip;
      li.querySelector('.arrange-name').textContent = b.name;
      li.querySelector('.up').addEventListener('click', () => moveBowl(b.id, -1));
      li.querySelector('.down').addEventListener('click', () => moveBowl(b.id, 1));
      li.querySelector('.switch').addEventListener('click', () => {
        b.hidden = !b.hidden;
        save();
        renderArrange();
        renderMulti();
      });
      attachDrag(li);
      el.arrangeList.appendChild(li);
    });
  }

  function moveBowl(id, dir) {
    const i = state.bowls.findIndex((b) => b.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= state.bowls.length) return;
    [state.bowls[i], state.bowls[j]] = [state.bowls[j], state.bowls[i]];
    afterReorder();
  }

  function afterReorder() {
    save();
    renderArrange();
    renderChips();
    renderMulti();
  }

  function attachDrag(li) {
    const handle = li.querySelector('.handle');
    let startY = 0, dragging = false;

    // Listeners live on the document: moving the row in the DOM while dragging would
    // otherwise drop pointer capture and swallow the pointerup.
    const onMove = (e) => {
      if (!dragging) return;
      e.preventDefault();
      li.style.transform = `translateY(${e.clientY - startY}px)`;
      const rows = Array.from(el.arrangeList.children).filter((r) => r !== li);
      let target = null;
      for (const r of rows) {
        const rect = r.getBoundingClientRect();
        if (e.clientY < rect.top + rect.height / 2) { target = r; break; }
      }
      if (target !== li.nextElementSibling) {
        // Keep the dragged row visually in place while its DOM position changes.
        const before = li.getBoundingClientRect().top;
        if (target) el.arrangeList.insertBefore(li, target); else el.arrangeList.appendChild(li);
        const after = li.getBoundingClientRect().top;
        startY += after - before;
        li.style.transform = `translateY(${e.clientY - startY}px)`;
      }
    };
    const onEnd = () => {
      if (!dragging) return;
      dragging = false;
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onEnd);
      document.removeEventListener('pointercancel', onEnd);
      li.classList.remove('dragging');
      li.style.transform = '';
      const order = Array.from(el.arrangeList.children).map((r) => r.dataset.id);
      state.bowls.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
      afterReorder();
    };
    handle.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      dragging = true; startY = e.clientY;
      li.classList.add('dragging');
      document.addEventListener('pointermove', onMove, { passive: false });
      document.addEventListener('pointerup', onEnd);
      document.addEventListener('pointercancel', onEnd);
    });
  }

  /* ---------- Wire up ---------- */

  el.toss.addEventListener('click', toss);
  el.pick.addEventListener('click', pick);
  el.pickAll.addEventListener('click', pickAll);
  el.arrange.addEventListener('click', () => { renderArrange(); openModal(el.arrangeModal); });
  el.gridEmpty.addEventListener('click', () => { renderArrange(); openModal(el.arrangeModal); });
  el.viewSingleBtn.addEventListener('click', () => setView('single'));
  el.viewMultiBtn.addEventListener('click', () => setView('multi'));
  el.input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); toss(); }
  });
  el.done.addEventListener('click', () => finishPick(true));
  el.tossBack.addEventListener('click', () => finishPick(false));
  el.pickModal.addEventListener('click', (e) => { if (e.target === el.pickModal) finishPick(false); });
  el.list.addEventListener('click', () => { renderList(); openModal(el.listModal); });
  el.settings.addEventListener('click', () => openBowlModal('edit'));
  el.addBowl.addEventListener('click', () => openBowlModal('create'));
  el.saveBowl.addEventListener('click', saveBowl);
  el.bowlName.addEventListener('keydown', (e) => { if (e.key === 'Enter') saveBowl(); });
  el.deleteBowl.addEventListener('click', deleteBowl);
  el.resetDone.addEventListener('click', () => {
    activeBowl().done = 0;
    save();
    renderBowl();
    closeModal(el.bowlModal);
  });
  el.lang.addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'de' : 'en';
    save();
    renderAll();
  });

  // Keep state fresh if another tab changes it.
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) { state = load(); renderAll(); }
  });

  renderAll();
})();
