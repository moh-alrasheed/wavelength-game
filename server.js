const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

// ── Spectrum card deck ────────────────────────────────────────────────────────
const SPECTRUM_CARDS = [
  ["Hot", "Cold"],
  ["Good", "Evil"],
  ["Fast", "Slow"],
  ["Old", "Young"],
  ["Beautiful", "Ugly"],
  ["Smart", "Dumb"],
  ["Loud", "Quiet"],
  ["Big", "Small"],
  ["Rich", "Poor"],
  ["Safe", "Dangerous"],
  ["Boring", "Exciting"],
  ["Healthy", "Unhealthy"],
  ["Rare", "Common"],
  ["Funny", "Serious"],
  ["Fictional", "Real"],
  ["Overrated", "Underrated"],
  ["Simple", "Complex"],
  ["Weak", "Powerful"],
  ["Natural", "Artificial"],
  ["Legal", "Illegal"],
  ["Soft", "Hard"],
  ["Light", "Heavy"],
  ["Sweet", "Sour"],
  ["Positive", "Negative"],
  ["Early", "Late"],
  ["Lucky", "Unlucky"],
  ["Popular", "Unpopular"],
  ["Cheap", "Expensive"],
  ["Clean", "Dirty"],
  ["Easy", "Difficult"],
  ["Optimistic", "Pessimistic"],
  ["Formal", "Casual"],
  ["Useful", "Useless"],
  ["Trendy", "Outdated"],
  ["Trustworthy", "Sketchy"],
  ["Introverted", "Extroverted"],
  ["Chaotic", "Organized"],
  ["Spicy", "Mild"],
  ["Cute", "Intimidating"],
  ["Surprising", "Expected"],
];

// ── In-memory game rooms ──────────────────────────────────────────────────────
const rooms = {};

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return rooms[code] ? generateRoomCode() : code;
}

function createRoom(hostId, hostName) {
  const code = generateRoomCode();
  rooms[code] = {
    code,
    host: hostId,
    players: [{ id: hostId, name: hostName, score: 0 }],
    phase: 'lobby',       // lobby | giving-clue | guessing | revealing
    round: 0,
    maxRounds: 8,
    psychicIndex: 0,
    currentCard: null,
    targetPosition: null, // 0-100
    clue: '',
    dialPosition: 50,     // 0-100 (team's guess)
    usedCards: [],
    lastScore: null,
  };
  return rooms[code];
}

function getRoom(code) { return rooms[code] || null; }

function pickRandomCard(room) {
  const available = SPECTRUM_CARDS.filter((_, i) => !room.usedCards.includes(i));
  if (available.length === 0) { room.usedCards = []; return pickRandomCard(room); }
  const indices = SPECTRUM_CARDS.map((_, i) => i).filter(i => !room.usedCards.includes(i));
  const idx = indices[Math.floor(Math.random() * indices.length)];
  room.usedCards.push(idx);
  return SPECTRUM_CARDS[idx];
}

function calcScore(target, dial) {
  const diff = Math.abs(target - dial);
  if (diff <= 4)  return 4;
  if (diff <= 9)  return 3;
  if (diff <= 14) return 2;
  return 0;
}

function sanitizeRoom(room, viewerId) {
  const psychic = room.players[room.psychicIndex];
  const isPsychic = psychic && psychic.id === viewerId;

  return {
    code: room.code,
    players: room.players.map(p => ({ id: p.id, name: p.name, score: p.score })),
    phase: room.phase,
    round: room.round,
    maxRounds: room.maxRounds,
    psychicId: psychic ? psychic.id : null,
    psychicName: psychic ? psychic.name : null,
    card: room.currentCard,
    // Only the psychic sees the target during giving-clue/guessing phases
    targetPosition: (isPsychic || room.phase === 'revealing') ? room.targetPosition : null,
    clue: room.clue,
    dialPosition: room.dialPosition,
    lastScore: room.lastScore,
    hostId: room.host,
  };
}

// ── Socket.io event handling ──────────────────────────────────────────────────
io.on('connection', (socket) => {

  socket.on('create-room', ({ name }) => {
    if (!name || !name.trim()) return socket.emit('error', 'Name required');
    const room = createRoom(socket.id, name.trim().slice(0, 20));
    socket.join(room.code);
    socket.roomCode = room.code;
    socket.emit('room-joined', sanitizeRoom(room, socket.id));
  });

  socket.on('join-room', ({ code, name }) => {
    if (!code || !name || !name.trim()) return socket.emit('error', 'Code and name required');
    const room = getRoom(code.toUpperCase());
    if (!room) return socket.emit('error', 'Room not found');
    if (room.phase !== 'lobby') return socket.emit('error', 'Game already in progress');
    if (room.players.length >= 10) return socket.emit('error', 'Room is full (max 10)');
    if (room.players.find(p => p.name.toLowerCase() === name.trim().toLowerCase()))
      return socket.emit('error', 'Name already taken in this room');

    room.players.push({ id: socket.id, name: name.trim().slice(0, 20), score: 0 });
    socket.join(room.code);
    socket.roomCode = room.code;

    io.to(room.code).emit('room-update', sanitizeRoom(room, socket.id));
    // Send personalised view to the new player
    socket.emit('room-joined', sanitizeRoom(room, socket.id));
    // Update existing players
    room.players.forEach(p => {
      if (p.id !== socket.id) io.to(p.id).emit('room-update', sanitizeRoom(room, p.id));
    });
  });

  socket.on('start-game', () => {
    const room = getRoom(socket.roomCode);
    if (!room || room.host !== socket.id) return;
    if (room.players.length < 2) return socket.emit('error', 'Need at least 2 players');

    room.phase = 'giving-clue';
    room.round = 1;
    room.psychicIndex = 0;
    room.currentCard = pickRandomCard(room);
    room.targetPosition = Math.floor(Math.random() * 81) + 10; // 10-90
    room.clue = '';
    room.dialPosition = 50;
    room.lastScore = null;

    broadcastGameState(room);
  });

  socket.on('submit-clue', ({ clue }) => {
    const room = getRoom(socket.roomCode);
    if (!room || room.phase !== 'giving-clue') return;
    const psychic = room.players[room.psychicIndex];
    if (!psychic || psychic.id !== socket.id) return;
    if (!clue || !clue.trim()) return socket.emit('error', 'Clue cannot be empty');

    room.clue = clue.trim().slice(0, 60);
    room.phase = 'guessing';
    broadcastGameState(room);
  });

  socket.on('move-dial', ({ position }) => {
    const room = getRoom(socket.roomCode);
    if (!room || room.phase !== 'guessing') return;
    const psychic = room.players[room.psychicIndex];
    if (psychic && psychic.id === socket.id) return; // psychic can't move dial
    const pos = Math.max(0, Math.min(100, Number(position)));
    if (isNaN(pos)) return;

    room.dialPosition = pos;
    // broadcast dial position to everyone in real time
    io.to(room.code).emit('dial-moved', pos);
  });

  socket.on('lock-guess', () => {
    const room = getRoom(socket.roomCode);
    if (!room || room.phase !== 'guessing') return;
    // Only non-psychic players can lock (host decides when done discussing)
    if (room.host !== socket.id) return;

    room.phase = 'revealing';
    const score = calcScore(room.targetPosition, room.dialPosition);
    room.lastScore = score;
    // Give points to all non-psychic players equally (team game feel)
    const psychic = room.players[room.psychicIndex];
    room.players.forEach(p => {
      if (p.id !== psychic.id) p.score += score;
    });

    broadcastGameState(room);
  });

  socket.on('next-round', () => {
    const room = getRoom(socket.roomCode);
    if (!room || room.host !== socket.id) return;

    if (room.round >= room.maxRounds) {
      room.phase = 'lobby';
      room.round = 0;
      room.players.forEach(p => p.score = 0);
      room.currentCard = null;
      broadcastGameState(room);
      return;
    }

    room.round += 1;
    room.psychicIndex = (room.psychicIndex + 1) % room.players.length;
    room.currentCard = pickRandomCard(room);
    room.targetPosition = Math.floor(Math.random() * 81) + 10;
    room.clue = '';
    room.dialPosition = 50;
    room.lastScore = null;
    room.phase = 'giving-clue';

    broadcastGameState(room);
  });

  socket.on('disconnect', () => {
    const room = getRoom(socket.roomCode);
    if (!room) return;

    room.players = room.players.filter(p => p.id !== socket.id);

    if (room.players.length === 0) {
      delete rooms[room.code];
      return;
    }

    if (room.host === socket.id) room.host = room.players[0].id;

    // Adjust psychic index if it overflows
    if (room.psychicIndex >= room.players.length) room.psychicIndex = 0;

    broadcastGameState(room);
  });

  function broadcastGameState(room) {
    room.players.forEach(p => {
      io.to(p.id).emit('game-state', sanitizeRoom(room, p.id));
    });
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Wavelength server running on http://localhost:${PORT}`));
