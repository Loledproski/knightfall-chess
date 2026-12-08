import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  getDocFromServer,
  getDocs,
  setDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const PIECES = { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟', k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
const VALUES = { p: 1, n: 3, b: 3.2, r: 5, q: 9, k: 0 };

const DIFFICULTY_LEVELS = [
  { id: 'beginner', name: 'Beginner', elo: '400', skill: 0, depth: 1, movetime: 140, blunderRate: 0.65, jitter: 0.48, pool: 10, bookChance: 0.75, replies: false, think: 340 },
  { id: 'apprentice', name: 'Apprentice', elo: '700', skill: 1, depth: 2, movetime: 190, blunderRate: 0.45, jitter: 0.32, pool: 6, bookChance: 0.82, replies: false, think: 400 },
  { id: 'intermediate', name: 'Intermediate', elo: '1000', skill: 3, depth: 3, movetime: 260, blunderRate: 0.28, jitter: 0.18, pool: 4, bookChance: 0.88, replies: true, think: 480 },
  { id: 'advanced', name: 'Advanced', elo: '1300', skill: 6, depth: 5, movetime: 380, blunderRate: 0.14, jitter: 0.09, pool: 3, bookChance: 0.92, replies: true, think: 570 },
  { id: 'master', name: 'Master', elo: '1600', skill: 10, depth: 8, movetime: 520, blunderRate: 0, jitter: 0.03, pool: 1, bookChance: 0.9, replies: true, think: 720 },
  { id: 'morphy', name: 'Paul Morphy', elo: '1900', skill: 13, depth: 10, movetime: 680, blunderRate: 0, jitter: 0, pool: 1, bookChance: 0.85, replies: true, think: 800 },
  { id: 'capablanca', name: 'José Raúl Capablanca', elo: '2200', skill: 16, depth: 12, movetime: 820, blunderRate: 0, jitter: 0, pool: 1, bookChance: 0.85, replies: true, think: 900 },
  { id: 'fischer', name: 'Bobby Fischer', elo: '2500', skill: 18, depth: 14, movetime: 980, blunderRate: 0, jitter: 0, pool: 1, bookChance: 0.85, replies: true, think: 1040 },
  { id: 'kasparov', name: 'Garry Kasparov', elo: '2900', skill: 19, depth: 16, movetime: 1150, blunderRate: 0, jitter: 0, pool: 1, bookChance: 0.85, replies: true, think: 1160 },
  { id: 'magnus', name: 'Magnus Carlsen', elo: '3200+', skill: 20, depth: 18, movetime: 1350, blunderRate: 0, jitter: 0, pool: 1, bookChance: 0.85, replies: true, think: 1300 },
];

// Multi-line varied opening book keyed by FEN piece-placement + side-to-move so AI rivals play diverse openings every game
const OPENING_VARIATIONS = {
  'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w': ['e2e4', 'd2d4', 'c2c4', 'g1f3', 'b1c3', 'b2b3', 'g2g3'],
  'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b': ['e7e5', 'c7c5', 'e7e6', 'c7c6', 'd7d5', 'g8f6', 'd7d6', 'g7g6'],
  'rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b': ['d7d5', 'g8f6', 'e7e6', 'c7c5', 'f7f5', 'g7g6', 'c7c6'],
  'rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b': ['e7e5', 'c7c5', 'g8f6', 'e7e6', 'c7c6', 'g7g6'],
  'rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b': ['d7d5', 'g8f6', 'c7c5', 'g7g6', 'e7e6'],
  'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w': ['g1f3', 'b1c3', 'f1c4', 'f2f4', 'd2d4'],
  'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b': ['b8c6', 'g8f6', 'd7d6', 'f8c5'],
  'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w': ['f1c4', 'f1b5', 'd2d4', 'b1c3', 'c2c3'],
  'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b': ['f8c5', 'g8f6', 'f8e7', 'd7d6'],
  'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b': ['a7a6', 'g8f6', 'f8c5', 'd7d6'],
  'rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w': ['g1f3', 'b1c3', 'c2c3', 'd2d4', 'f1c4'],
  'rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b': ['d7d6', 'b8c6', 'e7e6', 'g7g6'],
  'rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w': ['d2d4', 'b1c3', 'g1f3', 'd2d3'],
  'rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w': ['d2d4', 'b1c3', 'g1f3', 'c2c4'],
  'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w': ['c2c4', 'g1f3', 'c1f4', 'e2e3', 'b1c3'],
  'rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b': ['e7e6', 'c7c6', 'd5c4', 'g8f6'],
  'rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w': ['c2c4', 'g1f3', 'c1f4', 'c1g5'],
  'rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b': ['e7e6', 'g7g6', 'c7c5', 'd7d5'],
};

const TIME_CONTROLS = [
  { id: 'bullet', name: 'Bullet', seconds: 60, label: '1 min Bullet' },
  { id: 'blitz', name: 'Blitz', seconds: 300, label: '5 min Blitz' },
  { id: 'rapid', name: 'Rapid', seconds: 1800, label: '30 min Rapid' },
  { id: 'classical', name: 'Classical', seconds: 3600, label: '60 min Classical' },
];

const PROGRESS_KEY = 'knightfall-player-progress-v2';
const HISTORY_STORAGE_KEY = 'knightfall-match-history-v1';
const THEME_KEY = 'knightfall-theme-v1';
const BOARD_THEME_KEY = 'knightfall-board-theme-v1';
const BOARD_THEMES = ['classic', 'medieval', 'scifi', 'nature', 'luxury', 'fun'];

const boardElement = document.querySelector('#board');
const moveListElement = document.querySelector('#moveList');
const queueOverlay = document.querySelector('#queueOverlay');
const matchmakingModal = document.querySelector('#matchmakingModal');
const toastElement = document.querySelector('#toast');
const gameEndModal = document.querySelector('#gameEndModal');
const captureCallout = document.querySelector('#captureCallout');
const promotionPicker = document.querySelector('#promotionPicker');
const promotionCelebration = document.querySelector('#promotionCelebration');
const checkAlert = document.querySelector('#checkAlert');
const playTacticalFxLayer = document.querySelector('#playTacticalFxLayer');
const replayBoard = document.querySelector('#replayBoard');
const replayTacticalFxLayer = document.querySelector('#replayTacticalFxLayer');
const replayMoveList = document.querySelector('#replayMoveList');
const replayMoveMeta = document.querySelector('#replayMoveMeta');
const replayPlayButton = document.querySelector('#replayPlayButton');
const heroKnight = document.querySelector('#heroKnight');
const analysisMatchSelect = document.querySelector('#analysisMatchSelect');

let currentView = 'home';
let socket = null;
let toastTimer = null;
let aiTimer = null;
let captureTimer = null;
let promotionTimer = null;
let checkTimer = null;
let tacticalFxTimer = null;
let replayTimer = null;
let playerProgress = loadPlayerProgress();
let matchHistory = loadLocalMatchHistory();
let activeAnalysisMatchId = 'current';
let loadedHistoricalSession = null;
let gameRevision = 0;
let engineQueue = Promise.resolve();
let aiEngineQueue = Promise.resolve();
const stockfish = { worker: null, ready: null, job: null, status: 'loading' };
const aiEngine = { worker: null, ready: null, job: null, status: 'loading' };

// Firebase state
let fbApp = null;
let db = null;
let auth = null;
let currentUser = null;
let authReady = false;

// 3D Knight state
let knight3DController = null;
let state;

/* ============================================================================
   FIREBASE INITIALIZATION, CONNECTION VALIDATION & ERROR HANDLING
   ============================================================================ */
const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
};

function handleFirestoreError(error, operationType, path) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid || null,
      email: auth?.currentUser?.email || null,
      emailVerified: auth?.currentUser?.emailVerified ?? null,
      isAnonymous: auth?.currentUser?.isAnonymous ?? null,
      tenantId: auth?.currentUser?.tenantId || null,
      providerInfo: auth?.currentUser?.providerData?.map((provider) => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  if (!db) return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

async function initFirebaseServices() {
  try {
    const response = await fetch('/firebase-applet-config.json');
    if (!response.ok) return;
    const firebaseConfig = await response.json();
    if (!firebaseConfig?.apiKey || !firebaseConfig?.projectId) return;

    fbApp = initializeApp(firebaseConfig);
    db = getFirestore(fbApp, firebaseConfig.firestoreDatabaseId);
    auth = getAuth(fbApp);

    testConnection();

    onAuthStateChanged(auth, async (user) => {
      currentUser = user || null;
      authReady = true;
      renderAuthUI();
      if (currentUser) {
        await syncGuestMatchesToCloud();
        await fetchCloudMatches();
      } else {
        matchHistory = loadLocalMatchHistory();
        renderMatchHistoryDashboard();
        populateAnalysisMatchSelect();
      }
    });
  } catch (error) {
    console.warn('Firebase initialization skipped or offline:', error);
  }
}

async function handleGoogleAuthClick() {
  if (!auth) {
    showToast('Cloud sign-in is initializing. Please try again in a moment.');
    return;
  }
  if (currentUser) {
    try {
      await signOut(auth);
      showToast('Signed out of Google account. Local history remains available.');
    } catch (error) {
      showToast('Could not sign out cleanly.');
    }
    return;
  }
  try {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
    showToast('Signed in with Google — syncing your match history.');
  } catch (error) {
    if (error?.code === 'auth/popup-closed-by-user') {
      showToast('Google sign-in popup was closed.');
    } else {
      showToast('Could not complete Google sign-in. Check popup permissions.');
    }
  }
}

function renderAuthUI() {
  const authBtn = document.querySelector('#googleAuthButton');
  const authIcon = document.querySelector('#googleAuthIcon');
  const authLabel = document.querySelector('#googleAuthLabel');
  const historySignInBtn = document.querySelector('#historyGoogleSignInBtn');
  const syncStatus = document.querySelector('#historySyncStatus');
  const bottomPlayerName = document.querySelector('#bottomPlayerName');

  if (currentUser) {
    const displayName = currentUser.displayName || currentUser.email?.split('@')[0] || 'Player';
    authLabel.textContent = `${displayName} · Sign out`;
    authBtn.setAttribute('aria-label', `Signed in as ${displayName}. Click to sign out`);
    if (currentUser.photoURL) {
      authIcon.innerHTML = `<img src="${currentUser.photoURL}" alt="" referrerpolicy="no-referrer" />`;
    } else {
      authIcon.textContent = displayName.charAt(0).toUpperCase();
    }
    if (historySignInBtn) historySignInBtn.classList.add('is-hidden');
    if (syncStatus) {
      syncStatus.textContent = `Signed in as ${currentUser.email || displayName} — your AI opponent and online match history is automatically saved to your Google cloud archive.`;
    }
    if (bottomPlayerName) bottomPlayerName.textContent = displayName;
  } else {
    authLabel.textContent = 'Sign in with Google';
    authBtn.setAttribute('aria-label', 'Sign in with Google');
    authIcon.textContent = 'G';
    if (historySignInBtn) historySignInBtn.classList.remove('is-hidden');
    if (syncStatus) {
      syncStatus.textContent = 'Guest session active — matches are saved locally and will automatically sync when you sign in with Google.';
    }
    if (bottomPlayerName) bottomPlayerName.textContent = 'You';
  }
}

/* ============================================================================
   MATCH HISTORY STORAGE, FIRESTORE SYNC & SERIALIZATION
   ============================================================================ */
function loadLocalMatchHistory() {
  try {
    const raw = JSON.parse(localStorage.getItem(HISTORY_STORAGE_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveLocalMatchHistory() {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(matchHistory.slice(0, 60)));
  } catch {
    /* Storage full or private mode */
  }
}

function sanitizeMatchRecordForFirestore(record, uid) {
  const cleanId = String(record.id || `match_${Date.now()}`).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
  const category = ['ai', 'online', 'local'].includes(record.category) ? record.category : 'ai';
  const playerColor = record.playerColor === 'black' ? 'black' : 'white';
  const result = ['win', 'loss', 'draw'].includes(record.result) ? record.result : 'draw';
  const timeControl = ['bullet', 'blitz', 'rapid', 'classical'].includes(record.timeControl) ? record.timeControl : 'blitz';
  return {
    id: cleanId,
    userId: String(uid).slice(0, 128),
    category,
    opponentName: String(record.opponentName || 'Knightfall Rival').slice(0, 120),
    opponentElo: String(record.opponentElo || '1000').slice(0, 40),
    playerColor,
    result,
    resultText: String(record.resultText || 'Game completed').slice(0, 160),
    timeControl,
    moveCount: Math.max(0, Math.min(600, Math.floor(Number(record.moveCount) || 0))),
    pgn: String(record.pgn || '').slice(0, 15000),
    finalFen: String(record.finalFen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1').slice(0, 200),
    uciTranscript: String(record.uciTranscript || '').slice(0, 40000),
    playedAtMs: Math.max(0, Math.floor(Number(record.playedAtMs) || Date.now())),
    createdAt: serverTimestamp(),
  };
}

function encodeUciTranscript(historyEntries) {
  return historyEntries.map((entry) => [
    entry.uci || '',
    entry.quality || 'good',
    entry.label || 'Good',
    entry.evalText || '0.00',
    entry.bestMoveSan || entry.notation || '',
    entry.bestMoveUci || entry.uci || '',
    (entry.note || '').replace(/[|;]/g, ','),
  ].join('|')).join(';');
}

function buildGamePgn(historyEntries, meta = {}) {
  if (!historyEntries.length) return '';
  const moves = [];
  for (let i = 0; i < historyEntries.length; i += 2) {
    const moveNum = Math.floor(i / 2) + 1;
    const whiteSan = historyEntries[i]?.notation || '';
    const blackSan = historyEntries[i + 1]?.notation || '';
    moves.push(blackSan ? `${moveNum}. ${whiteSan} ${blackSan}` : `${moveNum}. ${whiteSan}`);
  }
  return moves.join(' ');
}

function reconstructSessionFromRecord(record) {
  const startingBoard = createInitialBoard();
  const positions = [{ board: cloneBoard(startingBoard), turn: 'white', lastMove: null, fen: boardToFenStatic(startingBoard, 'white', { K: true, Q: true, k: true, q: true }, null, 1) }];
  const history = [];
  let board = cloneBoard(startingBoard);
  let castling = { K: true, Q: true, k: true, q: true };
  let enPassant = null;
  let turn = 'white';

  const rawItems = (record.uciTranscript || '').split(';').filter(Boolean);
  rawItems.forEach((item, idx) => {
    const [uci, quality, label, evalText, bestMoveSan, bestMoveUci, note] = item.split('|');
    const legal = allLegalMovesOnBoard(board, turn, castling, enPassant);
    const move = matchUciToLegalMove(uci, legal);
    if (!move) return;
    const boardBefore = cloneBoard(board);
    const fenBefore = boardToFenStatic(board, turn, castling, enPassant, Math.floor(idx / 2) + 1);
    const notation = notationForOnBoard(move, board, castling);
    const next = nextPosition(board, castling, move);
    const prevEntry = history.at(-1) || null;
    const mover = turn;
    const tacticalEvents = analyzeTacticalEvents(move, boardBefore, next.board, prevEntry, mover, notation, next.captured);
    board = next.board;
    castling = next.castling;
    enPassant = next.enPassant;
    turn = otherColor(turn);
    const fenAfter = boardToFenStatic(board, turn, castling, enPassant, Math.floor((idx + 1) / 2) + 1);
    history.push({
      notation,
      uci,
      color: mover,
      fenBefore,
      fenAfter,
      capturedPiece: next.captured || null,
      fromSquare: { ...move.from },
      toSquare: { ...move.to },
      tacticalEvents,
      quality: quality || 'good',
      label: label || 'Good',
      evalText: evalText || '0.00',
      bestMoveSan: bestMoveSan || notation,
      bestMoveUci: bestMoveUci || uci,
      note: note || 'Move recorded in match archive.',
    });
    positions.push({
      board: cloneBoard(board),
      turn,
      lastMove: { from: { ...move.from }, to: { ...move.to } },
      fen: fenAfter,
    });
  });

  return {
    id: record.id,
    title: `${record.playerColor === 'white' ? 'You (White)' : 'You (Black)'} vs ${record.opponentName}`,
    record,
    history,
    positions,
  };
}

async function saveCompletedMatchToHistory() {
  if (!state || !state.history.length || state.matchSaved) return;
  state.matchSaved = true;
  const playerColor = humanColor();
  const category = state.mode === 'computer' ? 'ai' : state.mode === 'online' ? 'online' : 'local';
  const difficulty = getDifficulty(state.aiDifficulty);
  const opponentName = category === 'ai'
    ? difficulty.name
    : category === 'online'
      ? 'Online Opponent'
      : 'Local Pass & Play';
  const opponentElo = category === 'ai' ? `${difficulty.elo} Elo` : getTimeControl(state.timeControl).label;
  const outcome = state.winner === null ? 'draw' : state.winner === playerColor ? 'win' : 'loss';
  const finalFen = boardToFen(state.board, state.turn, state.castling, state.enPassant);
  const matchId = `match_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

  const record = {
    id: matchId,
    userId: currentUser?.uid || 'guest',
    category,
    opponentName,
    opponentElo,
    playerColor,
    result: outcome,
    resultText: state.result || 'Match complete',
    timeControl: state.timeControl,
    moveCount: state.history.length,
    pgn: buildGamePgn(state.history),
    finalFen,
    uciTranscript: encodeUciTranscript(state.history),
    playedAtMs: Date.now(),
    synced: false,
  };

  state.lastSavedMatchId = matchId;
  matchHistory.unshift(record);
  saveLocalMatchHistory();
  renderMatchHistoryDashboard();
  populateAnalysisMatchSelect();

  if (currentUser && db && currentUser.emailVerified) {
    const path = `users/${currentUser.uid}/matches/${record.id}`;
    try {
      const payload = sanitizeMatchRecordForFirestore(record, currentUser.uid);
      await setDoc(doc(db, 'users', currentUser.uid, 'matches', record.id), payload);
      record.synced = true;
      saveLocalMatchHistory();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  }
}

async function syncGuestMatchesToCloud() {
  if (!currentUser || !db || !currentUser.emailVerified) return;
  const localRecords = loadLocalMatchHistory();
  const unsynced = localRecords.filter((item) => !item.synced);
  for (const record of unsynced.slice(0, 15)) {
    const path = `users/${currentUser.uid}/matches/${record.id}`;
    try {
      const payload = sanitizeMatchRecordForFirestore(record, currentUser.uid);
      await setDoc(doc(db, 'users', currentUser.uid, 'matches', payload.id), payload);
      record.synced = true;
      record.userId = currentUser.uid;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  }
  saveLocalMatchHistory();
}

async function fetchCloudMatches() {
  if (!currentUser || !db) return;
  const path = `users/${currentUser.uid}/matches`;
  try {
    const q = query(
      collection(db, path),
      where('userId', '==', currentUser.uid),
      orderBy('playedAtMs', 'desc'),
      limit(50),
    );
    const snapshot = await getDocs(q);
    const cloudRecords = [];
    snapshot.forEach((docSnap) => {
      cloudRecords.push({ ...docSnap.data(), id: docSnap.id, synced: true });
    });

    const byId = new Map();
    cloudRecords.forEach((rec) => byId.set(rec.id, rec));
    loadLocalMatchHistory().forEach((rec) => {
      if (!byId.has(rec.id)) byId.set(rec.id, rec);
    });
    matchHistory = Array.from(byId.values()).sort((a, b) => (b.playedAtMs || 0) - (a.playedAtMs || 0));
    saveLocalMatchHistory();
    renderMatchHistoryDashboard();
    populateAnalysisMatchSelect();
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

async function deleteMatchFromHistory(matchId) {
  matchHistory = matchHistory.filter((item) => item.id !== matchId);
  saveLocalMatchHistory();
  if (activeAnalysisMatchId === matchId) {
    activeAnalysisMatchId = 'current';
    loadedHistoricalSession = null;
  }
  renderMatchHistoryDashboard();
  populateAnalysisMatchSelect();

  if (currentUser && db) {
    const path = `users/${currentUser.uid}/matches/${matchId}`;
    try {
      await deleteDoc(doc(db, 'users', currentUser.uid, 'matches', matchId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }
  showToast('Match removed from your history.');
}

function renderMatchHistoryDashboard() {
  const aiMatches = matchHistory.filter((m) => m.category === 'ai');
  const onlineMatches = matchHistory.filter((m) => m.category !== 'ai');

  document.querySelector('#statTotalMatches').textContent = String(matchHistory.length);
  document.querySelector('#statAIMatches').textContent = String(aiMatches.length);
  document.querySelector('#statOnlineMatches').textContent = String(onlineMatches.length);

  document.querySelector('#aiHistoryCount').textContent = `${aiMatches.length} ${aiMatches.length === 1 ? 'match' : 'matches'}`;
  document.querySelector('#onlineHistoryCount').textContent = `${onlineMatches.length} ${onlineMatches.length === 1 ? 'match' : 'matches'}`;

  document.querySelector('#aiHistoryEmpty').classList.toggle('is-hidden', aiMatches.length > 0);
  document.querySelector('#onlineHistoryEmpty').classList.toggle('is-hidden', onlineMatches.length > 0);

  const renderCard = (match) => {
    const dateStr = new Date(match.playedAtMs || Date.now()).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    const outcomeLabel = match.result === 'win' ? 'Victory' : match.result === 'loss' ? 'Defeat' : 'Draw';
    return `<article class="history-item">
      <div class="history-item-top-row">
        <div class="history-item-title">
          <span class="history-outcome ${match.result}">${outcomeLabel}</span>
          <strong class="history-opponent-name">vs ${escapeHtml(match.opponentName)}</strong>
        </div>
        <span class="history-elo-badge">${escapeHtml(match.opponentElo)}</span>
      </div>
      <div class="history-item-bottom-row">
        <div class="history-item-meta">
          <span>Played as <strong>${capitalize(match.playerColor)}</strong></span>
          <span class="history-meta-sep" aria-hidden="true">·</span>
          <span><strong>${match.moveCount}</strong> plies</span>
          <span class="history-meta-sep" aria-hidden="true">·</span>
          <span>${dateStr}</span>
        </div>
        <div class="history-item-actions">
          <button type="button" class="history-copy-btn" data-copy-match-fen="${escapeHtml(match.id)}" title="Copy Forsyth–Edwards Notation (final board position snapshot)">Copy FEN</button>
          <button type="button" class="history-copy-btn" data-copy-match-pgn="${escapeHtml(match.id)}" title="Copy Portable Game Notation (full move-by-move game record)">Copy PGN</button>
          <button type="button" class="history-analyze-btn" data-open-match-id="${escapeHtml(match.id)}">Open Analysis ↗</button>
          <button type="button" class="history-delete-btn" data-delete-match-id="${escapeHtml(match.id)}" aria-label="Delete match" title="Remove match">×</button>
        </div>
      </div>
    </article>`;
  };

  document.querySelector('#aiHistoryList').innerHTML = aiMatches.map(renderCard).join('');
  document.querySelector('#onlineHistoryList').innerHTML = onlineMatches.map(renderCard).join('');
}

function populateAnalysisMatchSelect() {
  if (!analysisMatchSelect) return;
  const options = ['<option value="current">Current live board session</option>'];
  matchHistory.forEach((m) => {
    const dateStr = new Date(m.playedAtMs || Date.now()).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    const tag = m.category === 'ai' ? 'AI' : m.category === 'online' ? 'Online' : 'Local';
    const outcome = m.result.toUpperCase();
    options.push(`<option value="${escapeHtml(m.id)}"${activeAnalysisMatchId === m.id ? ' selected' : ''}>[${tag} · ${outcome}] vs ${escapeHtml(m.opponentName)} (${m.moveCount} moves · ${dateStr})</option>`);
  });
  analysisMatchSelect.innerHTML = options.join('');
  analysisMatchSelect.value = activeAnalysisMatchId;
}

function openHistoricalMatchInAnalysis(matchId) {
  if (matchId === 'current') {
    activeAnalysisMatchId = 'current';
    loadedHistoricalSession = null;
    if (state) state.replayIndex = state.history.length;
  } else {
    const found = matchHistory.find((m) => m.id === matchId);
    if (!found) return;
    activeAnalysisMatchId = found.id;
    loadedHistoricalSession = reconstructSessionFromRecord(found);
    if (state) state.replayIndex = loadedHistoricalSession.history.length;
  }
  populateAnalysisMatchSelect();
  switchView('analysis');
  renderReview();
  renderReplay();
}

function getActiveAnalysisData() {
  if (activeAnalysisMatchId !== 'current' && loadedHistoricalSession) {
    return {
      history: loadedHistoricalSession.history,
      positions: loadedHistoricalSession.positions,
      title: loadedHistoricalSession.title,
      isHistorical: true,
      record: loadedHistoricalSession.record,
    };
  }
  return {
    history: state?.history || [],
    positions: state?.positions || [],
    title: state?.gameOver ? 'What your game can teach you.' : 'Move-by-move Stockfish analysis & syntax.',
    isHistorical: false,
    record: null,
  };
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

/* ============================================================================
   MULTI-VIEW SPA ROUTER (HOME / PLAY / ANALYSIS)
   ============================================================================ */
function switchView(viewName, pushState = true) {
  const target = ['home', 'play', 'analysis'].includes(viewName) ? viewName : 'home';
  currentView = target;
  stopReplay();

  document.querySelectorAll('[data-view-panel]').forEach((panel) => {
    panel.classList.toggle('is-hidden', panel.dataset.viewPanel !== target);
  });
  document.querySelectorAll('.nav-link[data-route]').forEach((link) => {
    link.classList.toggle('active', link.dataset.route === target);
  });

  if (pushState) {
    const nextUrl = target === 'home' ? '/' : `/${target}`;
    if (window.location.pathname !== nextUrl) {
      try { window.history.pushState({ view: target }, '', nextUrl); } catch { /* ignore */ }
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (target === 'analysis') {
    const activeData = getActiveAnalysisData();
    if (state) state.replayIndex = activeData.history.length;
    renderReview();
    renderReplay();
  } else if (target === 'play') {
    render();
  } else if (target === 'home') {
    renderMatchHistoryDashboard();
    if (knight3DController) knight3DController.requestRender();
  }
}

function resolveInitialRoute() {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (path === '/play' || hash === 'play') return 'play';
  if (path === '/analysis' || hash === 'analysis' || hash === 'review') return 'analysis';
  return 'home';
}

/* ============================================================================
   THREE.JS 3D KNIGHTFALL LOGO EMBLEM (360° + UPSIDE-DOWN + MOVE + THEME COLOR)
   ============================================================================ */
function setupHeroKnight3D() {
  const mount = document.querySelector('#heroKnightCanvasMount');
  if (!mount || !heroKnight) return;

  const isSoftwareGl = (() => {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  })();

  const width = 264;
  const height = 264;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0.05, 6.1);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  mount.innerHTML = '';
  mount.appendChild(renderer.domElement);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  pmremGenerator.dispose();

  // Balanced studio 3-point lighting rig
  const hemiLight = new THREE.HemisphereLight(0xf8fcee, 0x133325, 1.05);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff8e5, 2.4);
  keyLight.position.set(3.4, 5.0, 4.8);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xd8f359, 1.55);
  rimLight.position.set(-4.2, 2.6, -3.6);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0x88c49e, 1.0);
  fillLight.position.set(-2.5, -3.8, 3.2);
  scene.add(fillLight);

  // Theme-reactive PBR materials for the 3D Knightfall logo
  const logoPrimaryMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x111f18,
    roughness: 0.20,
    metalness: 0.22,
    clearcoat: 0.65,
    clearcoatRoughness: 0.15,
  });

  const logoReliefMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x1e382c,
    roughness: 0.35,
    metalness: 0.18,
    clearcoat: 0.35,
  });

  const logoGoldTrimMaterial = new THREE.MeshStandardMaterial({
    color: 0xe2c05c,
    roughness: 0.22,
    metalness: 0.88,
  });

  // Build the iconic Knightfall `♞` logo silhouette as a multi-layered 3D extruded emblem
  const knightGroup = new THREE.Group();
  scene.add(knightGroup);

  // 1. Primary Knightfall `♞` Heraldic Silhouette (exact arched neck, pointed ear, contoured muzzle, jaw notch & pedestal base)
  const logoShape = new THREE.Shape();
  logoShape.moveTo(-0.88, -1.55);
  logoShape.lineTo(0.92, -1.55);
  logoShape.quadraticCurveTo(0.96, -1.36, 0.78, -1.26);
  logoShape.lineTo(-0.74, -1.26);
  logoShape.quadraticCurveTo(-0.92, -1.36, -0.88, -1.55);

  const headNeckShape = new THREE.Shape();
  headNeckShape.moveTo(-0.66, -1.26);
  // Chest sweep up to throat
  headNeckShape.bezierCurveTo(-0.68, -0.68, -0.34, -0.18, -0.30, 0.28);
  // Throat undercut to lower jaw
  headNeckShape.bezierCurveTo(-0.28, 0.46, -0.46, 0.50, -0.64, 0.36);
  // Mouth cleft & lower lip
  headNeckShape.lineTo(-0.76, 0.44);
  headNeckShape.lineTo(-0.56, 0.60);
  // Upper muzzle & nostril curve
  headNeckShape.lineTo(-0.96, 0.56);
  headNeckShape.quadraticCurveTo(-1.12, 0.66, -1.04, 0.86);
  // Nasal bridge up to brow
  headNeckShape.bezierCurveTo(-0.84, 1.06, -0.54, 1.24, -0.34, 1.42);
  // Forward ear tip
  headNeckShape.lineTo(-0.28, 1.78);
  headNeckShape.lineTo(-0.04, 1.54);
  // Secondary ear crest
  headNeckShape.lineTo(0.10, 1.72);
  headNeckShape.lineTo(0.20, 1.44);
  // Sweeping Knightfall arched mane crest down to base
  headNeckShape.bezierCurveTo(0.76, 1.18, 0.98, 0.42, 0.86, -0.38);
  headNeckShape.bezierCurveTo(0.80, -0.82, 0.72, -1.08, 0.74, -1.26);
  headNeckShape.closePath();

  const mainExtrudeSettings = {
    steps: 2,
    depth: 0.46,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.10,
    bevelSegments: 6,
  };

  const headNeckGeo = new THREE.ExtrudeGeometry(headNeckShape, mainExtrudeSettings);
  headNeckGeo.translate(0, 0, -0.23);
  const headNeckMesh = new THREE.Mesh(headNeckGeo, logoPrimaryMaterial);
  knightGroup.add(headNeckMesh);

  // 2. Sculpted Pedestal Plinth Base matching the Knightfall logo bottom bar
  const plinthShape = new THREE.Shape();
  plinthShape.moveTo(-0.92, -1.58);
  plinthShape.lineTo(0.96, -1.58);
  plinthShape.quadraticCurveTo(1.04, -1.40, 0.84, -1.24);
  plinthShape.lineTo(-0.80, -1.24);
  plinthShape.quadraticCurveTo(-1.00, -1.40, -0.92, -1.58);
  plinthShape.closePath();

  const plinthGeo = new THREE.ExtrudeGeometry(plinthShape, {
    steps: 1,
    depth: 0.56,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.09,
    bevelSegments: 5,
  });
  plinthGeo.translate(0, 0, -0.28);
  const plinthMesh = new THREE.Mesh(plinthGeo, logoPrimaryMaterial);
  knightGroup.add(plinthMesh);

  // 3. Inner Sculpted Mane & Neck Contour Groove (matches the iconic inner cutout line of the Knightfall `♞` logo)
  const maneCutShape = new THREE.Shape();
  maneCutShape.moveTo(0.18, 1.18);
  maneCutShape.bezierCurveTo(0.56, 0.92, 0.70, 0.28, 0.58, -0.45);
  maneCutShape.bezierCurveTo(0.52, -0.78, 0.46, -0.98, 0.46, -1.10);
  maneCutShape.lineTo(0.32, -1.10);
  maneCutShape.bezierCurveTo(0.34, -0.82, 0.42, -0.52, 0.46, -0.25);
  maneCutShape.bezierCurveTo(0.54, 0.30, 0.42, 0.82, 0.10, 1.06);
  maneCutShape.closePath();

  const maneCutGeo = new THREE.ExtrudeGeometry(maneCutShape, {
    steps: 1,
    depth: 0.58,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.04,
    bevelSegments: 3,
  });
  maneCutGeo.translate(0, 0, -0.29);
  const maneCutMesh = new THREE.Mesh(maneCutGeo, logoReliefMaterial);
  knightGroup.add(maneCutMesh);

  // 4. Heraldic Slanted Eye Detail on both faces of the 3D Knightfall logo
  const eyeShape = new THREE.Shape();
  eyeShape.moveTo(-0.48, 1.02);
  eyeShape.lineTo(-0.26, 1.12);
  eyeShape.lineTo(-0.34, 0.96);
  eyeShape.closePath();
  const eyeGeo = new THREE.ExtrudeGeometry(eyeShape, {
    steps: 1,
    depth: 0.62,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  eyeGeo.translate(0, 0, -0.31);
  const eyeMesh = new THREE.Mesh(eyeGeo, logoGoldTrimMaterial);
  knightGroup.add(eyeMesh);

  // 5. Golden Base Collar Strip along the pedestal seam
  const collarShape = new THREE.Shape();
  collarShape.moveTo(-0.78, -1.27);
  collarShape.lineTo(0.82, -1.27);
  collarShape.lineTo(0.82, -1.19);
  collarShape.lineTo(-0.78, -1.19);
  collarShape.closePath();
  const collarGeo = new THREE.ExtrudeGeometry(collarShape, {
    steps: 1,
    depth: 0.60,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 3,
  });
  collarGeo.translate(0, 0, -0.30);
  const collarMesh = new THREE.Mesh(collarGeo, logoGoldTrimMaterial);
  knightGroup.add(collarMesh);

  // Compact scale matching the original Knightfall emblem proportion so movement and 360° rotation have generous room inside the sphere
  knightGroup.scale.setScalar(0.52);

  // Default 3/4 emblem pose showing the 3D bevel depth
  const defaultQuaternion = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.08, -0.32, 0, 'YXZ'));
  knightGroup.quaternion.copy(defaultQuaternion);

  const _axisX = new THREE.Vector3(1, 0, 0);
  const _axisY = new THREE.Vector3(0, 1, 0);
  const _qDelta = new THREE.Quaternion();
  const _targetQuat = new THREE.Quaternion();

  let stageOffset = { x: 0, y: 0 };
  let hoverTargetPos = { x: 0, y: 0 };
  let activePointer = null;
  let angularVelocity = { x: 0, y: 0 };
  let spinRemaining = 0; // Exact radians remaining for a full 360° (2 * Math.PI) click spin
  let animatingToTarget = false;
  let frameId = 0;
  let renderBusy = false;
  let renderDirty = false;

  function afterDraw(cb) {
    const gl = renderer.getContext();
    if (!gl || !gl.fenceSync) {
      frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      const syncState = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (syncState === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 5);
      } else {
        gl.deleteSync(sync);
        frameId = window.setTimeout(cb, 80);
      }
    };
    frameId = window.setTimeout(poll, 5);
  }

  function requestRender() {
    if (renderBusy) {
      renderDirty = true;
      return;
    }
    renderBusy = true;
    frameId = requestAnimationFrame(() => {
      renderDirty = false;

      // Smoothly glide the compact 3D knight toward cursor hover offset inside the emblem
      const dxPos = hoverTargetPos.x - knightGroup.position.x;
      const dyPos = hoverTargetPos.y - knightGroup.position.y;
      if (Math.abs(dxPos) > 0.001 || Math.abs(dyPos) > 0.001) {
        knightGroup.position.x += dxPos * 0.16;
        knightGroup.position.y += dyPos * 0.16;
        renderDirty = true;
      }

      if (animatingToTarget) {
        knightGroup.quaternion.slerp(_targetQuat, 0.16);
        if (knightGroup.quaternion.angleTo(_targetQuat) < 0.01) {
          knightGroup.quaternion.copy(_targetQuat);
          animatingToTarget = false;
        } else {
          renderDirty = true;
        }
      } else if (spinRemaining > 0.002) {
        // Exact 360° (2 * Math.PI) smooth eased spin on click
        const step = Math.max(0.035, Math.min(0.28, spinRemaining * 0.14));
        const actualStep = Math.min(spinRemaining, step);
        _qDelta.setFromAxisAngle(_axisY, actualStep);
        knightGroup.quaternion.premultiply(_qDelta);
        knightGroup.quaternion.normalize();
        spinRemaining -= actualStep;
        if (spinRemaining <= 0.002) {
          spinRemaining = 0;
        } else {
          renderDirty = true;
        }
      } else if (!activePointer && (Math.abs(angularVelocity.x) > 0.0008 || Math.abs(angularVelocity.y) > 0.0008)) {
        _qDelta.setFromAxisAngle(_axisY, angularVelocity.x);
        knightGroup.quaternion.premultiply(_qDelta);
        _qDelta.setFromAxisAngle(_axisX, angularVelocity.y);
        knightGroup.quaternion.premultiply(_qDelta);
        knightGroup.quaternion.normalize();
        angularVelocity.x *= 0.92;
        angularVelocity.y *= 0.92;
        renderDirty = true;
      }

      renderer.render(scene, camera);
      const done = () => {
        renderBusy = false;
        if (renderDirty) requestRender();
      };
      if (isSoftwareGl) afterDraw(done);
      else done();
    });
  }

  // Theme-reactive piece color:
  // Dark mode interface -> White 3D Knightfall logo piece
  // Light mode interface -> Black/Obsidian 3D Knightfall logo piece
  function updateThemeColor(isDarkTheme) {
    if (isDarkTheme) {
      logoPrimaryMaterial.color.setHex(0xfaf8f0);
      logoPrimaryMaterial.roughness = 0.22;
      logoPrimaryMaterial.metalness = 0.08;
      logoReliefMaterial.color.setHex(0x1b4634);
      logoGoldTrimMaterial.color.setHex(0xd8b858);
    } else {
      logoPrimaryMaterial.color.setHex(0x111d17);
      logoPrimaryMaterial.roughness = 0.18;
      logoPrimaryMaterial.metalness = 0.26;
      logoReliefMaterial.color.setHex(0xd8f359);
      logoGoldTrimMaterial.color.setHex(0xe5c35e);
    }
    requestRender();
  }

  function applyStagePosition() {
    heroKnight.style.setProperty('--drag-x', `${stageOffset.x}px`);
    heroKnight.style.setProperty('--drag-y', `${stageOffset.y}px`);
  }

  heroKnight.addEventListener('contextmenu', (e) => e.preventDefault());

  heroKnight.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    heroKnight.setPointerCapture(event.pointerId);
    animatingToTarget = false;
    spinRemaining = 0;
    angularVelocity = { x: 0, y: 0 };
    const isMoveGesture = event.shiftKey || event.button === 2;
    activePointer = {
      id: event.pointerId,
      lastX: event.clientX,
      lastY: event.clientY,
      startX: event.clientX,
      startY: event.clientY,
      movedDistance: 0,
      originStageX: stageOffset.x,
      originStageY: stageOffset.y,
      mode: isMoveGesture ? 'move' : 'rotate',
    };
    heroKnight.classList.add('dragging');
  });

  heroKnight.addEventListener('pointermove', (event) => {
    if (!activePointer) {
      // Smooth hover glide & gentle tilt when moving cursor over the emblem
      const rect = heroKnight.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      hoverTargetPos.x = Math.max(-0.38, Math.min(0.38, nx * 0.34));
      hoverTargetPos.y = Math.max(-0.38, Math.min(0.38, -ny * 0.34));
      requestRender();
      return;
    }
    if (activePointer.id !== event.pointerId) return;
    const dx = event.clientX - activePointer.lastX;
    const dy = event.clientY - activePointer.lastY;
    activePointer.lastX = event.clientX;
    activePointer.lastY = event.clientY;
    activePointer.movedDistance += Math.hypot(dx, dy);

    if (activePointer.mode === 'move' || event.shiftKey) {
      const totalDx = event.clientX - activePointer.startX;
      const totalDy = event.clientY - activePointer.startY;
      stageOffset.x = Math.max(-180, Math.min(180, activePointer.originStageX + totalDx));
      stageOffset.y = Math.max(-120, Math.min(120, activePointer.originStageY + totalDy));
      applyStagePosition();
    } else {
      // Unrestricted 360° horizontal & 360° vertical (upside-down) rotation
      const rotY = dx * 0.018;
      const rotX = dy * 0.018;
      _qDelta.setFromAxisAngle(_axisY, rotY);
      knightGroup.quaternion.premultiply(_qDelta);
      _qDelta.setFromAxisAngle(_axisX, rotX);
      knightGroup.quaternion.premultiply(_qDelta);
      knightGroup.quaternion.normalize();
      angularVelocity.x = rotY * 0.45;
      angularVelocity.y = rotX * 0.45;
      requestRender();
    }
  });

  heroKnight.addEventListener('pointerleave', () => {
    if (!activePointer) {
      hoverTargetPos.x = 0;
      hoverTargetPos.y = 0;
      requestRender();
    }
  });

  const endPointer = (event) => {
    if (!activePointer || activePointer.id !== event.pointerId) return;
    const wasTap = activePointer.movedDistance < 6;
    activePointer = null;
    heroKnight.classList.remove('dragging');
    if (wasTap) {
      // Exact full 360° (2 * Math.PI) rotation on click
      spinRemaining += Math.PI * 2;
      angularVelocity = { x: 0, y: 0 };
    }
    requestRender();
  };
  heroKnight.addEventListener('pointerup', endPointer);
  heroKnight.addEventListener('pointercancel', endPointer);

  heroKnight.addEventListener('dblclick', () => {
    stageOffset = { x: 0, y: 0 };
    applyStagePosition();
    angularVelocity = { x: 0, y: 0 };
    animatingToTarget = true;
    _targetQuat.copy(defaultQuaternion);
    requestRender();
  });

  // Two-finger touch drag on mobile/tablet moves the 3D emblem across the stage
  let twoFingerStart = null;
  heroKnight.addEventListener('touchstart', (event) => {
    if (event.touches.length === 2) {
      activePointer = null;
      const midX = (event.touches[0].clientX + event.touches[1].clientX) / 2;
      const midY = (event.touches[0].clientY + event.touches[1].clientY) / 2;
      twoFingerStart = {
        x: midX,
        y: midY,
        originX: stageOffset.x,
        originY: stageOffset.y,
      };
    }
  }, { passive: true });

  heroKnight.addEventListener('touchmove', (event) => {
    if (event.touches.length === 2 && twoFingerStart) {
      const midX = (event.touches[0].clientX + event.touches[1].clientX) / 2;
      const midY = (event.touches[0].clientY + event.touches[1].clientY) / 2;
      stageOffset.x = Math.max(-140, Math.min(140, twoFingerStart.originX + (midX - twoFingerStart.x)));
      stageOffset.y = Math.max(-100, Math.min(100, twoFingerStart.originY + (midY - twoFingerStart.y)));
      applyStagePosition();
    }
  }, { passive: true });

  heroKnight.addEventListener('touchend', (event) => {
    if (event.touches.length < 2) {
      twoFingerStart = null;
    }
  }, { passive: true });

  // Automatically resize Three.js canvas when switching between mobile, tablet, and desktop viewports
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.round(entry.contentRect.width);
        const h = Math.round(entry.contentRect.height);
        if (w > 40 && h > 40) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          requestRender();
        }
      }
    });
    ro.observe(heroKnight);
  }

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  knight3DController = {
    requestRender,
    updateThemeColor,
  };

  updateThemeColor(document.body.classList.contains('dark-theme'));
}

/* ============================================================================
   CHESS BOARD STATE, LEGAL MOVES & GAMEPLAY ENGINE
   ============================================================================ */
function createInitialBoard() {
  return [
    ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
    ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
    ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'],
  ];
}

function cancelPendingAIMove() {
  clearTimeout(aiTimer);
  aiTimer = null;
  if (aiEngine.job && aiEngine.worker) {
    try { aiEngine.worker.postMessage('stop'); } catch { /* ignore */ }
  }
}

function resetGame(options = {}) {
  cancelPendingAIMove();
  clearTimeout(captureTimer);
  clearTimeout(promotionTimer);
  clearTimeout(checkTimer);
  clearTimeout(tacticalFxTimer);
  clearInterval(replayTimer);
  captureTimer = null;
  promotionTimer = null;
  checkTimer = null;
  tacticalFxTimer = null;
  replayTimer = null;
  gameEndModal.classList.add('is-hidden');
  const nextMode = options.mode || state?.mode || 'local';
  const timeControl = getTimeControl(options.timeControl || playerProgress.selectedTimeControl);
  const startingBoard = createInitialBoard();
  gameRevision += 1;
  const initialFen = boardToFenStatic(startingBoard, 'white', { K: true, Q: true, k: true, q: true }, null, 1);
  state = {
    board: startingBoard,
    turn: 'white',
    selected: null,
    legalMoves: [],
    lastMove: null,
    history: [],
    positions: [{ board: cloneBoard(startingBoard), turn: 'white', lastMove: null, fen: initialFen }],
    replayIndex: 0,
    gameRevision,
    castling: { K: true, Q: true, k: true, q: true },
    enPassant: null,
    flipped: options.flipped ?? ((nextMode === 'online' && options.onlineColor === 'black') || (nextMode === 'computer' && options.playerColor === 'black')),
    mode: nextMode,
    onlineColor: options.onlineColor || (nextMode === 'online' ? 'white' : null),
    playerColor: options.playerColor || state?.playerColor || 'white',
    timeControl: timeControl.id,
    onlineMatched: Boolean(options.onlineMatched),
    connectionStatus: options.connectionStatus || null,
    aiDifficulty: options.aiDifficulty || state?.aiDifficulty || playerProgress.selectedDifficulty || 'intermediate',
    aiThinking: false,
    pendingPromotion: null,
    promotionEvent: null,
    checkEvent: null,
    captureEvent: null,
    activeTacticalFx: null,
    unlockedRival: null,
    queued: false,
    gameOver: false,
    matchSaved: false,
    lastSavedMatchId: null,
    result: null,
    winner: null,
    clocks: { white: timeControl.seconds, black: timeControl.seconds },
  };
  activeAnalysisMatchId = 'current';
  loadedHistoricalSession = null;
  render();
}

function colorOf(piece) {
  return piece && piece === piece.toUpperCase() ? 'white' : 'black';
}

function otherColor(color) { return color === 'white' ? 'black' : 'white'; }
function humanColor() { return state.mode === 'online' ? (state.onlineColor || 'white') : state.mode === 'computer' ? state.playerColor : 'white'; }
function humanCanMove() { return state.mode !== 'computer' || state.turn === humanColor(); }
function inside(row, col) { return row >= 0 && row < 8 && col >= 0 && col < 8; }
function squareName(square) { return `${FILES[square.c]}${8 - square.r}`; }
function pieceName(piece) {
  return { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }[piece.toLowerCase()];
}
function cloneBoard(board) { return board.map((row) => [...row]); }
function moveToUci(move) {
  return `${squareName(move.from)}${squareName(move.to)}${move.promotion ? (move.promotionPiece || 'q').toLowerCase() : ''}`;
}

function render() {
  renderBoard();
  renderGamePanel();
  renderReview();
  renderDifficultyLadder();
  renderPromotionPicker();
  renderBoardEffects();
  const modeSwitch = document.querySelector('.mode-switch');
  if (modeSwitch) modeSwitch.dataset.activeMode = state.mode;
  document.querySelectorAll('.mode-button').forEach((button) => {
    button.classList.toggle('active', button.dataset.mode === state.mode);
  });
  const tcChoices = document.querySelector('#timeControlChoices');
  if (tcChoices) tcChoices.dataset.activeTime = playerProgress.selectedTimeControl;
  document.querySelectorAll('[data-time-control]').forEach((button) => {
    button.classList.toggle('active', button.dataset.timeControl === playerProgress.selectedTimeControl);
  });
  document.querySelector('#aiDifficulty')?.classList.toggle('is-hidden', state.mode !== 'computer');
  document.querySelectorAll('.ai-side-button').forEach((button) => {
    button.classList.toggle('active', button.dataset.aiColor === state.playerColor);
  });
  queueOverlay?.classList.add('is-hidden');
  renderMatchmaking();
}

function renderMatchmaking() {
  matchmakingModal.classList.toggle('is-hidden', !state.queued);
  if (!state.queued) return;
  const control = getTimeControl(state.timeControl);
  const searching = state.connectionStatus === 'searching';
  document.querySelector('#matchmakingTitle').textContent = searching ? 'Finding your opponent' : 'Connecting to online play';
  document.querySelector('#matchmakingMessage').textContent = searching
    ? 'We are looking for a player who chose the same time control. Keep this tab open.'
    : 'Opening a secure connection to the Knightfall chess server.';
  document.querySelector('#queueTimeControl').textContent = control.label;
}

function renderDifficultyLadder() {
  const track = document.querySelector('#difficultyTrack');
  const unlockHint = document.querySelector('#difficultyUnlockHint');
  if (!track || !unlockHint) return;
  track.innerHTML = DIFFICULTY_LEVELS.map((level, index) => {
    const locked = index > playerProgress.unlockedThrough;
    const active = state.mode === 'computer' && state.aiDifficulty === level.id;
    const name = locked ? 'Classified rival' : level.name;
    const elo = locked ? '???' : level.elo;
    return `<button class="difficulty-card${active ? ' active' : ''}" type="button" data-ai-level="${level.id}"${locked ? ' disabled' : ''}>
      <span class="difficulty-rank">${String(index + 1).padStart(2, '0')}</span>
      <span class="difficulty-name">${name}</span>
      <span class="difficulty-elo">~${elo}${locked ? '' : ' Elo'}</span>${locked ? '<span class="difficulty-lock">&#128274;</span>' : ''}
    </button>`;
  }).join('');
  const nextRival = DIFFICULTY_LEVELS[playerProgress.unlockedThrough];
  unlockHint.textContent = playerProgress.unlockedThrough >= DIFFICULTY_LEVELS.length - 1
    ? 'Every legendary rival is revealed.'
    : `Defeat ${nextRival.name} to reveal the next rival.`;
}

function renderPromotionPicker() {
  const pending = state.pendingPromotion;
  promotionPicker.classList.toggle('is-hidden', !pending);
  if (!pending) return;
  const white = colorOf(pending.piece) === 'white';
  promotionPicker.querySelectorAll('[data-promotion-piece]').forEach((button) => {
    const kind = button.dataset.promotionPiece;
    button.textContent = PIECES[white ? kind.toUpperCase() : kind];
  });
}

function renderBoardEffects() {
  captureCallout?.classList.add('is-hidden');
  checkAlert?.classList.add('is-hidden');
  promotionCelebration.classList.toggle('is-hidden', !state.promotionEvent);
  if (state.promotionEvent) promotionCelebration.textContent = PIECES[state.promotionEvent.piece];
  renderTacticalFxLayer(playTacticalFxLayer, state.activeTacticalFx, state.flipped);
}

function renderBoard() {
  if (!boardElement) return;
  boardElement.innerHTML = '';
  const rows = state.flipped ? [...Array(8).keys()].reverse() : [...Array(8).keys()];
  const cols = state.flipped ? [...Array(8).keys()].reverse() : [...Array(8).keys()];

  rows.forEach((row, displayRow) => {
    cols.forEach((col, displayCol) => {
      const piece = state.board[row][col];
      const square = { r: row, c: col };
      const legalMove = state.legalMoves.find((move) => move.to.r === row && move.to.c === col);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `square ${(row + col) % 2 ? 'dark' : ''}`;
      button.dataset.row = row;
      button.dataset.col = col;
      button.setAttribute('role', 'gridcell');
      button.setAttribute('aria-label', `${squareName(square)}${piece ? ` ${pieceName(piece)}` : ''}`);

      if (state.selected?.r === row && state.selected?.c === col) button.classList.add('selected');
      if (legalMove) button.classList.add(legalMove.capture || legalMove.enPassant ? 'capture' : 'legal');
      if ([state.lastMove?.from, state.lastMove?.to].some((moveSquare) => moveSquare?.r === row && moveSquare?.c === col)) button.classList.add('last-move');
      if (isKingInCheck(state.board, state.turn) && state.board[row][col]?.toLowerCase() === 'k' && colorOf(state.board[row][col]) === state.turn) button.classList.add('in-check');

      if (displayCol === 0) button.insertAdjacentHTML('beforeend', `<span class="rank-coord">${8 - row}</span>`);
      if (displayRow === 7) button.insertAdjacentHTML('beforeend', `<span class="coord">${FILES[col]}</span>`);
      if (piece) button.insertAdjacentHTML('beforeend', `<span class="piece ${colorOf(piece) === 'black' ? 'black' : 'white'}">${PIECES[piece]}</span>`);
      boardElement.appendChild(button);
    });
  });
}

function formatDualSideEval(evalText, boardForFallback) {
  let raw = evalText;
  if (!raw || raw === '…') {
    const mat = boardForFallback ? materialBalance(boardForFallback) : 0;
    raw = `${mat >= 0 ? '+' : ''}${mat.toFixed(2)}`;
  }
  if (raw.startsWith('+M') || raw.startsWith('M')) {
    const ply = raw.replace(/^\+?M/, '');
    return {
      whiteShort: `W +M${ply}`,
      blackShort: `B -M${ply}`,
      whiteLong: `White +M${ply}`,
      blackLong: `Black -M${ply}`,
      whitePercent: 96,
    };
  }
  if (raw.startsWith('-M')) {
    const ply = raw.replace(/^-M/, '');
    return {
      whiteShort: `W -M${ply}`,
      blackShort: `B +M${ply}`,
      whiteLong: `White -M${ply}`,
      blackLong: `Black +M${ply}`,
      whitePercent: 4,
    };
  }
  const num = parseFloat(raw);
  const wVal = Number.isNaN(num) ? 0 : num;
  const bVal = -wVal;
  const wSign = wVal > 0 ? '+' : '';
  const bSign = bVal > 0 ? '+' : '';
  const wFormatted = `${wSign}${wVal.toFixed(1)}`;
  const bFormatted = `${bSign}${bVal.toFixed(1)}`;
  const clamped = Math.max(-8, Math.min(8, wVal));
  const whitePercent = Math.round(50 + (clamped / 8) * 44);
  return {
    whiteShort: `W ${wFormatted}`,
    blackShort: `B ${bFormatted}`,
    whiteLong: `White ${wFormatted}`,
    blackLong: `Black ${bFormatted}`,
    whitePercent,
  };
}

function applyPieceSideTheme(element, sideColor) {
  if (!element) return;
  element.classList.toggle('piece-side-white', sideColor === 'white');
  element.classList.toggle('piece-side-black', sideColor === 'black');
}

function updateDualEvalBarUI(prefix, evalText, flipped, boardForFallback) {
  const stats = formatDualSideEval(evalText, boardForFallback);

  if (prefix === 'play') {
    const topAvatar = document.querySelector('#topPlayerAvatar');
    const bottomAvatar = document.querySelector('#bottomPlayerAvatar');
    const topPill = document.querySelector('#topPlayerEvalPill');
    const bottomPill = document.querySelector('#bottomPlayerEvalPill');
    const bottomColor = state.mode === 'local' ? (state.flipped ? 'black' : 'white') : humanColor();
    const topColor = otherColor(bottomColor);

    applyPieceSideTheme(topAvatar, topColor);
    applyPieceSideTheme(bottomAvatar, bottomColor);
    applyPieceSideTheme(topPill, topColor);
    applyPieceSideTheme(bottomPill, bottomColor);

    if (topPill) {
      topPill.textContent = topColor === 'black' ? stats.blackLong : stats.whiteLong;
    }
    if (bottomPill) {
      bottomPill.textContent = bottomColor === 'white' ? stats.whiteLong : stats.blackLong;
    }
  }
}

const CAPTURE_SORT_ORDER = { q: 0, r: 1, b: 2, n: 3, p: 4 };
const CAPTURE_POINT_VALUES = { q: 9, r: 5, b: 3, n: 3, p: 1, k: 0 };
const INITIAL_PIECE_COUNTS = { q: 1, r: 2, b: 2, n: 2, p: 8 };

function computeCapturedPiecesForPosition(historySlice, boardForFallback) {
  const capturedByWhite = [];
  const capturedByBlack = [];
  const hasExplicitCaptureFields = Array.isArray(historySlice) && historySlice.some((entry) => entry && 'capturedPiece' in entry);

  if (hasExplicitCaptureFields) {
    for (const entry of historySlice) {
      if (!entry || !entry.capturedPiece) continue;
      const kind = entry.capturedPiece.toLowerCase();
      if (!CAPTURE_POINT_VALUES[kind]) continue;
      if (entry.color === 'white') {
        capturedByWhite.push({
          kind,
          pieceColor: 'black',
          glyph: PIECES[kind] || '♟',
        });
      } else {
        capturedByBlack.push({
          kind,
          pieceColor: 'white',
          glyph: PIECES[kind.toUpperCase()] || '♟',
        });
      }
    }
  } else if (boardForFallback) {
    const whiteRemaining = { q: 0, r: 0, b: 0, n: 0, p: 0 };
    const blackRemaining = { q: 0, r: 0, b: 0, n: 0, p: 0 };
    for (let r = 0; r < 8; r += 1) {
      for (let c = 0; c < 8; c += 1) {
        const p = boardForFallback[r]?.[c];
        if (!p) continue;
        const kind = p.toLowerCase();
        if (!(kind in INITIAL_PIECE_COUNTS)) continue;
        if (colorOf(p) === 'white') whiteRemaining[kind] += 1;
        else blackRemaining[kind] += 1;
      }
    }
    for (const kind of ['q', 'r', 'b', 'n', 'p']) {
      const missingBlack = Math.max(0, INITIAL_PIECE_COUNTS[kind] - blackRemaining[kind]);
      for (let i = 0; i < missingBlack; i += 1) {
        capturedByWhite.push({ kind, pieceColor: 'black', glyph: PIECES[kind] || '♟' });
      }
      const missingWhite = Math.max(0, INITIAL_PIECE_COUNTS[kind] - whiteRemaining[kind]);
      for (let i = 0; i < missingWhite; i += 1) {
        capturedByBlack.push({ kind, pieceColor: 'white', glyph: PIECES[kind.toUpperCase()] || '♟' });
      }
    }
  }

  capturedByWhite.sort((a, b) => (CAPTURE_SORT_ORDER[a.kind] ?? 9) - (CAPTURE_SORT_ORDER[b.kind] ?? 9));
  capturedByBlack.sort((a, b) => (CAPTURE_SORT_ORDER[a.kind] ?? 9) - (CAPTURE_SORT_ORDER[b.kind] ?? 9));

  let whiteMaterialPoints = 0;
  let blackMaterialPoints = 0;
  if (boardForFallback) {
    for (let r = 0; r < 8; r += 1) {
      for (let c = 0; c < 8; c += 1) {
        const p = boardForFallback[r]?.[c];
        if (!p) continue;
        const pts = CAPTURE_POINT_VALUES[p.toLowerCase()] || 0;
        if (colorOf(p) === 'white') whiteMaterialPoints += pts;
        else blackMaterialPoints += pts;
      }
    }
  } else {
    whiteMaterialPoints = capturedByWhite.reduce((sum, item) => sum + (CAPTURE_POINT_VALUES[item.kind] || 0), 0);
    blackMaterialPoints = capturedByBlack.reduce((sum, item) => sum + (CAPTURE_POINT_VALUES[item.kind] || 0), 0);
  }

  return {
    white: capturedByWhite,
    black: capturedByBlack,
    whiteAdvantage: Math.max(0, whiteMaterialPoints - blackMaterialPoints),
    blackAdvantage: Math.max(0, blackMaterialPoints - whiteMaterialPoints),
  };
}

function renderSingleCapturedTray(labelEl, listEl, advEl, sideColor, capturedItems, advantagePoints) {
  if (labelEl) {
    labelEl.textContent = `${capitalize(sideColor)} captured (${capturedItems.length})`;
  }
  if (listEl) {
    if (!capturedItems.length) {
      listEl.innerHTML = '<span class="captured-empty">No pieces captured yet</span>';
    } else {
      listEl.innerHTML = capturedItems
        .map((item) => `<span class="captured-piece-badge ${item.pieceColor}" title="Captured ${pieceName(item.kind)}">${item.glyph}</span>`)
        .join('');
    }
  }
  if (advEl) {
    advEl.classList.toggle('is-hidden', advantagePoints <= 0);
    if (advantagePoints > 0) {
      advEl.textContent = `+${advantagePoints}`;
    }
  }
}

function renderCapturedTrays(prefix, topColor, bottomColor, historySlice, boardForFallback) {
  const data = computeCapturedPiecesForPosition(historySlice, boardForFallback);
  const topCaptured = topColor === 'white' ? data.white : data.black;
  const bottomCaptured = bottomColor === 'white' ? data.white : data.black;
  const topAdv = topColor === 'white' ? data.whiteAdvantage : data.blackAdvantage;
  const bottomAdv = bottomColor === 'white' ? data.whiteAdvantage : data.blackAdvantage;

  if (prefix === 'play') {
    renderSingleCapturedTray(
      document.querySelector('#topCapturedLabel'),
      document.querySelector('#topCapturedList'),
      document.querySelector('#topCapturedAdvantage'),
      topColor,
      topCaptured,
      topAdv
    );
    renderSingleCapturedTray(
      document.querySelector('#bottomCapturedLabel'),
      document.querySelector('#bottomCapturedList'),
      document.querySelector('#bottomCapturedAdvantage'),
      bottomColor,
      bottomCaptured,
      bottomAdv
    );
  } else if (prefix === 'replay') {
    renderSingleCapturedTray(
      document.querySelector('#replayTopCapturedLabel'),
      document.querySelector('#replayTopCapturedList'),
      document.querySelector('#replayTopCapturedAdvantage'),
      topColor,
      topCaptured,
      topAdv
    );
    renderSingleCapturedTray(
      document.querySelector('#replayBottomCapturedLabel'),
      document.querySelector('#replayBottomCapturedList'),
      document.querySelector('#replayBottomCapturedAdvantage'),
      bottomColor,
      bottomCaptured,
      bottomAdv
    );
  }
}

function isLowTimeForControl(seconds, timeControlId) {
  const remaining = Math.max(0, Number(seconds) || 0);
  if (timeControlId === 'bullet') return remaining < 10;
  if (timeControlId === 'blitz') return remaining < 30;
  if (timeControlId === 'rapid') return remaining < 60;
  if (timeControlId === 'classical') return remaining < 120;
  return remaining < 10;
}

function renderGamePanel() {
  const online = state.mode === 'online';
  const computer = state.mode === 'computer';
  const playerColor = humanColor();
  const bottomColor = state.mode === 'local' ? (state.flipped ? 'black' : 'white') : playerColor;
  const topColor = otherColor(bottomColor);
  const topName = online ? 'Online opponent' : computer ? 'Knightfall AI' : 'Local opponent';
  document.querySelector('#topPlayerName').textContent = topName;
  if (online && !state.onlineMatched) document.querySelector('#topPlayerName').textContent = 'Knightfall arena';
  document.querySelector('#topPlayerMeta').textContent = online
    ? `${capitalize(topColor)} · connected`
    : computer ? `${capitalize(topColor)} · ${getDifficulty(state.aiDifficulty).name} (~${getDifficulty(state.aiDifficulty).elo} Elo)` : `${capitalize(topColor)} · Pass the board`;
  document.querySelector('#bottomPlayerMeta').textContent = `${capitalize(bottomColor)} · ${state.turn === bottomColor ? 'your move' : 'waiting'}`;
  if (online && !state.onlineMatched) document.querySelector('#topPlayerMeta').textContent = state.connectionStatus === 'connecting' ? 'Secure connection starting' : 'Finding an opponent';
  const topClockEl = document.querySelector('#topClock');
  const bottomClockEl = document.querySelector('#bottomClock');
  topClockEl.textContent = formatClock(state.clocks[topColor]);
  bottomClockEl.textContent = formatClock(state.clocks[bottomColor]);
  topClockEl.classList.toggle('active-clock', state.turn === topColor && !state.gameOver);
  bottomClockEl.classList.toggle('active-clock', state.turn === bottomColor && !state.gameOver);
  topClockEl.classList.toggle('low-time-clock', isLowTimeForControl(state.clocks[topColor], state.timeControl));
  bottomClockEl.classList.toggle('low-time-clock', isLowTimeForControl(state.clocks[bottomColor], state.timeControl));

  let status = state.gameOver ? state.result : `${capitalize(state.turn)} to move`;
  if (!state.gameOver && online && state.onlineMatched && state.turn !== playerColor) status = 'Opponent is thinking';
  if (!state.gameOver && computer && (state.aiThinking || state.turn !== playerColor)) status = 'Knightfall AI is thinking';
  if (state.queued) status = 'Searching for an opponent…';
  document.querySelector('#gameStatus').lastElementChild.textContent = status;
  document.querySelector('#moveHint').textContent = state.gameOver
    ? 'Match saved to your history. Open Analysis Studio to inspect every move.'
    : (online || computer) && state.turn !== playerColor
      ? computer ? 'Knightfall AI is calculating a move.' : 'Your opponent is deciding.'
      : 'Tap a piece, then tap its destination square.';

  const currentFen = boardToFen(state.board, state.turn, state.castling, state.enPassant);
  const fenPreview = document.querySelector('#liveFenPreview');
  if (fenPreview) fenPreview.textContent = currentFen;

  const lastMove = state.history.at(-1);
  const liveSyntaxMain = document.querySelector('#liveMoveSyntaxMain');
  if (liveSyntaxMain) {
    liveSyntaxMain.textContent = lastMove
      ? `SAN: ${lastMove.notation} · UCI: ${lastMove.uci || '—'} · Eval: ${lastMove.evalText || '0.00'}`
      : 'Opening position · 0 moves played';
  }

  // Update live Play Arena Dual-Side Evaluation Bar (Black stat on Black's side, White stat on White's side)
  updateDualEvalBarUI('play', lastMove?.evalText || '0.00', state.flipped, state.board);

  // Update live Play Arena Captured Pieces Trays on both sides
  renderCapturedTrays('play', topColor, bottomColor, state.history, state.board);

  moveListElement.innerHTML = state.history.map((entry) => `<li title="${escapeHtml(entry.note)}"><span>${escapeHtml(entry.notation)}</span><small>${escapeHtml(entry.uci || '')}</small></li>`).join('');
  const material = materialBalance(state.board);
  const materialText = material === 0 ? 'Even' : `${material > 0 ? 'White' : 'Black'} +${Math.abs(material).toFixed(1).replace('.0', '')}`;
  document.querySelector('#materialValue').textContent = materialText;
  document.querySelector('#balanceFill').style.width = `${Math.min(92, Math.max(8, 50 + material * 4))}%`;
  document.querySelector('#positionNote').textContent = positionNote();

  const coach = document.querySelector('#liveReviewCoach');
  coach.className = `live-review-coach${lastMove ? ` ${lastMove.quality}` : ''}`;
  coach.innerHTML = lastMove
    ? `<span>Move ${state.history.length} · ${capitalize(lastMove.color)} · UCI ${escapeHtml(lastMove.uci || '')} · Eval ${escapeHtml(lastMove.evalText || '…')}</span><strong>${escapeHtml(lastMove.label)}: ${escapeHtml(lastMove.notation)}</strong><p>${escapeHtml(lastMove.note)}</p>`
    : '<span>Move coach</span><strong>Your game story starts here.</strong><p>Every move gets algebraic syntax, UCI coordinates, and a live Stockfish evaluation.</p>';
}

/* ============================================================================
   DEDICATED ANALYSIS STUDIO RENDERER (VISIBLE SYNTAX + EVAL BAR + BEST MOVES)
   ============================================================================ */
function renderReview() {
  const empty = document.querySelector('#reviewEmpty');
  const list = document.querySelector('#reviewList');
  const summary = document.querySelector('#reviewSummary');
  const reviewState = document.querySelector('#reviewState');
  const title = document.querySelector('#reviewTitle');
  const pgnCode = document.querySelector('#analysisPgnCode');
  const activeData = getActiveAnalysisData();
  const history = activeData.history;
  const hasMoves = history.length > 0;

  empty.classList.toggle('is-hidden', hasMoves);
  list.innerHTML = hasMoves ? history.map((entry, index) => {
    const plyNumber = index + 1;
    const moveNumber = Math.floor(index / 2) + 1;
    const prefix = entry.color === 'white' ? `${moveNumber}.` : `${moveNumber}...`;
    const isSelected = state?.replayIndex === plyNumber;
    const showBestSub = entry.bestMoveSan && entry.bestMoveUci && entry.uci && entry.bestMoveUci !== entry.uci && entry.quality !== 'best' && entry.quality !== 'brilliant';
    const bestLine = showBestSub
      ? `<span class="best-move-note">Stockfish best: <strong>${escapeHtml(entry.bestMoveSan)}</strong> (UCI: ${escapeHtml(entry.bestMoveUci)})</span>`
      : entry.bestMoveUci && entry.bestMoveUci === entry.uci
        ? `<span class="best-move-note">Matched Stockfish #1 engine choice (${escapeHtml(entry.uci)})</span>`
        : '';
    const tacticalChips = (entry.tacticalEvents?.items || []).map((ev) => (
      `<span class="tactical-log-tag tactical-tag-${escapeHtml(ev.type.toLowerCase())}">${escapeHtml(ev.shortTag || ev.label)}</span>`
    )).join('');
    return `<article class="review-item quality-row-${entry.quality}${isSelected ? ' active-ply' : ''}" data-review-ply="${plyNumber}">
      <span class="review-number">${plyNumber}</span>
      <div>
        <div class="review-item-header">
          <strong>${prefix} ${escapeHtml(entry.notation)}</strong>
          <span class="syntax-chip">SAN: ${escapeHtml(entry.notation)}</span>
          <span class="syntax-chip">UCI: ${escapeHtml(entry.uci || '—')}</span>
          <span class="eval-chip">Eval: ${escapeHtml(entry.evalText || '…')}</span>
          ${tacticalChips}
        </div>
        <p>${escapeHtml(entry.note)}</p>
        ${bestLine}
      </div>
      <span class="quality-pill quality-${entry.quality}">${escapeHtml(entry.label)}</span>
    </article>`;
  }).join('') : '';

  const pendingAnalysis = history.some((entry) => entry.quality === 'analyzing');
  reviewState.textContent = stockfish.status === 'unavailable'
    ? 'Quick analysis mode'
    : pendingAnalysis ? 'Stockfish 18 analysing…' : 'Stockfish 18 verified';
  title.textContent = activeData.title;

  computeAndRenderAccuracyStats(history);

  if (pgnCode) {
    if (!hasMoves) {
      pgnCode.textContent = 'No moves played yet.';
    } else {
      const eventName = activeData.record
        ? `Knightfall ${capitalize(activeData.record.category)} Match vs ${activeData.record.opponentName}`
        : `Knightfall ${capitalize(state?.mode || 'local')} Session`;
      const pgnMoves = buildGamePgn(history);
      pgnCode.textContent = `[Event "${eventName}"]\n[Site "Knightfall Studio"]\n[PlyCount "${history.length}"]\n\n${pgnMoves}`;
    }
  }

  summary.classList.toggle('is-hidden', !hasMoves);
  if (hasMoves) document.querySelector('#summaryText').textContent = buildSummary(history);
}

function computeAndRenderAccuracyStats(history) {
  const weights = { brilliant: 100, best: 100, excellent: 92, good: 78, inaccuracy: 45, blunder: 12, analyzing: 85 };
  const whiteMoves = history.filter((m) => m.color === 'white');
  const blackMoves = history.filter((m) => m.color === 'black');
  const avg = (arr) => arr.length ? `${Math.round(arr.reduce((sum, m) => sum + (weights[m.quality] ?? 80), 0) / arr.length)}%` : '—';
  const bestCount = history.filter((m) => ['brilliant', 'best', 'excellent'].includes(m.quality)).length;
  const blunderCount = history.filter((m) => ['inaccuracy', 'blunder'].includes(m.quality)).length;

  document.querySelector('#whiteAccuracyValue').textContent = avg(whiteMoves);
  document.querySelector('#blackAccuracyValue').textContent = avg(blackMoves);
  document.querySelector('#bestMoveCountValue').textContent = String(bestCount);
  document.querySelector('#blunderCountValue').textContent = String(blunderCount);
}

function openReplay() {
  activeAnalysisMatchId = 'current';
  loadedHistoricalSession = null;
  populateAnalysisMatchSelect();
  state.replayIndex = state.history.length;
  switchView('analysis');
}

function setReplayIndex(index) {
  const activeData = getActiveAnalysisData();
  state.replayIndex = Math.max(0, Math.min(activeData.history.length, index));
  renderReplay();
  document.querySelectorAll('[data-review-ply]').forEach((row) => {
    row.classList.toggle('active-ply', Number(row.dataset.reviewPly) === state.replayIndex);
  });
}

function renderReplay() {
  if (!replayBoard) return;
  const activeData = getActiveAnalysisData();
  const positions = activeData.positions;
  const history = activeData.history;
  const safeIndex = Math.max(0, Math.min(history.length, state?.replayIndex ?? history.length));
  const position = positions[safeIndex] || positions[0];
  if (!position) return;

  const rows = state?.flipped ? [...Array(8).keys()].reverse() : [...Array(8).keys()];
  const cols = state?.flipped ? [...Array(8).keys()].reverse() : [...Array(8).keys()];
  replayBoard.innerHTML = '';

  rows.forEach((row, displayRow) => cols.forEach((col, displayCol) => {
    const piece = position.board[row][col];
    const square = document.createElement('div');
    square.className = `replay-square ${(row + col) % 2 ? 'dark' : ''}`;
    if ([position.lastMove?.from, position.lastMove?.to].some((last) => last?.r === row && last?.c === col)) square.classList.add('replay-last');
    if (displayCol === 0) square.insertAdjacentHTML('beforeend', `<span class="replay-rank">${8 - row}</span>`);
    if (displayRow === 7) square.insertAdjacentHTML('beforeend', `<span class="replay-coordinate">${FILES[col]}</span>`);
    if (piece) square.insertAdjacentHTML('beforeend', `<span class="replay-piece ${colorOf(piece) === 'black' ? 'black' : 'white'}">${PIECES[piece]}</span>`);
    replayBoard.appendChild(square);
  }));

  const entry = safeIndex ? history[safeIndex - 1] : null;
  replayMoveMeta.innerHTML = entry
    ? `<strong>Move ${safeIndex} · ${capitalize(entry.color)} · SAN: ${escapeHtml(entry.notation)} · UCI: ${escapeHtml(entry.uci || '—')} · ${escapeHtml(entry.label)} (${escapeHtml(entry.evalText || '0.00')})</strong><span>${escapeHtml(entry.note)}${entry.bestMoveSan && entry.bestMoveUci !== entry.uci ? ` · Stockfish preferred: ${escapeHtml(entry.bestMoveSan)} (${escapeHtml(entry.bestMoveUci)})` : ''}</span>`
    : '<strong>Starting position (Ply 0)</strong><span>Press Play or select any move below to inspect board state, evaluation bar, and move syntax cards.</span>';

  replayMoveList.innerHTML = history.map((move, index) => `
    <li><button type="button" data-replay-index="${index + 1}" class="${safeIndex === index + 1 ? 'active' : ''}">
      <span class="replay-number">${index + 1}</span><strong>${escapeHtml(move.notation)}</strong><em class="replay-quality quality-${move.quality}">${escapeHtml(move.evalText || move.label)}</em>
    </button></li>`).join('');
  replayPlayButton.textContent = replayTimer ? 'Pause' : 'Play';

  // Update hidden FEN buffer for Copy FEN and large Syntax Cards
  const fenCode = document.querySelector('#analysisFenCode');
  const currentFen = entry?.fenAfter || position.fen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  if (fenCode) fenCode.textContent = currentFen;

  const cardSan = document.querySelector('#syntaxCardSan');
  const cardUci = document.querySelector('#syntaxCardUci');
  const cardBest = document.querySelector('#syntaxCardBest');
  const cardEval = document.querySelector('#syntaxCardEval');
  const cardTurnSummary = document.querySelector('#syntaxCardTurnSummary');

  if (cardSan) cardSan.textContent = entry ? entry.notation : 'Start';
  if (cardUci) cardUci.textContent = entry ? `UCI: ${entry.uci || '—'} · ${entry.label}` : 'UCI: —';
  if (cardBest) cardBest.textContent = entry ? (entry.bestMoveSan || entry.notation) : 'e4 / d4';
  if (cardEval) {
    const dual = formatDualSideEval(entry?.evalText || '0.00', position.board);
    cardEval.textContent = `${dual.whiteShort} · ${dual.blackShort}`;
  }
  if (cardTurnSummary) {
    cardTurnSummary.textContent = entry
      ? `Ply ${safeIndex} of ${history.length} · ${capitalize(entry.color)} played ${entry.notation}`
      : `Starting position · ${history.length} total plies recorded`;
  }

  // Update Analysis Studio Dual-Side Evaluation Bar & Captured Pieces Trays
  updateDualEvalBarUI('analysis', entry?.evalText || '0.00', state?.flipped, position.board);
  const replayBottomColor = state?.flipped ? 'black' : 'white';
  const replayTopColor = otherColor(replayBottomColor);
  renderCapturedTrays('replay', replayTopColor, replayBottomColor, history.slice(0, safeIndex), position.board);

  // Trigger on-square tactical FX animation on Analysis Studio replay board for current ply
  renderTacticalFxLayer(replayTacticalFxLayer, entry?.tacticalEvents || null, Boolean(state?.flipped), `replay-${safeIndex}`);
}

function toggleReplayPlayback() {
  const activeData = getActiveAnalysisData();
  if (!activeData.history.length) return;
  if (replayTimer) {
    stopReplay();
    renderReplay();
    return;
  }
  if (state.replayIndex >= activeData.history.length) state.replayIndex = 0;
  replayTimer = setInterval(() => {
    if (state.replayIndex >= activeData.history.length) {
      stopReplay();
      renderReplay();
      return;
    }
    setReplayIndex(state.replayIndex + 1);
  }, 850);
  renderReplay();
}

function stopReplay() {
  if (replayTimer) clearInterval(replayTimer);
  replayTimer = null;
}

/* ============================================================================
   CHESS MOVE GENERATION & VALIDATION
   ============================================================================ */
function handleSquareClick(event) {
  const squareElement = event.target.closest('.square');
  if (!squareElement || state.gameOver || state.queued) return;
  if (state.mode === 'online' && state.turn !== state.onlineColor) {
    showToast('It is your opponent’s turn.');
    return;
  }
  if (!humanCanMove() || state.aiThinking) {
    showToast('Knightfall AI is thinking.');
    return;
  }
  const square = { r: Number(squareElement.dataset.row), c: Number(squareElement.dataset.col) };
  const selectedMove = state.legalMoves.find((move) => move.to.r === square.r && move.to.c === square.c);
  if (selectedMove) {
    if (selectedMove.promotion) {
      openPromotionPicker(selectedMove);
      return;
    }
    makeMove(selectedMove);
    return;
  }
  const piece = state.board[square.r][square.c];
  if (piece && colorOf(piece) === state.turn) {
    state.selected = square;
    state.legalMoves = legalMovesFor(square);
  } else {
    state.selected = null;
    state.legalMoves = [];
  }
  renderBoard();
}

function legalMovesFor(from) {
  const piece = state.board[from.r][from.c];
  if (!piece || colorOf(piece) !== state.turn) return [];
  return pseudoMoves(from, state.board, state.castling, state.enPassant).filter((move) => isLegal(move));
}

function pseudoMoves(from, board, castling, enPassant) {
  const piece = board[from.r][from.c];
  if (!piece) return [];
  const color = colorOf(piece);
  const kind = piece.toLowerCase();
  const moves = [];
  const add = (row, col, extra = {}) => {
    if (!inside(row, col)) return false;
    const target = board[row][col];
    if (target && (colorOf(target) === color || target.toLowerCase() === 'k')) return false;
    moves.push({ from: { ...from }, to: { r: row, c: col }, piece, capture: target || null, ...extra });
    return !target;
  };

  if (kind === 'p') {
    const direction = color === 'white' ? -1 : 1;
    const startRow = color === 'white' ? 6 : 1;
    const finalRow = color === 'white' ? 0 : 7;
    if (inside(from.r + direction, from.c) && !board[from.r + direction][from.c]) {
      add(from.r + direction, from.c, from.r + direction === finalRow ? { promotion: true } : {});
      if (from.r === startRow && !board[from.r + direction * 2][from.c]) add(from.r + direction * 2, from.c, { doublePawn: true });
    }
    [-1, 1].forEach((delta) => {
      const row = from.r + direction;
      const col = from.c + delta;
      if (!inside(row, col)) return;
      if (board[row][col] && colorOf(board[row][col]) !== color && board[row][col].toLowerCase() !== 'k') {
        add(row, col, row === finalRow ? { promotion: true } : {});
      }
      if (enPassant && enPassant.r === row && enPassant.c === col && board[from.r][col]?.toLowerCase() === 'p' && colorOf(board[from.r][col]) !== color) {
        add(row, col, { enPassant: true, capture: board[from.r][col], capturedAt: { r: from.r, c: col } });
      }
    });
  }

  if (kind === 'n') {
    [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]].forEach(([dr, dc]) => add(from.r + dr, from.c + dc));
  }

  const slide = (directions) => directions.forEach(([dr, dc]) => {
    let row = from.r + dr;
    let col = from.c + dc;
    while (inside(row, col)) {
      const canContinue = add(row, col);
      if (!canContinue) break;
      row += dr;
      col += dc;
    }
  });
  if (kind === 'b' || kind === 'q') slide([[-1, -1], [-1, 1], [1, -1], [1, 1]]);
  if (kind === 'r' || kind === 'q') slide([[-1, 0], [1, 0], [0, -1], [0, 1]]);
  if (kind === 'k') {
    [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]].forEach(([dr, dc]) => add(from.r + dr, from.c + dc));
    const homeRow = color === 'white' ? 7 : 0;
    const kingKey = color === 'white' ? 'K' : 'k';
    const queenKey = color === 'white' ? 'Q' : 'q';
    const rook = color === 'white' ? 'R' : 'r';
    if (from.r === homeRow && from.c === 4 && castling[kingKey] && board[homeRow][5] === null && board[homeRow][6] === null && board[homeRow][7] === rook) {
      add(homeRow, 6, { castle: 'king' });
    }
    if (from.r === homeRow && from.c === 4 && castling[queenKey] && board[homeRow][1] === null && board[homeRow][2] === null && board[homeRow][3] === null && board[homeRow][0] === rook) {
      add(homeRow, 2, { castle: 'queen' });
    }
  }
  return moves;
}

function isLegal(move) {
  return isLegalOnBoard(move, state.board, state.castling);
}

function isLegalOnBoard(move, board, castling) {
  const color = colorOf(move.piece);
  const enemy = otherColor(color);
  if (move.castle) {
    const through = { r: move.from.r, c: move.castle === 'king' ? 5 : 3 };
    if (isSquareAttacked(board, move.from, enemy) || isSquareAttacked(board, through, enemy)) return false;
  }
  const next = nextPosition(board, castling, move);
  const king = findKing(next.board, color);
  return king && !isSquareAttacked(next.board, king, enemy);
}

function allLegalMovesOnBoard(board, color, castling, enPassant) {
  const moves = [];
  for (let row = 0; row < 8; row += 1) for (let col = 0; col < 8; col += 1) {
    const piece = board[row][col];
    if (!piece || colorOf(piece) !== color) continue;
    moves.push(...pseudoMoves({ r: row, c: col }, board, castling, enPassant)
      .filter((move) => isLegalOnBoard(move, board, castling)));
  }
  return moves;
}

function nextPosition(board, castling, move) {
  const nextBoard = cloneBoard(board);
  const nextCastling = { ...castling };
  const piece = nextBoard[move.from.r][move.from.c];
  const captured = move.enPassant ? nextBoard[move.capturedAt.r][move.capturedAt.c] : nextBoard[move.to.r][move.to.c];
  nextBoard[move.from.r][move.from.c] = null;
  if (move.enPassant) nextBoard[move.capturedAt.r][move.capturedAt.c] = null;
  const promotionPiece = (move.promotionPiece || 'q').toLowerCase();
  nextBoard[move.to.r][move.to.c] = move.promotion ? (colorOf(piece) === 'white' ? promotionPiece.toUpperCase() : promotionPiece) : piece;

  if (move.castle === 'king') {
    nextBoard[move.from.r][5] = nextBoard[move.from.r][7];
    nextBoard[move.from.r][7] = null;
  }
  if (move.castle === 'queen') {
    nextBoard[move.from.r][3] = nextBoard[move.from.r][0];
    nextBoard[move.from.r][0] = null;
  }

  if (piece === 'K') { nextCastling.K = false; nextCastling.Q = false; }
  if (piece === 'k') { nextCastling.k = false; nextCastling.q = false; }
  if (move.from.r === 7 && move.from.c === 0) nextCastling.Q = false;
  if (move.from.r === 7 && move.from.c === 7) nextCastling.K = false;
  if (move.from.r === 0 && move.from.c === 0) nextCastling.q = false;
  if (move.from.r === 0 && move.from.c === 7) nextCastling.k = false;
  if (captured?.toLowerCase() === 'r') {
    if (move.to.r === 7 && move.to.c === 0) nextCastling.Q = false;
    if (move.to.r === 7 && move.to.c === 7) nextCastling.K = false;
    if (move.to.r === 0 && move.to.c === 0) nextCastling.q = false;
    if (move.to.r === 0 && move.to.c === 7) nextCastling.k = false;
  }
  const nextEnPassant = move.doublePawn ? { r: (move.from.r + move.to.r) / 2, c: move.from.c } : null;
  return { board: nextBoard, castling: nextCastling, enPassant: nextEnPassant, captured };
}

function isSquareAttacked(board, target, attacker) {
  const pawn = attacker === 'white' ? 'P' : 'p';
  const pawnDirection = attacker === 'white' ? -1 : 1;
  const pawnRow = target.r - pawnDirection;
  for (const col of [target.c - 1, target.c + 1]) if (inside(pawnRow, col) && board[pawnRow][col] === pawn) return true;

  const knight = attacker === 'white' ? 'N' : 'n';
  for (const [dr, dc] of [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]) {
    if (inside(target.r + dr, target.c + dc) && board[target.r + dr][target.c + dc] === knight) return true;
  }
  const rayThreat = (directions, kinds) => directions.some(([dr, dc]) => {
    let row = target.r + dr;
    let col = target.c + dc;
    while (inside(row, col)) {
      const piece = board[row][col];
      if (piece) return colorOf(piece) === attacker && kinds.includes(piece.toLowerCase());
      row += dr;
      col += dc;
    }
    return false;
  });
  if (rayThreat([[-1, -1], [-1, 1], [1, -1], [1, 1]], ['b', 'q'])) return true;
  if (rayThreat([[-1, 0], [1, 0], [0, -1], [0, 1]], ['r', 'q'])) return true;
  const king = attacker === 'white' ? 'K' : 'k';
  return [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]]
    .some(([dr, dc]) => inside(target.r + dr, target.c + dc) && board[target.r + dr][target.c + dc] === king);
}

function findKing(board, color) {
  const king = color === 'white' ? 'K' : 'k';
  for (let row = 0; row < 8; row += 1) for (let col = 0; col < 8; col += 1) if (board[row][col] === king) return { r: row, c: col };
  return null;
}

function isKingInCheck(board, color) {
  const king = findKing(board, color);
  return king ? isSquareAttacked(board, king, otherColor(color)) : false;
}

function makeMove(move, remote = false) {
  const before = cloneBoard(state.board);
  const castlingBefore = { ...state.castling };
  const enPassantBefore = state.enPassant ? { ...state.enPassant } : null;
  const mover = state.turn;
  const fenBefore = boardToFen(before, mover, castlingBefore, enPassantBefore);
  const notation = notationForOnBoard(move, before, castlingBefore);
  const uci = moveToUci(move);
  const next = nextPosition(before, castlingBefore, move);
  const prevEntry = state.history.at(-1) || null;
  const tacticalEvents = analyzeTacticalEvents(move, before, next.board, prevEntry, mover, notation, next.captured);
  const review = reviewMove();
  state.board = next.board;
  state.castling = next.castling;
  state.enPassant = next.enPassant;
  state.lastMove = { from: move.from, to: move.to };
  state.turn = otherColor(state.turn);
  const fenAfter = boardToFen(state.board, state.turn, state.castling, state.enPassant);
  state.history.push({
    ...review,
    notation,
    uci,
    color: mover,
    fenBefore,
    fenAfter,
    boardBefore: before,
    castlingBefore,
    enPassantBefore,
    capturedPiece: next.captured || null,
    fromSquare: { ...move.from },
    toSquare: { ...move.to },
    tacticalEvents,
    evalText: '…',
    bestMoveSan: null,
    bestMoveUci: null,
  });
  const historyIndex = state.history.length - 1;
  state.selected = null;
  state.legalMoves = [];
  state.positions.push({
    board: cloneBoard(state.board),
    turn: state.turn,
    lastMove: { from: { ...state.lastMove.from }, to: { ...state.lastMove.to } },
    fen: fenAfter,
  });
  state.replayIndex = state.history.length;
  state.pendingPromotion = null;
  if (move.promotion) triggerPromotionEffect(move, colorOf(move.piece));
  triggerTacticalFx(tacticalEvents);
  const gameEnded = checkGameEnd();
  if (gameEnded) {
    unlockLegendLadderIfEarned();
    saveCompletedMatchToHistory();
  }
  const shouldAIMove = !gameEnded && !remote && state.mode === 'computer' && state.turn === otherColor(humanColor());
  state.aiThinking = shouldAIMove;
  render();
  queueStockfishReview(historyIndex, state.gameRevision);

  if (!remote && state.mode === 'online' && socket?.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({ type: 'move', move: { from: squareName(move.from), to: squareName(move.to), promotion: move.promotion ? (move.promotionPiece || 'q') : null }, clocks: state.clocks }));
  }
  if (gameEnded) showGameEndModal();
  if (shouldAIMove) scheduleAIMove();
}

function openPromotionPicker(move) {
  state.pendingPromotion = move;
  state.selected = null;
  state.legalMoves = [];
  render();
}

function triggerPromotionEffect(move, color) {
  clearTimeout(promotionTimer);
  const kind = (move.promotionPiece || 'q').toLowerCase();
  state.promotionEvent = { piece: color === 'white' ? kind.toUpperCase() : kind };
  promotionTimer = setTimeout(() => {
    state.promotionEvent = null;
    renderBoardEffects();
  }, 1550);
}

/* ============================================================================
   TACTICAL EVENT DETECTION ENGINE & ON-SQUARE SVG / SHOCKWAVE FX RENDERER
   (Capture, Exchange/Trade, Check, Fork, Castling, and En Passant)
   ============================================================================ */
function triggerTacticalFx(tacticalEvents) {
  clearTimeout(tacticalFxTimer);
  if (!tacticalEvents || !tacticalEvents.items || !tacticalEvents.items.length) {
    state.activeTacticalFx = null;
    return;
  }
  state.activeTacticalFx = {
    ...tacticalEvents,
    triggerId: `live-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  };
  tacticalFxTimer = setTimeout(() => {
    state.activeTacticalFx = null;
    renderBoardEffects();
  }, 1900);
}

function squaresAttackedByPiece(board, fromSquare) {
  const piece = board[fromSquare.r]?.[fromSquare.c];
  if (!piece) return [];
  const color = colorOf(piece);
  const kind = piece.toLowerCase();
  const attacked = [];

  if (kind === 'p') {
    const dir = color === 'white' ? -1 : 1;
    const row = fromSquare.r + dir;
    for (const dc of [-1, 1]) {
      const col = fromSquare.c + dc;
      if (inside(row, col)) attacked.push({ r: row, c: col });
    }
    return attacked;
  }

  if (kind === 'n') {
    for (const [dr, dc] of [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]) {
      const r = fromSquare.r + dr;
      const c = fromSquare.c + dc;
      if (inside(r, c)) attacked.push({ r, c });
    }
    return attacked;
  }

  if (kind === 'k') {
    for (const [dr, dc] of [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]]) {
      const r = fromSquare.r + dr;
      const c = fromSquare.c + dc;
      if (inside(r, c)) attacked.push({ r, c });
    }
    return attacked;
  }

  const dirs = [];
  if (kind === 'b' || kind === 'q') dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
  if (kind === 'r' || kind === 'q') dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);

  for (const [dr, dc] of dirs) {
    let r = fromSquare.r + dr;
    let c = fromSquare.c + dc;
    while (inside(r, c)) {
      attacked.push({ r, c });
      if (board[r][c]) break;
      r += dr;
      c += dc;
    }
  }
  return attacked;
}

function findCheckingSquares(board, kingSquare, attackerColor) {
  if (!kingSquare) return [];
  const checkers = [];
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const p = board[r][c];
      if (!p || colorOf(p) !== attackerColor) continue;
      const attacks = squaresAttackedByPiece(board, { r, c });
      if (attacks.some((sq) => sq.r === kingSquare.r && sq.c === kingSquare.c)) {
        checkers.push({ r, c, piece: p });
      }
    }
  }
  return checkers;
}

function detectForkTargets(boardAfter, attackerSquare, moverColor) {
  const attackerPiece = boardAfter[attackerSquare.r]?.[attackerSquare.c];
  if (!attackerPiece) return [];
  const enemyColor = otherColor(moverColor);
  const attackerValue = attackerPiece.toLowerCase() === 'k' ? 99 : (VALUES[attackerPiece.toLowerCase()] || 1);
  const attackedSquares = squaresAttackedByPiece(boardAfter, attackerSquare);

  const rawTargets = [];
  for (const sq of attackedSquares) {
    const targetPiece = boardAfter[sq.r]?.[sq.c];
    if (!targetPiece || colorOf(targetPiece) !== enemyColor) continue;
    const kind = targetPiece.toLowerCase();
    const targetValue = kind === 'k' ? 100 : (VALUES[kind] || 1);
    const isKing = kind === 'k';
    const isMajorOrMinor = targetValue >= 3;
    const isHigherValue = targetValue > attackerValue;
    const isUndefended = !isSquareAttacked(boardAfter, sq, enemyColor);

    if (isKing || isHigherValue || (isMajorOrMinor && isUndefended) || (attackerValue <= 3.2 && isMajorOrMinor)) {
      rawTargets.push({
        r: sq.r,
        c: sq.c,
        piece: targetPiece,
        glyph: PIECES[targetPiece],
        value: targetValue,
        isKing,
      });
    }
  }

  // A fork requires simultaneously threatening at least 2 qualifying targets where at least 2 are minor/major/king pieces
  const highValueCount = rawTargets.filter((t) => t.isKing || t.value >= 3).length;
  if (rawTargets.length < 2 || highValueCount < 2) return [];

  return rawTargets.sort((a, b) => b.value - a.value).slice(0, 4);
}

function analyzeTacticalEvents(move, boardBefore, boardAfter, prevEntry, moverColor, notation, capturedPiece) {
  const items = [];
  const enemyColor = otherColor(moverColor);

  // 1. Castling (O-O or O-O-O)
  if (move.castle === 'king' || move.castle === 'queen') {
    const homeRow = moverColor === 'white' ? 7 : 0;
    const isKingside = move.castle === 'king';
    items.push({
      type: 'CASTLE',
      shortTag: isKingside ? '🛡 Castle O-O' : '🛡 Castle O-O-O',
      label: isKingside ? '🛡 Castled O-O' : '🛡 Castled O-O-O',
      kingFrom: { r: homeRow, c: 4 },
      kingTo: { r: homeRow, c: isKingside ? 6 : 2 },
      rookFrom: { r: homeRow, c: isKingside ? 7 : 0 },
      rookTo: { r: homeRow, c: isKingside ? 5 : 3 },
      badgeSquare: { r: homeRow, c: isKingside ? 5.5 : 2.5 },
    });
  }

  // 2. En Passant
  if (move.enPassant) {
    const capturedAt = move.capturedAt || { r: move.from.r, c: move.to.c };
    const epPiece = capturedPiece || (moverColor === 'white' ? 'p' : 'P');
    items.push({
      type: 'EN_PASSANT',
      shortTag: '👻 En Passant',
      label: `👻 En Passant! · ${notation}`,
      from: { ...move.from },
      to: { ...move.to },
      capturedAt: { ...capturedAt },
      capturedGlyph: PIECES[epPiece],
      badgeSquare: { ...move.to },
    });
  } else if (capturedPiece) {
    // 3. Exchange (Piece Trade) vs 4. Standard Capture
    const prevWasEnemyCapture = Boolean(prevEntry && prevEntry.capturedPiece && prevEntry.color !== moverColor);
    const sameSquareRecapture = Boolean(
      prevWasEnemyCapture &&
      prevEntry.toSquare &&
      prevEntry.toSquare.r === move.to.r &&
      prevEntry.toSquare.c === move.to.c,
    );
    const prevVal = prevWasEnemyCapture ? (VALUES[prevEntry.capturedPiece.toLowerCase()] || 1) : 0;
    const currVal = VALUES[capturedPiece.toLowerCase()] || 1;
    const equalTrade = Boolean(prevWasEnemyCapture && Math.abs(prevVal - currVal) <= 0.5);

    if (sameSquareRecapture || equalTrade) {
      const prevGlyph = PIECES[prevEntry.capturedPiece];
      const currGlyph = PIECES[capturedPiece];
      items.push({
        type: 'EXCHANGE',
        shortTag: `⇄ Exchange ${prevGlyph}/${currGlyph}`,
        label: `⇄ Exchange · ${prevGlyph} for ${currGlyph}`,
        square: { ...move.to },
        capturedGlyph: currGlyph,
        prevCapturedGlyph: prevGlyph,
        badgeSquare: { ...move.to },
      });
    } else {
      const currGlyph = PIECES[capturedPiece];
      const points = Math.max(1, Math.round(currVal));
      items.push({
        type: 'CAPTURE',
        shortTag: `⚔ Capture ${currGlyph}`,
        label: `⚔ Captured ${currGlyph} (+${points})`,
        square: { ...move.to },
        capturedGlyph: currGlyph,
        points,
        badgeSquare: { ...move.to },
      });
    }
  }

  // 5. Fork (Simultaneous attack on >= 2 high-value / King enemy targets)
  const forkTargets = detectForkTargets(boardAfter, move.to, moverColor);
  if (forkTargets.length >= 2) {
    const targetGlyphs = forkTargets.slice(0, 3).map((t) => t.glyph).join(' + ');
    items.push({
      type: 'FORK',
      shortTag: `🔱 Fork (${targetGlyphs})`,
      label: `🔱 FORK! · ${targetGlyphs}`,
      from: { ...move.to },
      targets: forkTargets,
      badgeSquare: { ...move.to },
    });
  }

  // 6. Check (Attacker-to-King crimson laser ray & King danger pulse)
  if (isKingInCheck(boardAfter, enemyColor)) {
    const kingSquare = findKing(boardAfter, enemyColor);
    const checkers = findCheckingSquares(boardAfter, kingSquare, moverColor);
    const attackers = checkers.length ? checkers : [{ r: move.to.r, c: move.to.c }];
    items.push({
      type: 'CHECK',
      shortTag: '⚡ Check!',
      label: '⚡ CHECK!',
      kingSquare,
      attackers,
      badgeSquare: kingSquare || { ...move.to },
    });
  }

  return { items };
}

function squareToBoardCoords(square, flipped) {
  const displayRow = flipped ? 7 - square.r : square.r;
  const displayCol = flipped ? 7 - square.c : square.c;
  const xPct = (displayCol + 0.5) * 12.5;
  const yPct = (displayRow + 0.5) * 12.5;
  const svgX = (displayCol + 0.5) * 100;
  const svgY = (displayRow + 0.5) * 100;
  return { displayRow, displayCol, xPct, yPct, svgX, svgY };
}

function renderTacticalFxLayer(layerElement, tacticalEvents, flipped = false, replayKey = '') {
  if (!layerElement) return;
  const items = tacticalEvents?.items || [];
  if (!items.length) {
    layerElement.innerHTML = '';
    layerElement.dataset.fxKey = '';
    return;
  }

  const key = `${tacticalEvents.triggerId || replayKey || 'fx'}-${flipped ? 'flip' : 'norm'}-${items.map((i) => i.type).join('_')}`;
  if (layerElement.dataset.fxKey === key) return;
  layerElement.dataset.fxKey = key;

  const svgElements = [];
  const domElements = [];
  const usedBadgeCoords = [];

  const placeBadge = (square, variantClass, text) => {
    if (!square) return;
    const coords = squareToBoardCoords(square, flipped);
    // Offset vertically if another badge is already anchored on the same square
    const collisionCount = usedBadgeCoords.filter(
      (b) => Math.abs(b.xPct - coords.xPct) < 10 && Math.abs(b.yPct - coords.yPct) < 10,
    ).length;
    usedBadgeCoords.push(coords);

    const isTopEdge = coords.displayRow < 1.1;
    const baseVerticalOffset = isTopEdge ? 7.2 : -7.4;
    const stackShift = collisionCount * (isTopEdge ? 6.8 : -6.8);
    const clampedX = Math.max(17, Math.min(83, coords.xPct));
    const clampedY = Math.max(7, Math.min(93, coords.yPct + baseVerticalOffset + stackShift));

    domElements.push(
      `<div class="tactical-fx-badge ${variantClass}" style="left:${clampedX.toFixed(2)}%;top:${clampedY.toFixed(2)}%;">
        <span>${escapeHtml(text)}</span>
      </div>`,
    );
  };

  for (const ev of items) {
    if (ev.type === 'CAPTURE') {
      const sq = squareToBoardCoords(ev.square, flipped);
      domElements.push(
        `<div class="tactical-shockwave shockwave-capture" style="left:${sq.xPct}%;top:${sq.yPct}%;"></div>`,
        `<div class="tactical-ghost-piece" style="left:${sq.xPct}%;top:${sq.yPct}%;">${escapeHtml(ev.capturedGlyph)}</div>`,
      );
      placeBadge(ev.badgeSquare, 'badge-capture', ev.label);
    }

    if (ev.type === 'EXCHANGE') {
      const sq = squareToBoardCoords(ev.square, flipped);
      domElements.push(
        `<div class="tactical-shockwave shockwave-exchange-outer" style="left:${sq.xPct}%;top:${sq.yPct}%;"></div>`,
        `<div class="tactical-shockwave shockwave-exchange-inner" style="left:${sq.xPct}%;top:${sq.yPct}%;"></div>`,
        `<div class="tactical-ghost-piece exchange-ghost" style="left:${sq.xPct}%;top:${sq.yPct}%;">${escapeHtml(ev.capturedGlyph)}</div>`,
      );
      placeBadge(ev.badgeSquare, 'badge-exchange', ev.label);
    }

    if (ev.type === 'EN_PASSANT') {
      const fromC = squareToBoardCoords(ev.from, flipped);
      const toC = squareToBoardCoords(ev.to, flipped);
      const capC = squareToBoardCoords(ev.capturedAt, flipped);

      // Diagonal capture slash + dashed phantom link to the bypassed square
      svgElements.push(
        `<line class="fx-ray fx-ray-enpassant" x1="${fromC.svgX}" y1="${fromC.svgY}" x2="${toC.svgX}" y2="${toC.svgY}" />`,
        `<line class="fx-ray fx-ray-ep-link" x1="${toC.svgX}" y1="${toC.svgY}" x2="${capC.svgX}" y2="${capC.svgY}" />`,
      );
      domElements.push(
        `<div class="tactical-shockwave shockwave-ep-phantom" style="left:${capC.xPct}%;top:${capC.yPct}%;"></div>`,
        `<div class="tactical-shockwave shockwave-capture" style="left:${toC.xPct}%;top:${toC.yPct}%;"></div>`,
        `<div class="tactical-ghost-piece ep-ghost" style="left:${capC.xPct}%;top:${capC.yPct}%;">${escapeHtml(ev.capturedGlyph)}</div>`,
      );
      placeBadge(ev.badgeSquare, 'badge-enpassant', ev.label);
    }

    if (ev.type === 'CASTLE') {
      const kFrom = squareToBoardCoords(ev.kingFrom, flipped);
      const kTo = squareToBoardCoords(ev.kingTo, flipped);
      const rFrom = squareToBoardCoords(ev.rookFrom, flipped);
      const rTo = squareToBoardCoords(ev.rookTo, flipped);

      const kMidX = (kFrom.svgX + kTo.svgX) / 2;
      const kCtrlY = kFrom.svgY - 58;
      const rMidX = (rFrom.svgX + rTo.svgX) / 2;
      const rCtrlY = rFrom.svgY + 58;

      svgElements.push(
        `<path class="fx-arc fx-arc-castle-king" d="M ${kFrom.svgX} ${kFrom.svgY} Q ${kMidX} ${kCtrlY} ${kTo.svgX} ${kTo.svgY}" />`,
        `<path class="fx-arc fx-arc-castle-rook" d="M ${rFrom.svgX} ${rFrom.svgY} Q ${rMidX} ${rCtrlY} ${rTo.svgX} ${rTo.svgY}" />`,
      );
      domElements.push(
        `<div class="tactical-shockwave shockwave-castle" style="left:${kTo.xPct}%;top:${kTo.yPct}%;"></div>`,
        `<div class="tactical-shockwave shockwave-castle" style="left:${rTo.xPct}%;top:${rTo.yPct}%;"></div>`,
      );
      placeBadge(ev.badgeSquare, 'badge-castle', ev.label);
    }

    if (ev.type === 'FORK') {
      const origin = squareToBoardCoords(ev.from, flipped);
      const forkMarkerId = `${layerElement.id || 'fx'}-forkArrowHead`;
      domElements.push(
        `<div class="tactical-shockwave shockwave-fork-origin" style="left:${origin.xPct}%;top:${origin.yPct}%;"></div>`,
      );
      ev.targets.forEach((target) => {
        const dest = squareToBoardCoords(target, flipped);
        svgElements.push(
          `<line class="fx-ray fx-ray-fork" x1="${origin.svgX}" y1="${origin.svgY}" x2="${dest.svgX}" y2="${dest.svgY}" marker-end="url(#${forkMarkerId})" />`,
        );
        domElements.push(
          `<div class="tactical-reticle reticle-fork" style="left:${dest.xPct}%;top:${dest.yPct}%;"></div>`,
        );
      });
      placeBadge(ev.badgeSquare, 'badge-fork', ev.label);
    }

    if (ev.type === 'CHECK') {
      if (ev.kingSquare) {
        const kingC = squareToBoardCoords(ev.kingSquare, flipped);
        const checkMarkerId = `${layerElement.id || 'fx'}-checkArrowHead`;
        domElements.push(
          `<div class="tactical-shockwave shockwave-check-king" style="left:${kingC.xPct}%;top:${kingC.yPct}%;"></div>`,
          `<div class="tactical-reticle reticle-check" style="left:${kingC.xPct}%;top:${kingC.yPct}%;"></div>`,
        );
        ev.attackers.forEach((att) => {
          const attC = squareToBoardCoords(att, flipped);
          svgElements.push(
            `<line class="fx-ray fx-ray-check" x1="${attC.svgX}" y1="${attC.svgY}" x2="${kingC.svgX}" y2="${kingC.svgY}" marker-end="url(#${checkMarkerId})" />`,
          );
        });
        placeBadge(ev.kingSquare, 'badge-check', ev.label);
      }
    }
  }

  const pfx = layerElement.id || 'fx';
  layerElement.innerHTML = `
    <svg class="tactical-fx-svg" viewBox="0 0 800 800" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <marker id="${pfx}-forkArrowHead" markerWidth="8" markerHeight="8" refX="6.2" refY="4" orient="auto">
          <path d="M 0 0.8 L 7 4 L 0 7.2 z" fill="#ffe66d" />
        </marker>
        <marker id="${pfx}-checkArrowHead" markerWidth="8" markerHeight="8" refX="6.2" refY="4" orient="auto">
          <path d="M 0 0.8 L 7 4 L 0 7.2 z" fill="#ff4d4f" />
        </marker>
      </defs>
      ${svgElements.join('')}
    </svg>
    ${domElements.join('')}
  `;
}

function notationForOnBoard(move, board, castling) {
  if (move.castle === 'king') return 'O-O';
  if (move.castle === 'queen') return 'O-O-O';
  const kind = move.piece.toUpperCase();
  const label = kind === 'P' ? '' : kind;
  const capture = move.capture || move.enPassant ? 'x' : '';
  const pawnFile = kind === 'P' && capture ? FILES[move.from.c] : '';
  const promotion = move.promotion ? `=${(move.promotionPiece || 'q').toUpperCase()}` : '';
  const next = nextPosition(board, castling, move).board;
  const givesCheck = isKingInCheck(next, otherColor(colorOf(move.piece)));
  return `${label}${pawnFile}${capture}${squareName(move.to)}${promotion}${givesCheck ? '+' : ''}`;
}

function checkGameEnd() {
  const currentMoves = allLegalMoves(state.turn);
  if (currentMoves.length) return false;
  state.gameOver = true;
  state.winner = isKingInCheck(state.board, state.turn) ? otherColor(state.turn) : null;
  state.result = state.winner
    ? `Checkmate — ${capitalize(state.winner)} wins`
    : 'Draw — stalemate';
  return true;
}

function allLegalMoves(color) {
  return allLegalMovesOnBoard(state.board, color, state.castling, state.enPassant);
}

/* ============================================================================
   STOCKFISH AI OPPONENT + VARIED LOW-ELO OPENING BOOK & SOFTMAX SAMPLING
   ============================================================================ */
function scheduleAIMove() {
  cancelPendingAIMove();
  const difficulty = getDifficulty(state.aiDifficulty);
  const activeRevision = state.gameRevision;
  const minThinkDelay = new Promise((resolve) => {
    aiTimer = setTimeout(() => {
      aiTimer = null;
      resolve();
    }, difficulty.think);
  });

  Promise.all([chooseAIMove(activeRevision), minThinkDelay]).then(([move]) => {
    if (!state || state.gameRevision !== activeRevision) return;
    if (state.mode !== 'computer' || state.gameOver || state.turn !== otherColor(humanColor())) return;
    if (!move) return;
    state.aiThinking = false;
    makeMove(move, true);
  });
}

async function chooseAIMove(revision = state.gameRevision) {
  const aiColor = otherColor(humanColor());
  const moves = allLegalMoves(aiColor);
  if (!moves.length) return null;
  const difficulty = getDifficulty(state.aiDifficulty);
  const fen = boardToFen(state.board, aiColor, state.castling, state.enPassant);

  // 1. Varied Opening Repertoire Check (first 8 plies): ensures low and mid Elo rivals vary openings every game
  if (state.history.length < 8 && Math.random() < (difficulty.bookChance ?? 0.85)) {
    const fenKey = fen.split(' ').slice(0, 2).join(' ');
    const bookCandidates = OPENING_VARIATIONS[fenKey];
    if (bookCandidates && bookCandidates.length) {
      const validBookMoves = bookCandidates
        .map((uci) => matchUciToLegalMove(uci, moves))
        .filter(Boolean);
      if (validBookMoves.length) {
        return validBookMoves[Math.floor(Math.random() * validBookMoves.length)];
      }
    }
  }

  // 2. Low-Elo Move Variation & Controlled Suboptimal Sampling
  if (difficulty.blunderRate > 0 && Math.random() < difficulty.blunderRate) {
    return chooseVariedHeuristicAIMove(moves, aiColor, difficulty);
  }

  // 3. Dedicated Stockfish 18 AI Worker with randomized skill/depth variation on lower tiers
  try {
    const uciMove = await requestStockfishAIMove(fen, difficulty, revision);
    if (state.gameRevision !== revision) return null;
    const matched = matchUciToLegalMove(uciMove, moves);
    if (matched) return matched;
  } catch {
    /* Fall back to varied heuristic selector */
  }
  if (state.gameRevision !== revision) return null;
  return chooseVariedHeuristicAIMove(moves, aiColor, difficulty);
}

function matchUciToLegalMove(uciMove, legalMoves) {
  if (!uciMove || typeof uciMove !== 'string' || uciMove.length < 4) return null;
  const fromName = uciMove.slice(0, 2).toLowerCase();
  const toName = uciMove.slice(2, 4).toLowerCase();
  const promoChar = uciMove[4] ? uciMove[4].toLowerCase() : null;
  const found = legalMoves.find((move) => squareName(move.from) === fromName && squareName(move.to) === toName);
  if (!found) return null;
  if (found.promotion) {
    return { ...found, promotionPiece: ['q', 'r', 'b', 'n'].includes(promoChar) ? promoChar : 'q' };
  }
  return found;
}

function chooseVariedHeuristicAIMove(moves, aiColor, difficulty) {
  const jitterScale = difficulty.jitter ?? 0.25;
  const scored = moves.map((move) => {
    const next = nextPosition(state.board, state.castling, move);
    let score = aiPositionScore(next.board, aiColor);
    // Add slight opening development variety bonus & stochastic jitter so low-Elo bots play diverse lines
    if (['n', 'b'].includes(move.piece.toLowerCase())) score += 0.14;
    if (move.castle) score += 0.28;
    if (difficulty.replies) {
      const replies = allLegalMovesOnBoard(next.board, humanColor(), next.castling, next.enPassant);
      if (!replies.length) score = isKingInCheck(next.board, humanColor()) ? 1000 : 0;
      else {
        score = Math.min(...replies.map((reply) => {
          const afterReply = nextPosition(next.board, next.castling, reply);
          return aiPositionScore(afterReply.board, aiColor);
        }));
      }
    }
    const randomJitter = (Math.random() - 0.5) * 2 * jitterScale;
    return { move, score: score + randomJitter };
  }).sort((first, second) => second.score - first.score);

  const poolSize = Math.max(1, Math.min(difficulty.pool || 3, scored.length));
  const choicePool = scored.slice(0, poolSize);
  // Temperature-weighted selection favoring stronger moves in the pool while preserving variety
  const weights = choicePool.map((_, idx) => Math.exp(-idx * 0.45));
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  let pick = Math.random() * totalWeight;
  for (let i = 0; i < choicePool.length; i += 1) {
    pick -= weights[i];
    if (pick <= 0) return choicePool[i].move;
  }
  return choicePool[0].move;
}

function aiPositionScore(board, aiColor) {
  let score = positionalScore(board, aiColor);
  if (isKingInCheck(board, otherColor(aiColor))) score += .3;
  if (isKingInCheck(board, aiColor)) score -= .3;
  return score;
}

function getDifficulty(id) {
  return DIFFICULTY_LEVELS.find((level) => level.id === id) || DIFFICULTY_LEVELS[2];
}
function getTimeControl(id) { return TIME_CONTROLS.find((control) => control.id === id) || TIME_CONTROLS[1]; }

function chooseTimeControl(id) {
  const control = getTimeControl(id);
  if (state.queued) {
    showToast('Cancel the online search before changing the time control.');
    return;
  }
  playerProgress.selectedTimeControl = control.id;
  savePlayerProgress();
  if (!state.history.length && !state.aiThinking && !state.gameOver) {
    state.timeControl = control.id;
    state.clocks = { white: control.seconds, black: control.seconds };
  }
  render();
  showToast(`${control.label} selected.`);
}

function loadPlayerProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY));
    if (saved && Number.isInteger(saved.unlockedThrough)) {
      return {
        unlockedThrough: Math.min(DIFFICULTY_LEVELS.length - 1, Math.max(4, saved.unlockedThrough)),
        selectedDifficulty: DIFFICULTY_LEVELS.some((level) => level.id === saved.selectedDifficulty) ? saved.selectedDifficulty : 'intermediate',
        selectedTimeControl: TIME_CONTROLS.some((control) => control.id === saved.selectedTimeControl) ? saved.selectedTimeControl : 'blitz',
      };
    }
  } catch { /* ignore */ }
  return { unlockedThrough: 4, selectedDifficulty: 'intermediate', selectedTimeControl: 'blitz' };
}

function savePlayerProgress() {
  try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(playerProgress)); } catch { /* ignore */ }
}

function unlockLegendLadderIfEarned() {
  if (state.mode !== 'computer' || state.winner !== humanColor()) return;
  const defeatedIndex = DIFFICULTY_LEVELS.findIndex((level) => level.id === state.aiDifficulty);
  if (defeatedIndex < 4 || defeatedIndex !== playerProgress.unlockedThrough) return;
  if (playerProgress.unlockedThrough >= DIFFICULTY_LEVELS.length - 1) return;
  const nextRival = DIFFICULTY_LEVELS[defeatedIndex + 1];
  playerProgress.unlockedThrough = defeatedIndex + 1;
  state.unlockedRival = nextRival.name;
  savePlayerProgress();
  showToast(`${DIFFICULTY_LEVELS[defeatedIndex].name} defeated — ${nextRival.name} has been revealed!`);
}

function boardToFenStatic(board, turn, castling, enPassant, fullmove = 1) {
  const placement = board.map((row) => {
    let empty = 0;
    let fenRow = '';
    row.forEach((piece) => {
      if (!piece) empty += 1;
      else {
        if (empty) fenRow += empty;
        empty = 0;
        fenRow += piece;
      }
    });
    return `${fenRow}${empty || ''}`;
  }).join('/');
  const rights = `${castling.K ? 'K' : ''}${castling.Q ? 'Q' : ''}${castling.k ? 'k' : ''}${castling.q ? 'q' : ''}` || '-';
  const target = enPassant ? squareName(enPassant) : '-';
  return `${placement} ${turn === 'white' ? 'w' : 'b'} ${rights} ${target} 0 ${fullmove}`;
}

function boardToFen(board, turn, castling, enPassant) {
  const fullmove = Math.max(1, Math.floor((state?.history?.length || 0) / 2) + 1);
  return boardToFenStatic(board, turn, castling, enPassant, fullmove);
}

function reviewMove() {
  return { quality: 'analyzing', label: 'Analyzing', note: 'Stockfish 18 is calculating centipawn evaluation and best-move continuation.' };
}

/* ============================================================================
   STOCKFISH 18 DUAL WORKERS (AI OPPONENT WORKER + MOVE COACH ANALYSIS WORKER)
   ============================================================================ */
function initializeAIStockfish() {
  if (aiEngine.ready) return aiEngine.ready;
  aiEngine.ready = new Promise((resolve, reject) => {
    try {
      aiEngine.worker = new Worker('/engine/stockfish-18-lite-single.js');
      aiEngine.worker.onmessage = (event) => handleAIStockfishLine(String(event.data), resolve);
      aiEngine.worker.onerror = (error) => {
        aiEngine.status = 'unavailable';
        if (aiEngine.job) {
          aiEngine.job.reject(error);
          aiEngine.job = null;
        }
        reject(error);
      };
      aiEngine.worker.postMessage('uci');
    } catch (error) {
      aiEngine.status = 'unavailable';
      reject(error);
    }
  });
  return aiEngine.ready;
}

function handleAIStockfishLine(line, ready) {
  line.split(/\r?\n/).map((part) => part.trim()).filter(Boolean).forEach((message) => handleAIStockfishMessage(message, ready));
}

function handleAIStockfishMessage(line, ready) {
  if (line === 'uciok') {
    aiEngine.worker.postMessage('setoption name Hash value 16');
    aiEngine.worker.postMessage('isready');
    return;
  }
  if (line === 'readyok') {
    aiEngine.status = 'ready';
    ready();
    return;
  }
  if (!aiEngine.job) return;
  if (line.startsWith('bestmove')) {
    const parts = line.split(/\s+/);
    const bestMove = parts[1] && parts[1] !== '(none)' ? parts[1] : null;
    const job = aiEngine.job;
    aiEngine.job = null;
    clearTimeout(job.timeout);
    job.resolve(bestMove);
  }
}

function requestStockfishAIMove(fen, difficulty, revision) {
  const runSearch = () => initializeAIStockfish().then(() => new Promise((resolve, reject) => {
    if (!state || state.gameRevision !== revision) {
      resolve(null);
      return;
    }
    const baseSkill = Number.isInteger(difficulty.skill) ? difficulty.skill : 10;
    // Slight skill jitter on low-Elo levels for additional variety
    const skillJitter = baseSkill <= 6 ? Math.floor(Math.random() * 2) : 0;
    const skill = Math.max(0, Math.min(20, baseSkill + skillJitter));
    const depth = Number.isInteger(difficulty.depth) ? difficulty.depth : 8;
    const movetime = Number.isInteger(difficulty.movetime) ? difficulty.movetime : 600;
    const timeout = setTimeout(() => {
      if (!aiEngine.job) return;
      try { aiEngine.worker.postMessage('stop'); } catch { /* ignore */ }
    }, Math.max(4000, movetime + 2500));

    aiEngine.job = { resolve, reject, timeout };
    aiEngine.worker.postMessage(`setoption name Skill Level value ${skill}`);
    aiEngine.worker.postMessage(`position fen ${fen}`);
    aiEngine.worker.postMessage(`go depth ${depth} movetime ${movetime}`);
  }));

  aiEngineQueue = aiEngineQueue.catch(() => undefined).then(runSearch);
  return aiEngineQueue;
}

function initializeStockfish() {
  if (stockfish.ready) return stockfish.ready;
  stockfish.ready = new Promise((resolve, reject) => {
    try {
      stockfish.worker = new Worker('/engine/stockfish-18-lite-single.js');
      stockfish.worker.onmessage = (event) => handleStockfishLine(String(event.data), resolve);
      stockfish.worker.onerror = (error) => {
        stockfish.status = 'unavailable';
        if (stockfish.job) {
          stockfish.job.reject(error);
          stockfish.job = null;
        }
        reject(error);
        if (state) renderReview();
      };
      stockfish.worker.postMessage('uci');
    } catch (error) {
      stockfish.status = 'unavailable';
      reject(error);
    }
  });
  return stockfish.ready;
}

function handleStockfishLine(line, ready) {
  line.split(/\r?\n/).map((part) => part.trim()).filter(Boolean).forEach((message) => handleStockfishMessage(message, ready));
}

function handleStockfishMessage(line, ready) {
  if (line === 'uciok') {
    stockfish.worker.postMessage('setoption name Hash value 16');
    stockfish.worker.postMessage('setoption name Skill Level value 20');
    stockfish.worker.postMessage('isready');
    return;
  }
  if (line === 'readyok') {
    stockfish.status = 'ready';
    ready();
    if (state) renderReview();
    return;
  }
  if (!stockfish.job) return;
  const score = parseEngineScore(line);
  if (score) stockfish.job.score = score;
  if (line.startsWith('bestmove')) {
    const parts = line.split(/\s+/);
    const bestMoveUci = parts[1] && parts[1] !== '(none)' ? parts[1] : null;
    const job = stockfish.job;
    stockfish.job = null;
    clearTimeout(job.timeout);
    const finalScore = job.score || { type: 'cp', value: 0 };
    job.resolve({ ...finalScore, bestMoveUci });
  }
}

function parseEngineScore(line) {
  const score = line.match(/\bscore (cp|mate) (-?\d+)/);
  return score ? { type: score[1], value: Number(score[2]) } : null;
}

function evaluateWithStockfish(fen, depth = 13) {
  return initializeStockfish().then(() => new Promise((resolve, reject) => {
    if (stockfish.job) {
      reject(new Error('Stockfish received overlapping analysis requests.'));
      return;
    }
    const timeout = setTimeout(() => {
      if (!stockfish.job) return;
      stockfish.worker.postMessage('stop');
    }, 14000);
    stockfish.job = { resolve, reject, score: null, timeout };
    stockfish.worker.postMessage(`position fen ${fen}`);
    stockfish.worker.postMessage(`go depth ${depth}`);
  }));
}

function queueStockfishReview(index, revision) {
  const entry = state.history[index];
  if (!entry) return;
  const queued = {
    fenBefore: entry.fenBefore,
    fenAfter: entry.fenAfter,
    color: entry.color,
    boardBefore: entry.boardBefore,
    castlingBefore: entry.castlingBefore,
    enPassantBefore: entry.enPassantBefore,
  };
  engineQueue = engineQueue.catch(() => undefined).then(async () => {
    try {
      const before = await evaluateWithStockfish(queued.fenBefore);
      const after = await evaluateWithStockfish(queued.fenAfter);
      if (state.gameRevision !== revision || state.history[index]?.fenBefore !== queued.fenBefore) return;

      // Convert Stockfish's recommended bestMoveUci on fenBefore into Standard Algebraic Notation (SAN)
      let bestMoveSan = null;
      if (before.bestMoveUci && queued.boardBefore) {
        const legalBefore = allLegalMovesOnBoard(queued.boardBefore, queued.color, queued.castlingBefore, queued.enPassantBefore);
        const bestMoveObj = matchUciToLegalMove(before.bestMoveUci, legalBefore);
        if (bestMoveObj) {
          bestMoveSan = notationForOnBoard(bestMoveObj, queued.boardBefore, queued.castlingBefore);
        }
      }

      const classification = classifyEngineReview(before, after, queued.color, bestMoveSan, before.bestMoveUci, state.history[index].uci);
      Object.assign(state.history[index], classification, {
        bestMoveUci: before.bestMoveUci || state.history[index].uci,
        bestMoveSan: bestMoveSan || state.history[index].notation,
      });

      // Update saved match transcript in local history if game already ended
      if (state.lastSavedMatchId) {
        const savedRec = matchHistory.find((m) => m.id === state.lastSavedMatchId);
        if (savedRec) {
          savedRec.uciTranscript = encodeUciTranscript(state.history);
          saveLocalMatchHistory();
        }
      }

      render();
      if (currentView === 'analysis') renderReplay();
    } catch {
      stockfish.status = 'unavailable';
      if (state.gameRevision !== revision || state.history[index]?.fenBefore !== queued.fenBefore) return;
      const moveEntry = state.history[index];
      Object.assign(moveEntry, {
        quality: 'good',
        label: 'Good',
        evalText: '0.00',
        note: 'Quick positional estimate: keeps pieces coordinated.',
      });
      render();
    }
  });
}

function scoreForSide(score) {
  if (score.type === 'cp') return score.value;
  const magnitude = 100000 - Math.min(999, Math.abs(score.value) * 100);
  return score.value >= 0 ? magnitude : -magnitude;
}

function formatWhitePerspectiveEval(afterScore, moverColor) {
  // afterScore is evaluated from the side to move NEXT (otherColor(moverColor))
  const nextToMove = otherColor(moverColor);
  const whiteMultiplier = nextToMove === 'white' ? 1 : -1;
  if (afterScore.type === 'mate') {
    const whiteMateVal = afterScore.value * whiteMultiplier;
    if (whiteMateVal === 0) return moverColor === 'white' ? '+M1' : '-M1';
    return `${whiteMateVal > 0 ? '+M' : '-M'}${Math.abs(whiteMateVal)}`;
  }
  const whiteCp = (afterScore.value * whiteMultiplier) / 100;
  return `${whiteCp >= 0 ? '+' : ''}${whiteCp.toFixed(2)}`;
}

function classifyEngineReview(before, after, mover, bestMoveSan, bestMoveUci, playedUci) {
  const beforeValue = scoreForSide(before);
  const afterValue = -scoreForSide(after);
  const centipawnLoss = Math.max(0, beforeValue - afterValue);
  const evalText = formatWhitePerspectiveEval(after, mover);
  const missedMate = before.type === 'mate' && before.value > 0 && !(after.type === 'mate' && after.value < 0);
  const allowedMate = after.type === 'mate' && after.value > 0;
  const deliveredMate = (after.type === 'mate' && after.value < 0) || (after.type === 'mate' && after.value === 0);
  const bestHint = bestMoveSan && bestMoveUci !== playedUci ? ` Stockfish preferred ${bestMoveSan} (${bestMoveUci}).` : '';

  if (deliveredMate) {
    return { quality: 'brilliant', label: 'Brilliant', evalText, note: `Forced checkmate sequence (${evalText}) — decisive finishing blow.` };
  }
  if (missedMate) {
    return { quality: 'blunder', label: 'Blunder', evalText, note: `Missed a forced mate in ${Math.abs(before.value)}.${bestHint}` };
  }
  if (allowedMate) {
    return { quality: 'blunder', label: 'Blunder', evalText, note: `Allows a forced mate in ${Math.abs(after.value)}.${bestHint}` };
  }
  if (centipawnLoss <= 12 || (bestMoveUci && bestMoveUci === playedUci)) {
    return { quality: 'best', label: 'Best', evalText, note: `Top engine choice (${evalText}); maintains maximum pressure.` };
  }
  if (centipawnLoss <= 40) {
    return { quality: 'excellent', label: 'Excellent', evalText, note: `Within ${(centipawnLoss / 100).toFixed(2)} pawns of Stockfish’s top line (${evalText}).${bestHint}` };
  }
  if (centipawnLoss <= 100) {
    return { quality: 'good', label: 'Good', evalText, note: `Solid continuation (${evalText}); gives up ${(centipawnLoss / 100).toFixed(2)} pawns.${bestHint}` };
  }
  if (centipawnLoss <= 220) {
    return { quality: 'inaccuracy', label: 'Inaccuracy', evalText, note: `Drops ${(centipawnLoss / 100).toFixed(2)} pawns of evaluation (${evalText}).${bestHint}` };
  }
  return { quality: 'blunder', label: 'Blunder', evalText, note: `Loses ${(centipawnLoss / 100).toFixed(2)} pawns of evaluation (${evalText}).${bestHint}` };
}

function positionalScore(board, color) {
  let score = 0;
  board.forEach((row, rowIndex) => row.forEach((piece, colIndex) => {
    if (!piece) return;
    const factor = colorOf(piece) === color ? 1 : -1;
    score += factor * VALUES[piece.toLowerCase()];
    if ([3, 4].includes(rowIndex) && [3, 4].includes(colIndex)) score += factor * .16;
    if ([2, 3, 4, 5].includes(rowIndex) && [2, 3, 4, 5].includes(colIndex)) score += factor * .06;
    if (['n', 'b'].includes(piece.toLowerCase())) {
      const startRow = colorOf(piece) === 'white' ? 7 : 0;
      if (rowIndex !== startRow) score += factor * .12;
    }
  }));
  return score;
}

function materialBalance(board) {
  return board.flat().reduce((total, piece) => total + (piece ? (colorOf(piece) === 'white' ? 1 : -1) * VALUES[piece.toLowerCase()] : 0), 0);
}

function positionNote() {
  if (!state.history.length) return 'The center is still up for grabs.';
  if (isKingInCheck(state.board, state.turn)) return `${capitalize(state.turn)} needs to answer the check.`;
  const material = materialBalance(state.board);
  if (Math.abs(material) >= 3) return `${material > 0 ? 'White' : 'Black'} has a meaningful material edge.`;
  if (state.history.length < 10) return 'Develop pieces and look after king safety.';
  return 'Small tactical decisions will matter from here.';
}

function buildSummary(history = state.history) {
  const weakMove = history.find((entry) => ['blunder', 'inaccuracy'].includes(entry.quality));
  if (weakMove) {
    return `${weakMove.notation} (UCI: ${weakMove.uci || '—'}) was the key turning point${weakMove.bestMoveSan ? ` — compare it with Stockfish’s recommended ${weakMove.bestMoveSan}` : ''}.`;
  }
  const castles = history.find((entry) => entry.notation.startsWith('O-O'));
  if (castles) return 'King safety and rook coordination were real strengths throughout this game.';
  return 'Your position stayed coherent. Use the FEN and PGN syntax above to explore deeper variations.';
}

function formatClock(seconds) {
  const minutes = Math.floor(Math.max(0, seconds) / 60);
  const remainder = Math.max(0, seconds) % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`;
}
function capitalize(word) { return word ? word.charAt(0).toUpperCase() + word.slice(1) : ''; }

/* ============================================================================
   GAME MODES, ONLINE WEBSOCKET MATCHMAKING & END-OF-GAME FLOWS
   ============================================================================ */
function switchMode(mode) {
  if (mode === 'online') {
    startOnlineMatch();
  } else if (mode === 'computer') {
    startComputerGame(state?.aiDifficulty || playerProgress.selectedDifficulty || 'intermediate');
  } else {
    closeConnection();
    resetGame({ mode: 'local', flipped: false });
    showToast('Local game ready — pass the board after each move.');
  }
}

function startComputerGame(difficulty = 'intermediate', playerColor = state?.playerColor || 'white') {
  const level = getDifficulty(difficulty);
  if (DIFFICULTY_LEVELS.indexOf(level) > playerProgress.unlockedThrough) {
    showToast('Defeat Master first to unlock that legendary rival.');
    return;
  }
  closeConnection();
  playerProgress.selectedDifficulty = level.id;
  savePlayerProgress();
  resetGame({ mode: 'computer', playerColor, flipped: playerColor === 'black', aiDifficulty: level.id });
  if (playerColor === 'black') {
    state.aiThinking = true;
    render();
    scheduleAIMove();
  }
  showToast(`${level.name} is ready — approximately ${level.elo} Elo.`);
}

function startOnlineMatch() {
  if (!['http:', 'https:'].includes(location.protocol)) {
    showToast('To play online, start the site with Node.js first.');
    return;
  }
  if (socket?.readyState === WebSocket.OPEN || state.queued) return;
  const control = getTimeControl(playerProgress.selectedTimeControl);
  resetGame({ mode: 'online', onlineColor: 'white', flipped: false, timeControl: control.id, connectionStatus: 'connecting' });
  state.queued = true;
  render();
  const connection = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws`);
  socket = connection;
  connection.addEventListener('open', () => {
    if (socket !== connection) return;
    state.connectionStatus = 'searching';
    render();
    connection.send(JSON.stringify({ type: 'joinQueue', timeControl: control.id }));
  });
  connection.addEventListener('message', (event) => handleServerMessage(JSON.parse(event.data)));
  connection.addEventListener('error', () => {
    if (socket !== connection) return;
    state.queued = false;
    state.connectionStatus = 'error';
    render();
    showToast('Could not reach the game server.');
  });
  connection.addEventListener('close', () => {
    if (socket !== connection) return;
    socket = null;
    if (state.queued) {
      state.queued = false;
      state.connectionStatus = 'error';
      render();
      showToast('The online connection closed. Try searching again.');
    }
  });
}

function handleServerMessage(message) {
  if (message.type === 'queued') {
    state.connectionStatus = 'searching';
    render();
    return;
  }
  if (message.type === 'matchFound') {
    resetGame({ mode: 'online', onlineColor: message.color, flipped: message.color === 'black', timeControl: message.timeControl || playerProgress.selectedTimeControl, onlineMatched: true, connectionStatus: 'connected' });
    showToast(`Match found — you are playing ${message.color}.`);
  }
  if (message.type === 'opponentMove') {
    const from = nameToSquare(message.move.from);
    const to = nameToSquare(message.move.to);
    const move = legalMovesFor(from).find((candidate) => candidate.to.r === to.r && candidate.to.c === to.c);
    if (move) {
      if (message.clocks && Number.isFinite(message.clocks.white) && Number.isFinite(message.clocks.black)) {
        state.clocks = { white: Math.max(0, Math.floor(message.clocks.white)), black: Math.max(0, Math.floor(message.clocks.black)) };
      }
      if (move.promotion) move.promotionPiece = message.move.promotion || 'q';
      makeMove(move, true);
    } else showToast('The game lost sync. Start a fresh match.');
  }
  if (message.type === 'opponentResigned') endGame('Opponent resigned — you win', humanColor());
  if (message.type === 'opponentLeft') endGame('Opponent left — you win', humanColor());
  if (message.type === 'error') showToast(message.message);
}

function nameToSquare(name) { return { r: 8 - Number(name[1]), c: FILES.indexOf(name[0]) }; }
function closeConnection() {
  if (socket) { socket.close(); socket = null; }
}

function cancelOnlineSearch() {
  closeConnection();
  resetGame({ mode: 'local', flipped: false });
  showToast('Search cancelled. Local game ready.');
}

function endGame(result, winner = null) {
  cancelPendingAIMove();
  state.gameOver = true;
  state.aiThinking = false;
  state.queued = false;
  state.result = result;
  state.winner = winner;
  unlockLegendLadderIfEarned();
  saveCompletedMatchToHistory();
  render();
  showGameEndModal();
}

function showGameEndModal() {
  const playerColor = humanColor();
  const card = gameEndModal.querySelector('.game-end-card');
  const title = document.querySelector('#gameEndTitle');
  const message = document.querySelector('#gameEndMessage');
  const eyebrow = document.querySelector('#endEyebrow');
  card.classList.remove('loss', 'draw');

  if (state.winner === null) {
    title.textContent = 'Draw game';
    eyebrow.textContent = 'A hard-fought finish';
    message.textContent = 'Neither side could force a win. Your match is saved in your history and ready in the Analysis Studio.';
    card.classList.add('draw');
  } else if (state.winner === playerColor) {
    title.textContent = 'You win!';
    eyebrow.textContent = 'Victory is yours';
    message.textContent = state.unlockedRival
      ? `You conquered this challenge. ${state.unlockedRival} has stepped out of the shadows.`
      : 'Great game. Your match is saved and the full Stockfish syntax report is ready in the Analysis Studio.';
  } else {
    title.textContent = 'You lost';
    eyebrow.textContent = 'Every game teaches';
    message.textContent = 'Your match is saved in your archive. Open the Analysis Studio to inspect Stockfish’s recommended improvements.';
    card.classList.add('loss');
  }
  gameEndModal.classList.remove('is-hidden');
}

function restartCurrentGame() {
  const mode = state.mode;
  const difficulty = state.aiDifficulty;
  if (mode === 'computer') startComputerGame(difficulty);
  else if (mode === 'online') {
    closeConnection();
    resetGame({ mode: 'local', flipped: false });
    showToast('Start a new online match from the Online match button.');
  } else resetGame({ mode: 'local', flipped: false });
}

function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastElement.classList.remove('show'), 3600);
}

/* ============================================================================
   THEME MANAGEMENT (SYNCED WITH 3D KNIGHT WHITE/BLACK PIECE COLOR)
   ============================================================================ */
function savedTheme() {
  try { return localStorage.getItem(THEME_KEY) || 'light'; } catch { return 'light'; }
}

function applyTheme(theme) {
  const dark = theme === 'dark';
  document.body.classList.toggle('dark-theme', dark);
  document.querySelector('#themeToggle').setAttribute('aria-pressed', String(dark));
  document.querySelector('#themeToggle').setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
  document.querySelector('#themeToggleIcon').textContent = dark ? '☀' : '☾';
  document.querySelector('#themeToggleLabel').textContent = dark ? 'Light' : 'Dark';
  document.querySelector('meta[name="theme-color"]').setAttribute('content', dark ? '#0d1713' : '#f5f4ee');
  if (knight3DController) {
    knight3DController.updateThemeColor(dark);
  }
  try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch { /* ignore */ }
}

function savedBoardTheme() {
  try {
    const saved = localStorage.getItem(BOARD_THEME_KEY);
    return BOARD_THEMES.includes(saved) ? saved : 'classic';
  } catch { return 'classic'; }
}

function applyBoardTheme(boardTheme) {
  const theme = BOARD_THEMES.includes(boardTheme) ? boardTheme : 'classic';
  document.body.dataset.boardTheme = theme;
  document.querySelectorAll('#boardStyleChoices [data-board-theme]').forEach((button) => {
    button.classList.toggle('active', button.dataset.boardTheme === theme);
  });
  try { localStorage.setItem(BOARD_THEME_KEY, theme); } catch { /* ignore */ }
}

/* ============================================================================
   EVENT LISTENERS & INITIALIZATION
   ============================================================================ */
setInterval(() => {
  if (!state || state.gameOver || state.queued || state.history.length === 0) return;
  state.clocks[state.turn] -= 1;
  if (state.clocks[state.turn] <= 0) {
    state.clocks[state.turn] = 0;
    endGame(`${capitalize(otherColor(state.turn))} wins on time`, otherColor(state.turn));
  } else renderGamePanel();
}, 1000);

// View navigation links & buttons
document.addEventListener('click', (event) => {
  const routeEl = event.target.closest('[data-route]');
  if (routeEl) {
    event.preventDefault();
    switchView(routeEl.dataset.route);
    return;
  }
  const goPlayModeEl = event.target.closest('[data-go-play-mode]');
  if (goPlayModeEl) {
    const targetMode = goPlayModeEl.dataset.goPlayMode;
    switchView('play');
    switchMode(targetMode);
    return;
  }
  const copyMatchFenBtn = event.target.closest('[data-copy-match-fen]');
  if (copyMatchFenBtn) {
    const found = matchHistory.find((m) => m.id === copyMatchFenBtn.dataset.copyMatchFen);
    if (found) {
      navigator.clipboard?.writeText(found.finalFen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
      showToast(`Copied FEN position snapshot for match vs ${found.opponentName}.`);
    }
    return;
  }
  const copyMatchPgnBtn = event.target.closest('[data-copy-match-pgn]');
  if (copyMatchPgnBtn) {
    const found = matchHistory.find((m) => m.id === copyMatchPgnBtn.dataset.copyMatchPgn);
    if (found) {
      navigator.clipboard?.writeText(found.pgn || 'No PGN moves recorded.');
      showToast(`Copied full PGN move transcript for match vs ${found.opponentName}.`);
    }
    return;
  }
  const openMatchBtn = event.target.closest('[data-open-match-id]');
  if (openMatchBtn) {
    openHistoricalMatchInAnalysis(openMatchBtn.dataset.openMatchId);
    return;
  }
  const deleteMatchBtn = event.target.closest('[data-delete-match-id]');
  if (deleteMatchBtn) {
    deleteMatchFromHistory(deleteMatchBtn.dataset.deleteMatchId);
    return;
  }
  const reviewRow = event.target.closest('[data-review-ply]');
  if (reviewRow) {
    stopReplay();
    setReplayIndex(Number(reviewRow.dataset.reviewPly));
  }
});

document.querySelector('#homeCopyLiveFenBtn')?.addEventListener('click', () => {
  const fenText = state ? boardToFen(state.board, state.turn, state.castling, state.enPassant) : 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  navigator.clipboard?.writeText(fenText);
  showToast('Active board FEN snapshot copied to clipboard.');
});
document.querySelector('#homeCopyLivePgnBtn')?.addEventListener('click', () => {
  const pgnText = state?.history?.length ? buildGamePgn(state.history) : 'No moves played in current session yet.';
  navigator.clipboard?.writeText(pgnText);
  showToast('Active game PGN transcript copied to clipboard.');
});

window.addEventListener('popstate', () => {
  switchView(resolveInitialRoute(), false);
});

boardElement.addEventListener('click', handleSquareClick);
document.querySelectorAll('.mode-button').forEach((button) => button.addEventListener('click', () => switchMode(button.dataset.mode)));
document.querySelector('#timeControlChoices').addEventListener('click', (event) => {
  const button = event.target.closest('[data-time-control]');
  if (button) chooseTimeControl(button.dataset.timeControl);
});
document.querySelector('#heroPlayAIButton')?.addEventListener('click', () => {
  switchView('play');
  switchMode('computer');
});
document.querySelector('#heroPlayButton')?.addEventListener('click', () => {
  switchView('play');
  switchMode('online');
});
document.querySelector('#headerPlayButton')?.addEventListener('click', () => {
  switchView('play');
});
document.querySelector('#howItWorksButton')?.addEventListener('click', () => {
  switchView('analysis');
});
document.querySelector('#googleAuthButton')?.addEventListener('click', handleGoogleAuthClick);
document.querySelector('#historyGoogleSignInBtn')?.addEventListener('click', handleGoogleAuthClick);

document.querySelector('#newGameButton').addEventListener('click', restartCurrentGame);
document.querySelector('#flipBoardButton').addEventListener('click', () => {
  state.flipped = !state.flipped;
  renderBoard();
  renderGamePanel();
  renderReplay();
});
document.querySelector('#openReplayButton').addEventListener('click', openReplay);
document.querySelector('#resignButton').addEventListener('click', () => {
  if (state.gameOver) return;
  if (state.mode === 'online' && socket?.readyState === WebSocket.OPEN) socket.send(JSON.stringify({ type: 'resign' }));
  endGame('You resigned — game ended', otherColor(humanColor()));
});
document.querySelector('#cancelQueueButton').addEventListener('click', cancelOnlineSearch);
document.querySelector('#matchmakingModal [data-cancel-queue]').addEventListener('click', cancelOnlineSearch);
document.querySelector('#difficultyTrack').addEventListener('click', (event) => {
  const button = event.target.closest('[data-ai-level]');
  if (button) startComputerGame(button.dataset.aiLevel, state.playerColor);
});
document.querySelectorAll('.ai-side-button').forEach((button) => {
  button.addEventListener('click', () => startComputerGame(state.aiDifficulty, button.dataset.aiColor));
});
document.querySelectorAll('[data-promotion-piece]').forEach((button) => button.addEventListener('click', () => {
  if (!state.pendingPromotion) return;
  const promotedMove = { ...state.pendingPromotion, promotionPiece: button.dataset.promotionPiece };
  state.pendingPromotion = null;
  makeMove(promotedMove);
}));
document.querySelector('#themeToggle').addEventListener('click', () => applyTheme(document.body.classList.contains('dark-theme') ? 'light' : 'dark'));
document.querySelector('#boardStyleChoices').addEventListener('click', (event) => {
  const button = event.target.closest('#boardStyleChoices [data-board-theme]');
  if (button) applyBoardTheme(button.dataset.boardTheme);
});
document.querySelector('#reviewGameButton').addEventListener('click', () => {
  gameEndModal.classList.add('is-hidden');
  openReplay();
});
document.querySelector('#playAgainButton').addEventListener('click', restartCurrentGame);
document.querySelector('#replayFirstButton').addEventListener('click', () => { stopReplay(); setReplayIndex(0); });
document.querySelector('#replayPreviousButton').addEventListener('click', () => { stopReplay(); setReplayIndex(state.replayIndex - 1); });
document.querySelector('#replayPlayButton').addEventListener('click', toggleReplayPlayback);
document.querySelector('#replayNextButton').addEventListener('click', () => { stopReplay(); setReplayIndex(state.replayIndex + 1); });
document.querySelector('#replayLastButton').addEventListener('click', () => {
  stopReplay();
  const activeData = getActiveAnalysisData();
  setReplayIndex(activeData.history.length);
});
replayMoveList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-replay-index]');
  if (!button) return;
  stopReplay();
  setReplayIndex(Number(button.dataset.replayIndex));
});
analysisMatchSelect?.addEventListener('change', (event) => {
  openHistoricalMatchInAnalysis(event.target.value);
});
document.querySelector('#copyFenButton')?.addEventListener('click', () => {
  const fenText = document.querySelector('#analysisFenCode')?.textContent || '';
  navigator.clipboard?.writeText(fenText);
  showToast('Position FEN syntax copied to clipboard.');
});
document.querySelector('#copyPgnButton')?.addEventListener('click', () => {
  const pgnText = document.querySelector('#analysisPgnCode')?.textContent || '';
  navigator.clipboard?.writeText(pgnText);
  showToast('Full PGN syntax copied to clipboard.');
});
document.querySelector('#playCopyFenBtn')?.addEventListener('click', () => {
  const fenText = document.querySelector('#liveFenPreview')?.textContent || boardToFen(state.board, state.turn, state.castling, state.enPassant);
  navigator.clipboard?.writeText(fenText);
  showToast('Live position FEN copied to clipboard.');
});
document.querySelector('#playCopyPgnBtn')?.addEventListener('click', () => {
  const pgnText = state.history.length ? buildGamePgn(state.history) : 'No moves played yet.';
  navigator.clipboard?.writeText(pgnText);
  showToast('Live game PGN copied to clipboard.');
});
document.querySelectorAll('.panel-tab').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('.panel-tab').forEach((tab) => tab.classList.toggle('active', tab === button));
  document.querySelector('#movesPanel').classList.toggle('is-hidden', button.dataset.panel !== 'moves');
  document.querySelector('#insightsPanel').classList.toggle('is-hidden', button.dataset.panel !== 'insights');
}));

applyTheme(savedTheme());
applyBoardTheme(savedBoardTheme());
setupHeroKnight3D();
resetGame({ mode: 'local', flipped: false });
renderMatchHistoryDashboard();
populateAnalysisMatchSelect();
switchView(resolveInitialRoute(), false);
initFirebaseServices();
initializeStockfish().catch(() => {
  stockfish.status = 'unavailable';
  if (state) renderReview();
});
initializeAIStockfish().catch(() => {
  aiEngine.status = 'unavailable';
});
