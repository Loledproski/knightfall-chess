const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const clients = new Set();
const waitingPlayers = [];
const privateRooms = new Map();
const rooms = new Map();
const TIME_CONTROLS = new Set(['bullet', 'blitz', 'rapid', 'classical']);

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

const SPA_ROUTES = new Set(['/', '/home', '/play', '/analysis', '/academy']);

const server = http.createServer((request, response) => {
  const rawPath = request.url.split('?')[0];

  if (request.method === 'POST' && rawPath === '/api/academy/validate-assessment') {
    let body = '';
    request.on('data', (chunk) => {
      body += chunk;
      if (body.length > 65536) request.destroy();
    });
    request.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const results = Array.isArray(payload.answers) ? payload.answers : [];
        const lessonId = String(payload.lessonId || '');
        const maxMarks =
          lessonId === 'm6-l2'
            ? 10
            : Number(payload.maxMarks) > 0
              ? Number(payload.maxMarks)
              : results.length > 0
                ? results.length
                : 5;
        const passMarks = Math.ceil(maxMarks * 0.8);
        const totalMarks = Math.max(
          0,
          Math.min(maxMarks, results.filter((r) => Boolean(r && (r.isCorrect || r.correct))).length)
        );
        const percentage = Math.round((totalMarks / maxMarks) * 100);
        const passed = totalMarks >= passMarks;
        const status =
          totalMarks === maxMarks ? 'excellent' : passed ? 'passed' : 'revision_recommended';
        const gradeLabel =
          totalMarks === maxMarks
            ? `Excellent Mastery (${totalMarks}/${maxMarks})`
            : passed
              ? `Passed (${totalMarks}/${maxMarks})`
              : `Revision Recommended (${totalMarks}/${maxMarks} · Need ${passMarks}/${maxMarks})`;
        response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        response.end(JSON.stringify({
          ok: true,
          lessonId,
          totalMarks,
          obtainedMarks: totalMarks,
          maxMarks,
          passMarks,
          percentage,
          passed,
          status,
          gradeLabel,
          evaluatedAt: new Date().toISOString(),
        }));
      } catch {
        response.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        response.end(JSON.stringify({ error: 'Invalid assessment payload' }));
      }
    });
    return;
  }

  const safePath = SPA_ROUTES.has(rawPath) ? '/index.html' : rawPath;
  let filename = path.join(__dirname, safePath);

  if (!filename.startsWith(__dirname)) {
    response.writeHead(403);
    response.end('Forbidden');
    return;
  }

  if (!fs.existsSync(filename) && safePath.startsWith('/assets/')) {
    const publicCandidate = path.join(__dirname, 'public', safePath);
    if (publicCandidate.startsWith(__dirname) && fs.existsSync(publicCandidate)) {
      filename = publicCandidate;
    }
  }

  fs.readFile(filename, (error, file) => {
    if (error) {
      response.writeHead(error.code === 'ENOENT' ? 404 : 500);
      response.end(error.code === 'ENOENT' ? 'Not found' : 'Server error');
      return;
    }
    response.writeHead(200, {
      'Content-Type': mimeTypes[path.extname(filename)] || 'application/octet-stream',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
    });
    response.end(file);
  });
});

server.on('upgrade', (request, socket) => {
  if (request.url.split('?')[0] !== '/ws') {
    socket.destroy();
    return;
  }

  const key = request.headers['sec-websocket-key'];
  if (!key) {
    socket.destroy();
    return;
  }

  const accept = crypto
    .createHash('sha1')
    .update(`${key}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`)
    .digest('base64');

  socket.setNoDelay(true);
  socket.setKeepAlive(true, 15000);
  socket.write([
    'HTTP/1.1 101 Switching Protocols',
    'Upgrade: websocket',
    'Connection: Upgrade',
    `Sec-WebSocket-Accept: ${accept}`,
    '',
    '',
  ].join('\r\n'));

  const client = {
    socket,
    roomId: null,
    privateRoomCode: null,
    color: null,
    playerId: null,
    profile: { name: 'Online opponent', avatar: '' },
    buffer: Buffer.alloc(0),
    fragments: [],
    fragmentLen: 0,
    lastSeenAt: Date.now(),
  };
  clients.add(client);
  socket.on('data', (chunk) => readFrames(client, chunk));
  socket.on('close', () => leave(client));
  socket.on('error', () => leave(client));
});

function sanitizeProfile(rawProfile) {
  if (!rawProfile || typeof rawProfile !== 'object') {
    return { name: 'Online opponent', avatar: '' };
  }
  const rawName = String(rawProfile.name || '').trim();
  const name = rawName && rawName.toLowerCase() !== 'you' ? rawName.slice(0, 60) : 'Online opponent';
  const rawAvatar = typeof rawProfile.avatar === 'string' ? rawProfile.avatar.trim() : '';
  const isSafeAvatar =
    (rawAvatar.startsWith('data:image/') || rawAvatar.startsWith('/assets/') || rawAvatar.startsWith('https://')) &&
    rawAvatar.length <= 220000;
  const avatar = isSafeAvatar ? rawAvatar : '';
  return { name, avatar };
}

function readFrames(client, chunk) {
  client.lastSeenAt = Date.now();
  client.buffer = Buffer.concat([client.buffer, chunk]);

  while (client.buffer.length >= 2) {
    const first = client.buffer[0];
    const second = client.buffer[1];
    const fin = Boolean(first & 0x80);
    const opcode = first & 0x0f;
    const masked = Boolean(second & 0x80);
    let payloadLen = second & 0x7f;
    let offset = 2;

    if (payloadLen === 126) {
      if (client.buffer.length < 4) return;
      payloadLen = client.buffer.readUInt16BE(2);
      offset = 4;
    } else if (payloadLen === 127) {
      if (client.buffer.length < 10) return;
      const bigLen = client.buffer.readBigUInt64BE(2);
      if (bigLen > BigInt(2 * 1024 * 1024)) {
        client.socket.destroy();
        return;
      }
      payloadLen = Number(bigLen);
      offset = 10;
    }

    if (payloadLen > 2 * 1024 * 1024) {
      client.socket.destroy();
      return;
    }

    const maskLen = masked ? 4 : 0;
    const totalFrameLen = offset + maskLen + payloadLen;
    if (client.buffer.length < totalFrameLen) return;

    let decoded;
    if (masked) {
      const mask = client.buffer.subarray(offset, offset + 4);
      const payload = client.buffer.subarray(offset + 4, totalFrameLen);
      decoded = Buffer.alloc(payloadLen);
      for (let i = 0; i < payloadLen; i += 1) {
        decoded[i] = payload[i] ^ mask[i % 4];
      }
    } else {
      decoded = client.buffer.subarray(offset, totalFrameLen);
    }

    client.buffer = client.buffer.subarray(totalFrameLen);

    if (opcode === 0x8) {
      client.socket.end();
      return;
    }
    if (opcode === 0x9) {
      if (!client.socket.destroyed) {
        client.socket.write(Buffer.from([0x8a, 0x00]));
      }
      continue;
    }
    if (opcode === 0xa) {
      continue;
    }
    if (opcode !== 0x1 && opcode !== 0x0) {
      continue;
    }

    if (opcode === 0x1) {
      client.fragments = [decoded];
      client.fragmentLen = decoded.length;
    } else {
      client.fragments.push(decoded);
      client.fragmentLen += decoded.length;
    }

    if (client.fragmentLen > 2 * 1024 * 1024) {
      client.fragments = [];
      client.fragmentLen = 0;
      client.socket.destroy();
      return;
    }

    if (!fin) {
      continue;
    }

    const fullPayload = client.fragments.length === 1 ? client.fragments[0] : Buffer.concat(client.fragments);
    client.fragments = [];
    client.fragmentLen = 0;

    try {
      const parsed = JSON.parse(fullPayload.toString('utf8'));
      handleMessage(client, parsed);
    } catch {
      send(client, { type: 'error', message: 'That message could not be understood.' });
    }
  }
}

function handleMessage(client, message) {
  if (!message || typeof message !== 'object') return;
  if (message.type === 'joinQueue') {
    joinQueue(client, message);
    return;
  }
  if (message.type === 'createPrivateRoom') {
    createPrivateRoom(client, message);
    return;
  }
  if (message.type === 'joinPrivateRoom') {
    joinPrivateRoom(client, message);
    return;
  }
  if (message.type === 'rejoinRoom') {
    rejoinRoom(client, message);
    return;
  }
  if (message.type === 'updateProfile') {
    updateClientProfile(client, message);
    return;
  }
  if (message.type === 'heartbeat' || message.type === 'requestSync') {
    sendRoomSync(client, message);
    return;
  }
  if (message.type === 'move' && (client.roomId || message.roomId)) {
    relayMove(client, message);
    return;
  }
  if (message.type === 'offerDraw' && (client.roomId || message.roomId)) {
    handleOfferDraw(client, message);
    return;
  }
  if (message.type === 'respondDraw' && (client.roomId || message.roomId)) {
    handleRespondDraw(client, message);
    return;
  }
  if (message.type === 'offerRematch' && (client.roomId || message.roomId)) {
    handleOfferRematch(client, message);
    return;
  }
  if (message.type === 'respondRematch' && (client.roomId || message.roomId)) {
    handleRespondRematch(client, message);
    return;
  }
  if (message.type === 'chatMessage' && (client.roomId || message.roomId)) {
    handleChatMessage(client, message);
    return;
  }
  if (message.type === 'resign' && (client.roomId || message.roomId)) {
    handleResign(client);
    return;
  }
  if (message.type === 'leaveRoom') {
    leaveRoomImmediately(client);
  }
}

function otherColor(color) {
  return color === 'white' ? 'black' : 'white';
}

function removeFromQueues(client) {
  for (let i = waitingPlayers.length - 1; i >= 0; i -= 1) {
    if (waitingPlayers[i].socket.destroyed || waitingPlayers[i] === client) {
      waitingPlayers.splice(i, 1);
    }
  }
  if (client.privateRoomCode) {
    const entry = privateRooms.get(client.privateRoomCode);
    if (entry && entry.host === client) {
      privateRooms.delete(client.privateRoomCode);
    }
    client.privateRoomCode = null;
  }
}

function generateSixDigitRoomCode() {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    if (!privateRooms.has(code)) return code;
  }
  return String(Date.now()).slice(-6);
}

function pairClientsIntoRoom(clientA, clientB, timeControl, roomCode = null) {
  const roomId = crypto.randomUUID();
  const whitePlayer = Math.random() < 0.5 ? clientA : clientB;
  const blackPlayer = whitePlayer === clientA ? clientB : clientA;
  whitePlayer.roomId = roomId;
  blackPlayer.roomId = roomId;
  whitePlayer.privateRoomCode = null;
  blackPlayer.privateRoomCode = null;
  whitePlayer.color = 'white';
  blackPlayer.color = 'black';

  const room = {
    id: roomId,
    roomCode: roomCode || null,
    timeControl,
    players: { white: whitePlayer, black: blackPlayer },
    playerIds: { white: whitePlayer.playerId, black: blackPlayer.playerId },
    profiles: { white: whitePlayer.profile, black: blackPlayer.profile },
    moves: [],
    turn: 'white',
    clocks: null,
    ended: false,
    drawOfferFrom: null,
    rematchOfferFrom: null,
    chatLog: [],
    disconnectTimers: { white: null, black: null },
  };
  rooms.set(roomId, room);

  send(whitePlayer, {
    type: 'matchFound',
    roomId,
    roomCode: room.roomCode,
    color: 'white',
    timeControl: room.timeControl,
    opponentProfile: room.profiles.black,
  });
  send(blackPlayer, {
    type: 'matchFound',
    roomId,
    roomCode: room.roomCode,
    color: 'black',
    timeControl: room.timeControl,
    opponentProfile: room.profiles.white,
  });
}

function tryMatchWaitingPlayers() {
  for (let i = waitingPlayers.length - 1; i >= 0; i -= 1) {
    const p = waitingPlayers[i];
    if (!p || !p.socket || p.socket.destroyed || p.roomId) {
      waitingPlayers.splice(i, 1);
    }
  }

  while (waitingPlayers.length >= 2) {
    const first = waitingPlayers.shift();
    if (!first || !first.socket || first.socket.destroyed || first.roomId) continue;

    let matchIdx = waitingPlayers.findIndex(
      (p) => p && p.socket && !p.socket.destroyed && !p.roomId && p !== first && p.timeControl === first.timeControl
    );
    if (matchIdx === -1) {
      matchIdx = waitingPlayers.findIndex(
        (p) => p && p.socket && !p.socket.destroyed && !p.roomId && p !== first
      );
    }

    if (matchIdx === -1) {
      waitingPlayers.unshift(first);
      break;
    }

    const second = waitingPlayers.splice(matchIdx, 1)[0];
    pairClientsIntoRoom(first, second, first.timeControl || 'blitz', null);
  }
}

function joinQueue(client, message) {
  if (client.roomId) {
    const existingRoom = rooms.get(client.roomId);
    if (existingRoom && !existingRoom.ended) {
      const myColor = client.color || 'white';
      const oppColor = otherColor(myColor);
      send(client, {
        type: 'matchFound',
        roomId: existingRoom.id,
        roomCode: existingRoom.roomCode,
        color: myColor,
        timeControl: existingRoom.timeControl,
        opponentProfile: existingRoom.profiles[oppColor],
      });
      return;
    }
    leaveRoomImmediately(client);
  }
  if (client.privateRoomCode) {
    const entry = privateRooms.get(client.privateRoomCode);
    if (entry && entry.host === client) {
      privateRooms.delete(client.privateRoomCode);
    }
    client.privateRoomCode = null;
  }

  client.timeControl = TIME_CONTROLS.has(message.timeControl) ? message.timeControl : 'blitz';
  client.playerId = String(message.playerId || crypto.randomUUID()).slice(0, 80);
  client.profile = sanitizeProfile(message.profile);

  if (!waitingPlayers.includes(client)) {
    waitingPlayers.push(client);
  }

  tryMatchWaitingPlayers();

  if (!client.roomId && waitingPlayers.includes(client)) {
    send(client, { type: 'queued', timeControl: client.timeControl });
  }
}

function createPrivateRoom(client, message) {
  if (client.roomId) leaveRoomImmediately(client);
  removeFromQueues(client);
  client.timeControl = TIME_CONTROLS.has(message.timeControl) ? message.timeControl : 'blitz';
  client.playerId = String(message.playerId || crypto.randomUUID()).slice(0, 80);
  client.profile = sanitizeProfile(message.profile);

  const roomCode = generateSixDigitRoomCode();
  client.privateRoomCode = roomCode;
  privateRooms.set(roomCode, {
    roomCode,
    host: client,
    timeControl: client.timeControl,
    createdAt: Date.now(),
  });

  send(client, {
    type: 'privateRoomCreated',
    roomCode,
    timeControl: client.timeControl,
  });
}

function joinPrivateRoom(client, message) {
  const rawCode = String(message.roomCode || '').replace(/\D/g, '').slice(0, 6);
  if (rawCode.length !== 6) {
    send(client, {
      type: 'privateRoomError',
      message: 'Please enter a valid 6-digit room code.',
    });
    return;
  }

  const entry = privateRooms.get(rawCode);
  if (!entry || !entry.host || entry.host.socket.destroyed) {
    if (entry) privateRooms.delete(rawCode);
    send(client, {
      type: 'privateRoomError',
      message: `Room ${rawCode} was not found or has expired. Ask your friend for their active 6-digit code.`,
    });
    return;
  }

  if (entry.host === client) {
    send(client, {
      type: 'privateRoomError',
      message: 'You are already hosting this room! Share the 6-digit code with your friend.',
    });
    return;
  }

  if (client.roomId) leaveRoomImmediately(client);
  removeFromQueues(client);
  privateRooms.delete(rawCode);

  client.playerId = String(message.playerId || crypto.randomUUID()).slice(0, 80);
  client.profile = sanitizeProfile(message.profile);
  client.timeControl = entry.timeControl;

  pairClientsIntoRoom(entry.host, client, entry.timeControl, rawCode);
}

function rejoinRoom(client, message) {
  const roomId = String(message.roomId || '');
  const room = rooms.get(roomId);
  if (!room) {
    send(client, { type: 'roomExpired', roomId });
    return;
  }
  const color = message.color === 'black' ? 'black' : message.color === 'white' ? 'white' : null;
  if (!color) return;
  if (room.playerIds[color] && message.playerId && room.playerIds[color] !== message.playerId) {
    return;
  }

  if (room.disconnectTimers[color]) {
    clearTimeout(room.disconnectTimers[color]);
    room.disconnectTimers[color] = null;
  }

  removeFromQueues(client);

  client.roomId = room.id;
  client.color = color;
  client.playerId = String(message.playerId || room.playerIds[color] || '');
  if (message.profile) {
    client.profile = sanitizeProfile(message.profile);
    room.profiles[color] = client.profile;
  }
  room.players[color] = client;

  const oppColor = otherColor(color);
  send(client, {
    type: 'syncState',
    roomId: room.id,
    roomCode: room.roomCode,
    rejoined: true,
    color,
    ply: room.moves.length,
    turn: room.turn,
    clocks: room.clocks,
    moves: room.moves,
    opponentProfile: room.profiles[oppColor],
    drawOfferFrom: room.drawOfferFrom,
    rematchOfferFrom: room.rematchOfferFrom,
  });

  const oppClient = room.players[oppColor];
  if (oppClient && !oppClient.socket.destroyed) {
    send(oppClient, {
      type: 'opponentProfile',
      opponentProfile: room.profiles[color],
    });
  }
}

function updateClientProfile(client, message) {
  client.profile = sanitizeProfile(message.profile);
  if (!client.roomId) return;
  const room = rooms.get(client.roomId);
  if (!room || !client.color) return;
  room.profiles[client.color] = client.profile;
  const oppClient = room.players[otherColor(client.color)];
  if (oppClient && !oppClient.socket.destroyed) {
    send(oppClient, {
      type: 'opponentProfile',
      opponentProfile: client.profile,
    });
  }
}

function sendRoomSync(client, message) {
  const roomId = client.roomId || String(message?.roomId || '');
  const room = rooms.get(roomId);
  if (!room) return;
  const color = client.color || (message?.color === 'black' ? 'black' : 'white');
  const oppColor = otherColor(color);
  send(client, {
    type: 'syncState',
    roomId: room.id,
    roomCode: room.roomCode,
    color,
    ply: room.moves.length,
    turn: room.turn,
    clocks: room.clocks,
    moves: room.moves,
    opponentProfile: room.profiles[oppColor],
    drawOfferFrom: room.drawOfferFrom,
    rematchOfferFrom: room.rematchOfferFrom,
  });
}

function relayMove(client, message) {
  const roomId = client.roomId || String(message.roomId || '');
  const room = rooms.get(roomId);
  if (!room || room.ended) return;

  if (!client.roomId && (message.color === 'white' || message.color === 'black')) {
    client.roomId = room.id;
    client.color = message.color;
    room.players[message.color] = client;
  }

  if (!message.move || typeof message.move.from !== 'string' || typeof message.move.to !== 'string') return;

  const clocks = message.clocks;
  const safeClocks =
    clocks && Number.isFinite(Number(clocks.white)) && Number.isFinite(Number(clocks.black))
      ? {
          white: Math.max(0, Math.floor(Number(clocks.white))),
          black: Math.max(0, Math.floor(Number(clocks.black))),
        }
      : undefined;

  const expectedTurn = room.moves.length % 2 === 0 ? 'white' : 'black';
  const moverColor = client.color || expectedTurn;

  const lastRecorded = room.moves[room.moves.length - 1];
  if (
    lastRecorded &&
    lastRecorded.color === moverColor &&
    lastRecorded.from === message.move.from &&
    lastRecorded.to === message.move.to
  ) {
    send(client, {
      type: 'moveAck',
      roomId: room.id,
      ply: lastRecorded.ply,
      turn: room.turn,
      clocks: room.clocks,
    });
    return;
  }

  if (moverColor !== expectedTurn) {
    sendRoomSync(client, { roomId: room.id, color: moverColor });
    return;
  }

  // Making a move implicitly clears an unanswered draw offer from the opponent
  if (room.drawOfferFrom && room.drawOfferFrom !== moverColor) {
    room.drawOfferFrom = null;
  }

  const moveEntry = {
    ply: room.moves.length + 1,
    color: moverColor,
    from: message.move.from,
    to: message.move.to,
    promotion: message.move.promotion || null,
    clocks: safeClocks || room.clocks || undefined,
  };

  room.moves.push(moveEntry);
  room.turn = otherColor(moverColor);
  if (safeClocks) {
    room.clocks = safeClocks;
  }

  send(client, {
    type: 'moveAck',
    roomId: room.id,
    ply: moveEntry.ply,
    turn: room.turn,
    clocks: room.clocks,
  });

  const oppColor = otherColor(moverColor);
  const oppClient = room.players[oppColor];
  if (oppClient && !oppClient.socket.destroyed) {
    send(oppClient, {
      type: 'opponentMove',
      roomId: room.id,
      ply: moveEntry.ply,
      turn: room.turn,
      move: {
        from: moveEntry.from,
        to: moveEntry.to,
        promotion: moveEntry.promotion,
      },
      clocks: room.clocks,
      moves: room.moves,
      opponentProfile: room.profiles[moverColor],
    });
  }
}

function handleOfferDraw(client, message) {
  const room = rooms.get(client.roomId || String(message.roomId || ''));
  if (!room || room.ended || !client.color) return;
  room.drawOfferFrom = client.color;
  const oppClient = room.players[otherColor(client.color)];
  if (oppClient && !oppClient.socket.destroyed) {
    send(oppClient, {
      type: 'drawOffered',
      roomId: room.id,
      fromColor: client.color,
      fromName: room.profiles[client.color]?.name || 'Opponent',
    });
  }
}

function handleRespondDraw(client, message) {
  const room = rooms.get(client.roomId || String(message.roomId || ''));
  if (!room || room.ended || !room.drawOfferFrom) return;
  const proposerColor = room.drawOfferFrom;
  if (client.color === proposerColor) return;

  room.drawOfferFrom = null;
  const proposerClient = room.players[proposerColor];

  if (Boolean(message.accept)) {
    room.ended = true;
    [room.players.white, room.players.black].forEach((p) => {
      if (p && !p.socket.destroyed) {
        send(p, { type: 'drawAccepted', roomId: room.id });
      }
    });
  } else if (proposerClient && !proposerClient.socket.destroyed) {
    send(proposerClient, { type: 'drawDeclined', roomId: room.id });
  }
}

function startRematchInRoom(room) {
  if (!room) return;
  const oldWhite = room.players.white;
  const oldBlack = room.players.black;
  const oldWhiteId = room.playerIds.white;
  const oldBlackId = room.playerIds.black;
  const oldWhiteProf = room.profiles.white;
  const oldBlackProf = room.profiles.black;

  // Swap colors so both friends alternate White and Black fairly
  room.players = { white: oldBlack, black: oldWhite };
  room.playerIds = { white: oldBlackId, black: oldWhiteId };
  room.profiles = { white: oldBlackProf, black: oldWhiteProf };
  if (room.players.white) room.players.white.color = 'white';
  if (room.players.black) room.players.black.color = 'black';

  room.moves = [];
  room.turn = 'white';
  room.clocks = null;
  room.ended = false;
  room.drawOfferFrom = null;
  room.rematchOfferFrom = null;

  if (room.players.white && !room.players.white.socket.destroyed) {
    send(room.players.white, {
      type: 'rematchStarted',
      roomId: room.id,
      roomCode: room.roomCode,
      color: 'white',
      timeControl: room.timeControl,
      opponentProfile: room.profiles.black,
    });
  }
  if (room.players.black && !room.players.black.socket.destroyed) {
    send(room.players.black, {
      type: 'rematchStarted',
      roomId: room.id,
      roomCode: room.roomCode,
      color: 'black',
      timeControl: room.timeControl,
      opponentProfile: room.profiles.white,
    });
  }
}

function handleOfferRematch(client, message) {
  const room = rooms.get(client.roomId || String(message.roomId || ''));
  if (!room || !client.color) return;
  const oppColor = otherColor(client.color);

  // If the opponent also already clicked Offer Rematch, start immediately!
  if (room.rematchOfferFrom === oppColor) {
    startRematchInRoom(room);
    return;
  }

  room.rematchOfferFrom = client.color;
  const oppClient = room.players[oppColor];
  if (oppClient && !oppClient.socket.destroyed) {
    send(oppClient, {
      type: 'rematchOffered',
      roomId: room.id,
      fromColor: client.color,
      fromName: room.profiles[client.color]?.name || 'Opponent',
    });
  }
}

function handleRespondRematch(client, message) {
  const room = rooms.get(client.roomId || String(message.roomId || ''));
  if (!room || !room.rematchOfferFrom) return;
  const proposerColor = room.rematchOfferFrom;
  if (client.color === proposerColor) return;

  if (Boolean(message.accept)) {
    startRematchInRoom(room);
  } else {
    room.rematchOfferFrom = null;
    const proposerClient = room.players[proposerColor];
    if (proposerClient && !proposerClient.socket.destroyed) {
      send(proposerClient, { type: 'rematchDeclined', roomId: room.id });
    }
  }
}

function handleChatMessage(client, message) {
  const room = rooms.get(client.roomId || String(message.roomId || ''));
  if (!room || !client.color) return;
  const rawText = String(message.text || '').trim().slice(0, 120);
  if (!rawText) return;
  const kind = message.kind === 'emoji' ? 'emoji' : 'text';
  const entry = {
    type: 'chatMessage',
    roomId: room.id,
    id: crypto.randomUUID(),
    senderColor: client.color,
    senderName: room.profiles[client.color]?.name || 'Player',
    kind,
    text: rawText,
    timestamp: Date.now(),
  };
  room.chatLog.push(entry);
  if (room.chatLog.length > 50) room.chatLog.shift();

  [room.players.white, room.players.black].forEach((p) => {
    if (p && !p.socket.destroyed) {
      send(p, entry);
    }
  });
}

function handleResign(client) {
  const room = rooms.get(client.roomId);
  if (!room || room.ended) return;
  room.ended = true;
  room.drawOfferFrom = null;
  const oppClient = room.players[otherColor(client.color)];
  if (oppClient && !oppClient.socket.destroyed) {
    send(oppClient, { type: 'opponentResigned', roomId: room.id });
  }
}

function leaveRoomImmediately(client) {
  removeFromQueues(client);
  const room = rooms.get(client.roomId);
  if (!room) {
    client.roomId = null;
    return;
  }
  clearRoomTimers(room);
  const oppClient = room.players[otherColor(client.color)];
  if (oppClient && !oppClient.socket.destroyed) {
    send(oppClient, {
      type: room.ended ? 'opponentLeftRoom' : 'opponentLeft',
      roomId: room.id,
    });
  }
  rooms.delete(room.id);
  client.roomId = null;
}

function clearRoomTimers(room) {
  if (!room || !room.disconnectTimers) return;
  if (room.disconnectTimers.white) clearTimeout(room.disconnectTimers.white);
  if (room.disconnectTimers.black) clearTimeout(room.disconnectTimers.black);
}

function leave(client) {
  if (!clients.delete(client)) return;
  removeFromQueues(client);

  if (client.roomId) {
    const room = rooms.get(client.roomId);
    if (!room) return;

    const color = client.color;
    if (color && room.players[color] === client) {
      if (room.disconnectTimers[color]) clearTimeout(room.disconnectTimers[color]);
      room.disconnectTimers[color] = setTimeout(() => {
        const currentRoom = rooms.get(room.id);
        if (!currentRoom) return;
        const activeSocket = currentRoom.players[color];
        if (!activeSocket || activeSocket === client || activeSocket.socket.destroyed) {
          const oppClient = currentRoom.players[otherColor(color)];
          if (oppClient && !oppClient.socket.destroyed) {
            send(oppClient, {
              type: currentRoom.ended ? 'opponentLeftRoom' : 'opponentLeft',
              roomId: currentRoom.id,
            });
          }
          rooms.delete(currentRoom.id);
        }
      }, 20000);
    }
  }
}

function send(client, payload) {
  if (!client || !client.socket || client.socket.destroyed) return;
  const data = Buffer.from(JSON.stringify(payload), 'utf8');
  let header;
  if (data.length <= 125) {
    header = Buffer.from([0x81, data.length]);
  } else if (data.length <= 65535) {
    header = Buffer.alloc(4);
    header[0] = 0x81;
    header[1] = 126;
    header.writeUInt16BE(data.length, 2);
  } else {
    header = Buffer.alloc(10);
    header[0] = 0x81;
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(data.length), 2);
  }
  try {
    client.socket.write(Buffer.concat([header, data]));
  } catch {
    /* ignore write error on closing socket */
  }
}

setInterval(() => {
  tryMatchWaitingPlayers();
}, 1000);

setInterval(() => {
  const pingFrame = Buffer.from([0x89, 0x00]);
  clients.forEach((client) => {
    if (!client.socket.destroyed) {
      try {
        client.socket.write(pingFrame);
      } catch {
        /* ignore */
      }
    }
  });
}, 20000);

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Knightfall Chess is running at http://localhost:${PORT}`);
});
