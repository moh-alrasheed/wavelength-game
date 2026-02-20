/* ── Client-side game logic ─────────────────────────────────────────── */
const socket = io();

// ── State ────────────────────────────────────────────────────────────────────
let myName = '';
let myId   = '';
let state  = null; // latest game state from server

// ── Helpers: screen switching ─────────────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function showError(msg) {
  const box = document.getElementById('error-box');
  box.textContent = msg;
  box.classList.remove('hidden');
  setTimeout(() => box.classList.add('hidden'), 4000);
}

// ── Avatar colours ────────────────────────────────────────────────────────────
const AVATAR_COLORS = ['#e94560','#0f3460','#533483','#2d6a4f','#e76f51','#2196f3','#9c27b0','#ff9800','#009688','#795548'];
function avatarColor(idx) { return AVATAR_COLORS[idx % AVATAR_COLORS.length]; }
function initials(name) { return name.slice(0, 2).toUpperCase(); }

// ── Lobby logic ───────────────────────────────────────────────────────────────
document.getElementById('btn-continue').addEventListener('click', () => {
  const name = document.getElementById('input-name').value.trim();
  if (!name) { showError('Please enter your name'); return; }
  myName = name;
  document.getElementById('step-name').classList.add('hidden');
  document.getElementById('step-choice').classList.remove('hidden');
});

document.getElementById('input-name').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('btn-continue').click();
});

document.getElementById('btn-create').addEventListener('click', () => {
  socket.emit('create-room', { name: myName });
});

document.getElementById('btn-join').addEventListener('click', () => {
  const code = document.getElementById('input-code').value.trim().toUpperCase();
  if (code.length < 4) { showError('Enter a 4-character room code'); return; }
  socket.emit('join-room', { code, name: myName });
});

document.getElementById('input-code').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('btn-join').click();
});
document.getElementById('input-code').addEventListener('input', e => {
  e.target.value = e.target.value.toUpperCase();
});

// ── Waiting room ──────────────────────────────────────────────────────────────
document.getElementById('btn-start').addEventListener('click', () => {
  socket.emit('start-game');
});

document.getElementById('btn-play-again').addEventListener('click', () => {
  showScreen('screen-waiting');
  renderWaitingRoom(state);
});

function renderWaitingRoom(s) {
  document.getElementById('room-code-display').textContent = s.code;
  document.getElementById('player-count').textContent = s.players.length;

  const list = document.getElementById('player-list');
  list.innerHTML = '';
  s.players.forEach((p, i) => {
    const li = document.createElement('li');
    const av = document.createElement('div');
    av.className = 'player-avatar';
    av.style.background = avatarColor(i);
    av.textContent = initials(p.name);
    const nm = document.createElement('span');
    nm.className = 'player-name';
    nm.textContent = p.name;
    li.appendChild(av);
    li.appendChild(nm);
    if (p.id === s.hostId) {
      const badge = document.createElement('span');
      badge.className = 'badge-host';
      badge.textContent = 'HOST';
      li.appendChild(badge);
    }
    if (p.id === myId) li.style.borderLeft = `3px solid ${avatarColor(i)}`;
    list.appendChild(li);
  });

  const isHost = s.hostId === myId;
  document.getElementById('btn-start').classList.toggle('hidden', !isHost);
  document.getElementById('waiting-msg').classList.toggle('hidden', isHost);
}

// ── Phase rendering ───────────────────────────────────────────────────────────
function showPhase(id) {
  ['phase-giving-clue','phase-guessing','phase-revealing'].forEach(p => {
    document.getElementById(p).classList.add('hidden');
  });
  if (id) document.getElementById(id).classList.remove('hidden');
}

function renderGame(s) {
  const isPsychic = s.psychicId === myId;
  const isHost    = s.hostId    === myId;

  document.getElementById('g-round').textContent     = s.round;
  document.getElementById('g-max-rounds').textContent = s.maxRounds;
  document.getElementById('g-psychic-name').textContent = s.psychicName + (isPsychic ? ' (You)' : '');

  renderScoreboard(s);

  if (s.phase === 'giving-clue') renderGivingClue(s, isPsychic);
  if (s.phase === 'guessing')    renderGuessing(s, isPsychic, isHost);
  if (s.phase === 'revealing')   renderRevealing(s, isHost);
}

function renderGivingClue(s, isPsychic) {
  showPhase('phase-giving-clue');
  const [left, right] = s.card;
  document.getElementById('gc-left').textContent  = left;
  document.getElementById('gc-right').textContent = right;

  if (isPsychic && s.targetPosition !== null) {
    document.getElementById('target-zone-psychic').classList.remove('hidden');
    document.getElementById('clue-input-area').classList.remove('hidden');
    document.getElementById('waiting-for-clue').classList.add('hidden');

    document.getElementById('gc-target-pct').textContent = s.targetPosition;
    document.getElementById('gc-target-marker').style.left = s.targetPosition + '%';
    document.getElementById('gc-left-bar').textContent  = left;
    document.getElementById('gc-right-bar').textContent = right;
  } else {
    document.getElementById('target-zone-psychic').classList.add('hidden');
    document.getElementById('clue-input-area').classList.add('hidden');
    document.getElementById('waiting-for-clue').classList.remove('hidden');
  }
}

function renderGuessing(s, isPsychic, isHost) {
  showPhase('phase-guessing');
  const [left, right] = s.card;
  document.getElementById('gs-left').textContent  = left;
  document.getElementById('gs-right').textContent = right;
  document.getElementById('gs-left-bar').textContent  = left;
  document.getElementById('gs-right-bar').textContent = right;
  document.getElementById('gs-clue').textContent = s.clue;

  const slider = document.getElementById('dial-slider');
  slider.value = s.dialPosition;
  updateDialMarker(s.dialPosition);

  slider.disabled = isPsychic;
  document.getElementById('guesser-hint').textContent = isPsychic
    ? '🔮 Watch your team guess!'
    : 'Drag the slider — discuss with your team!';

  document.getElementById('btn-lock-guess').classList.toggle('hidden', !isHost);
  document.getElementById('psychic-wait-guess').classList.toggle('hidden', !isPsychic);
  document.getElementById('guesser-hint').classList.toggle('hidden', isPsychic);
}

function updateDialMarker(pos) {
  const bar  = document.getElementById('gs-bar');
  const dial = document.getElementById('gs-dial');
  if (!bar || !dial) return;
  dial.style.left = pos + '%';
}

function renderRevealing(s, isHost) {
  showPhase('phase-revealing');
  const [left, right] = s.card;
  document.getElementById('rv-left').textContent  = left;
  document.getElementById('rv-right').textContent = right;
  document.getElementById('rv-left-bar').textContent  = left;
  document.getElementById('rv-right-bar').textContent = right;
  document.getElementById('rv-clue').textContent = s.clue;

  document.getElementById('rv-target-marker').style.left = s.targetPosition + '%';
  document.getElementById('rv-dial-marker').style.left   = s.dialPosition + '%';

  placeRevealZones(s.targetPosition);

  const score = s.lastScore;
  const badge = document.getElementById('rv-score-badge');
  const msg   = document.getElementById('rv-score-msg');
  const msgs  = ['Miss! 0 points', 'So close! 2 points', 'Great! 3 points', 'Bull\'s Eye! 4 points'];
  const colors = ['#ef4444','#f59e0b','#84cc16','#22c55e'];
  badge.textContent  = score === 4 ? '🎯' : score === 3 ? '🔥' : score === 2 ? '👍' : '😬';
  badge.style.filter = `drop-shadow(0 0 16px ${colors[score] || '#fff'})`;
  msg.textContent    = msgs[score] ?? '';
  msg.style.color    = colors[score] || 'white';

  document.getElementById('btn-next-round').classList.toggle('hidden', !isHost);
  document.getElementById('waiting-next').classList.toggle('hidden', isHost);
}

function placeRevealZones(target) {
  // Position the scoring zones centred on the target
  const zones = document.getElementById('rv-scoring-zones');
  // Zones: 4pt=8%, 3pt=10% each side, 2pt=10% each side
  // Build as a flex strip centred at target %
  // We'll use absolute positioning instead
  zones.innerHTML = '';
  const cfg = [
    { w: 20, cls: 'z2l', offset: -39 },
    { w: 19, cls: 'z3l', offset: -20 },
    { w: 9,  cls: 'z4',  offset: -4.5 },
    { w: 10, cls: 'z3r', offset: 4.5 },
    { w: 19, cls: 'z2r', offset: 14.5 },
  ];
  cfg.forEach(z => {
    const div = document.createElement('div');
    div.style.cssText = `position:absolute;top:0;bottom:0;left:${target + z.offset}%;width:${z.w}%;`;
    div.classList.add('zone', z.cls);
    zones.appendChild(div);
  });
}

function renderScoreboard(s) {
  const board = document.getElementById('scoreboard');
  board.innerHTML = '';
  const sorted = [...s.players].sort((a, b) => b.score - a.score);
  sorted.forEach(p => {
    const chip = document.createElement('div');
    chip.className = 'score-chip' + (p.id === myId ? ' me' : '');
    chip.innerHTML = `<span>${p.name}</span> <span class="pts">${p.score}</span>`;
    board.appendChild(chip);
  });
}

function renderGameOver(s) {
  const sorted = [...s.players].sort((a, b) => b.score - a.score);
  const container = document.getElementById('final-scores');
  container.innerHTML = '';
  sorted.forEach((p, i) => {
    const row = document.createElement('div');
    row.className = 'final-row' + (i === 0 ? ' winner' : '');
    row.innerHTML = `<span class="trophy">${i === 0 ? '🏆' : (i === 1 ? '🥈' : '🥉')}</span><span class="fname">${p.name}</span><span class="fpts">${p.score} pts</span>`;
    container.appendChild(row);
  });
}

// ── Dial slider ───────────────────────────────────────────────────────────────
document.getElementById('dial-slider').addEventListener('input', e => {
  const pos = Number(e.target.value);
  updateDialMarker(pos);
  socket.emit('move-dial', { position: pos });
});

// ── Game buttons ──────────────────────────────────────────────────────────────
document.getElementById('btn-submit-clue').addEventListener('click', () => {
  const clue = document.getElementById('input-clue').value.trim();
  if (!clue) return;
  socket.emit('submit-clue', { clue });
  document.getElementById('input-clue').value = '';
});

document.getElementById('input-clue').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('btn-submit-clue').click();
});

document.getElementById('btn-lock-guess').addEventListener('click', () => {
  socket.emit('lock-guess');
});

document.getElementById('btn-next-round').addEventListener('click', () => {
  socket.emit('next-round');
});

// ── Socket events ─────────────────────────────────────────────────────────────
socket.on('connect', () => { myId = socket.id; });

socket.on('room-joined', (s) => {
  state = s;
  document.getElementById('error-box').classList.add('hidden');
  showScreen('screen-waiting');
  renderWaitingRoom(s);
});

socket.on('room-update', (s) => {
  state = s;
  if (document.getElementById('screen-waiting').classList.contains('active')) {
    renderWaitingRoom(s);
  }
});

socket.on('game-state', (s) => {
  state = s;

  if (s.phase === 'lobby' && s.round === 0) {
    // Game ended, show game over
    renderGameOver(s);
    showScreen('screen-gameover');
    return;
  }

  if (!document.getElementById('screen-game').classList.contains('active')) {
    showScreen('screen-game');
  }
  renderGame(s);
});

socket.on('dial-moved', (pos) => {
  updateDialMarker(pos);
  document.getElementById('dial-slider').value = pos;
});

socket.on('error', (msg) => {
  showError(msg);
});
