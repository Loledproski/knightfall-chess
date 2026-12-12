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
import { ACADEMY_MODULES } from './academy-data.js';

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
let activeReviewQualityFilter = 'all';
let comparisonPhasesExpanded = true;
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

const DEFAULT_PAWN_AVATAR = '/assets/aistudio/image_5c1d42c3.png';
const CUSTOM_PROFILE_PIC_KEY = 'knightfall_custom_profile_pic_v1';
const ONLINE_PLAYER_ID_KEY = 'knightfall_online_player_id_v1';

function getOnlinePlayerId() {
  try {
    let id = localStorage.getItem(ONLINE_PLAYER_ID_KEY);
    if (!id) {
      id = `kf_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(ONLINE_PLAYER_ID_KEY, id);
    }
    return id;
  } catch {
    return `kf_session_${Math.random().toString(36).slice(2, 10)}`;
  }
}

function getCustomProfilePic() {
  try {
    if (currentUser?.uid) {
      const userPic = localStorage.getItem(`${CUSTOM_PROFILE_PIC_KEY}_${currentUser.uid}`);
      if (userPic) return userPic;
    }
    return localStorage.getItem(CUSTOM_PROFILE_PIC_KEY) || '';
  } catch {
    return '';
  }
}

function setCustomProfilePic(dataUrl) {
  try {
    if (currentUser?.uid) {
      localStorage.setItem(`${CUSTOM_PROFILE_PIC_KEY}_${currentUser.uid}`, dataUrl);
    }
    localStorage.setItem(CUSTOM_PROFILE_PIC_KEY, dataUrl);
  } catch {
    /* ignore storage quota errors */
  }
}

function compressBase64AvatarIfNeeded(dataUrl) {
  if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/') || dataUrl.length <= 14000) {
    return;
  }
  const img = new Image();
  img.onload = () => {
    const size = 112;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const minSide = Math.min(img.width, img.height);
    const sx = (img.width - minSide) / 2;
    const sy = (img.height - minSide) / 2;
    ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
    const compressed = canvas.toDataURL('image/jpeg', 0.8);
    if (compressed && compressed.length < dataUrl.length) {
      setCustomProfilePic(compressed);
      renderAuthUI();
      updatePlayArenaAvatars();
    }
  };
  img.src = dataUrl;
}

function getLocalPlayerProfile() {
  const displayName =
    currentUser?.displayName ||
    currentUser?.email?.split('@')[0] ||
    'Online opponent';
  const rawAvatar = getCustomProfilePic() || '';
  if (rawAvatar.length > 14000) {
    compressBase64AvatarIfNeeded(rawAvatar);
  }
  return {
    name: displayName,
    avatar: rawAvatar.length <= 200000 ? rawAvatar : '',
  };
}

function updatePlayArenaAvatars() {
  const customPic = getCustomProfilePic();
  const userAvatarSrc = customPic || DEFAULT_PAWN_AVATAR;
  const isOnlineMatched = Boolean(state && state.mode === 'online' && state.onlineMatched);
  const opponentAvatarSrc =
    isOnlineMatched && state.onlineOpponentAvatar
      ? state.onlineOpponentAvatar
      : DEFAULT_PAWN_AVATAR;

  const topAvatar = document.querySelector('#topPlayerAvatar');
  const bottomAvatar = document.querySelector('#bottomPlayerAvatar');

  if (topAvatar) {
    let topImg = topAvatar.querySelector('img');
    if (!topImg) {
      topAvatar.innerHTML = `<img id="topPlayerAvatarImg" class="avatar-img" src="${opponentAvatarSrc}" alt="Opponent avatar" />`;
    } else if (topImg.getAttribute('src') !== opponentAvatarSrc) {
      topImg.setAttribute('src', opponentAvatarSrc);
    }
  }

  if (bottomAvatar) {
    let bottomImg = bottomAvatar.querySelector('img');
    if (!bottomImg) {
      bottomAvatar.innerHTML = `<img id="bottomPlayerAvatarImg" class="avatar-img" src="${userAvatarSrc}" alt="Your avatar" />`;
    } else if (bottomImg.getAttribute('src') !== userAvatarSrc) {
      bottomImg.setAttribute('src', userAvatarSrc);
    }
  }
}

function handleProfilePicFileSelection(file) {
  if (!file || !file.type.startsWith('image/')) {
    showToast('Please select a valid image file (PNG, JPG, WebP).');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const size = 112;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        setCustomProfilePic(dataUrl);
      } else if (typeof reader.result === 'string') {
        setCustomProfilePic(reader.result);
      }
      renderAuthUI();
      updatePlayArenaAvatars();
      if (socket?.readyState === WebSocket.OPEN) {
        socket.send(
          JSON.stringify({
            type: 'updateProfile',
            roomId: state?.onlineRoomId || null,
            profile: getLocalPlayerProfile(),
          })
        );
      }
      showToast('Profile picture updated!');
    };
    img.onerror = () => {
      showToast('Could not load that image file.');
    };
    if (typeof reader.result === 'string') {
      img.src = reader.result;
    }
  };
  reader.readAsDataURL(file);
}

function renderAuthUI() {
  const authBtn = document.querySelector('#googleAuthButton');
  const authIcon = document.querySelector('#googleAuthIcon');
  const authLabel = document.querySelector('#googleAuthLabel');
  const historySignInBtn = document.querySelector('#historyGoogleSignInBtn');
  const syncStatus = document.querySelector('#historySyncStatus');
  const bottomPlayerName = document.querySelector('#bottomPlayerName');
  const customPic = getCustomProfilePic();
  const activeAvatarSrc = customPic || DEFAULT_PAWN_AVATAR;

  if (authIcon) {
    authIcon.innerHTML = `<img id="headerAvatarImg" class="avatar-img" src="${activeAvatarSrc}" alt="Profile avatar" />`;
  }

  if (currentUser) {
    const displayName = currentUser.displayName || currentUser.email?.split('@')[0] || 'Player';
    authLabel.textContent = `${displayName} · Sign out`;
    authBtn.setAttribute('aria-label', `Signed in as ${displayName}. Click name to sign out, or click avatar logo to change profile picture`);
    if (historySignInBtn) historySignInBtn.classList.add('is-hidden');
    if (syncStatus) {
      syncStatus.textContent = `Signed in as ${currentUser.email || displayName} — your AI opponent and online match history is automatically saved to your Google cloud archive.`;
    }
    if (bottomPlayerName) bottomPlayerName.textContent = displayName;
  } else {
    authLabel.textContent = 'Sign in with Google';
    authBtn.setAttribute('aria-label', 'Sign in with Google (or click avatar logo to change profile picture)');
    if (historySignInBtn) historySignInBtn.classList.remove('is-hidden');
    if (syncStatus) {
      syncStatus.textContent = 'Guest session active — matches are saved locally and will automatically sync when you sign in with Google.';
    }
    if (bottomPlayerName) bottomPlayerName.textContent = 'You';
  }

  updatePlayArenaAvatars();
}

/* ============================================================================
   MATCH HISTORY STORAGE, FIRESTORE SYNC & SERIALIZATION
   ============================================================================ */
const MAX_SAVED_ANALYSIS_GAMES = 3;

function isNonLocalMatchRecord(record) {
  return Boolean(record && record.category !== 'local' && record.opponentName !== 'Local Pass & Play');
}

function loadLocalMatchHistory() {
  try {
    const raw = JSON.parse(localStorage.getItem(HISTORY_STORAGE_KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    return raw
      .filter(isNonLocalMatchRecord)
      .sort((a, b) => (b.playedAtMs || 0) - (a.playedAtMs || 0))
      .slice(0, MAX_SAVED_ANALYSIS_GAMES);
  } catch {
    return [];
  }
}

function saveLocalMatchHistory() {
  try {
    matchHistory = matchHistory
      .filter(isNonLocalMatchRecord)
      .sort((a, b) => (b.playedAtMs || 0) - (a.playedAtMs || 0))
      .slice(0, MAX_SAVED_ANALYSIS_GAMES);
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(matchHistory));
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
  return historyEntries.map((entry) => {
    const q = normalizeMoveQuality(entry.quality);
    const lbl = MOVE_CLASS_META[q]?.label || entry.label || 'Best';
    return [
      entry.uci || '',
      q,
      lbl,
      entry.evalText || '0.00',
      entry.bestMoveSan || entry.notation || '',
      entry.bestMoveUci || entry.uci || '',
      (entry.note || '').replace(/[|;]/g, ','),
    ].join('|');
  }).join(';');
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
    const tacticalEvents = analyzeTacticalEvents(move, boardBefore, next.board, prevEntry, mover, notation, next.captured, next.castling, next.enPassant);
    board = next.board;
    castling = next.castling;
    enPassant = next.enPassant;
    turn = otherColor(turn);
    const fenAfter = boardToFenStatic(board, turn, castling, enPassant, Math.floor((idx + 1) / 2) + 1);
    const normalizedQuality = normalizeMoveQuality(quality);
    const normalizedLabel = MOVE_CLASS_META[normalizedQuality]?.label || label || 'Best';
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
      quality: normalizedQuality,
      label: normalizedLabel,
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
  if (!state || !state.history.length || state.matchSaved || state.mode === 'local') return;
  state.matchSaved = true;
  const playerColor = humanColor();
  const category = state.mode === 'computer' ? 'ai' : 'online';
  const difficulty = getDifficulty(state.aiDifficulty);
  const opponentName = category === 'ai'
    ? difficulty.name
    : state.onlineOpponentName || 'Online Opponent';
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
  const allSorted = [record, ...matchHistory.filter(isNonLocalMatchRecord)].sort(
    (a, b) => (b.playedAtMs || 0) - (a.playedAtMs || 0)
  );
  const removedOld = allSorted.slice(MAX_SAVED_ANALYSIS_GAMES);
  matchHistory = allSorted.slice(0, MAX_SAVED_ANALYSIS_GAMES);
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

    for (const oldRec of removedOld) {
      if (!oldRec?.id) continue;
      const oldPath = `users/${currentUser.uid}/matches/${oldRec.id}`;
      try {
        await deleteDoc(doc(db, 'users', currentUser.uid, 'matches', oldRec.id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, oldPath);
      }
    }
  }
}

async function syncGuestMatchesToCloud() {
  if (!currentUser || !db || !currentUser.emailVerified) return;
  const localRecords = loadLocalMatchHistory();
  const unsynced = localRecords.filter((item) => !item.synced && isNonLocalMatchRecord(item));
  for (const record of unsynced.slice(0, MAX_SAVED_ANALYSIS_GAMES)) {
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
      limit(25),
    );
    const snapshot = await getDocs(q);
    const cloudRecords = [];
    snapshot.forEach((docSnap) => {
      const rec = { ...docSnap.data(), id: docSnap.id, synced: true };
      if (isNonLocalMatchRecord(rec)) {
        cloudRecords.push(rec);
      }
    });

    const byId = new Map();
    cloudRecords.forEach((rec) => byId.set(rec.id, rec));
    loadLocalMatchHistory().forEach((rec) => {
      if (isNonLocalMatchRecord(rec) && !byId.has(rec.id)) byId.set(rec.id, rec);
    });
    const sortedAll = Array.from(byId.values()).sort((a, b) => (b.playedAtMs || 0) - (a.playedAtMs || 0));
    const excessCloud = cloudRecords
      .sort((a, b) => (b.playedAtMs || 0) - (a.playedAtMs || 0))
      .slice(MAX_SAVED_ANALYSIS_GAMES);
    matchHistory = sortedAll.slice(0, MAX_SAVED_ANALYSIS_GAMES);
    saveLocalMatchHistory();
    renderMatchHistoryDashboard();
    populateAnalysisMatchSelect();

    for (const stale of excessCloud) {
      if (!stale?.id) continue;
      const stalePath = `users/${currentUser.uid}/matches/${stale.id}`;
      try {
        await deleteDoc(doc(db, 'users', currentUser.uid, 'matches', stale.id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, stalePath);
      }
    }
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
  const onlineMatches = matchHistory.filter((m) => m.category === 'online');
  const totalVisible = aiMatches.length + onlineMatches.length;

  document.querySelector('#statTotalMatches').textContent = String(totalVisible);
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
  const recentThree = matchHistory
    .filter((m) => m.category === 'ai' || m.category === 'online')
    .sort((a, b) => (b.playedAtMs || 0) - (a.playedAtMs || 0))
    .slice(0, MAX_SAVED_ANALYSIS_GAMES);

  if (activeAnalysisMatchId !== 'current' && !recentThree.some((m) => m.id === activeAnalysisMatchId)) {
    activeAnalysisMatchId = 'current';
    loadedHistoricalSession = null;
  }

  const options = ['<option value="current">Current live board session</option>'];
  recentThree.forEach((m) => {
    const dateStr = new Date(m.playedAtMs || Date.now()).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    const tag = m.category === 'ai' ? 'AI' : 'Online';
    const outcome = m.result.toUpperCase();
    options.push(`<option value="${escapeHtml(m.id)}"${activeAnalysisMatchId === m.id ? ' selected' : ''}>[${tag} · ${outcome}] vs ${escapeHtml(m.opponentName)} (${m.moveCount} moves · ${dateStr})</option>`);
  });
  analysisMatchSelect.innerHTML = options.join('');
  analysisMatchSelect.value = activeAnalysisMatchId;
}

function openHistoricalMatchInAnalysis(matchId) {
  activeReviewQualityFilter = 'all';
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
      onlineMatchLocked: false,
    };
  }
  if (state?.mode === 'online' && !state?.gameOver) {
    return {
      history: [],
      positions: [
        {
          board: createInitialBoard(),
          turn: 'white',
          lastMove: null,
          fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        },
      ],
      title: 'Online match analysis unlocks after the game finishes.',
      isHistorical: false,
      record: null,
      onlineMatchLocked: true,
    };
  }
  return {
    history: state?.history || [],
    positions: state?.positions || [],
    title: state?.gameOver ? 'What your game can teach you.' : 'Move-by-move Stockfish analysis & syntax.',
    isHistorical: false,
    record: null,
    onlineMatchLocked: false,
  };
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

/* ============================================================================
   MULTI-VIEW SPA ROUTER (HOME / PLAY / ANALYSIS / ACADEMY)
   ============================================================================ */
function switchView(viewName, pushState = true) {
  const target = ['home', 'play', 'analysis', 'academy'].includes(viewName) ? viewName : 'home';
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
  } else if (target === 'academy') {
    renderAcademyView();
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
  if (path === '/academy' || hash === 'academy') return 'academy';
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
    onlineRoomId: options.onlineRoomId || null,
    onlineRoomCode: options.onlineRoomCode || null,
    privateRoomHosting: Boolean(options.privateRoomHosting),
    publicQueueSearching: Boolean(options.publicQueueSearching),
    onlineOpponentName: options.onlineOpponentName || 'Online opponent',
    onlineOpponentAvatar: options.onlineOpponentAvatar || '',
    onlineAckPly: 0,
    pendingOnlineOffer: options.pendingOnlineOffer || null,
    onlineOfferSent: options.onlineOfferSent || null,
    onlineChatLog: Array.isArray(options.onlineChatLog) ? options.onlineChatLog : [],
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
  document.querySelector('#onlineFriendLobbyPanel')?.classList.toggle('is-hidden', state.mode !== 'online');
  document.querySelectorAll('.ai-side-button').forEach((button) => {
    button.classList.toggle('active', button.dataset.aiColor === state.playerColor);
  });
  queueOverlay?.classList.add('is-hidden');
  renderMatchmaking();
  renderOnlineFeatures();
}

function renderMatchmaking() {
  const showPublicModal = Boolean(state.queued && state.publicQueueSearching);
  matchmakingModal.classList.toggle('is-hidden', !showPublicModal);
  if (!showPublicModal) return;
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
  promotionCelebration?.classList.add('is-hidden');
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
    const hideLiveEval = state.mode === 'online';

    applyPieceSideTheme(topAvatar, topColor);
    applyPieceSideTheme(bottomAvatar, bottomColor);
    applyPieceSideTheme(topPill, topColor);
    applyPieceSideTheme(bottomPill, bottomColor);

    if (topPill) {
      topPill.classList.toggle('is-hidden', hideLiveEval);
      topPill.textContent = topColor === 'black' ? stats.blackLong : stats.whiteLong;
    }
    if (bottomPill) {
      bottomPill.classList.toggle('is-hidden', hideLiveEval);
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
  const topName = online
    ? state.onlineMatched
      ? state.onlineOpponentName || 'Online opponent'
      : 'Knightfall arena'
    : computer
      ? 'Knightfall AI'
      : 'Local opponent';
  document.querySelector('#topPlayerName').textContent = topName;
  document.querySelector('#topPlayerMeta').textContent = online
    ? `${capitalize(topColor)} · ${state.connectionStatus === 'reconnecting' ? 'reconnecting…' : 'connected'}`
    : computer ? `${capitalize(topColor)} · ${getDifficulty(state.aiDifficulty).name} (~${getDifficulty(state.aiDifficulty).elo} Elo)` : `${capitalize(topColor)} · Pass the board`;
  document.querySelector('#bottomPlayerMeta').textContent = `${capitalize(bottomColor)} · ${state.turn === bottomColor ? 'your move' : 'waiting'}`;
  if (online && !state.onlineMatched) {
    document.querySelector('#topPlayerMeta').textContent = state.queued
      ? state.connectionStatus === 'connecting'
        ? 'Secure connection starting'
        : 'Finding an opponent'
      : 'Select matchmaking option above';
  }
  const topClockEl = document.querySelector('#topClock');
  const bottomClockEl = document.querySelector('#bottomClock');
  topClockEl.textContent = formatClock(state.clocks[topColor]);
  bottomClockEl.textContent = formatClock(state.clocks[bottomColor]);
  topClockEl.classList.toggle('active-clock', state.turn === topColor && !state.gameOver);
  bottomClockEl.classList.toggle('active-clock', state.turn === bottomColor && !state.gameOver);
  topClockEl.classList.toggle('low-time-clock', isLowTimeForControl(state.clocks[topColor], state.timeControl));
  bottomClockEl.classList.toggle('low-time-clock', isLowTimeForControl(state.clocks[bottomColor], state.timeControl));

  let status = state.gameOver ? state.result : `${capitalize(state.turn)} to move`;
  if (!state.gameOver && online && !state.onlineMatched && !state.queued) status = 'Choose Find Public Match or Friend Room above';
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
    if (online) {
      liveSyntaxMain.textContent = lastMove
        ? `SAN: ${lastMove.notation} · UCI: ${lastMove.uci || '—'}`
        : 'Opening position · 0 moves played';
    } else {
      liveSyntaxMain.textContent = lastMove
        ? `SAN: ${lastMove.notation} · UCI: ${lastMove.uci || '—'} · Eval: ${lastMove.evalText || '0.00'}`
        : 'Opening position · 0 moves played';
    }
  }

  // Update live Play Arena Dual-Side Evaluation Bar (Black stat on Black's side, White stat on White's side)
  updateDualEvalBarUI('play', lastMove?.evalText || '0.00', state.flipped, state.board);

  // Ensure both player avatars show the custom profile picture (for user) or default pawn avatar (for no profile / Local / AI / Online opponent)
  updatePlayArenaAvatars();

  // Update live Play Arena Captured Pieces Trays on both sides
  renderCapturedTrays('play', topColor, bottomColor, state.history, state.board);

  moveListElement.innerHTML = state.history
    .map((entry) => {
      const titleAttr = online && !state.gameOver ? '' : ` title="${escapeHtml(entry.note)}"`;
      return `<li${titleAttr}><span>${escapeHtml(entry.notation)}</span><small>${escapeHtml(entry.uci || '')}</small></li>`;
    })
    .join('');
  const material = materialBalance(state.board);
  const materialText = material === 0 ? 'Even' : `${material > 0 ? 'White' : 'Black'} +${Math.abs(material).toFixed(1).replace('.0', '')}`;
  document.querySelector('#materialValue').textContent = materialText;
  document.querySelector('#balanceFill').style.width = `${Math.min(92, Math.max(8, 50 + material * 4))}%`;
  document.querySelector('#positionNote').textContent = positionNote();

  const openReplayBtn = document.querySelector('#openReplayButton');
  if (openReplayBtn) {
    openReplayBtn.classList.toggle('is-hidden', Boolean(online && !state.gameOver));
  }

  const coach = document.querySelector('#liveReviewCoach');
  if (coach) {
    if (online) {
      coach.className = 'live-review-coach is-hidden';
    } else {
      coach.className = `live-review-coach${lastMove ? ` ${lastMove.quality}` : ''}`;
      coach.innerHTML = lastMove
        ? `<span>Move ${state.history.length} · ${capitalize(lastMove.color)} · UCI ${escapeHtml(lastMove.uci || '')} · Eval ${escapeHtml(lastMove.evalText || '…')}</span><strong>${escapeHtml(lastMove.label)}: ${escapeHtml(lastMove.notation)}</strong><p>${escapeHtml(lastMove.note)}</p>`
        : '<span>Move coach</span><strong>Your game story starts here.</strong><p>Every move gets algebraic syntax, UCI coordinates, and a live Stockfish evaluation.</p>';
    }
  }
}

/* ============================================================================
   6-TYPE MOVE CLASSIFICATION, ECO OPENING BOOK & PLAYER COMPARISON ENGINE
   ============================================================================ */
const MOVE_TYPES_6 = ['brilliant', 'great', 'best', 'mistake', 'miss', 'blunder'];

const MOVE_CLASS_META = {
  brilliant: { label: 'Brilliant', symbol: '!!', accuracyWeight: 100 },
  great:     { label: 'Great',     symbol: '!',  accuracyWeight: 96 },
  best:      { label: 'Best',      symbol: '★',  accuracyWeight: 91 },
  mistake:   { label: 'Mistake',   symbol: '?',  accuracyWeight: 52 },
  miss:      { label: 'Miss',      symbol: '✕',  accuracyWeight: 42 },
  blunder:   { label: 'Blunder',   symbol: '??', accuracyWeight: 14 },
  analyzing: { label: 'Analysing', symbol: '…',  accuracyWeight: 85 },
};

function normalizeMoveQuality(rawQuality) {
  const q = String(rawQuality || '').toLowerCase();
  if (q === 'brilliant') return 'brilliant';
  if (q === 'great' || q === 'excellent') return 'great';
  if (q === 'best' || q === 'good' || q === 'book') return 'best';
  if (q === 'mistake' || q === 'inaccuracy') return 'mistake';
  if (q === 'miss' || q === 'missed') return 'miss';
  if (q === 'blunder') return 'blunder';
  if (q === 'analyzing') return 'analyzing';
  return 'best';
}

const CHESS_OPENING_BOOK = [
  // Deepest lines first for longest-prefix matching
  { uci: 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6', name: 'Sicilian Defense: Najdorf Variation', plan: 'Control d5 and prepare a sharp queenside minority attack while guarding e5.' },
  { uci: 'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 g7g6', name: 'Sicilian Defense: Dragon Variation', plan: 'Fianchetto the dark-squared bishop on g7 and generate counterplay down the c-file.' },
  { uci: 'e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g8f6 b1c3', name: 'Sicilian Defense: Classical Variation', plan: 'Fight for the central d4/e5 squares and complete kingside development cleanly.' },
  { uci: 'e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 f1a4 g8f6 e1g1', name: 'Ruy Lopez: Morphy Defense', plan: 'Build pressure on e5 with Re1 and c3–d4 while keeping the light-squared bishop active.' },
  { uci: 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6', name: 'Italian Game: Giuoco Piano Main Line', plan: 'Contest the center with d4 and coordinate pieces toward the f7/f2 points.' },
  { uci: 'd2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6', name: "King's Indian Defense: Classical", plan: 'White builds a broad pawn center while Black prepares the classic e5 or c5 counterstrike.' },
  { uci: 'd2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5', name: "Queen's Gambit Declined: Orthodox", plan: 'Pressure the d5 center point and fight over the e4 break and c-file.' },
  { uci: 'd2d4 g8f6 c2c4 e7e6 b1c3 f8b4', name: 'Nimzo-Indian Defense', plan: 'Control e4 with piece pressure rather than pawns and create an asymmetric structure.' },
  { uci: 'd2d4 g8f6 c2c4 e7e6 g1f3 b7b6', name: "Queen's Indian Defense", plan: 'Fianchetto on b7 to contest the long a8–h1 diagonal and restrain e4.' },
  { uci: 'd2d4 g8f6 c2c4 g7g6 b1c3 d7d5', name: 'Grünfeld Defense', plan: 'Allow White a strong pawn center only to undermine it immediately with c5 and Bg7.' },
  { uci: 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5', name: 'Italian Game: Giuoco Piano', plan: 'Castle early, support d4 with c3, and keep harmonious piece development.' },
  { uci: 'e2e4 e7e5 g1f3 b8c6 f1c4 g8f6', name: 'Italian Game: Two Knights Defense', plan: 'Sharp tactical struggle over f7 and e4; prioritize rapid piece activity.' },
  { uci: 'e2e4 e7e5 g1f3 b8c6 f1b5 a7a6', name: 'Ruy Lopez: Morphy Defense', plan: 'Maintain tension on the a4–e8 diagonal and prepare central expansion.' },
  { uci: 'e2e4 e7e5 g1f3 b8c6 f1b5 g8f6', name: 'Ruy Lopez: Berlin Defense', plan: 'Solid central fight; guard e4/e5 and transition cleanly into an active middlegame.' },
  { uci: 'e2e4 e7e5 g1f3 b8c6 b1c3 g8f6', name: 'Four Knights Game', plan: 'Symmetrical development — look for an early d4 or Bb5 break to seize initiative.' },
  { uci: 'e2e4 c7c5 g1f3 d7d6 d2d4', name: 'Sicilian Defense: Open Sicilian', plan: 'Trade c-pawn for d-pawn to open lines for dynamic piece play.' },
  { uci: 'e2e4 c7c5 g1f3 b8c6 d2d4', name: 'Sicilian Defense: Open Classical', plan: 'Centralize knights and contest the open d-file and c-file.' },
  { uci: 'e2e4 e7e6 d2d4 d7d5 b1c3', name: 'French Defense: Classical / Winawer', plan: 'White seeks kingside space while Black counterattacks the d4 base with c5.' },
  { uci: 'e2e4 e7e6 d2d4 d7d5 e4e5', name: 'French Defense: Advance Variation', plan: 'Attack and defend the locked d4–e5 pawn chain; timely c5 and f6 breaks are decisive.' },
  { uci: 'e2e4 e7e6 d2d4 d7d5 e4d5', name: 'French Defense: Exchange Variation', plan: 'Open e-file symmetry — activate bishops quickly and fight for the open file.' },
  { uci: 'e2e4 c7c6 d2d4 d7d5 b1c3', name: 'Caro-Kann Defense: Classical', plan: 'Solid structure for Black; develop the light-squared bishop before closing e6.' },
  { uci: 'e2e4 c7c6 d2d4 d7d5 e4e5', name: 'Caro-Kann Defense: Advance Variation', plan: 'Claim space with e5 while Black develops Bf5 and undermines d4 with c5.' },
  { uci: 'e2e4 e7e5 g1f3 b8c6 f1b5', name: 'Ruy Lopez (Spanish Opening)', plan: 'Pressurize the defender of e5 and fight for lasting central space.' },
  { uci: 'e2e4 e7e5 g1f3 b8c6 f1c4', name: 'Italian Game', plan: 'Target the vulnerable f7 square and build a rapid central pawn presence.' },
  { uci: 'e2e4 e7e5 g1f3 b8c6 d2d4', name: 'Scotch Game', plan: 'Open the center immediately to give pieces free diagonals and early initiative.' },
  { uci: 'd2d4 d7d5 g1f3 b8c6', name: "Queen's Pawn Opening: Zukertort, Chigorin Variation", plan: 'Challenge d4 dynamically with active piece play; prepare c4 or e4 to claim the center.' },
  { uci: 'd2d4 d7d5 c2c4 e7e6', name: "Queen's Gambit Declined", plan: 'Solid central pawn tension; develop minor pieces cleanly and contest c4/d5.' },
  { uci: 'd2d4 d7d5 c2c4 d5c4', name: "Queen's Gambit Accepted", plan: 'White regains the c4 pawn with central control while Black targets d4 with c5.' },
  { uci: 'd2d4 d7d5 c2c4 c7c6', name: 'Slav Defense', plan: 'Fortify d5 with c6 while keeping the c8-bishop free to develop to f5 or g4.' },
  { uci: 'd2d4 d7d5 c1f4 g8f6', name: 'London System', plan: 'Build a resilient pyramid (d4–e3–c3) and place the bishop actively on f4.' },
  { uci: 'd2d4 d7d5 g1f3 g8f6', name: "Queen's Pawn Opening: Zukertort Variation", plan: 'Flexible development allowing c4, Bf4, or e3 setups depending on opponent replies.' },
  { uci: 'e2e4 e7e5 g1f3 g8f6', name: "Petrov's Defense", plan: 'Counterattack e4 immediately; maintain exact tactical awareness in the open center.' },
  { uci: 'e2e4 e7e5 g1f3 d7d6', name: 'Philidor Defense', plan: 'Solid e5 stronghold — White grabs space with d4 while Black aims for solid counterplay.' },
  { uci: 'e2e4 d7d5 e4d5 d8d5', name: 'Scandinavian Defense: Main Line', plan: 'Gain tempo on the early queen with Nc3 while Black builds a solid c6–e6 fortress.' },
  { uci: 'e2e4 e7e6 d2d4 d7d5', name: 'French Defense', plan: 'Fight over the e5 and d4 central squares with well-timed pawn breaks.' },
  { uci: 'e2e4 c7c6 d2d4 d7d5', name: 'Caro-Kann Defense', plan: 'Sturdy pawn structure — challenge White’s center patiently without weakening the king.' },
  { uci: 'e2e4 d7d6 d2d4 g8f6', name: 'Pirc Defense', plan: 'Hypermodern counterattack — let White build a center, then strike it with c5 or e5.' },
  { uci: 'd2d4 d7d5 c2c4', name: "Queen's Gambit", plan: 'Offer the flank c-pawn to deflect Black’s d5 pawn and dominate the center.' },
  { uci: 'd2d4 d7d5 c1f4', name: 'London System', plan: 'Develop the dark-squared bishop outside the pawn chain before playing e3.' },
  { uci: 'd2d4 d7d5 g1f3', name: "Queen's Pawn Opening: Zukertort Variation", plan: 'Control e5 and keep pawn breaks flexible before committing the c-pawn.' },
  { uci: 'd2d4 g8f6 c1f4', name: 'London System: Indian Setup', plan: 'Solid dark-square control with Bf4, e3, and Nf3.' },
  { uci: 'd2d4 g8f6 c2c4', name: 'Indian Defense', plan: 'White seizes central space while Black prepares flexible piece counterplay.' },
  { uci: 'e2e4 c7c5 b1c3', name: 'Sicilian Defense: Closed', plan: 'Steer away from sharp d4 lines in favor of a kingside f4/g3 fianchetto buildup.' },
  { uci: 'e2e4 c7c5 c2c3', name: 'Sicilian Defense: Alapin Variation', plan: 'Prepare a strong d4 push backed by a pawn to build a broad central presence.' },
  { uci: 'e2e4 c7c5 g1f3', name: 'Sicilian Defense: Open Setup', plan: 'Develop quickly toward d4 to challenge Black’s asymmetrical c5 counter.' },
  { uci: 'e2e4 e7e5 f2f4', name: "King's Gambit", plan: 'Sacrifice the f-pawn to rip open the f-file and launch a rapid kingside assault.' },
  { uci: 'e2e4 e7e5 b1c3', name: 'Vienna Game', plan: 'Reinforce e4 flexibly and prepare a sharp f4 break or Bc4 development.' },
  { uci: 'e2e4 e7e5 f1c4', name: "Bishop's Opening", plan: 'Target f7 immediately while keeping f2–f4 options open.' },
  { uci: 'e2e4 e7e5 g1f3', name: "King's Knight Opening", plan: 'Develop with tempo against e5 and prepare rapid kingside castling.' },
  { uci: 'c2c4 e7e5', name: 'English Opening: Reversed Sicilian', plan: 'Control d5 from the flank and play a Sicilian-style setup with an extra tempo.' },
  { uci: 'c2c4 c7c5', name: 'English Opening: Symmetrical Variation', plan: 'Fight for the d5/d4 outposts with fianchettoed bishops and central knight maneuvers.' },
  { uci: 'c2c4 g8f6', name: 'English Opening: Anglo-Indian', plan: 'Flexible flank control over d5 that can transpose into Queen’s Gambit or Réti lines.' },
  { uci: 'g1f3 d7d5', name: 'Réti Opening', plan: 'Hypermodern flank control — pressure d5 with c4 and a kingside fianchetto.' },
  { uci: 'g1f3 g8f6', name: 'Zukertort Opening', plan: 'Keep central pawn structure flexible while completing kingside development.' },
  { uci: 'e2e4 e7e5', name: "King's Pawn Game", plan: 'Classical open center — develop minor pieces rapidly and castle early.' },
  { uci: 'e2e4 c7c5', name: 'Sicilian Defense', plan: 'Imbalanced battle for d4 and the half-open c-file.' },
  { uci: 'e2e4 e7e6', name: 'French Defense', plan: 'Solid d5 counterstrike against White’s e4 center.' },
  { uci: 'e2e4 c7c6', name: 'Caro-Kann Defense', plan: 'Prepare d5 with c6 to maintain a rock-solid central structure.' },
  { uci: 'e2e4 d7d5', name: 'Scandinavian Defense', plan: 'Challenge e4 on move one and open the d-file immediately.' },
  { uci: 'e2e4 d7d6', name: 'Pirc Defense', plan: 'Flexible fianchetto setup preparing to strike the white center later.' },
  { uci: 'e2e4 g8f6', name: "Alekhine's Defense", plan: 'Provoke White’s center pawns forward in order to undermine them later.' },
  { uci: 'e2e4 g7g6', name: 'Modern Defense', plan: 'Hypermodern fianchetto fighting for the long dark-square diagonal.' },
  { uci: 'e2e4 b7b6', name: "Owen's Defense", plan: 'Fianchetto on b7 to pressure the e4 pawn from afar.' },
  { uci: 'd2d4 d7d5', name: "Queen's Pawn Game", plan: 'Classical closed center — support central breaks with c4, Nf3, or Bf4.' },
  { uci: 'd2d4 g8f6', name: 'Indian Defense', plan: 'Prevent immediate e4 and keep piece development nimble.' },
  { uci: 'e2e4', name: "King's Pawn Opening", plan: 'Claim central space and open diagonals for the queen and king’s bishop.' },
  { uci: 'd2d4', name: "Queen's Pawn Opening", plan: 'Establish a protected central pawn anchor and fight for c4/e4.' },
  { uci: 'c2c4', name: 'English Opening', plan: 'Control d5 from the c-file and steer into strategic positional territory.' },
  { uci: 'g1f3', name: 'Réti / Zukertort Opening', plan: 'Develop the kingside knight first to control e5 and d4 without committing pawns.' },
  { uci: 'f2f4', name: "Bird's Opening", plan: 'Clamp down on the e5 square and prepare a kingside fianchetto or attack.' },
  { uci: 'b2b3', name: 'Nimzo-Larsen Attack', plan: 'Fianchetto on b2 to contest e5 and the long a1–h8 diagonal.' },
  { uci: 'g2g3', name: "King's Fianchetto Opening", plan: 'Fianchetto the bishop on g2 to exert long-range central pressure.' },
];

function detectChessOpening(history) {
  if (!history || !history.length) return null;
  const uciSeq = history.slice(0, 14).map((m) => String(m.uci || '').toLowerCase());
  const joined = uciSeq.join(' ');
  let matched = null;
  let matchedPlies = 0;

  for (const entry of CHESS_OPENING_BOOK) {
    const tokens = entry.uci.split(' ');
    if (tokens.length <= uciSeq.length && (joined === entry.uci || joined.startsWith(`${entry.uci} `))) {
      if (tokens.length > matchedPlies) {
        matched = entry;
        matchedPlies = tokens.length;
      }
    }
  }

  if (!matched) {
    matched = {
      name: 'Unorthodox Opening',
      plan: 'Focus on classical fundamentals: claim the center, develop minor pieces, and castle your king safely.',
    };
    matchedPlies = Math.min(2, history.length);
  }

  // Count consecutive accurate opening plies (book + strong early play up to ply 16)
  let cleanPlies = 0;
  const cap = Math.min(history.length, 16);
  for (let i = 0; i < cap; i++) {
    const q = normalizeMoveQuality(history[i].quality);
    if (['brilliant', 'great', 'best', 'analyzing'].includes(q) || i < matchedPlies) {
      cleanPlies += 1;
    } else {
      break;
    }
  }
  const bestLineMoves = Math.max(1, Math.round(Math.max(matchedPlies, cleanPlies) / 2));
  return {
    name: matched.name,
    plan: matched.plan,
    matchedPlies,
    bestLineMoves,
  };
}

function resolveComparisonPlayers(activeData) {
  const userShort = currentUser?.displayName
    ? currentUser.displayName.split(' ')[0]
    : (currentUser?.email ? currentUser.email.split('@')[0] : 'You');

  if (activeData?.record) {
    const rec = activeData.record;
    const isUserWhite = rec.playerColor !== 'black';
    return {
      whiteName: isUserWhite ? userShort : (rec.opponentName || 'Opponent'),
      blackName: isUserWhite ? (rec.opponentName || 'Opponent') : userShort,
      baseElo: parseInt(String(rec.opponentElo || '').replace(/[^\d]/g, ''), 10) || 1200,
    };
  }
  if (state?.mode === 'computer') {
    const diff = getDifficulty(state.aiDifficulty);
    const isUserWhite = state.aiColor !== 'black';
    return {
      whiteName: isUserWhite ? userShort : diff.name,
      blackName: isUserWhite ? diff.name : userShort,
      baseElo: Number(diff.elo) || 1200,
    };
  }
  if (state?.mode === 'online') {
    const isUserWhite = state.onlineColor !== 'black';
    const opp = state.onlineOpponentName || 'Opponent';
    return {
      whiteName: isUserWhite ? userShort : opp,
      blackName: isUserWhite ? opp : userShort,
      baseElo: 1300,
    };
  }
  return { whiteName: 'White', blackName: 'Black', baseElo: 1200 };
}

function computeSideAccuracy(moves) {
  if (!moves.length) return null;
  const total = moves.reduce((sum, m) => {
    const q = normalizeMoveQuality(m.quality);
    const base = MOVE_CLASS_META[q]?.accuracyWeight ?? 85;
    // Slight smooth refinement using centipawnLoss when present for natural decimal accuracy
    if (typeof m.centipawnLoss === 'number' && Number.isFinite(m.centipawnLoss)) {
      const cpAcc = Math.max(8, Math.min(100, 100 - m.centipawnLoss * 0.28));
      return sum + (base * 0.6 + cpAcc * 0.4);
    }
    return sum + base;
  }, 0);
  return Math.max(5, Math.min(99.9, total / moves.length));
}

function estimateGameRating(accuracy, moves, baseElo = 1200) {
  if (accuracy === null || !moves.length) return '—';
  const blunders = moves.filter((m) => normalizeMoveQuality(m.quality) === 'blunder').length;
  const brilliants = moves.filter((m) => normalizeMoveQuality(m.quality) === 'brilliant').length;
  const greats = moves.filter((m) => normalizeMoveQuality(m.quality) === 'great').length;
  const raw = 450 + (accuracy * 13.5) + ((baseElo - 1200) * 0.25) + (brilliants * 90) + (greats * 35) - (blunders * 85);
  const clamped = Math.max(400, Math.min(2650, raw));
  return String(Math.round(clamped / 50) * 50);
}

function computePhaseGrade(moves) {
  if (!moves.length) return null;
  const acc = computeSideAccuracy(moves);
  const blunders = moves.filter((m) => normalizeMoveQuality(m.quality) === 'blunder').length;
  const misses = moves.filter((m) => normalizeMoveQuality(m.quality) === 'miss').length;
  const brilliants = moves.filter((m) => normalizeMoveQuality(m.quality) === 'brilliant').length;
  const greats = moves.filter((m) => normalizeMoveQuality(m.quality) === 'great').length;

  if (brilliants > 0 && blunders === 0 && acc >= 88) {
    return { symbol: '!!', cls: 'phase-brilliant', title: `Brilliant phase (${acc.toFixed(1)}% accuracy)` };
  }
  if (blunders >= 2 || acc < 52) {
    return { symbol: '??', cls: 'phase-blunder', title: `Rough phase (${acc.toFixed(1)}% accuracy)` };
  }
  if (misses >= 1 && acc < 72) {
    return { symbol: '✕', cls: 'phase-miss', title: `Missed chances (${acc.toFixed(1)}% accuracy)` };
  }
  if (blunders === 1 || acc < 70) {
    return { symbol: '?', cls: 'phase-mistake', title: `Inaccurate phase (${acc.toFixed(1)}% accuracy)` };
  }
  if (acc >= 90 || (greats > 0 && acc >= 84)) {
    return { symbol: '!', cls: 'phase-great', title: `Great phase (${acc.toFixed(1)}% accuracy)` };
  }
  if (acc >= 80) {
    return { symbol: '★', cls: 'phase-best', title: `Strong phase (${acc.toFixed(1)}% accuracy)` };
  }
  return { symbol: '✓', cls: 'phase-solid', title: `Solid phase (${acc.toFixed(1)}% accuracy)` };
}

function renderPhaseCell(selector, grade) {
  const el = document.querySelector(selector);
  if (!el) return;
  if (!grade) {
    el.innerHTML = '<span class="phase-empty">—</span>';
    return;
  }
  el.innerHTML = `<span class="phase-grade-badge ${grade.cls}" title="${escapeHtml(grade.title)}">${escapeHtml(grade.symbol)}</span>`;
}

function setReviewQualityFilter(quality) {
  const normalized = quality === 'all' ? 'all' : normalizeMoveQuality(quality);
  activeReviewQualityFilter = normalized;
  document.querySelectorAll('#moveTypeFilterBar [data-quality-filter]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.qualityFilter === activeReviewQualityFilter);
  });
  document.querySelectorAll('#comparisonMovesList [data-compare-quality]').forEach((row) => {
    row.classList.toggle('active-filter', row.dataset.compareQuality === activeReviewQualityFilter);
  });
  renderReview();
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

  // Keep filter pill and comparison row highlight synced
  document.querySelectorAll('#moveTypeFilterBar [data-quality-filter]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.qualityFilter === activeReviewQualityFilter);
  });
  document.querySelectorAll('#comparisonMovesList [data-compare-quality]').forEach((row) => {
    row.classList.toggle('active-filter', row.dataset.compareQuality === activeReviewQualityFilter);
  });

  empty.classList.toggle('is-hidden', hasMoves);
  const emptyParagraph = empty?.querySelector('p');
  if (emptyParagraph) {
    emptyParagraph.textContent = activeData.onlineMatchLocked
      ? 'Live analysis is disabled during an online match. Once your online game finishes, open this tab to inspect the full move-by-move Stockfish evaluation, or select a completed match above.'
      : 'Make a few moves in the Play Arena or select a saved match from your history to inspect its full move syntax and Stockfish evaluations.';
  }

  // Filter moves by selected classification (All or one of the 6 move types)
  const indexedMoves = history.map((entry, index) => ({ entry, index }));
  const visibleMoves = activeReviewQualityFilter === 'all'
    ? indexedMoves
    : indexedMoves.filter(({ entry }) => normalizeMoveQuality(entry.quality) === activeReviewQualityFilter);

  if (!hasMoves) {
    list.innerHTML = '';
  } else if (!visibleMoves.length) {
    const filterLabel = MOVE_CLASS_META[activeReviewQualityFilter]?.label || capitalize(activeReviewQualityFilter);
    list.innerHTML = `<div class="review-filter-empty">No <strong>${escapeHtml(filterLabel)}</strong> moves detected in this match. <button type="button" class="review-filter-reset" data-quality-filter="all">Show all moves</button></div>`;
  } else {
    list.innerHTML = visibleMoves.map(({ entry, index }) => {
      const plyNumber = index + 1;
      const moveNumber = Math.floor(index / 2) + 1;
      const prefix = entry.color === 'white' ? `${moveNumber}.` : `${moveNumber}...`;
      const isSelected = state?.replayIndex === plyNumber;
      const q = normalizeMoveQuality(entry.quality);
      const meta = MOVE_CLASS_META[q] || MOVE_CLASS_META.best;
      const showBestSub = entry.bestMoveSan && entry.bestMoveUci && entry.uci && entry.bestMoveUci !== entry.uci && q !== 'best' && q !== 'brilliant';
      const bestLine = showBestSub
        ? `<span class="best-move-note">Stockfish best: <strong>${escapeHtml(entry.bestMoveSan)}</strong> (UCI: ${escapeHtml(entry.bestMoveUci)})</span>`
        : entry.bestMoveUci && entry.bestMoveUci === entry.uci
          ? `<span class="best-move-note">Matched Stockfish #1 engine choice (${escapeHtml(entry.uci)})</span>`
          : '';
      const tacticalChips = (entry.tacticalEvents?.items || []).map((ev) => (
        `<span class="tactical-log-tag tactical-tag-${escapeHtml(ev.type.toLowerCase())}">${escapeHtml(ev.shortTag || ev.label)}</span>`
      )).join('');
      return `<article class="review-item quality-row-${q}${isSelected ? ' active-ply' : ''}" data-review-ply="${plyNumber}">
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
        <span class="quality-pill quality-${q}"><span class="quality-pill-sym" aria-hidden="true">${escapeHtml(meta.symbol)}</span>${escapeHtml(meta.label)}</span>
      </article>`;
    }).join('');
  }

  const pendingAnalysis = history.some((entry) => entry.quality === 'analyzing');
  reviewState.textContent = activeData.onlineMatchLocked
    ? 'Unlocks after online match'
    : stockfish.status === 'unavailable'
      ? 'Quick analysis mode'
      : pendingAnalysis ? 'Stockfish 18 analysing…' : 'Stockfish 18 verified';
  title.textContent = activeData.title;

  renderOpeningStrategyCard(history, activeData);
  computeAndRenderAccuracyStats(history, activeData);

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

function renderOpeningStrategyCard(history, activeData) {
  const headline = document.querySelector('#openingStrategyHeadline');
  const sub = document.querySelector('#openingStrategySub');
  if (!headline || !sub) return;

  if (activeData?.onlineMatchLocked) {
    headline.textContent = 'Opening & strategy insights unlock after your online match finishes.';
    sub.textContent = 'Select a saved match above or finish your current game to review your opening book line.';
    return;
  }

  if (!history || !history.length) {
    headline.textContent = 'Play or load a match to detect the opening line and strategic plan.';
    sub.textContent = 'Recognizes 60+ classic chess openings and tracks how many moves you stayed in the best line.';
    return;
  }

  const opening = detectChessOpening(history);
  const moveWord = opening.bestLineMoves === 1 ? 'move' : 'moves';
  headline.innerHTML = `You followed ${escapeHtml(opening.name)} best line for <strong>${opening.bestLineMoves} ${moveWord}</strong>!`;
  sub.textContent = opening.plan;
}

function computeAndRenderAccuracyStats(history, activeData = null) {
  const players = resolveComparisonPlayers(activeData);
  const whiteNameEl = document.querySelector('#compWhiteName');
  const blackNameEl = document.querySelector('#compBlackName');
  if (whiteNameEl) whiteNameEl.textContent = players.whiteName;
  if (blackNameEl) blackNameEl.textContent = players.blackName;

  const whiteMoves = history.filter((m) => m.color === 'white');
  const blackMoves = history.filter((m) => m.color === 'black');

  const whiteAcc = computeSideAccuracy(whiteMoves);
  const blackAcc = computeSideAccuracy(blackMoves);

  const whiteAccEl = document.querySelector('#whiteAccuracyValue');
  const blackAccEl = document.querySelector('#blackAccuracyValue');
  if (whiteAccEl) whiteAccEl.textContent = whiteAcc !== null ? whiteAcc.toFixed(1) : '—';
  if (blackAccEl) blackAccEl.textContent = blackAcc !== null ? blackAcc.toFixed(1) : '—';

  const countBySide = (moves) => {
    const counts = { brilliant: 0, great: 0, best: 0, mistake: 0, miss: 0, blunder: 0 };
    moves.forEach((m) => {
      const q = normalizeMoveQuality(m.quality);
      if (q in counts) counts[q] += 1;
    });
    return counts;
  };

  const wCounts = countBySide(whiteMoves);
  const bCounts = countBySide(blackMoves);

  const countBindings = [
    ['brilliant', '#compWhiteBrilliant', '#compBlackBrilliant'],
    ['great',     '#compWhiteGreat',     '#compBlackGreat'],
    ['best',      '#compWhiteBest',      '#compBlackBest'],
    ['mistake',   '#compWhiteMistake',   '#compBlackMistake'],
    ['miss',      '#compWhiteMiss',      '#compBlackMiss'],
    ['blunder',   '#compWhiteBlunder',   '#compBlackBlunder'],
  ];

  countBindings.forEach(([key, wSel, bSel]) => {
    const wEl = document.querySelector(wSel);
    const bEl = document.querySelector(bSel);
    if (wEl) {
      wEl.textContent = String(wCounts[key]);
      wEl.classList.toggle('count-zero', wCounts[key] === 0);
    }
    if (bEl) {
      bEl.textContent = String(bCounts[key]);
      bEl.classList.toggle('count-zero', bCounts[key] === 0);
    }
  });

  // Game Rating row
  const wRatingEl = document.querySelector('#compWhiteRating');
  const bRatingEl = document.querySelector('#compBlackRating');
  if (wRatingEl) wRatingEl.textContent = estimateGameRating(whiteAcc, whiteMoves, players.baseElo);
  if (bRatingEl) bRatingEl.textContent = estimateGameRating(blackAcc, blackMoves, players.baseElo);

  // Phase Breakdown (Opening: plies 1-16, Middlegame: plies 17-48, Endgame: plies 49+)
  const splitPhases = (color) => {
    const opening = [];
    const middlegame = [];
    const endgame = [];
    history.forEach((entry, idx) => {
      if (entry.color !== color) return;
      const ply = idx + 1;
      if (ply <= 16) opening.push(entry);
      else if (ply <= 48) middlegame.push(entry);
      else endgame.push(entry);
    });
    return {
      opening: computePhaseGrade(opening),
      middlegame: computePhaseGrade(middlegame),
      endgame: computePhaseGrade(endgame),
    };
  };

  const wPhases = splitPhases('white');
  const bPhases = splitPhases('black');
  renderPhaseCell('#compWhiteOpening', wPhases.opening);
  renderPhaseCell('#compBlackOpening', bPhases.opening);
  renderPhaseCell('#compWhiteMiddlegame', wPhases.middlegame);
  renderPhaseCell('#compBlackMiddlegame', bPhases.middlegame);
  renderPhaseCell('#compWhiteEndgame', wPhases.endgame);
  renderPhaseCell('#compBlackEndgame', bPhases.endgame);
}

function openReplay() {
  if (state?.mode === 'online' && !state?.gameOver) {
    showToast('Analysis unlocks in the Analysis Studio tab after your online match ends.');
    return;
  }
  activeAnalysisMatchId = 'current';
  loadedHistoricalSession = null;
  activeReviewQualityFilter = 'all';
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
  const entryQ = entry ? normalizeMoveQuality(entry.quality) : null;
  const entryMeta = entryQ ? (MOVE_CLASS_META[entryQ] || MOVE_CLASS_META.best) : null;
  replayMoveMeta.innerHTML = entry
    ? `<strong>Move ${safeIndex} · ${capitalize(entry.color)} · SAN: ${escapeHtml(entry.notation)} · UCI: ${escapeHtml(entry.uci || '—')} · ${escapeHtml(entryMeta.symbol)} ${escapeHtml(entryMeta.label)} (${escapeHtml(entry.evalText || '0.00')})</strong><span>${escapeHtml(entry.note)}${entry.bestMoveSan && entry.bestMoveUci !== entry.uci ? ` · Stockfish preferred: ${escapeHtml(entry.bestMoveSan)} (${escapeHtml(entry.bestMoveUci)})` : ''}</span>`
    : '<strong>Starting position (Ply 0)</strong><span>Press Play or select any move below to inspect board state, evaluation bar, and move syntax cards.</span>';

  replayMoveList.innerHTML = history.map((move, index) => {
    const mq = normalizeMoveQuality(move.quality);
    const mMeta = MOVE_CLASS_META[mq] || MOVE_CLASS_META.best;
    return `
    <li><button type="button" data-replay-index="${index + 1}" class="${safeIndex === index + 1 ? 'active' : ''}">
      <span class="replay-number">${index + 1}</span><strong>${escapeHtml(move.notation)}</strong><em class="replay-quality quality-${mq}">${escapeHtml(mMeta.symbol)} ${escapeHtml(move.evalText || mMeta.label)}</em>
    </button></li>`;
  }).join('');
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
  if (state.mode === 'online') {
    if (!state.onlineMatched) {
      showToast('Waiting for an online opponent to match.');
      return;
    }
    if (!socket || socket.readyState !== WebSocket.OPEN) {
      ensureOnlineSocketConnected();
      showToast('Reconnecting to live match server — try your move in a moment.');
      return;
    }
    if (state.turn !== state.onlineColor) {
      showToast('It is your opponent’s turn.');
      return;
    }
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
  const tacticalEvents = analyzeTacticalEvents(move, before, next.board, prevEntry, mover, notation, next.captured, next.castling, next.enPassant);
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
    if (state.winner === null) {
      playChessSound('draw');
    } else if (state.mode === 'local' || state.winner === humanColor()) {
      playChessSound('victory');
    } else {
      playChessSound('defeat');
    }
  } else if (isKingInCheck(state.board, state.turn)) {
    playChessSound('check');
  } else if (move.promotion) {
    playChessSound('promote');
  } else if (move.castle) {
    playChessSound('castle');
  } else if (next.captured || move.enPassant) {
    playChessSound('capture');
  } else {
    playChessSound('move');
  }
  const shouldAIMove = !gameEnded && !remote && state.mode === 'computer' && state.turn === otherColor(humanColor());
  state.aiThinking = shouldAIMove;
  render();
  queueStockfishReview(historyIndex, state.gameRevision);

  if (!remote && state.mode === 'online') {
    const movePayload = {
      type: 'move',
      roomId: state.onlineRoomId,
      color: state.onlineColor,
      ply: state.history.length,
      move: {
        from: squareName(move.from),
        to: squareName(move.to),
        promotion: move.promotion ? (move.promotionPiece || 'q') : null,
      },
      clocks: {
        white: Math.max(0, Math.floor(state.clocks.white)),
        black: Math.max(0, Math.floor(state.clocks.black)),
      },
    };
    sendOnlineMoveWithRetry(movePayload);
  }
  if (gameEnded) {
    const hasEndFx = Boolean(tacticalEvents?.items?.some((it) => it.type === 'CHECKMATE' || it.type === 'STALEMATE'));
    const endRevision = state.gameRevision;
    if (hasEndFx) {
      setTimeout(() => {
        if (state && state.gameRevision === endRevision && state.gameOver) showGameEndModal();
      }, 1150);
    } else {
      showGameEndModal();
    }
  }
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
   (Capture, Exchange/Trade, Check, Fork, Castling, En Passant, Promotion, Checkmate, Stalemate)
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
  const isMajorFinaleOrPromo = tacticalEvents.items.some((it) =>
    it.type === 'CHECKMATE' || it.type === 'STALEMATE' || it.type === 'PROMOTION'
  );
  tacticalFxTimer = setTimeout(() => {
    state.activeTacticalFx = null;
    renderBoardEffects();
  }, isMajorFinaleOrPromo ? 2600 : 1900);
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

function analyzeTacticalEvents(
  move,
  boardBefore,
  boardAfter,
  prevEntry,
  moverColor,
  notation,
  capturedPiece,
  castlingAfter = { K: false, Q: false, k: false, q: false },
  enPassantAfter = null,
) {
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

  // 5. Pawn Promotion (Royal Golden Ascension & Crown Burst)
  if (move.promotion) {
    const promoKind = (move.promotionPiece || 'q').toLowerCase();
    const promoChar = moverColor === 'white' ? promoKind.toUpperCase() : promoKind;
    const promoGlyph = PIECES[promoChar] || '♛';
    const promoTitle = capitalize(pieceName(promoKind) || 'Queen');
    items.push({
      type: 'PROMOTION',
      shortTag: `👑 Promote ${promoGlyph}`,
      label: `👑 PROMOTED TO ${promoTitle.toUpperCase()} ${promoGlyph}`,
      from: { ...move.from },
      square: { ...move.to },
      promotedGlyph: promoGlyph,
      badgeSquare: { ...move.to },
    });
  }

  // 6. Fork (Simultaneous attack on >= 2 high-value / King enemy targets)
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

  // 7. Checkmate vs Stalemate vs Check
  const enemyInCheck = isKingInCheck(boardAfter, enemyColor);
  const enemyLegalMoves = allLegalMovesOnBoard(boardAfter, enemyColor, castlingAfter, enPassantAfter);
  const noEnemyMoves = enemyLegalMoves.length === 0;

  if (enemyInCheck && noEnemyMoves) {
    const kingSquare = findKing(boardAfter, enemyColor);
    const checkers = findCheckingSquares(boardAfter, kingSquare, moverColor);
    const attackers = checkers.length ? checkers : [{ r: move.to.r, c: move.to.c }];
    items.push({
      type: 'CHECKMATE',
      shortTag: '👑 Checkmate#',
      label: `👑 CHECKMATE! · ${capitalize(moverColor)} Wins`,
      kingSquare,
      attackers,
      badgeSquare: kingSquare || { ...move.to },
    });
  } else if (!enemyInCheck && noEnemyMoves) {
    const enemyKingSquare = findKing(boardAfter, enemyColor);
    const moverKingSquare = findKing(boardAfter, moverColor);
    items.push({
      type: 'STALEMATE',
      shortTag: '⚖ Stalemate',
      label: '⚖ STALEMATE! · Draw',
      kingSquare: enemyKingSquare || { ...move.to },
      moverKingSquare: moverKingSquare || { ...move.to },
      badgeSquare: enemyKingSquare || { ...move.to },
    });
  } else if (enemyInCheck) {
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

    if (ev.type === 'PROMOTION') {
      const fromC = squareToBoardCoords(ev.from, flipped);
      const toC = squareToBoardCoords(ev.square, flipped);
      svgElements.push(
        `<line class="fx-ray fx-ray-promotion" x1="${fromC.svgX}" y1="${fromC.svgY}" x2="${toC.svgX}" y2="${toC.svgY}" />`,
      );
      domElements.push(
        `<div class="tactical-shockwave shockwave-promotion-outer" style="left:${toC.xPct}%;top:${toC.yPct}%;"></div>`,
        `<div class="tactical-shockwave shockwave-promotion-inner" style="left:${toC.xPct}%;top:${toC.yPct}%;"></div>`,
        `<div class="tactical-ghost-piece promotion-ghost" style="left:${toC.xPct}%;top:${toC.yPct}%;">${escapeHtml(ev.promotedGlyph)}</div>`,
      );
      placeBadge(ev.badgeSquare, 'badge-promotion', ev.label);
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

    if (ev.type === 'CHECKMATE') {
      if (ev.kingSquare) {
        const kingC = squareToBoardCoords(ev.kingSquare, flipped);
        const mateMarkerId = `${layerElement.id || 'fx'}-mateArrowHead`;
        domElements.push(
          `<div class="tactical-shockwave shockwave-checkmate-outer" style="left:${kingC.xPct}%;top:${kingC.yPct}%;"></div>`,
          `<div class="tactical-shockwave shockwave-checkmate-inner" style="left:${kingC.xPct}%;top:${kingC.yPct}%;"></div>`,
          `<div class="tactical-reticle reticle-checkmate" style="left:${kingC.xPct}%;top:${kingC.yPct}%;"></div>`,
          `<div class="tactical-ghost-piece checkmate-ghost" style="left:${kingC.xPct}%;top:${kingC.yPct}%;">👑</div>`,
        );
        ev.attackers.forEach((att) => {
          const attC = squareToBoardCoords(att, flipped);
          svgElements.push(
            `<line class="fx-ray fx-ray-checkmate" x1="${attC.svgX}" y1="${attC.svgY}" x2="${kingC.svgX}" y2="${kingC.svgY}" marker-end="url(#${mateMarkerId})" />`,
          );
        });
        placeBadge(ev.kingSquare, 'badge-checkmate', ev.label);
      }
    }

    if (ev.type === 'STALEMATE') {
      const kingC = squareToBoardCoords(ev.kingSquare, flipped);
      if (ev.moverKingSquare && (ev.moverKingSquare.r !== ev.kingSquare.r || ev.moverKingSquare.c !== ev.kingSquare.c)) {
        const moverKingC = squareToBoardCoords(ev.moverKingSquare, flipped);
        svgElements.push(
          `<line class="fx-ray fx-ray-stalemate" x1="${moverKingC.svgX}" y1="${moverKingC.svgY}" x2="${kingC.svgX}" y2="${kingC.svgY}" />`,
        );
        domElements.push(
          `<div class="tactical-shockwave shockwave-stalemate-ring" style="left:${moverKingC.xPct}%;top:${moverKingC.yPct}%;"></div>`,
        );
      }
      domElements.push(
        `<div class="tactical-shockwave shockwave-stalemate-outer" style="left:${kingC.xPct}%;top:${kingC.yPct}%;"></div>`,
        `<div class="tactical-shockwave shockwave-stalemate-ring" style="left:${kingC.xPct}%;top:${kingC.yPct}%;"></div>`,
        `<div class="tactical-reticle reticle-stalemate" style="left:${kingC.xPct}%;top:${kingC.yPct}%;"></div>`,
        `<div class="tactical-ghost-piece stalemate-ghost" style="left:${kingC.xPct}%;top:${kingC.yPct}%;">⚖</div>`,
      );
      placeBadge(ev.kingSquare, 'badge-stalemate', ev.label);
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
        <marker id="${pfx}-mateArrowHead" markerWidth="9" markerHeight="9" refX="6.5" refY="4.5" orient="auto">
          <path d="M 0 0.8 L 7.8 4.5 L 0 8.2 z" fill="#ffd166" />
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
  const nextState = nextPosition(board, castling, move);
  const enemyColor = otherColor(colorOf(move.piece));
  const givesCheck = isKingInCheck(nextState.board, enemyColor);
  let checkSuffix = '';
  if (givesCheck) {
    const enemyReplies = allLegalMovesOnBoard(nextState.board, enemyColor, nextState.castling, nextState.enPassant);
    checkSuffix = enemyReplies.length === 0 ? '#' : '+';
  }
  return `${label}${pawnFile}${capture}${squareName(move.to)}${promotion}${checkSuffix}`;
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

      const moveEntry = state.history[index];
      const matBefore = queued.boardBefore ? materialBalance(queued.boardBefore) * (queued.color === 'white' ? 1 : -1) : 0;
      const posAfter = state.positions[index + 1]?.board || null;
      const matAfter = posAfter ? materialBalance(posAfter) * (queued.color === 'white' ? 1 : -1) : matBefore;
      const moveMeta = {
        isCapture: Boolean(moveEntry.capturedPiece),
        isCheck: String(moveEntry.notation || '').includes('+') || String(moveEntry.notation || '').includes('#'),
        isPromotion: String(moveEntry.notation || '').includes('='),
        tacticalCount: (moveEntry.tacticalEvents?.items || []).length,
        hasTactic: (moveEntry.tacticalEvents?.items || []).length > 0,
        isSacrifice: (matBefore - matAfter) >= 1.5,
      };
      const classification = classifyEngineReview(before, after, queued.color, bestMoveSan, before.bestMoveUci, moveEntry.uci, moveMeta);
      Object.assign(moveEntry, classification, {
        bestMoveUci: before.bestMoveUci || moveEntry.uci,
        bestMoveSan: bestMoveSan || moveEntry.notation,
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
        quality: 'best',
        label: 'Best',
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

function classifyEngineReview(before, after, mover, bestMoveSan, bestMoveUci, playedUci, moveMeta = {}) {
  const beforeValue = scoreForSide(before);
  const afterValue = -scoreForSide(after);
  const centipawnLoss = Math.max(0, beforeValue - afterValue);
  const evalText = formatWhitePerspectiveEval(after, mover);
  const isTopEngineMove = Boolean(bestMoveUci && bestMoveUci === playedUci);
  const missedMate = before.type === 'mate' && before.value > 0 && !(after.type === 'mate' && after.value < 0);
  const allowedMate = after.type === 'mate' && after.value > 0;
  const deliveredMate = (after.type === 'mate' && after.value < 0) || (after.type === 'mate' && after.value === 0);
  const bestHint = bestMoveSan && bestMoveUci !== playedUci ? ` Stockfish preferred ${bestMoveSan} (${bestMoveUci}).` : '';

  // 1. Brilliant (!!)
  if (deliveredMate) {
    return { quality: 'brilliant', label: 'Brilliant', centipawnLoss: 0, evalText, note: `Forced checkmate sequence (${evalText}) — decisive finishing blow.` };
  }
  if ((centipawnLoss <= 20 && afterValue >= 120 && moveMeta.isSacrifice) || (isTopEngineMove && moveMeta.tacticalCount >= 2 && afterValue >= 180)) {
    return { quality: 'brilliant', label: 'Brilliant', centipawnLoss, evalText, note: `Brilliant tactical strike (${evalText}) — seizes a winning initiative.` };
  }

  // 2. Miss (✕) — Missed a forced mate or decisive winning opportunity
  if (missedMate) {
    return { quality: 'miss', label: 'Miss', centipawnLoss, evalText, note: `Missed a forced mate in ${Math.abs(before.value)}.${bestHint}` };
  }

  // 3. Blunder (??) — Allows forced mate
  if (allowedMate) {
    return { quality: 'blunder', label: 'Blunder', centipawnLoss, evalText, note: `Allows a forced mate in ${Math.abs(after.value)}.${bestHint}` };
  }

  // 4. Great (!) — Pivotal, sharp, or only-good move
  const isCriticalGreat =
    (centipawnLoss <= 25 && (moveMeta.hasTactic || moveMeta.isCheck || moveMeta.isPromotion)) ||
    (centipawnLoss <= 22 && beforeValue <= 60 && afterValue >= 140) ||
    (centipawnLoss <= 16 && Math.abs(beforeValue) >= 120 && Math.abs(beforeValue) <= 350 && moveMeta.isCapture);
  if (isCriticalGreat) {
    return { quality: 'great', label: 'Great', centipawnLoss, evalText, note: `Critical high-impact move (${evalText}) that sharpens or saves the position.` };
  }

  // 5. Best (★) — Top engine choice or strong accurate continuation
  if (isTopEngineMove || centipawnLoss <= 65) {
    const note = isTopEngineMove || centipawnLoss <= 15
      ? `Top engine choice (${evalText}); maintains maximum pressure.`
      : `Accurate continuation (${evalText}); within ${(centipawnLoss / 100).toFixed(2)} pawns of Stockfish’s top line.${bestHint}`;
    return { quality: 'best', label: 'Best', centipawnLoss, evalText, note };
  }

  // 6. Miss (✕) — Lets a clearly winning tactical advantage slip away without losing the game outright
  if ((beforeValue >= 220 && afterValue <= 90 && centipawnLoss >= 140) || (beforeValue >= 150 && afterValue <= 30 && centipawnLoss >= 130 && centipawnLoss <= 280)) {
    return { quality: 'miss', label: 'Miss', centipawnLoss, evalText, note: `Missed a golden chance to press a winning edge (${evalText}).${bestHint}` };
  }

  // 7. Mistake (?)
  if (centipawnLoss <= 210) {
    return { quality: 'mistake', label: 'Mistake', centipawnLoss, evalText, note: `Drops ${(centipawnLoss / 100).toFixed(2)} pawns of evaluation (${evalText}).${bestHint}` };
  }

  // 8. Blunder (??)
  return { quality: 'blunder', label: 'Blunder', centipawnLoss, evalText, note: `Serious blunder losing ${(centipawnLoss / 100).toFixed(2)} pawns (${evalText}).${bestHint}` };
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
  const weakMove = history.find((entry) => ['blunder', 'miss', 'mistake'].includes(normalizeMoveQuality(entry.quality)));
  if (weakMove) {
    const label = MOVE_CLASS_META[normalizeMoveQuality(weakMove.quality)]?.label || 'Turning point';
    return `${weakMove.notation} (${label}, UCI: ${weakMove.uci || '—'}) was the key turning point${weakMove.bestMoveSan ? ` — compare it with Stockfish’s recommended ${weakMove.bestMoveSan}` : ''}.`;
  }
  const castles = history.find((entry) => entry.notation.startsWith('O-O'));
  if (castles) return 'King safety and rook coordination were real strengths throughout this game.';
  return 'Your position stayed coherent. Use the Opening & Strategy insights and comparison panel above to review key moments.';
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
    closeConnection();
    const control = getTimeControl(playerProgress.selectedTimeControl);
    resetGame({
      mode: 'online',
      onlineColor: 'white',
      publicQueueSearching: false,
      privateRoomHosting: false,
      flipped: false,
      timeControl: control.id,
      connectionStatus: 'idle',
    });
    showToast('Online match lobby ready — choose Find Public Match or a 6-digit Friend Room.');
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

let onlineHeartbeatTimer = null;
let onlineQueuePollTimer = null;
let onlineReconnectTimer = null;
let onlineMoveRetryTimer = null;
let pendingOnlineMovePayload = null;

function stopOnlineTimers() {
  if (onlineHeartbeatTimer) {
    clearInterval(onlineHeartbeatTimer);
    onlineHeartbeatTimer = null;
  }
  if (onlineQueuePollTimer) {
    clearInterval(onlineQueuePollTimer);
    onlineQueuePollTimer = null;
  }
  if (onlineReconnectTimer) {
    clearTimeout(onlineReconnectTimer);
    onlineReconnectTimer = null;
  }
  if (onlineMoveRetryTimer) {
    clearTimeout(onlineMoveRetryTimer);
    onlineMoveRetryTimer = null;
  }
  pendingOnlineMovePayload = null;
}

function startOnlineHeartbeat() {
  if (onlineHeartbeatTimer) clearInterval(onlineHeartbeatTimer);
  onlineHeartbeatTimer = setInterval(() => {
    if (
      state &&
      state.mode === 'online' &&
      state.onlineMatched &&
      !state.gameOver &&
      socket?.readyState === WebSocket.OPEN
    ) {
      socket.send(
        JSON.stringify({
          type: 'heartbeat',
          roomId: state.onlineRoomId,
          color: state.onlineColor,
          ply: state.history.length,
        })
      );
    }
  }, 5000);
}

function sendOnlineMoveWithRetry(movePayload, attempt = 1) {
  pendingOnlineMovePayload = movePayload;
  if (socket?.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(movePayload));
  } else {
    ensureOnlineSocketConnected();
  }

  if (onlineMoveRetryTimer) clearTimeout(onlineMoveRetryTimer);
  if (attempt <= 4) {
    onlineMoveRetryTimer = setTimeout(() => {
      if (
        state &&
        state.mode === 'online' &&
        !state.gameOver &&
        pendingOnlineMovePayload &&
        (state.onlineAckPly || 0) < pendingOnlineMovePayload.ply
      ) {
        sendOnlineMoveWithRetry(pendingOnlineMovePayload, attempt + 1);
      }
    }, 1800);
  }
}

function attachSocketHandlers(connection, onOpenCallback) {
  socket = connection;
  connection.addEventListener('open', () => {
    if (socket !== connection) return;
    if (typeof onOpenCallback === 'function') onOpenCallback();
  });
  connection.addEventListener('message', (event) => {
    try {
      handleServerMessage(JSON.parse(event.data));
    } catch {
      /* ignore malformed frame */
    }
  });
  connection.addEventListener('error', () => {
    if (socket !== connection) return;
    if (state.queued) {
      state.queued = false;
      state.connectionStatus = 'error';
      render();
      showToast('Could not reach the game server.');
    }
  });
  connection.addEventListener('close', () => {
    if (socket !== connection) return;
    socket = null;
    if (state.queued) {
      state.queued = false;
      state.connectionStatus = 'error';
      render();
      showToast('The online connection closed. Try searching again.');
    } else if (state.mode === 'online' && state.onlineMatched && !state.gameOver && state.onlineRoomId) {
      state.connectionStatus = 'reconnecting';
      renderGamePanel();
      if (onlineReconnectTimer) clearTimeout(onlineReconnectTimer);
      onlineReconnectTimer = setTimeout(() => {
        ensureOnlineSocketConnected();
      }, 800);
    }
  });
}

function ensureOnlineSocketConnected() {
  if (!state || state.mode !== 'online' || !state.onlineMatched || state.gameOver || !state.onlineRoomId) return;
  if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) return;

  const connection = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws`);
  attachSocketHandlers(connection, () => {
    state.connectionStatus = 'connected';
    renderGamePanel();
    connection.send(
      JSON.stringify({
        type: 'rejoinRoom',
        roomId: state.onlineRoomId,
        playerId: getOnlinePlayerId(),
        color: state.onlineColor,
        profile: getLocalPlayerProfile(),
      })
    );
    if (pendingOnlineMovePayload && (state.onlineAckPly || 0) < pendingOnlineMovePayload.ply) {
      connection.send(JSON.stringify(pendingOnlineMovePayload));
    }
  });
}

const SOUND_ENABLED_KEY = 'knightfall_sound_enabled_v1';
let chessAudioCtx = null;

function isSoundEnabled() {
  try {
    const raw = localStorage.getItem(SOUND_ENABLED_KEY);
    return raw === null ? true : raw !== 'false';
  } catch {
    return true;
  }
}

function applySoundToggleUI() {
  const enabled = isSoundEnabled();
  const btn = document.querySelector('#soundToggleButton');
  const icon = document.querySelector('#soundToggleIcon');
  const label = document.querySelector('#soundToggleLabel');
  if (btn) btn.setAttribute('aria-pressed', String(enabled));
  if (icon) icon.textContent = enabled ? '🔊' : '🔇';
  if (label) label.textContent = enabled ? 'Sound On' : 'Muted';
}

function toggleSoundEnabled() {
  const next = !isSoundEnabled();
  try {
    localStorage.setItem(SOUND_ENABLED_KEY, String(next));
  } catch {
    /* ignore */
  }
  applySoundToggleUI();
  if (next) playChessSound('move');
  showToast(next ? 'Chess board sound effects enabled.' : 'Chess board sound effects muted.');
}

function getChessAudioContext() {
  if (!isSoundEnabled()) return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!chessAudioCtx) {
    try {
      chessAudioCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (chessAudioCtx.state === 'suspended') {
    chessAudioCtx.resume().catch(() => {});
  }
  return chessAudioCtx;
}

function playChessSound(type = 'move') {
  const ctx = getChessAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const playTone = (freqStart, freqEnd, duration, wave = 'triangle', gainPeak = 0.16, delay = 0) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freqStart, now + delay);
      if (freqEnd && freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + delay + duration);
      }
      gain.gain.setValueAtTime(0.001, now + delay);
      gain.gain.linearRampToValueAtTime(gainPeak, now + delay + Math.min(0.014, duration * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0008, now + delay + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + duration + 0.01);
    };

    if (type === 'move') {
      playTone(175, 84, 0.085, 'triangle', 0.2);
      playTone(320, 140, 0.045, 'sine', 0.07);
    } else if (type === 'capture') {
      playTone(280, 92, 0.11, 'sawtooth', 0.16);
      playTone(520, 165, 0.075, 'triangle', 0.18, 0.018);
    } else if (type === 'check') {
      playTone(587.33, 587.33, 0.16, 'sine', 0.18, 0);
      playTone(880, 880, 0.24, 'triangle', 0.16, 0.07);
    } else if (type === 'castle') {
      playTone(170, 86, 0.075, 'triangle', 0.18, 0);
      playTone(210, 102, 0.08, 'triangle', 0.18, 0.075);
    } else if (type === 'promote') {
      playTone(523.25, 523.25, 0.11, 'triangle', 0.15, 0);
      playTone(659.25, 659.25, 0.11, 'triangle', 0.15, 0.07);
      playTone(783.99, 783.99, 0.14, 'triangle', 0.16, 0.14);
      playTone(1046.5, 1046.5, 0.22, 'sine', 0.18, 0.21);
    } else if (type === 'gameStart') {
      playTone(440, 440, 0.12, 'sine', 0.14, 0);
      playTone(659.25, 659.25, 0.2, 'triangle', 0.16, 0.09);
    } else if (type === 'victory') {
      playTone(523.25, 523.25, 0.14, 'triangle', 0.15, 0);
      playTone(659.25, 659.25, 0.14, 'triangle', 0.15, 0.09);
      playTone(783.99, 783.99, 0.16, 'triangle', 0.16, 0.18);
      playTone(1046.5, 1046.5, 0.34, 'sine', 0.2, 0.27);
    } else if (type === 'defeat') {
      playTone(392, 370, 0.16, 'sine', 0.14, 0);
      playTone(349.23, 330, 0.16, 'sine', 0.14, 0.13);
      playTone(293.66, 261.63, 0.28, 'triangle', 0.15, 0.26);
    } else if (type === 'draw') {
      playTone(440, 440, 0.14, 'sine', 0.13, 0);
      playTone(523.25, 440, 0.2, 'triangle', 0.13, 0.12);
    } else if (type === 'chat') {
      playTone(640, 860, 0.06, 'sine', 0.11, 0);
    }
  } catch {
    /* ignore audio errors */
  }
}

let topReactionTimer = null;
let bottomReactionTimer = null;

function showFloatingReaction(senderColor, text) {
  if (!text || !state) return;
  const bottomColor = state.flipped ? 'black' : 'white';
  const isBottom = senderColor === bottomColor;
  const bubble = document.querySelector(isBottom ? '#bottomReactionBubble' : '#topReactionBubble');
  if (!bubble) return;

  bubble.textContent = text;
  bubble.classList.remove('is-hidden', 'pop-active');
  // Force reflow to restart keyframe animation
  void bubble.offsetWidth;
  bubble.classList.add('pop-active');

  if (isBottom) {
    clearTimeout(bottomReactionTimer);
    bottomReactionTimer = setTimeout(() => {
      bubble.classList.add('is-hidden');
      bubble.classList.remove('pop-active');
    }, 2800);
  } else {
    clearTimeout(topReactionTimer);
    topReactionTimer = setTimeout(() => {
      bubble.classList.add('is-hidden');
      bubble.classList.remove('pop-active');
    }, 2800);
  }
}

function renderOnlineChatFeed() {
  const feed = document.querySelector('#onlineChatFeed');
  if (!feed || !state) return;
  const logs = Array.isArray(state.onlineChatLog) ? state.onlineChatLog : [];
  if (!logs.length) {
    feed.innerHTML = '<p class="online-chat-empty">Send an emoji reaction or quick message to your opponent.</p>';
    return;
  }
  const myColor = humanColor();
  feed.innerHTML = logs
    .map((entry) => {
      const isMe = entry.senderColor === myColor;
      const author = isMe ? 'You' : entry.senderName || state.onlineOpponentName || 'Opponent';
      return `<div class="chat-msg-row ${isMe ? 'chat-msg-self' : 'chat-msg-opp'} ${entry.kind === 'emoji' ? 'chat-msg-emoji' : ''}">
        <span class="chat-msg-author">${escapeHtml(author)}</span>
        <span class="chat-msg-body">${escapeHtml(entry.text)}</span>
      </div>`;
    })
    .join('');
  feed.scrollTop = feed.scrollHeight;
}

function renderOnlineFeatures() {
  if (!state) return;
  const isOnline = state.mode === 'online';
  const isMatched = Boolean(isOnline && state.onlineMatched);

  // Online lobby header status badge
  const roomBadge = document.querySelector('#onlineLobbyRoomBadge');
  if (roomBadge && isOnline) {
    if (isMatched) {
      roomBadge.textContent = `Live Match vs ${state.onlineOpponentName}${state.onlineRoomCode ? ` · Room ${state.onlineRoomCode}` : ''}`;
    } else if (state.privateRoomHosting && state.onlineRoomCode) {
      roomBadge.textContent = `Waiting for friend to join code ${state.onlineRoomCode}…`;
    } else if (state.queued && state.publicQueueSearching) {
      roomBadge.textContent = 'Searching public arena queue…';
    } else {
      roomBadge.textContent = 'Select how you want to pair below';
    }
  }

  // Friend room code readout in the lobby bar
  const codeBox = document.querySelector('#activeFriendCodeBox');
  const codeVal = document.querySelector('#friendRoomCodeValue');
  const hasRoomCode = Boolean(isOnline && state.onlineRoomCode);
  if (codeBox) codeBox.classList.toggle('is-hidden', !hasRoomCode);
  if (codeVal && state.onlineRoomCode) codeVal.textContent = state.onlineRoomCode;

  // Offer Draw button in Play Arena action bar
  const offerDrawBtn = document.querySelector('#offerDrawButton');
  if (offerDrawBtn) {
    const canOfferDraw = isMatched && !state.gameOver;
    offerDrawBtn.classList.toggle('is-hidden', !canOfferDraw);
    const drawPending = state.onlineOfferSent === 'draw';
    offerDrawBtn.disabled = drawPending;
    offerDrawBtn.textContent = drawPending ? 'Draw Offered…' : 'Offer draw';
  }

  // Incoming Draw / Rematch Offer Banner in Moves Panel
  const offerBanner = document.querySelector('#onlineOfferBanner');
  const offerKicker = document.querySelector('#onlineOfferKicker');
  const offerText = document.querySelector('#onlineOfferText');
  if (offerBanner) {
    const offer = isMatched ? state.pendingOnlineOffer : null;
    offerBanner.classList.toggle('is-hidden', !offer);
    if (offer && offerKicker && offerText) {
      const oppName = offer.fromName || state.onlineOpponentName || 'Opponent';
      if (offer.kind === 'draw') {
        offerKicker.textContent = 'Draw Offer';
        offerText.textContent = `${oppName} offered a mutual draw (½–½).`;
      } else {
        offerKicker.textContent = 'Rematch Challenge';
        offerText.textContent = `${oppName} wants an instant rematch with swapped colors!`;
      }
    }
  }

  // Rematch controls inside Game End Modal
  const offerRematchBtn = document.querySelector('#offerRematchButton');
  const modalRematchBanner = document.querySelector('#modalRematchBanner');
  const modalRematchText = document.querySelector('#modalRematchText');
  if (offerRematchBtn) {
    const showRematchBtn = isMatched && state.gameOver && Boolean(state.onlineRoomId);
    offerRematchBtn.classList.toggle('is-hidden', !showRematchBtn);
    const rematchSent = state.onlineOfferSent === 'rematch';
    offerRematchBtn.disabled = rematchSent;
    offerRematchBtn.textContent = rematchSent ? 'Rematch Offered…' : 'Offer Rematch';
  }
  if (modalRematchBanner) {
    const isRematchOffer = isMatched && state.pendingOnlineOffer?.kind === 'rematch';
    modalRematchBanner.classList.toggle('is-hidden', !isRematchOffer);
    if (isRematchOffer && modalRematchText) {
      const oppName = state.pendingOnlineOffer.fromName || state.onlineOpponentName || 'Your opponent';
      modalRematchText.textContent = `${oppName} wants a rematch!`;
    }
  }

  // Live Quick Chat & Emoji Reactions Box
  const chatBox = document.querySelector('#onlineChatBox');
  if (chatBox) {
    chatBox.classList.toggle('is-hidden', !isMatched);
    if (isMatched) renderOnlineChatFeed();
  }
}

function openPublicQueueSocket(controlId) {
  const connection = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws`);
  attachSocketHandlers(connection, () => {
    if (!state || state.mode !== 'online' || !state.queued || !state.publicQueueSearching || state.onlineMatched) return;
    state.connectionStatus = 'searching';
    render();
    connection.send(
      JSON.stringify({
        type: 'joinQueue',
        timeControl: controlId,
        playerId: getOnlinePlayerId(),
        profile: getLocalPlayerProfile(),
      })
    );
  });
}

function startOnlineMatch() {
  if (!['http:', 'https:'].includes(location.protocol)) {
    showToast('To play online, start the site with Node.js first.');
    return;
  }
  closeConnection();
  const control = getTimeControl(playerProgress.selectedTimeControl);
  resetGame({
    mode: 'online',
    onlineColor: 'white',
    publicQueueSearching: true,
    privateRoomHosting: false,
    flipped: false,
    timeControl: control.id,
    connectionStatus: 'connecting',
  });
  state.queued = true;
  state.publicQueueSearching = true;
  render();
  openPublicQueueSocket(control.id);

  if (onlineQueuePollTimer) clearInterval(onlineQueuePollTimer);
  onlineQueuePollTimer = setInterval(() => {
    if (!state || state.mode !== 'online' || !state.queued || !state.publicQueueSearching || state.onlineMatched) {
      clearInterval(onlineQueuePollTimer);
      onlineQueuePollTimer = null;
      return;
    }
    if (socket?.readyState === WebSocket.OPEN) {
      socket.send(
        JSON.stringify({
          type: 'joinQueue',
          timeControl: state.timeControl || control.id,
          playerId: getOnlinePlayerId(),
          profile: getLocalPlayerProfile(),
        })
      );
    } else if (!socket || socket.readyState === WebSocket.CLOSED || socket.readyState === WebSocket.CLOSING) {
      openPublicQueueSocket(state.timeControl || control.id);
    }
  }, 2500);
}

function startPrivateRoomHost() {
  if (!['http:', 'https:'].includes(location.protocol)) {
    showToast('To play online, start the site with Node.js first.');
    return;
  }
  closeConnection();
  const control = getTimeControl(playerProgress.selectedTimeControl);
  resetGame({
    mode: 'online',
    onlineColor: 'white',
    privateRoomHosting: true,
    publicQueueSearching: false,
    flipped: false,
    timeControl: control.id,
    connectionStatus: 'connecting',
  });
  state.queued = true;
  state.publicQueueSearching = false;
  render();
  const connection = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws`);
  attachSocketHandlers(connection, () => {
    state.connectionStatus = 'searching';
    render();
    connection.send(
      JSON.stringify({
        type: 'createPrivateRoom',
        timeControl: control.id,
        playerId: getOnlinePlayerId(),
        profile: getLocalPlayerProfile(),
      })
    );
  });
}

function joinPrivateRoomByCode(rawCode) {
  if (!['http:', 'https:'].includes(location.protocol)) {
    showToast('To play online, start the site with Node.js first.');
    return;
  }
  const cleanCode = String(rawCode || '').replace(/\D/g, '').slice(0, 6);
  if (cleanCode.length !== 6) {
    showToast('Please enter a valid 6-digit friend room code.');
    return;
  }
  closeConnection();
  const control = getTimeControl(playerProgress.selectedTimeControl);
  resetGame({
    mode: 'online',
    onlineColor: 'black',
    onlineRoomCode: cleanCode,
    privateRoomHosting: false,
    publicQueueSearching: false,
    flipped: false,
    timeControl: control.id,
    connectionStatus: 'connecting',
  });
  state.queued = true;
  state.publicQueueSearching = false;
  render();
  const connection = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws`);
  attachSocketHandlers(connection, () => {
    state.connectionStatus = 'searching';
    render();
    connection.send(
      JSON.stringify({
        type: 'joinPrivateRoom',
        roomCode: cleanCode,
        playerId: getOnlinePlayerId(),
        profile: getLocalPlayerProfile(),
      })
    );
  });
}

function copyFriendRoomCode() {
  const code = state?.onlineRoomCode;
  if (!code) return;
  navigator.clipboard?.writeText(code);
  showToast(`Copied 6-digit room code ${code} to clipboard!`);
}

function sendOnlineDrawOffer() {
  if (!state || state.mode !== 'online' || !state.onlineMatched || state.gameOver || !state.onlineRoomId) return;
  if (state.onlineOfferSent === 'draw') return;
  ensureOnlineSocketConnected();
  if (socket?.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({ type: 'offerDraw', roomId: state.onlineRoomId }));
    state.onlineOfferSent = 'draw';
    renderOnlineFeatures();
    showToast('Draw offer sent to your opponent.');
  }
}

function sendOnlineRematchOffer() {
  if (!state || state.mode !== 'online' || !state.onlineMatched || !state.onlineRoomId) return;
  if (state.onlineOfferSent === 'rematch') return;
  ensureOnlineSocketConnected();
  if (socket?.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({ type: 'offerRematch', roomId: state.onlineRoomId }));
    state.onlineOfferSent = 'rematch';
    renderOnlineFeatures();
    showToast('Rematch challenge sent to your opponent!');
  }
}

function respondToOnlineOffer(accept) {
  if (!state || !state.pendingOnlineOffer || !state.onlineRoomId) return;
  const offerKind = state.pendingOnlineOffer.kind;
  state.pendingOnlineOffer = null;
  renderOnlineFeatures();
  ensureOnlineSocketConnected();
  if (socket?.readyState === WebSocket.OPEN) {
    socket.send(
      JSON.stringify({
        type: offerKind === 'draw' ? 'respondDraw' : 'respondRematch',
        roomId: state.onlineRoomId,
        accept: Boolean(accept),
      })
    );
  }
}

function sendOnlineChat(kind, text) {
  if (!state || state.mode !== 'online' || !state.onlineMatched || !state.onlineRoomId) return;
  const cleanText = String(text || '').trim().slice(0, 120);
  if (!cleanText) return;
  ensureOnlineSocketConnected();
  if (socket?.readyState === WebSocket.OPEN) {
    socket.send(
      JSON.stringify({
        type: 'chatMessage',
        roomId: state.onlineRoomId,
        kind: kind === 'emoji' ? 'emoji' : 'text',
        text: cleanText,
      })
    );
  }
}

function applyOpponentProfileToState(profile) {
  if (!profile || typeof profile !== 'object' || !state) return;
  if (profile.name && typeof profile.name === 'string') {
    state.onlineOpponentName = profile.name;
  }
  if (typeof profile.avatar === 'string') {
    state.onlineOpponentAvatar = profile.avatar;
  }
  updatePlayArenaAvatars();
  renderGamePanel();
}

function reconcileServerMoves(serverMoves, clocks) {
  if (!Array.isArray(serverMoves) || !state) return false;
  let appliedAny = false;

  if (serverMoves.length > state.history.length) {
    for (let idx = state.history.length; idx < serverMoves.length; idx += 1) {
      const m = serverMoves[idx];
      if (!m || typeof m.from !== 'string' || typeof m.to !== 'string') break;
      const from = nameToSquare(m.from);
      const to = nameToSquare(m.to);
      const legalMove = legalMovesFor(from).find(
        (candidate) => candidate.to.r === to.r && candidate.to.c === to.c
      );
      if (!legalMove) break;
      if (legalMove.promotion) {
        legalMove.promotionPiece = m.promotion || 'q';
      }
      if (m.clocks && Number.isFinite(Number(m.clocks.white)) && Number.isFinite(Number(m.clocks.black))) {
        state.clocks = {
          white: Math.max(0, Math.floor(Number(m.clocks.white))),
          black: Math.max(0, Math.floor(Number(m.clocks.black))),
        };
      }
      makeMove(legalMove, true);
      state.onlineAckPly = state.history.length;
      appliedAny = true;
    }
  }

  if (clocks && Number.isFinite(Number(clocks.white)) && Number.isFinite(Number(clocks.black))) {
    state.clocks = {
      white: Math.max(0, Math.floor(Number(clocks.white))),
      black: Math.max(0, Math.floor(Number(clocks.black))),
    };
    renderGamePanel();
  }
  return appliedAny;
}

function handleServerMessage(message) {
  if (!message || typeof message !== 'object') return;

  if (message.type === 'queued') {
    state.connectionStatus = 'searching';
    render();
    return;
  }

  if (message.type === 'privateRoomCreated') {
    state.onlineRoomCode = message.roomCode;
    state.privateRoomHosting = true;
    state.connectionStatus = 'searching';
    render();
    showToast(`Private room code ${message.roomCode} created! Share it with your friend.`);
    return;
  }

  if (message.type === 'privateRoomError') {
    state.queued = false;
    state.privateRoomHosting = false;
    render();
    showToast(message.message || 'Could not join that private room code.');
    return;
  }

  if (message.type === 'matchFound') {
    if (onlineQueuePollTimer) {
      clearInterval(onlineQueuePollTimer);
      onlineQueuePollTimer = null;
    }
    if (state?.onlineMatched && state?.onlineRoomId && state.onlineRoomId === message.roomId) {
      return;
    }
    const oppName = message.opponentProfile?.name || 'Online opponent';
    const oppAvatar = message.opponentProfile?.avatar || '';
    gameEndModal.classList.add('is-hidden');
    resetGame({
      mode: 'online',
      onlineRoomId: message.roomId || null,
      onlineRoomCode: message.roomCode || state?.onlineRoomCode || null,
      onlineColor: message.color,
      onlineOpponentName: oppName,
      onlineOpponentAvatar: oppAvatar,
      flipped: message.color === 'black',
      timeControl: message.timeControl || playerProgress.selectedTimeControl,
      onlineMatched: true,
      connectionStatus: 'connected',
    });
    startOnlineHeartbeat();
    playChessSound('gameStart');
    showToast(`Match found — you are playing ${message.color} against ${oppName}.`);
    return;
  }

  if (message.type === 'rematchStarted') {
    const oppName = message.opponentProfile?.name || state?.onlineOpponentName || 'Online opponent';
    const oppAvatar = message.opponentProfile?.avatar ?? state?.onlineOpponentAvatar ?? '';
    const existingChat = Array.isArray(state?.onlineChatLog) ? state.onlineChatLog : [];
    gameEndModal.classList.add('is-hidden');
    resetGame({
      mode: 'online',
      onlineRoomId: message.roomId || state?.onlineRoomId || null,
      onlineRoomCode: message.roomCode || state?.onlineRoomCode || null,
      onlineColor: message.color,
      onlineOpponentName: oppName,
      onlineOpponentAvatar: oppAvatar,
      onlineChatLog: existingChat,
      flipped: message.color === 'black',
      timeControl: message.timeControl || state?.timeControl || playerProgress.selectedTimeControl,
      onlineMatched: true,
      connectionStatus: 'connected',
    });
    startOnlineHeartbeat();
    playChessSound('gameStart');
    showToast(`Rematch started — colors swapped! You are now playing ${message.color}.`);
    return;
  }

  if (message.type === 'opponentProfile') {
    applyOpponentProfileToState(message.opponentProfile);
    return;
  }

  if (message.type === 'drawOffered') {
    state.pendingOnlineOffer = {
      kind: 'draw',
      fromName: message.fromName || state.onlineOpponentName || 'Opponent',
    };
    playChessSound('chat');
    renderOnlineFeatures();
    showToast(`${state.pendingOnlineOffer.fromName} offered a draw.`);
    return;
  }

  if (message.type === 'drawAccepted') {
    state.pendingOnlineOffer = null;
    state.onlineOfferSent = null;
    playChessSound('draw');
    endGame('Draw agreed by mutual consent (½–½)', null);
    return;
  }

  if (message.type === 'drawDeclined') {
    state.pendingOnlineOffer = null;
    state.onlineOfferSent = null;
    renderOnlineFeatures();
    showToast('Draw offer was declined.');
    return;
  }

  if (message.type === 'rematchOffered') {
    state.pendingOnlineOffer = {
      kind: 'rematch',
      fromName: message.fromName || state.onlineOpponentName || 'Opponent',
    };
    playChessSound('chat');
    renderOnlineFeatures();
    showToast(`${state.pendingOnlineOffer.fromName} wants an instant rematch!`);
    return;
  }

  if (message.type === 'rematchDeclined') {
    state.pendingOnlineOffer = null;
    state.onlineOfferSent = null;
    renderOnlineFeatures();
    showToast('Rematch offer was declined.');
    return;
  }

  if (message.type === 'chatMessage') {
    if (!Array.isArray(state.onlineChatLog)) state.onlineChatLog = [];
    state.onlineChatLog.push({
      senderColor: message.senderColor,
      senderName: message.senderName || state.onlineOpponentName || 'Player',
      kind: message.kind === 'emoji' ? 'emoji' : 'text',
      text: message.text,
      timestamp: message.timestamp || Date.now(),
    });
    if (state.onlineChatLog.length > 60) state.onlineChatLog.shift();
    renderOnlineChatFeed();
    showFloatingReaction(message.senderColor, message.text);
    playChessSound('chat');
    return;
  }

  if (message.type === 'moveAck') {
    if (Number.isFinite(Number(message.ply))) {
      state.onlineAckPly = Math.max(state.onlineAckPly || 0, Number(message.ply));
      if (pendingOnlineMovePayload && pendingOnlineMovePayload.ply <= state.onlineAckPly) {
        pendingOnlineMovePayload = null;
        if (onlineMoveRetryTimer) {
          clearTimeout(onlineMoveRetryTimer);
          onlineMoveRetryTimer = null;
        }
      }
    }
    return;
  }

  if (message.type === 'syncState') {
    if (message.opponentProfile) {
      applyOpponentProfileToState(message.opponentProfile);
    }
    state.connectionStatus = 'connected';
    reconcileServerMoves(message.moves, message.clocks);
    renderGamePanel();
    return;
  }

  if (message.type === 'opponentMove') {
    if (message.opponentProfile) {
      applyOpponentProfileToState(message.opponentProfile);
    }

    // Prefer full server move history reconciliation if provided
    if (Array.isArray(message.moves) && message.moves.length > state.history.length) {
      reconcileServerMoves(message.moves, message.clocks);
      return;
    }

    // Ignore duplicate broadcast if we already applied this ply
    if (Number.isFinite(Number(message.ply)) && state.history.length >= Number(message.ply)) {
      return;
    }

    const from = nameToSquare(message.move.from);
    const to = nameToSquare(message.move.to);
    const move = legalMovesFor(from).find((candidate) => candidate.to.r === to.r && candidate.to.c === to.c);
    if (move) {
      if (message.clocks && Number.isFinite(message.clocks.white) && Number.isFinite(message.clocks.black)) {
        state.clocks = {
          white: Math.max(0, Math.floor(message.clocks.white)),
          black: Math.max(0, Math.floor(message.clocks.black)),
        };
      }
      if (move.promotion) move.promotionPiece = message.move.promotion || 'q';
      makeMove(move, true);
      state.onlineAckPly = state.history.length;
    } else if (socket?.readyState === WebSocket.OPEN && state.onlineRoomId) {
      socket.send(
        JSON.stringify({
          type: 'requestSync',
          roomId: state.onlineRoomId,
          color: state.onlineColor,
          ply: state.history.length,
        })
      );
    }
    return;
  }

  if (message.type === 'opponentResigned') {
    stopOnlineTimers();
    playChessSound('victory');
    endGame('Opponent resigned — you win', humanColor());
    return;
  }
  if (message.type === 'opponentLeft') {
    stopOnlineTimers();
    playChessSound('victory');
    endGame('Opponent left — you win', humanColor());
    return;
  }
  if (message.type === 'opponentLeftRoom') {
    state.pendingOnlineOffer = null;
    state.onlineOfferSent = null;
    renderOnlineFeatures();
    showToast('Your opponent left the online room.');
    return;
  }
  if (message.type === 'error') {
    showToast(message.message);
  }
}

function nameToSquare(name) { return { r: 8 - Number(name[1]), c: FILES.indexOf(name[0]) }; }
function closeConnection() {
  stopOnlineTimers();
  if (socket) {
    if (socket.readyState === WebSocket.OPEN && state?.onlineRoomId) {
      try {
        socket.send(JSON.stringify({ type: 'leaveRoom', roomId: state.onlineRoomId }));
      } catch {
        /* ignore */
      }
    }
    socket.close();
    socket = null;
  }
}

function cancelOnlineSearch() {
  closeConnection();
  const control = getTimeControl(playerProgress.selectedTimeControl);
  resetGame({
    mode: 'online',
    onlineColor: 'white',
    flipped: false,
    timeControl: control.id,
  });
  showToast('Public search cancelled. You can search again or use a 6-digit Friend Room.');
}

function endGame(result, winner = null) {
  cancelPendingAIMove();
  state.gameOver = true;
  state.aiThinking = false;
  state.queued = false;
  state.pendingOnlineOffer = null;
  state.onlineOfferSent = null;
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
  renderOnlineFeatures();
  gameEndModal.classList.remove('is-hidden');
}

function restartCurrentGame() {
  const mode = state.mode;
  const difficulty = state.aiDifficulty;
  if (mode === 'computer') startComputerGame(difficulty);
  else if (mode === 'online') {
    closeConnection();
    const control = getTimeControl(playerProgress.selectedTimeControl);
    resetGame({
      mode: 'online',
      onlineColor: 'white',
      flipped: false,
      timeControl: control.id,
    });
    showToast('Ready for your next online match — select Find Public Match or a 6-digit Friend Room.');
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

const BOARD_THEME_LABELS = {
  classic: 'Classic',
  medieval: 'Medieval',
  scifi: 'Sci-Fi',
  nature: 'Nature',
  luxury: 'Luxury',
  fun: 'Fun',
};

function savedBoardTheme() {
  try {
    const tabSaved = sessionStorage.getItem(BOARD_THEME_KEY);
    if (BOARD_THEMES.includes(tabSaved)) return tabSaved;
    const saved = localStorage.getItem(BOARD_THEME_KEY);
    return BOARD_THEMES.includes(saved) ? saved : 'classic';
  } catch { return 'classic'; }
}

function applyBoardTheme(boardTheme, notifyUser = false) {
  const theme = BOARD_THEMES.includes(boardTheme) ? boardTheme : 'classic';
  document.body.dataset.boardTheme = theme;
  document.querySelectorAll('#boardStyleChoices [data-board-theme]').forEach((button) => {
    button.classList.toggle('active', button.dataset.boardTheme === theme);
  });
  try {
    sessionStorage.setItem(BOARD_THEME_KEY, theme);
    localStorage.setItem(BOARD_THEME_KEY, theme);
  } catch { /* ignore */ }
  if (notifyUser) {
    const label = BOARD_THEME_LABELS[theme] || capitalize(theme);
    showToast(`${label} board world applied to your board.`);
  }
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
document.querySelector('#googleAuthIcon')?.addEventListener('click', (event) => {
  event.preventDefault();
  event.stopPropagation();
  document.querySelector('#profilePicFileInput')?.click();
});
document.querySelector('#googleAuthIcon')?.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    event.stopPropagation();
    document.querySelector('#profilePicFileInput')?.click();
  }
});
document.querySelector('#googleAuthButton')?.addEventListener('click', (event) => {
  if (event.target.closest('#googleAuthIcon')) return;
  handleGoogleAuthClick();
});
document.querySelector('#historyGoogleSignInBtn')?.addEventListener('click', handleGoogleAuthClick);
document.querySelector('#bottomPlayerAvatar')?.addEventListener('click', () => {
  document.querySelector('#profilePicFileInput')?.click();
});
document.querySelector('#bottomPlayerAvatar')?.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    document.querySelector('#profilePicFileInput')?.click();
  }
});
document.querySelector('#profilePicFileInput')?.addEventListener('change', (event) => {
  const file = event.target?.files?.[0];
  if (file) {
    handleProfilePicFileSelection(file);
    event.target.value = '';
  }
});

document.querySelector('#newGameButton').addEventListener('click', restartCurrentGame);
document.querySelector('#soundToggleButton')?.addEventListener('click', toggleSoundEnabled);
document.querySelector('#offerDrawButton')?.addEventListener('click', sendOnlineDrawOffer);
document.querySelector('#offerRematchButton')?.addEventListener('click', sendOnlineRematchOffer);
document.querySelector('#acceptOnlineOfferBtn')?.addEventListener('click', () => respondToOnlineOffer(true));
document.querySelector('#declineOnlineOfferBtn')?.addEventListener('click', () => respondToOnlineOffer(false));
document.querySelector('#modalAcceptRematchBtn')?.addEventListener('click', () => respondToOnlineOffer(true));
document.querySelector('#modalDeclineRematchBtn')?.addEventListener('click', () => respondToOnlineOffer(false));

document.querySelector('#publicMatchQueueBtn')?.addEventListener('click', () => startOnlineMatch());
document.querySelector('#createFriendRoomBtn')?.addEventListener('click', () => startPrivateRoomHost());
document.querySelector('#copyFriendCodeBtn')?.addEventListener('click', copyFriendRoomCode);

document.querySelector('#joinFriendRoomBtn')?.addEventListener('click', () => {
  const input = document.querySelector('#joinFriendCodeInput');
  joinPrivateRoomByCode(input?.value || '');
});
document.querySelector('#joinFriendCodeInput')?.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    joinPrivateRoomByCode(event.target.value || '');
  }
});

document.querySelector('#onlineChatBox')?.addEventListener('click', (event) => {
  const emojiBtn = event.target.closest('[data-send-emoji]');
  if (emojiBtn) {
    sendOnlineChat('emoji', emojiBtn.dataset.sendEmoji);
    return;
  }
  const quickBtn = event.target.closest('[data-quick-chat]');
  if (quickBtn) {
    sendOnlineChat('text', quickBtn.dataset.quickChat);
  }
});

document.querySelector('#onlineChatForm')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.querySelector('#onlineChatInput');
  if (!input) return;
  const val = input.value.trim();
  if (!val) return;
  sendOnlineChat('text', val);
  input.value = '';
});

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
  playChessSound('defeat');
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
  if (button) applyBoardTheme(button.dataset.boardTheme, true);
});
document.querySelector('#reviewGameButton').addEventListener('click', () => {
  gameEndModal.classList.add('is-hidden');
  openReplay();
});
document.querySelector('#playAgainButton').addEventListener('click', () => {
  gameEndModal.classList.add('is-hidden');
  restartCurrentGame();
});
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
document.querySelector('#moveTypeFilterBar')?.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-quality-filter]');
  if (!btn) return;
  setReviewQualityFilter(btn.dataset.qualityFilter);
});
document.querySelector('#comparisonMovesList')?.addEventListener('click', (event) => {
  const row = event.target.closest('[data-compare-quality]');
  if (!row) return;
  const q = row.dataset.compareQuality;
  setReviewQualityFilter(activeReviewQualityFilter === q ? 'all' : q);
});
document.querySelector('#reviewList')?.addEventListener('click', (event) => {
  const resetBtn = event.target.closest('[data-quality-filter="all"]');
  if (resetBtn) {
    setReviewQualityFilter('all');
  }
});
document.querySelector('#comparisonExpandToggle')?.addEventListener('click', () => {
  comparisonPhasesExpanded = !comparisonPhasesExpanded;
  const wrap = document.querySelector('#comparisonPhasesWrap');
  const toggle = document.querySelector('#comparisonExpandToggle');
  if (wrap) wrap.classList.toggle('is-collapsed', !comparisonPhasesExpanded);
  if (toggle) toggle.setAttribute('aria-expanded', String(comparisonPhasesExpanded));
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

/* ============================================================================
   KNIGHTFALL CHESS ACADEMY – INTERACTIVE LEARNING SYSTEM & 5-MARK ASSESSMENTS
   ============================================================================ */
const ACADEMY_PROGRESS_KEY = 'knightfall-academy-progress-v1';
const ALL_ACADEMY_LESSONS = ACADEMY_MODULES.flatMap((mod) =>
  mod.lessons.map((lesson) => ({
    ...lesson,
    moduleId: mod.id,
    moduleTitle: mod.title,
    moduleKicker: mod.kicker,
  }))
);

const academyBoardEl = document.querySelector('#academyBoard');
const academyTacticalFxLayer = document.querySelector('#academyTacticalFxLayer');

let academyProgress = loadAcademyProgress();
let academyUI = {
  mode: 'dashboard', // 'dashboard' | 'lesson'
  moduleFilter: 'all',
  activeLessonId: ALL_ACADEMY_LESSONS[0]?.id || 'm1-l1',
  activeStage: 'intro', // 'intro' | 'demo' | 'practice' | 'assessment'
  demoIndex: 0,
  practiceIndex: 0,
  practiceSolved: {}, // { [idx]: boolean }
  flipped: false,
  demoReplayTimer: null,
  aiReplyTimer: null,
  fxTimer: null,
  boardState: {
    fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    board: createInitialBoard(),
    turn: 'white',
    castling: { K: true, Q: true, k: true, q: true },
    enPassant: null,
    selected: null,
    legalMoves: [],
    lastMove: null,
    highlights: [],
    feedbackSquares: [], // [{ square: 'e4', type: 'correct' | 'wrong' }]
    activeTacticalFx: null,
  },
  assessment: {
    started: false,
    finished: false,
    currentIndex: 0,
    answeredCurrent: false,
    answers: [], // [{ questionId, isCorrect, marks, selectedText, explanation }]
    resultReport: null,
  },
};

function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

function getLessonMaxMarks(lesson) {
  return Array.isArray(lesson?.assessment) && lesson.assessment.length > 0 ? lesson.assessment.length : 5;
}

function getLessonPassMarks(lesson) {
  return Math.ceil(getLessonMaxMarks(lesson) * 0.8);
}

function loadAcademyProgress() {
  const firstLessonId = ALL_ACADEMY_LESSONS[0]?.id || 'm1-l1';
  const defaultUnlocked = [firstLessonId];
  try {
    const raw = localStorage.getItem(ACADEMY_PROGRESS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const completedLessons =
        parsed.completedLessons && typeof parsed.completedLessons === 'object' ? parsed.completedLessons : {};

      // Enforce strict sequential unlocking: Lesson N+1 unlocks ONLY when Lesson N is passed with >= passMarks (80%)
      const unlockedSet = new Set(defaultUnlocked);
      for (let idx = 0; idx < ALL_ACADEMY_LESSONS.length - 1; idx += 1) {
        const currLesson = ALL_ACADEMY_LESSONS[idx];
        const nextLesson = ALL_ACADEMY_LESSONS[idx + 1];
        const rec = completedLessons[currLesson.id];
        const passThreshold = getLessonPassMarks(currLesson);
        const isCurrPassed = Boolean(rec?.passed) || Number(rec?.bestMarks) >= passThreshold;
        if (unlockedSet.has(currLesson.id) && isCurrPassed && nextLesson) {
          rec.passed = true;
          unlockedSet.add(nextLesson.id);
        } else {
          break;
        }
      }

      const unlockedLessons = Array.from(unlockedSet);
      const validActiveId = unlockedSet.has(parsed.lastActiveLessonId)
        ? parsed.lastActiveLessonId
        : unlockedLessons[unlockedLessons.length - 1] || firstLessonId;

      return {
        unlockedLessons,
        completedLessons,
        streakDays: Math.max(1, Number(parsed.streakDays) || 1),
        lastStudyDate: parsed.lastStudyDate || todayIsoDate(),
        lastActiveLessonId: validActiveId,
      };
    }
  } catch {
    /* ignore malformed localStorage */
  }
  return {
    unlockedLessons: defaultUnlocked,
    completedLessons: {},
    streakDays: 1,
    lastStudyDate: todayIsoDate(),
    lastActiveLessonId: firstLessonId,
  };
}

function saveAcademyProgress() {
  const today = todayIsoDate();
  if (academyProgress.lastStudyDate !== today) {
    const prev = new Date(academyProgress.lastStudyDate);
    const curr = new Date(today);
    const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      academyProgress.streakDays = (academyProgress.streakDays || 1) + 1;
    } else if (diffDays > 1) {
      academyProgress.streakDays = 1;
    }
    academyProgress.lastStudyDate = today;
  }
  try {
    localStorage.setItem(ACADEMY_PROGRESS_KEY, JSON.stringify(academyProgress));
  } catch {
    /* ignore */
  }
}

function getAcademyLessonById(lessonId) {
  return ALL_ACADEMY_LESSONS.find((l) => l.id === lessonId) || ALL_ACADEMY_LESSONS[0];
}

function isAcademyLessonUnlocked(lessonId) {
  const idx = ALL_ACADEMY_LESSONS.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return true;
  // Every previous lesson up to idx - 1 must be passed with >= passMarks (4/5 or 8/10)
  for (let i = 0; i < idx; i += 1) {
    const prevLesson = ALL_ACADEMY_LESSONS[i];
    const prevRec = academyProgress.completedLessons[prevLesson.id];
    const prevPassed = Boolean(prevRec?.passed) || Number(prevRec?.bestMarks) >= getLessonPassMarks(prevLesson);
    if (!prevPassed) return false;
  }
  return true;
}

function getRecommendedAcademyLesson() {
  for (const lesson of ALL_ACADEMY_LESSONS) {
    if (isAcademyLessonUnlocked(lesson.id) && !academyProgress.completedLessons[lesson.id]?.passed) {
      return lesson;
    }
  }
  return ALL_ACADEMY_LESSONS[ALL_ACADEMY_LESSONS.length - 1];
}

function parseFenToAcademyBoard(fenString) {
  const safeFen = (fenString || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1').trim();
  const parts = safeFen.split(/\s+/);
  const placement = parts[0] || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';
  const turnChar = parts[1] || 'w';
  const castlingStr = parts[2] || '-';
  const epStr = parts[3] || '-';

  const board = Array.from({ length: 8 }, () => Array(8).fill(null));
  const rows = placement.split('/');
  for (let r = 0; r < 8; r += 1) {
    const rowStr = rows[r] || '8';
    let c = 0;
    for (const ch of rowStr) {
      if (c >= 8) break;
      if (/[1-8]/.test(ch)) {
        c += Number(ch);
      } else {
        board[r][c] = ch;
        c += 1;
      }
    }
  }

  const castling = {
    K: castlingStr.includes('K'),
    Q: castlingStr.includes('Q'),
    k: castlingStr.includes('k'),
    q: castlingStr.includes('q'),
  };

  let enPassant = null;
  if (epStr && epStr !== '-' && /^[a-h][1-8]$/.test(epStr)) {
    enPassant = nameToSquare(epStr);
  }

  return {
    fen: safeFen,
    board,
    turn: turnChar === 'b' ? 'black' : 'white',
    castling,
    enPassant,
  };
}

function loadAcademyBoardPosition(fenString, highlights = []) {
  clearTimeout(academyUI.demoReplayTimer);
  clearTimeout(academyUI.aiReplyTimer);
  clearTimeout(academyUI.fxTimer);
  const parsed = parseFenToAcademyBoard(fenString);
  academyUI.boardState = {
    ...parsed,
    selected: null,
    legalMoves: [],
    lastMove: null,
    highlights: Array.isArray(highlights) ? [...highlights] : [],
    feedbackSquares: [],
    activeTacticalFx: null,
  };
  renderAcademyBoard();
}

function triggerAcademyTacticalFx(tacticalEvents) {
  clearTimeout(academyUI.fxTimer);
  if (!tacticalEvents || !tacticalEvents.items || !tacticalEvents.items.length) {
    academyUI.boardState.activeTacticalFx = null;
    renderTacticalFxLayer(academyTacticalFxLayer, null, academyUI.flipped);
    return;
  }
  academyUI.boardState.activeTacticalFx = {
    ...tacticalEvents,
    triggerId: `acad-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  };
  renderTacticalFxLayer(academyTacticalFxLayer, academyUI.boardState.activeTacticalFx, academyUI.flipped);
  academyUI.fxTimer = setTimeout(() => {
    academyUI.boardState.activeTacticalFx = null;
    renderTacticalFxLayer(academyTacticalFxLayer, null, academyUI.flipped);
  }, 2200);
}

function setAcademyTutorFeedback(kicker, title, body, tone = 'neutral') {
  const box = document.querySelector('#academyTutorFeedbackBox');
  const kickerEl = document.querySelector('#academyTutorFeedbackKicker');
  const titleEl = document.querySelector('#academyTutorFeedbackTitle');
  const bodyEl = document.querySelector('#academyTutorFeedbackBody');
  if (!box || !kickerEl || !titleEl || !bodyEl) return;

  box.classList.remove('tone-success', 'tone-error', 'tone-hint', 'tone-neutral');
  box.classList.add(`tone-${tone}`);
  kickerEl.textContent = kicker;
  titleEl.textContent = title;
  bodyEl.textContent = body;
}

function renderAcademyBoard() {
  if (!academyBoardEl) return;
  academyBoardEl.innerHTML = '';
  const bs = academyUI.boardState;
  const rows = academyUI.flipped ? [...Array(8).keys()].reverse() : [...Array(8).keys()];
  const cols = academyUI.flipped ? [...Array(8).keys()].reverse() : [...Array(8).keys()];

  rows.forEach((row, displayRow) => {
    cols.forEach((col, displayCol) => {
      const piece = bs.board[row]?.[col];
      const sqObj = { r: row, c: col };
      const sqName = squareName(sqObj);
      const legalMove = bs.legalMoves.find((m) => m.to.r === row && m.to.c === col);
      const isHighlighted = bs.highlights.includes(sqName);
      const fb = bs.feedbackSquares.find((f) => f.square === sqName);

      const button = document.createElement('button');
      button.type = 'button';
      button.className = `square ${(row + col) % 2 ? 'dark' : ''}`;
      button.dataset.row = row;
      button.dataset.col = col;
      button.dataset.square = sqName;
      button.setAttribute('role', 'gridcell');
      button.setAttribute('aria-label', `${sqName}${piece ? ` ${pieceName(piece)}` : ''}`);

      if (bs.selected?.r === row && bs.selected?.c === col) button.classList.add('selected');
      if (legalMove) button.classList.add(legalMove.capture || legalMove.enPassant ? 'capture' : 'legal');
      if ([bs.lastMove?.from, bs.lastMove?.to].some((mSq) => mSq?.r === row && mSq?.c === col)) {
        button.classList.add('last-move');
      }
      if (isHighlighted) button.classList.add('academy-highlight-square');
      if (fb) button.classList.add(fb.type === 'correct' ? 'academy-square-correct' : 'academy-square-wrong');
      if (
        isKingInCheck(bs.board, bs.turn) &&
        piece?.toLowerCase() === 'k' &&
        colorOf(piece) === bs.turn
      ) {
        button.classList.add('in-check');
      }

      if (displayCol === 0) button.insertAdjacentHTML('beforeend', `<span class="rank-coord">${8 - row}</span>`);
      if (displayRow === 7) button.insertAdjacentHTML('beforeend', `<span class="coord">${FILES[col]}</span>`);
      if (piece) {
        button.insertAdjacentHTML(
          'beforeend',
          `<span class="piece ${colorOf(piece) === 'black' ? 'black' : 'white'}">${PIECES[piece]}</span>`
        );
      }
      academyBoardEl.appendChild(button);
    });
  });

  renderTacticalFxLayer(academyTacticalFxLayer, bs.activeTacticalFx, academyUI.flipped);
}

function renderAcademyView() {
  renderAcademyDashboard();
  const dashboardEl = document.querySelector('#academyDashboardSection');
  const workspaceEl = document.querySelector('#academyLessonWorkspace');
  const toggleBtn = document.querySelector('#academyToggleDashboardBtn');

  if (academyUI.mode === 'lesson') {
    dashboardEl?.classList.add('is-hidden');
    workspaceEl?.classList.remove('is-hidden');
    if (toggleBtn) toggleBtn.textContent = '← All 6 Modules & Progress Dashboard';
    renderAcademyLessonWorkspace();
  } else {
    dashboardEl?.classList.remove('is-hidden');
    workspaceEl?.classList.add('is-hidden');
    if (toggleBtn) toggleBtn.textContent = 'Resume Active Lesson →';
  }
}

function renderAcademyDashboard() {
  const totalLessons = ALL_ACADEMY_LESSONS.length;
  const completedEntries = Object.entries(academyProgress.completedLessons);
  const passedCount = completedEntries.filter(([, data]) => data?.passed).length;
  const totalPossibleMarks = ALL_ACADEMY_LESSONS.reduce((sum, lesson) => sum + getLessonMaxMarks(lesson), 0);
  const earnedMarks = ALL_ACADEMY_LESSONS.reduce(
    (sum, lesson) => sum + (Number(academyProgress.completedLessons[lesson.id]?.bestMarks) || 0),
    0
  );
  const testedLessonsCount = completedEntries.length;
  const testedPossibleMarks = completedEntries.reduce((sum, [id]) => {
    const l = getAcademyLessonById(id);
    return sum + getLessonMaxMarks(l);
  }, 0);
  const testedEarnedMarks = completedEntries.reduce((sum, [, data]) => sum + (Number(data?.bestMarks) || 0), 0);
  const avgPct = testedPossibleMarks > 0 ? Math.round((testedEarnedMarks / testedPossibleMarks) * 100) : 0;
  const avgMarks = testedLessonsCount ? ((avgPct / 100) * 5).toFixed(1) : null;

  const recommended = getRecommendedAcademyLesson();
  const currentModule = ACADEMY_MODULES.find((m) => m.id === recommended.moduleId) || ACADEMY_MODULES[0];

  // Hero recommended card
  const nextTitleEl = document.querySelector('#academyNextLessonTitle');
  const nextDescEl = document.querySelector('#academyNextLessonDesc');
  if (nextTitleEl) {
    nextTitleEl.textContent = `Module ${recommended.moduleNumber} · Lesson ${recommended.lessonNumber}: ${recommended.title}`;
  }
  if (nextDescEl) {
    nextDescEl.textContent = recommended.subtitle;
  }

  // Stats grid
  const statCompletedEl = document.querySelector('#academyStatCompleted');
  const progressFillEl = document.querySelector('#academyOverallProgressFill');
  const statModNameEl = document.querySelector('#academyStatModuleName');
  const statTotalMarksEl = document.querySelector('#academyStatTotalMarks');
  const statAvgMarksEl = document.querySelector('#academyStatAvgMarks');
  const statStreakEl = document.querySelector('#academyStatStreak');
  const statUnlockedEl = document.querySelector('#academyStatUnlockedCount');
  const statWeakHeadlineEl = document.querySelector('#academyStatWeakHeadline');
  const statWeakListEl = document.querySelector('#academyStatWeakList');

  const pctCompleted = Math.round((passedCount / totalLessons) * 100);
  if (statCompletedEl) statCompletedEl.textContent = `${passedCount} / ${totalLessons}`;
  if (progressFillEl) progressFillEl.style.width = `${pctCompleted}%`;
  if (statModNameEl) statModNameEl.textContent = `Current: ${currentModule.title}`;
  if (statTotalMarksEl) statTotalMarksEl.textContent = `${earnedMarks} / ${totalPossibleMarks} Marks`;
  if (statAvgMarksEl) {
    statAvgMarksEl.textContent = avgMarks
      ? `Average accuracy: ${avgPct}% (${avgMarks} / 5.0 eq.) across ${testedLessonsCount} tested lesson${testedLessonsCount === 1 ? '' : 's'}`
      : 'Average score: — / 5.0 (Take your first lesson test)';
  }
  if (statStreakEl) {
    const days = academyProgress.streakDays || 1;
    statStreakEl.textContent = `${days} Day${days === 1 ? '' : 's'} Active Streak`;
  }
  if (statUnlockedEl) {
    const unlockedCount = ALL_ACADEMY_LESSONS.filter((l) => isAcademyLessonUnlocked(l.id)).length;
    statUnlockedEl.textContent = `${unlockedCount} of ${totalLessons} lessons unlocked · Score 4/5+ to advance`;
  }

  // Weak topics radar
  const weakLessons = ALL_ACADEMY_LESSONS.filter((lesson) => {
    const rec = academyProgress.completedLessons[lesson.id];
    return rec && Number(rec.bestMarks) < getLessonPassMarks(lesson);
  });
  if (weakLessons.length > 0) {
    if (statWeakHeadlineEl) statWeakHeadlineEl.textContent = `${weakLessons.length} Topic${weakLessons.length === 1 ? '' : 's'} Need Revision`;
    if (statWeakListEl) {
      statWeakListEl.textContent = `Recommended revision: ${weakLessons.map((l) => l.title).slice(0, 2).join(', ')}`;
    }
  } else if (testedLessonsCount > 0) {
    if (statWeakHeadlineEl) statWeakHeadlineEl.textContent = 'Strong Mastery';
    if (statWeakListEl) statWeakListEl.textContent = 'All tested lessons passed with 80%+ mastery marks!';
  } else {
    if (statWeakHeadlineEl) statWeakHeadlineEl.textContent = 'All Clear';
    if (statWeakListEl) statWeakListEl.textContent = 'Complete lesson tests to spot topics needing revision.';
  }

  // Module filters
  document.querySelectorAll('#academyModuleFilters [data-module-filter]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.moduleFilter === academyUI.moduleFilter);
  });

  // Render modules roadmap grid
  const container = document.querySelector('#academyModulesContainer');
  if (!container) return;

  const visibleModules =
    academyUI.moduleFilter === 'all'
      ? ACADEMY_MODULES
      : ACADEMY_MODULES.filter((m) => m.id === academyUI.moduleFilter);

  container.innerHTML = visibleModules
    .map((mod) => {
      const modPassed = mod.lessons.filter((l) => academyProgress.completedLessons[l.id]?.passed).length;
      const modTotal = mod.lessons.length;
      const modMarks = mod.lessons.reduce(
        (sum, l) => sum + (Number(academyProgress.completedLessons[l.id]?.bestMarks) || 0),
        0
      );
      const modPossibleMarks = mod.lessons.reduce((sum, l) => sum + getLessonMaxMarks(l), 0);

      const lessonsHtml = mod.lessons
        .map((lesson) => {
          const unlocked = isAcademyLessonUnlocked(lesson.id);
          const record = academyProgress.completedLessons[lesson.id];
          const passed = Boolean(record?.passed);
          const bestMarks = record?.bestMarks ?? null;
          const isRecommended = recommended.id === lesson.id;
          const maxMarks = getLessonMaxMarks(lesson);
          const passMarks = getLessonPassMarks(lesson);

          let statusBadge = '<span class="academy-lesson-badge badge-locked">🔒 Locked · Pass Previous (4/5+)</span>';
          if (passed) {
            statusBadge = `<span class="academy-lesson-badge badge-passed">✓ Passed · ${bestMarks}/${maxMarks} Marks</span>`;
          } else if (unlocked && bestMarks !== null) {
            statusBadge = `<span class="academy-lesson-badge badge-revision">↻ Retry · Best: ${bestMarks}/${maxMarks} (Need ${passMarks}/${maxMarks})</span>`;
          } else if (unlocked) {
            statusBadge = `<span class="academy-lesson-badge badge-unlocked">${isRecommended ? '★ Up Next · Unlocked' : 'Unlocked · Ready'}</span>`;
          }

          const testBtnLabel =
            maxMarks === 10
              ? `10-Mark Test (${bestMarks !== null ? `${bestMarks}/10` : '10 Qs'})`
              : `${maxMarks}-Mark Test (${bestMarks !== null ? `${bestMarks}/${maxMarks}` : `${passMarks}/${maxMarks} to Pass`})`;

          const actionsHtml = unlocked
            ? `
                <button type="button" class="button button-primary academy-open-lesson-btn" data-open-lesson="${lesson.id}">
                  ${passed ? 'Review Lesson →' : 'Start Lesson →'}
                </button>
                <button type="button" class="button button-quiet academy-open-test-btn" data-open-lesson-test="${lesson.id}">
                  ${testBtnLabel}
                </button>
              `
            : `
                <button type="button" class="button button-locked academy-open-lesson-btn" data-open-lesson="${lesson.id}">
                  🔒 Locked · Score 4/5 on Previous Lesson
                </button>
              `;

          return `
            <article class="academy-lesson-card ${passed ? 'is-passed' : unlocked ? 'is-unlocked' : 'is-locked'} ${isRecommended ? 'is-recommended' : ''}">
              <div class="academy-lesson-card-top">
                <span class="academy-lesson-num">Module ${mod.number} · Lesson ${lesson.lessonNumber}</span>
                ${statusBadge}
              </div>
              <h4>${escapeHtml(lesson.title)}</h4>
              <p>${escapeHtml(lesson.subtitle)}</p>
              <div class="academy-lesson-meta">
                <span>4 Interactive Stages</span>
                <span>•</span>
                <span>${lesson.practice.length} Board Exercises</span>
                <span>•</span>
                <span>${maxMarks === 10 ? `10-Mark Test (10 Qs · Pass: ${passMarks}/10)` : `${maxMarks}-Mark Test (Pass: ${passMarks}/${maxMarks})`}</span>
              </div>
              <div class="academy-lesson-actions">
                ${actionsHtml}
              </div>
            </article>
          `;
        })
        .join('');

      return `
        <section class="academy-module-block" data-module-id="${mod.id}">
          <div class="academy-module-header">
            <div>
              <span class="section-kicker">${escapeHtml(mod.kicker)}</span>
              <h3>${escapeHtml(mod.title)}</h3>
              <p>${escapeHtml(mod.description)}</p>
            </div>
            <div class="academy-module-progress-pill">
              <strong>${modPassed} / ${modTotal} Lessons Passed</strong>
              <span>${modMarks} / ${modPossibleMarks} Marks Earned</span>
            </div>
          </div>
          <div class="academy-lessons-row">
            ${lessonsHtml}
          </div>
        </section>
      `;
    })
    .join('');
}

function openAcademyLesson(lessonId, initialStage = 'intro') {
  const lesson = getAcademyLessonById(lessonId);
  if (!isAcademyLessonUnlocked(lesson.id)) {
    const recLesson = getRecommendedAcademyLesson();
    const recMax = getLessonMaxMarks(recLesson);
    const recPass = getLessonPassMarks(recLesson);
    showToast(`🔒 Locked! Complete "${recLesson.title}" and pass its ${recMax}-Mark Test with at least ${recPass}/${recMax} marks first.`);
    return false;
  }
  academyUI.mode = 'lesson';
  academyUI.activeLessonId = lesson.id;
  academyUI.activeStage = initialStage;
  academyUI.demoIndex = 0;
  academyUI.practiceIndex = 0;
  academyUI.practiceSolved = {};
  academyUI.flipped = false;
  academyUI.assessment = {
    started: false,
    finished: false,
    currentIndex: 0,
    answeredCurrent: false,
    answers: [],
    resultReport: null,
  };
  academyProgress.lastActiveLessonId = lesson.id;
  saveAcademyProgress();

  renderAcademyView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  return true;
}

function switchAcademyStage(stageName) {
  const validStages = ['intro', 'demo', 'practice', 'assessment'];
  const nextStage = validStages.includes(stageName) ? stageName : 'intro';
  academyUI.activeStage = nextStage;
  renderAcademyLessonWorkspace();
}

function renderAcademyLessonWorkspace() {
  const lesson = getAcademyLessonById(academyUI.activeLessonId);
  const kickerEl = document.querySelector('#academyActiveModuleKicker');
  const titleEl = document.querySelector('#academyActiveLessonTitle');
  const bestBadgeEl = document.querySelector('#academyCurrentLessonBestBadge');
  const maxMarks = getLessonMaxMarks(lesson);

  if (kickerEl) kickerEl.textContent = `${lesson.moduleTitle} · Lesson ${lesson.lessonNumber}`;
  if (titleEl) titleEl.textContent = lesson.title;

  const rec = academyProgress.completedLessons[lesson.id];
  if (bestBadgeEl) {
    if (rec) {
      bestBadgeEl.textContent = `Best Score: ${rec.bestMarks}/${maxMarks} (${rec.passed ? 'Passed' : 'Revision'})`;
      bestBadgeEl.className = `academy-lesson-score-pill ${rec.passed ? 'is-passed' : 'is-revision'}`;
    } else {
      bestBadgeEl.textContent = `Not tested yet (0/${maxMarks})`;
      bestBadgeEl.className = 'academy-lesson-score-pill';
    }
  }

  // Update stepper active state
  document.querySelectorAll('#academyStageStepper [data-academy-stage]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.academyStage === academyUI.activeStage);
  });

  // Render active stage
  if (academyUI.activeStage === 'intro') {
    renderAcademyIntroStage(lesson);
  } else if (academyUI.activeStage === 'demo') {
    renderAcademyDemoStage(lesson);
  } else if (academyUI.activeStage === 'practice') {
    renderAcademyPracticeStage(lesson);
  } else if (academyUI.activeStage === 'assessment') {
    renderAcademyAssessmentStage(lesson);
  }
}

function setAcademyBanner(tagText, promptText) {
  const tagEl = document.querySelector('#academyBoardModeTag');
  const promptEl = document.querySelector('#academyBoardPromptText');
  if (tagEl) tagEl.textContent = tagText;
  if (promptEl) promptEl.textContent = promptText;
}

function updateAcademyStageFooter(prevLabel, prevAction, nextLabel, nextAction) {
  const prevBtn = document.querySelector('#academyPrevStageBtn');
  const nextBtn = document.querySelector('#academyNextStageBtn');
  if (prevBtn) {
    prevBtn.innerHTML = prevLabel;
    prevBtn.onclick = prevAction;
  }
  if (nextBtn) {
    nextBtn.innerHTML = nextLabel;
    nextBtn.onclick = nextAction;
  }
}

/* ----------------------------------------------------------------------------
   STAGE 1: INTRODUCTION & CONCEPT BREAKDOWN
   ---------------------------------------------------------------------------- */
function renderAcademyIntroStage(lesson) {
  loadAcademyBoardPosition(lesson.initialFen, lesson.highlightSquares || []);
  setAcademyBanner(
    'Stage 1 · Interactive Concept Board',
    'Click any piece or highlighted square on the chessboard to inspect its coordinates and legal moves!'
  );

  const stageContent = document.querySelector('#academyStageContent');
  if (!stageContent) return;

  const paragraphsHtml = (lesson.intro.paragraphs || [])
    .map((p) => `<p class="academy-body-paragraph">${escapeHtml(p)}</p>`)
    .join('');

  const conceptsHtml = (lesson.intro.keyConcepts || [])
    .map(
      (c) => `
      <div class="academy-concept-card">
        <strong>${escapeHtml(c.label)}</strong>
        <span>${escapeHtml(c.text)}</span>
      </div>
    `
    )
    .join('');

  stageContent.innerHTML = `
    <div class="academy-stage-panel">
      <div class="academy-stage-eyebrow">Stage 1 of 4 · Concept Introduction</div>
      <h4 class="academy-stage-headline">${escapeHtml(lesson.intro.headline)}</h4>
      <div class="academy-paragraphs-stack">
        ${paragraphsHtml}
      </div>
      <div class="academy-concepts-grid">
        ${conceptsHtml}
      </div>
    </div>
  `;

  setAcademyTutorFeedback(
    'Personal Chess Tutor · Interactive Board',
    'Click any piece on the chessboard!',
    'Tap any piece on the left board to highlight its legal moves and see how it works.',
    'neutral'
  );

  updateAcademyStageFooter(
    '← Back to Curriculum',
    () => {
      academyUI.mode = 'dashboard';
      renderAcademyView();
    },
    'Next: Visual Board Demonstration <span>→</span>',
    () => switchAcademyStage('demo')
  );
}

/* ----------------------------------------------------------------------------
   STAGE 2: VISUAL BOARD DEMONSTRATION
   ---------------------------------------------------------------------------- */
function renderAcademyDemoStage(lesson) {
  const demos = lesson.demos || [];
  const safeIndex = Math.max(0, Math.min(demos.length - 1, academyUI.demoIndex));
  academyUI.demoIndex = safeIndex;
  const activeDemo = demos[safeIndex] || {
    title: lesson.title,
    fen: lesson.initialFen,
    highlights: lesson.highlightSquares || [],
    explanation: '',
  };

  loadAcademyBoardPosition(activeDemo.fen, activeDemo.highlights || []);
  setAcademyBanner('Stage 2 · Visual Demonstration', activeDemo.title);

  const stageContent = document.querySelector('#academyStageContent');
  if (!stageContent) return;

  const tabsHtml = demos
    .map(
      (d, idx) => `
      <button type="button" class="academy-substep-btn ${idx === safeIndex ? 'active' : ''}" data-demo-step="${idx}">
        Demo ${idx + 1}: ${escapeHtml(d.title.replace(/^\d+\.\s*/, ''))}
      </button>
    `
    )
    .join('');

  const highlightBadges = (activeDemo.highlights || [])
    .map((sq) => `<span class="academy-sq-chip">${escapeHtml(sq)}</span>`)
    .join('');

  stageContent.innerHTML = `
    <div class="academy-stage-panel">
      <div class="academy-stage-eyebrow">Stage 2 of 4 · Interactive Board Demonstration (${safeIndex + 1} of ${demos.length})</div>
      <div class="academy-substep-tabs">${tabsHtml}</div>
      <div class="academy-demo-showcase">
        <h4>${escapeHtml(activeDemo.title)}</h4>
        <p class="academy-body-paragraph">${escapeHtml(activeDemo.explanation)}</p>
        <div class="academy-demo-squares-row">
          <span>Key highlighted squares on board:</span>
          <div class="academy-sq-chip-list">${highlightBadges || '<span class="academy-sq-chip">Full board</span>'}</div>
        </div>
        <div class="academy-demo-actions">
          <button type="button" class="button button-quiet" id="academyInlineReplayDemoBtn">▶ Animate Highlight Sequence on Board</button>
          ${
            safeIndex < demos.length - 1
              ? `<button type="button" class="button button-primary" id="academyNextDemoStepBtn">Show Demo ${safeIndex + 2} →</button>`
              : `<button type="button" class="button button-primary" id="academyGoPracticeFromDemoBtn">Start Guided Practice Exercises →</button>`
          }
        </div>
      </div>
    </div>
  `;

  setAcademyTutorFeedback(
    `Board Demo ${safeIndex + 1} of ${demos.length}`,
    activeDemo.title,
    'Watch the highlighted squares on the board, or click any piece to see its legal moves.',
    'neutral'
  );

  updateAcademyStageFooter(
    '← Stage 1: Introduction',
    () => switchAcademyStage('intro'),
    'Next: Guided Board Practice <span>→</span>',
    () => switchAcademyStage('practice')
  );
}

function animateCurrentDemoSequence() {
  const lesson = getAcademyLessonById(academyUI.activeLessonId);
  if (academyUI.activeStage !== 'demo') {
    switchAcademyStage('demo');
  }
  const activeDemo = lesson.demos?.[academyUI.demoIndex];
  if (!activeDemo) return;
  const squares = activeDemo.highlights || [];
  if (!squares.length) {
    loadAcademyBoardPosition(activeDemo.fen, []);
    return;
  }

  clearTimeout(academyUI.demoReplayTimer);
  let step = 0;
  academyUI.boardState.highlights = [];
  renderAcademyBoard();

  const tick = () => {
    if (step < squares.length) {
      const sqName = squares[step];
      academyUI.boardState.highlights = squares.slice(0, step + 1);
      const sqCoords = nameToSquare(sqName);
      triggerAcademyTacticalFx({
        items: [
          {
            type: 'CAPTURE',
            square: sqCoords,
            capturedGlyph: '★',
            points: 1,
            label: `Focus: ${sqName.toUpperCase()}`,
            badgeSquare: sqCoords,
          },
        ],
      });
      renderAcademyBoard();
      step += 1;
      academyUI.demoReplayTimer = setTimeout(tick, 620);
    } else {
      academyUI.boardState.highlights = [...squares];
      renderAcademyBoard();
    }
  };
  tick();
}

/* ----------------------------------------------------------------------------
   STAGE 3: GUIDED INTERACTIVE BOARD PRACTICE
   ---------------------------------------------------------------------------- */
function renderAcademyPracticeStage(lesson) {
  const practices = lesson.practice || [];
  const safeIndex = Math.max(0, Math.min(practices.length - 1, academyUI.practiceIndex));
  academyUI.practiceIndex = safeIndex;
  const activePractice = practices[safeIndex];
  if (!activePractice) return;

  const initialHighlights = activePractice.type === 'click-square' ? [] : [];
  loadAcademyBoardPosition(activePractice.fen, initialHighlights);
  setAcademyBanner(
    `Stage 3 · Guided Practice (${safeIndex + 1}/${practices.length})`,
    activePractice.prompt
  );

  const stageContent = document.querySelector('#academyStageContent');
  if (!stageContent) return;

  const isSolved = Boolean(academyUI.practiceSolved[safeIndex]);

  const tabsHtml = practices
    .map(
      (p, idx) => `
      <button type="button" class="academy-substep-btn ${idx === safeIndex ? 'active' : ''} ${academyUI.practiceSolved[idx] ? 'is-solved' : ''}" data-practice-step="${idx}">
        ${academyUI.practiceSolved[idx] ? '✓ ' : ''}Exercise ${idx + 1}
      </button>
    `
    )
    .join('');

  stageContent.innerHTML = `
    <div class="academy-stage-panel">
      <div class="academy-stage-eyebrow">Stage 3 of 4 · Hands-On Chessboard Practice</div>
      <div class="academy-substep-tabs">${tabsHtml}</div>
      <div class="academy-practice-card ${isSolved ? 'is-solved' : ''}">
        <div class="academy-practice-type-badge">
          ${activePractice.type === 'click-square' ? '🎯 Target Square Challenge' : '♟ Interactive Legal Move Challenge'}
        </div>
        <h4>${escapeHtml(activePractice.prompt)}</h4>
        <p class="academy-practice-instruction">
          ${
            activePractice.type === 'click-square'
              ? 'Click the correct target square directly on the interactive chessboard on the left.'
              : 'Click your piece on the chessboard to see its legal moves, then click the target destination square to play your move.'
          }
        </p>
        <div class="academy-practice-actions">
          <button type="button" class="button button-quiet" id="academyInlineHintBtn">💡 Ask Personal Tutor for a Hint</button>
          <button type="button" class="button button-quiet" id="academyInlineResetPracticeBtn">↻ Reset Board</button>
          ${
            safeIndex < practices.length - 1
              ? `<button type="button" class="button button-primary" id="academyNextPracticeStepBtn">Next Practice Challenge (${safeIndex + 2}/${practices.length}) →</button>`
              : `<button type="button" class="button button-primary" id="academyGoAssessmentFromPracticeBtn">Proceed to 5-Mark Mastery Test →</button>`
          }
        </div>
      </div>
    </div>
  `;

  if (isSolved) {
    setAcademyTutorFeedback(
      'Exercise Completed ✓',
      'Excellent work on this board challenge!',
      activePractice.successFeedback,
      'success'
    );
  } else {
    setAcademyTutorFeedback(
      'Your Turn on the Board',
      'Solve this challenge on the chessboard',
      activePractice.type === 'click-square'
        ? 'Click the target square on the board, or press "Ask Personal Tutor for a Hint".'
        : 'Click your piece on the board, then click its target destination square.',
      'neutral'
    );
  }

  updateAcademyStageFooter(
    '← Stage 2: Demonstration',
    () => switchAcademyStage('demo'),
    'Next: Summary & 5-Mark Test <span>→</span>',
    () => switchAcademyStage('assessment')
  );
}

/* ----------------------------------------------------------------------------
   STAGE 4: LESSON SUMMARY & AUTOMATIC 5-MARK ASSESSMENT (5 QUESTIONS × 1 MARK)
   ---------------------------------------------------------------------------- */
function renderAcademyAssessmentStage(lesson) {
  const stageContent = document.querySelector('#academyStageContent');
  if (!stageContent) return;

  const asm = academyUI.assessment;
  const questions = lesson.assessment || [];
  const maxMarks = getLessonMaxMarks(lesson);
  const passMarks = getLessonPassMarks(lesson);

  // Case A: Assessment not started yet -> Show Lesson Summary + Start Test CTA
  if (!asm.started && !asm.finished) {
    loadAcademyBoardPosition(lesson.initialFen, lesson.highlightSquares || []);
    setAcademyBanner(
      `Stage 4 · Summary & ${maxMarks}-Mark Mastery Test (${maxMarks} Qs)`,
      `Review the key takeaways below, then start your ${maxMarks}-Mark Assessment!`
    );

    const summaryListHtml = (lesson.summary || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    const existingRecord = academyProgress.completedLessons[lesson.id];
    const attemptHistoryHtml =
      existingRecord?.attempts?.length > 0
        ? `
        <div class="academy-attempts-mini">
          <span class="section-kicker">Your Previous Assessment Attempts (${existingRecord.attempts.length})</span>
          <div class="academy-attempts-chips">
            ${existingRecord.attempts
              .slice(-5)
              .reverse()
              .map(
                (att, i) =>
                  `<span class="academy-attempt-chip ${att.marks >= passMarks ? 'pass' : 'retry'}">Attempt #${
                    existingRecord.attempts.length - i
                  }: ${att.marks}/${maxMarks} (${att.percentage}%)</span>`
              )
              .join('')}
          </div>
        </div>
      `
        : '';

    stageContent.innerHTML = `
      <div class="academy-stage-panel">
        <div class="academy-stage-eyebrow">Stage 4 of 4 · Lesson Summary &amp; ${maxMarks}-Mark Assessment (${maxMarks} Qs)</div>
        <div class="academy-summary-box">
          <h4>Key Takeaways from ${escapeHtml(lesson.title)}</h4>
          <ul class="academy-summary-list">
            ${summaryListHtml}
          </ul>
        </div>

        <div class="academy-assessment-launch-card">
          <div class="academy-launch-badge">${maxMarks}-MARK LESSON ASSESSMENT (${maxMarks} Qs) · 1 MARK PER QUESTION</div>
          <h4>Ready to test your skills and ${lesson.id === 'm6-l2' ? 'graduate from the Academy' : 'unlock the next lesson'}?</h4>
          <p>You will answer <strong>${maxMarks} interactive questions</strong> (mixing multiple-choice questions and live chessboard challenges). Each correct answer awards <strong>1 Mark</strong>.</p>
          <ul class="academy-grading-rules">
            <li><span class="grade-dot excel"></span><strong>${maxMarks} / ${maxMarks} Marks (100%):</strong> Excellent Mastery — ${lesson.id === 'm6-l2' ? 'Academy Graduation' : 'Unlocks next lesson'}</li>
            <li><span class="grade-dot pass"></span><strong>${passMarks} / ${maxMarks} Marks (80%+):</strong> Passed — ${lesson.id === 'm6-l2' ? 'Academy Graduation' : 'Unlocks next lesson'}</li>
            <li><span class="grade-dot rev"></span><strong>${passMarks - 1} / ${maxMarks} or below (≤ ${Math.round(((passMarks - 1) / maxMarks) * 100)}%):</strong> Revision Recommended — Unlimited retries</li>
          </ul>
          ${attemptHistoryHtml}
          <button type="button" class="button button-primary academy-start-test-btn" id="academyStartAssessmentBtn">
            Start ${maxMarks}-Mark Assessment (${maxMarks} Qs) Now <span>→</span>
          </button>
        </div>
      </div>
    `;

    setAcademyTutorFeedback(
      'Personal Chess Tutor · Assessment Briefing',
      'Review the summary points above before starting',
      `During the ${maxMarks}-mark test (${maxMarks} Qs), some questions will ask you to play a move or click a square directly on the chessboard on the left!`,
      'neutral'
    );

    updateAcademyStageFooter(
      '← Stage 3: Guided Practice',
      () => switchAcademyStage('practice'),
      `Start ${maxMarks}-Mark Assessment <span>→</span>`,
      () => startAcademyAssessment()
    );
    return;
  }

  // Case B: Assessment in progress (Questions 1 to maxMarks)
  if (asm.started && !asm.finished) {
    const qIndex = Math.max(0, Math.min(questions.length - 1, asm.currentIndex));
    const question = questions[qIndex];
    if (!question) return;

    // Load question's board position if it has one, otherwise lesson's initialFen
    if (!asm.answeredCurrent) {
      loadAcademyBoardPosition(question.fen || lesson.initialFen, question.highlights || []);
    }

    setAcademyBanner(
      `${maxMarks}-Mark Test · Question ${qIndex + 1} of ${questions.length} (1 Mark)`,
      question.prompt
    );

    const currentAnswer = asm.answers[qIndex];
    const progressDots = questions
      .map((_, idx) => {
        const ans = asm.answers[idx];
        let cls = idx === qIndex ? 'current' : '';
        if (ans) cls += ans.isCorrect ? ' correct' : ' wrong';
        return `<span class="academy-q-dot ${cls}">Q${idx + 1}</span>`;
      })
      .join('');

    let interactionHtml = '';
    if (question.type === 'mcq') {
      interactionHtml = `
        <div class="academy-mcq-options">
          ${question.options
            .map((opt, optIdx) => {
              let btnClass = 'academy-mcq-btn';
              if (asm.answeredCurrent) {
                if (optIdx === question.correctIndex) btnClass += ' is-correct';
                else if (currentAnswer?.selectedIndex === optIdx) btnClass += ' is-wrong';
              }
              return `
                <button type="button" class="${btnClass}" data-mcq-option="${optIdx}" ${asm.answeredCurrent ? 'disabled' : ''}>
                  <span class="mcq-letter">${String.fromCharCode(65 + optIdx)}</span>
                  <span class="mcq-text">${escapeHtml(opt)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    } else if (question.type === 'board-square') {
      interactionHtml = `
        <div class="academy-board-task-callout ${asm.answeredCurrent ? (currentAnswer?.isCorrect ? 'is-correct' : 'is-wrong') : ''}">
          <strong>🎯 Interactive Board Question (1 Mark)</strong>
          <p>${
            asm.answeredCurrent
              ? currentAnswer?.isCorrect
                ? `✓ Correct! You identified ${currentAnswer.selectedText.toUpperCase()} (+1 Mark).`
                : `✗ You clicked ${currentAnswer?.selectedText?.toUpperCase() || 'a different square'} (0 Marks). Correct square: ${question.targetSquares.join(' or ').toUpperCase()}.`
              : 'Click the correct target square directly on the chessboard on the left to submit your 1-mark answer!'
          }</p>
        </div>
      `;
    } else if (question.type === 'board-move') {
      interactionHtml = `
        <div class="academy-board-task-callout ${asm.answeredCurrent ? (currentAnswer?.isCorrect ? 'is-correct' : 'is-wrong') : ''}">
          <strong>♟ Interactive Chessboard Move Question (1 Mark)</strong>
          <p>${
            asm.answeredCurrent
              ? currentAnswer?.isCorrect
                ? `✓ Correct Move Played (${currentAnswer.selectedText})! (+1 Mark)`
                : `✗ Move ${currentAnswer?.selectedText || ''} was not the solution (0 Marks). Winning move: ${question.acceptedMoves.join(' or ')}.`
              : 'Play the winning move directly on the chessboard on the left! Click your piece, then click its destination square.'
          }</p>
        </div>
      `;
    }

    const nextQButtonHtml = asm.answeredCurrent
      ? `
        <div class="academy-q-next-row">
          <button type="button" class="button button-primary" id="academyNextQuestionBtn">
            ${qIndex < questions.length - 1 ? `Next Question (Q${qIndex + 2} of ${questions.length}) →` : `Complete & Grade ${maxMarks}-Mark Test →`}
          </button>
        </div>
      `
      : '';

    stageContent.innerHTML = `
      <div class="academy-stage-panel">
        <div class="academy-q-topbar">
          <span class="academy-stage-eyebrow">Question ${qIndex + 1} of ${questions.length} · Worth 1 Mark</span>
          <div class="academy-q-dots">${progressDots}</div>
        </div>
        <h4 class="academy-q-prompt">${escapeHtml(question.prompt)}</h4>
        ${interactionHtml}
        ${nextQButtonHtml}
      </div>
    `;

    if (!asm.answeredCurrent) {
      setAcademyTutorFeedback(
        `${maxMarks}-Mark Assessment · Question ${qIndex + 1} of ${questions.length}`,
        question.type === 'mcq'
          ? 'Select the best answer from the choices above'
          : 'Complete this 1-mark challenge directly on the chessboard!',
        question.type === 'mcq'
          ? `Each question is worth 1 mark toward your ${maxMarks}-mark total.`
          : 'Interact with the chessboard on the left to submit your answer for this question.',
        'neutral'
      );
    }

    updateAcademyStageFooter(
      '← Cancel Test & View Summary',
      () => {
        academyUI.assessment.started = false;
        academyUI.assessment.finished = false;
        renderAcademyAssessmentStage(lesson);
      },
      asm.answeredCurrent
        ? qIndex < questions.length - 1
          ? `Question ${qIndex + 2} <span>→</span>`
          : `View Final ${maxMarks}-Mark Results <span>→</span>`
        : 'Answer Question Above to Continue',
      () => {
        if (asm.answeredCurrent) advanceAcademyAssessmentQuestion();
      }
    );
    return;
  }

  // Case C: Assessment Finished -> Render Results Report, Explanations, Attempt Log & Next Lesson Unlock
  if (asm.finished && asm.resultReport) {
    const report = asm.resultReport;
    const reportMax = report.maxMarks || maxMarks;
    const lessonIdx = ALL_ACADEMY_LESSONS.findIndex((l) => l.id === lesson.id);
    const nextLesson = ALL_ACADEMY_LESSONS[lessonIdx + 1] || null;

    setAcademyBanner(
      `Assessment Complete · ${report.totalMarks} / ${reportMax} Marks (${report.percentage}%)`,
      report.gradeLabel
    );

    const breakdownHtml = asm.answers
      .map(
        (ans, idx) => `
        <div class="academy-breakdown-row ${ans.isCorrect ? 'is-correct' : 'is-wrong'}">
          <div class="academy-breakdown-header">
            <span class="breakdown-q-num">Q${idx + 1}</span>
            <strong>${escapeHtml(ans.prompt)}</strong>
            <span class="breakdown-mark-pill ${ans.isCorrect ? 'mark-plus' : 'mark-zero'}">
              ${ans.isCorrect ? '+1 / 1 Mark ✓' : '0 / 1 Mark ✗'}
            </span>
          </div>
          <p class="breakdown-explanation">${escapeHtml(ans.explanation)}</p>
        </div>
      `
      )
      .join('');

    const rec = academyProgress.completedLessons[lesson.id];
    const attemptsHtml =
      rec?.attempts?.length > 0
        ? rec.attempts
            .slice(-5)
            .reverse()
            .map(
              (a, idx) =>
                `<span class="academy-attempt-chip ${a.marks >= passMarks ? 'pass' : 'retry'}">Attempt #${
                  rec.attempts.length - idx
                }: ${a.marks}/${reportMax} (${a.percentage}%)</span>`
            )
            .join('')
        : '';

    stageContent.innerHTML = `
      <div class="academy-stage-panel">
        <div class="academy-results-banner status-${escapeHtml(report.status)}">
          <div class="results-score-circle">
            <strong>${report.totalMarks}<span>/${reportMax}</span></strong>
            <small>${report.percentage}%</small>
          </div>
          <div class="results-banner-copy">
            <span class="section-kicker">${reportMax}-Mark Assessment Official Result</span>
            <h4>${escapeHtml(report.gradeLabel)}</h4>
            <p>${
              report.passed
                ? nextLesson
                  ? `Congratulations! You scored ${report.totalMarks}/${reportMax} Marks (${report.percentage}%) and unlocked "${nextLesson.title}"!`
                  : `Congratulations! You graduated from the final lesson of the Knightfall Chess Academy with ${report.totalMarks}/${reportMax} Marks!`
                : `You scored ${report.totalMarks}/${reportMax} Marks (${report.percentage}%). Review the explanations below and retry the assessment to score ${passMarks}/${reportMax}+ and ${nextLesson ? 'unlock the next lesson' : 'graduate'}!`
            }</p>
          </div>
        </div>

        <div class="academy-results-actions">
          <button type="button" class="button button-quiet" id="academyRetryAssessmentBtn">↻ Retry ${reportMax}-Mark Test</button>
          <button type="button" class="button button-quiet" id="academyReviewLessonBtn">📖 Review Lesson &amp; Demo</button>
          ${
            nextLesson && (report.passed || isAcademyLessonUnlocked(nextLesson.id))
              ? `<button type="button" class="button button-primary" id="academyContinueNextLessonBtn" data-next-lesson="${nextLesson.id}">Next Lesson: ${escapeHtml(nextLesson.title)} →</button>`
              : !nextLesson && report.passed
                ? `<button type="button" class="button button-primary" data-route="play">Play a Real Game in Play Arena ↗</button>`
                : ''
          }
        </div>

        <div class="academy-breakdown-list">
          <h5>Question-by-Question Breakdown &amp; Tutor Explanations</h5>
          ${breakdownHtml}
        </div>

        <div class="academy-attempts-mini">
          <span class="section-kicker">Lesson Attempt History</span>
          <div class="academy-attempts-chips">${attemptsHtml}</div>
        </div>
      </div>
    `;

    setAcademyTutorFeedback(
      `Assessment Graded · ${report.totalMarks}/${reportMax} Marks (${report.percentage}%)`,
      report.gradeLabel,
      report.passed
        ? 'Outstanding! Your progress has been saved to your Academy Dashboard and the next lesson is unlocked.'
        : `Take a moment to read the question explanations above, then click "Retry ${reportMax}-Mark Test" whenever you are ready.`,
      report.passed ? 'success' : 'error'
    );

    updateAcademyStageFooter(
      `← Retry ${reportMax}-Mark Test`,
      () => startAcademyAssessment(),
      nextLesson && (report.passed || isAcademyLessonUnlocked(nextLesson.id))
        ? `Continue to Lesson ${nextLesson.lessonNumber} <span>→</span>`
        : 'Back to Curriculum Roadmap <span>→</span>',
      () => {
        if (nextLesson && (report.passed || isAcademyLessonUnlocked(nextLesson.id))) {
          openAcademyLesson(nextLesson.id, 'intro');
        } else {
          academyUI.mode = 'dashboard';
          renderAcademyView();
        }
      }
    );
  }
}

function startAcademyAssessment() {
  const lesson = getAcademyLessonById(academyUI.activeLessonId);
  academyUI.activeStage = 'assessment';
  academyUI.assessment = {
    started: true,
    finished: false,
    currentIndex: 0,
    answeredCurrent: false,
    answers: [],
    resultReport: null,
  };
  renderAcademyAssessmentStage(lesson);
}

function recordAssessmentAnswer(isCorrect, selectedText, selectedIndex = null) {
  const lesson = getAcademyLessonById(academyUI.activeLessonId);
  const asm = academyUI.assessment;
  if (!asm.started || asm.finished || asm.answeredCurrent) return;

  const qIndex = asm.currentIndex;
  const question = lesson.assessment?.[qIndex];
  if (!question) return;

  asm.answeredCurrent = true;
  asm.answers[qIndex] = {
    questionId: question.id,
    prompt: question.prompt,
    isCorrect: Boolean(isCorrect),
    marks: isCorrect ? 1 : 0,
    selectedText,
    selectedIndex,
    explanation: question.explanation,
  };

  setAcademyTutorFeedback(
    isCorrect ? `Question ${qIndex + 1} · +1 Mark Earned!` : `Question ${qIndex + 1} · 0 Marks`,
    isCorrect ? '✓ Correct Answer!' : '✗ Not quite — here is why:',
    question.explanation,
    isCorrect ? 'success' : 'error'
  );

  renderAcademyAssessmentStage(lesson);
}

async function advanceAcademyAssessmentQuestion() {
  const lesson = getAcademyLessonById(academyUI.activeLessonId);
  const asm = academyUI.assessment;
  const questions = lesson.assessment || [];
  const maxMarks = getLessonMaxMarks(lesson);
  const passMarks = getLessonPassMarks(lesson);

  if (asm.currentIndex < questions.length - 1) {
    asm.currentIndex += 1;
    asm.answeredCurrent = false;
    renderAcademyAssessmentStage(lesson);
    return;
  }

  // Finalize Assessment & validate with backend API /api/academy/validate-assessment
  const payload = {
    lessonId: lesson.id,
    maxMarks,
    answers: asm.answers.map((a) => ({
      questionId: a.questionId,
      isCorrect: a.isCorrect,
    })),
  };

  let serverReport = null;
  try {
    const res = await fetch('/api/academy/validate-assessment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      serverReport = await res.json();
    }
  } catch {
    /* Fallback to deterministic local computation */
  }

  const totalMarks = asm.answers.reduce((sum, a) => sum + (a.isCorrect ? 1 : 0), 0);
  const percentage = Math.round((totalMarks / maxMarks) * 100);
  const passed = totalMarks >= passMarks;
  const status = totalMarks === maxMarks ? 'excellent' : passed ? 'passed' : 'revision_recommended';
  const gradeLabel =
    totalMarks === maxMarks
      ? `Excellent Mastery (${totalMarks}/${maxMarks})`
      : passed
        ? `Passed (${totalMarks}/${maxMarks})`
        : 'Revision Recommended (Retry Available)';

  asm.resultReport = serverReport || {
    ok: true,
    lessonId: lesson.id,
    totalMarks,
    maxMarks,
    percentage,
    passed,
    status,
    gradeLabel,
    evaluatedAt: new Date().toISOString(),
  };
  asm.finished = true;

  // Persist to academyProgress
  const existing = academyProgress.completedLessons[lesson.id] || {
    bestMarks: 0,
    passed: false,
    attempts: [],
  };
  existing.bestMarks = Math.max(Number(existing.bestMarks) || 0, asm.resultReport.totalMarks);
  existing.passed = Boolean(existing.passed || asm.resultReport.passed);
  existing.attempts = [
    ...(Array.isArray(existing.attempts) ? existing.attempts : []),
    {
      marks: asm.resultReport.totalMarks,
      percentage: asm.resultReport.percentage,
      timestamp: asm.resultReport.evaluatedAt,
    },
  ];
  academyProgress.completedLessons[lesson.id] = existing;

  // Unlock next sequential lesson if passed (>= 4/5)
  const lessonIdx = ALL_ACADEMY_LESSONS.findIndex((l) => l.id === lesson.id);
  const nextLesson = ALL_ACADEMY_LESSONS[lessonIdx + 1];
  if (existing.passed && nextLesson && !academyProgress.unlockedLessons.includes(nextLesson.id)) {
    academyProgress.unlockedLessons.push(nextLesson.id);
    showToast(`Unlocked ${nextLesson.title}!`);
  }

  saveAcademyProgress();
  renderAcademyLessonWorkspace();
}

/* ----------------------------------------------------------------------------
   INTERACTIVE CHESSBOARD CLICK HANDLER FOR ACADEMY (INTRO / DEMO / PRACTICE / TEST)
   ---------------------------------------------------------------------------- */
function explainPieceMovementForTutor(pieceChar, sqName, legalMovesCount) {
  const color = colorOf(pieceChar) === 'white' ? 'White' : 'Black';
  const kind = pieceChar.toLowerCase();
  const descriptions = {
    p: `${color} Pawn on ${sqName.toUpperCase()}: Moves 1 square forward (2 from start) and captures diagonally. (${legalMovesCount} legal move${legalMovesCount === 1 ? '' : 's'})`,
    r: `${color} Rook on ${sqName.toUpperCase()}: Slides straight along ranks and files (5 pts). (${legalMovesCount} legal square${legalMovesCount === 1 ? '' : 's'})`,
    n: `${color} Knight on ${sqName.toUpperCase()}: Jumps in an L-shape (2+1) and leaps over pieces (3 pts). (${legalMovesCount} legal jump${legalMovesCount === 1 ? '' : 's'})`,
    b: `${color} Bishop on ${sqName.toUpperCase()}: Glides diagonally on its square color (3 pts). (${legalMovesCount} legal square${legalMovesCount === 1 ? '' : 's'})`,
    q: `${color} Queen on ${sqName.toUpperCase()}: Combines Rook + Bishop lines in any direction (9 pts). (${legalMovesCount} legal square${legalMovesCount === 1 ? '' : 's'})`,
    k: `${color} King on ${sqName.toUpperCase()}: Steps 1 square safely in any direction. (${legalMovesCount} legal step${legalMovesCount === 1 ? '' : 's'})`,
  };
  return descriptions[kind] || `${color} piece on ${sqName.toUpperCase()}`;
}

function handleAcademyBoardClick(event) {
  const squareButton = event.target.closest('.square');
  if (!squareButton) return;

  const row = Number(squareButton.dataset.row);
  const col = Number(squareButton.dataset.col);
  const sqObj = { r: row, c: col };
  const sqName = squareName(sqObj);
  const bs = academyUI.boardState;
  const lesson = getAcademyLessonById(academyUI.activeLessonId);

  // 1. Handle 5-Mark Assessment interactive board questions ('board-square' & 'board-move')
  if (
    academyUI.activeStage === 'assessment' &&
    academyUI.assessment.started &&
    !academyUI.assessment.finished &&
    !academyUI.assessment.answeredCurrent
  ) {
    const question = lesson.assessment?.[academyUI.assessment.currentIndex];
    if (!question) return;

    if (question.type === 'board-square') {
      const isCorrect = (question.targetSquares || []).some((t) => t.toLowerCase() === sqName.toLowerCase());
      bs.feedbackSquares = [{ square: sqName, type: isCorrect ? 'correct' : 'wrong' }];
      if (isCorrect) {
        triggerAcademyTacticalFx({
          items: [
            {
              type: 'CAPTURE',
              square: sqObj,
              capturedGlyph: '✓',
              points: 1,
              label: `+1 Mark · ${sqName.toUpperCase()}`,
              badgeSquare: sqObj,
            },
          ],
        });
      }
      renderAcademyBoard();
      recordAssessmentAnswer(isCorrect, sqName);
      return;
    }

    if (question.type === 'board-move') {
      const selectedMove = bs.legalMoves.find((m) => m.to.r === row && m.to.c === col);
      if (selectedMove) {
        if (selectedMove.promotion) selectedMove.promotionPiece = 'q';
        const uci = moveToUci(selectedMove);
        const baseUci = uci.slice(0, 4);
        const isCorrect = (question.acceptedMoves || []).some(
          (acc) => acc.toLowerCase() === uci.toLowerCase() || acc.toLowerCase() === baseUci.toLowerCase()
        );

        const beforeBoard = cloneBoard(bs.board);
        const next = nextPosition(bs.board, bs.castling, selectedMove);
        const notation = notationForOnBoard(selectedMove, beforeBoard, bs.castling);
        const tacticalEvents = analyzeTacticalEvents(
          selectedMove,
          beforeBoard,
          next.board,
          null,
          bs.turn,
          notation,
          next.captured,
          next.castling,
          next.enPassant
        );

        bs.board = next.board;
        bs.castling = next.castling;
        bs.enPassant = next.enPassant;
        bs.lastMove = { from: selectedMove.from, to: selectedMove.to };
        bs.selected = null;
        bs.legalMoves = [];
        bs.feedbackSquares = [{ square: sqName, type: isCorrect ? 'correct' : 'wrong' }];
        triggerAcademyTacticalFx(tacticalEvents);
        renderAcademyBoard();
        recordAssessmentAnswer(isCorrect, `${notation} (${baseUci})`);
        return;
      }

      // Otherwise select a piece of the active turn
      const clickedPiece = bs.board[row]?.[col];
      if (clickedPiece && colorOf(clickedPiece) === bs.turn) {
        bs.selected = sqObj;
        bs.legalMoves = pseudoMoves(sqObj, bs.board, bs.castling, bs.enPassant).filter((m) =>
          isLegalOnBoard(m, bs.board, bs.castling)
        );
      } else {
        bs.selected = null;
        bs.legalMoves = [];
      }
      renderAcademyBoard();
      return;
    }
  }

  // 2. Handle Guided Practice Stage ('click-square' & 'move' exercises)
  if (academyUI.activeStage === 'practice') {
    const activePractice = lesson.practice?.[academyUI.practiceIndex];
    if (!activePractice) return;

    if (activePractice.type === 'click-square') {
      const isCorrect = (activePractice.targetSquares || []).some(
        (t) => t.toLowerCase() === sqName.toLowerCase()
      );
      bs.feedbackSquares = [{ square: sqName, type: isCorrect ? 'correct' : 'wrong' }];
      if (isCorrect) {
        academyUI.practiceSolved[academyUI.practiceIndex] = true;
        triggerAcademyTacticalFx({
          items: [
            {
              type: 'CAPTURE',
              square: sqObj,
              capturedGlyph: '★',
              points: 1,
              label: `✓ Target: ${sqName.toUpperCase()}`,
              badgeSquare: sqObj,
            },
          ],
        });
        renderAcademyPracticeStage(lesson);
        academyUI.boardState.feedbackSquares = [{ square: sqName, type: 'correct' }];
        renderAcademyBoard();
      } else {
        renderAcademyBoard();
        const fileLetter = sqName[0].toUpperCase();
        const rankNum = sqName[1];
        setAcademyTutorFeedback(
          `You Clicked ${sqName.toUpperCase()} (File ${fileLetter}, Rank ${rankNum})`,
          'Not quite that square — let’s check the coordinates!',
          `${activePractice.errorFeedback} (Remember: files a–h run left-to-right along the bottom, and ranks 1–8 run bottom-to-top.)`,
          'error'
        );
      }
      return;
    }

    if (activePractice.type === 'move') {
      const selectedMove = bs.legalMoves.find((m) => m.to.r === row && m.to.c === col);
      if (selectedMove) {
        if (selectedMove.promotion) selectedMove.promotionPiece = 'q';
        const uci = moveToUci(selectedMove);
        const baseUci = uci.slice(0, 4);
        const isTargetMove = (activePractice.acceptedMoves || []).some(
          (acc) => acc.toLowerCase() === uci.toLowerCase() || acc.toLowerCase() === baseUci.toLowerCase()
        );

        if (isTargetMove) {
          const beforeBoard = cloneBoard(bs.board);
          const next = nextPosition(bs.board, bs.castling, selectedMove);
          const notation = notationForOnBoard(selectedMove, beforeBoard, bs.castling);
          const tacticalEvents = analyzeTacticalEvents(
            selectedMove,
            beforeBoard,
            next.board,
            null,
            bs.turn,
            notation,
            next.captured,
            next.castling,
            next.enPassant
          );

          bs.board = next.board;
          bs.castling = next.castling;
          bs.enPassant = next.enPassant;
          bs.turn = otherColor(bs.turn);
          bs.lastMove = { from: selectedMove.from, to: selectedMove.to };
          bs.selected = null;
          bs.legalMoves = [];
          bs.feedbackSquares = [{ square: sqName, type: 'correct' }];
          academyUI.practiceSolved[academyUI.practiceIndex] = true;

          // Update practice card solved state
          document.querySelector('.academy-practice-card')?.classList.add('is-solved');
          document
            .querySelector(`[data-practice-step="${academyUI.practiceIndex}"]`)
            ?.classList.add('is-solved');

          triggerAcademyTacticalFx(tacticalEvents);
          renderAcademyBoard();
          setAcademyTutorFeedback(
            `✓ Brilliant Move Played: ${notation} (${baseUci})`,
            'Exercise Solved!',
            activePractice.successFeedback,
            'success'
          );

          // If this exercise has a live Coach AI reply (e.g., Module 6 Guided Mini-Game), play it after 650ms!
          if (activePractice.aiReply) {
            clearTimeout(academyUI.aiReplyTimer);
            academyUI.aiReplyTimer = setTimeout(() => {
              const replyFrom = nameToSquare(activePractice.aiReply.from);
              const replyTo = nameToSquare(activePractice.aiReply.to);
              const aiLegal = allLegalMovesOnBoard(bs.board, bs.turn, bs.castling, bs.enPassant);
              const aiMove = aiLegal.find(
                (m) =>
                  m.from.r === replyFrom.r &&
                  m.from.c === replyFrom.c &&
                  m.to.r === replyTo.r &&
                  m.to.c === replyTo.c
              );
              if (aiMove) {
                const beforeAi = cloneBoard(bs.board);
                const afterAi = nextPosition(bs.board, bs.castling, aiMove);
                const aiSan = notationForOnBoard(aiMove, beforeAi, bs.castling);
                const aiFx = analyzeTacticalEvents(
                  aiMove,
                  beforeAi,
                  afterAi.board,
                  null,
                  bs.turn,
                  aiSan,
                  afterAi.captured,
                  afterAi.castling,
                  afterAi.enPassant
                );
                bs.board = afterAi.board;
                bs.castling = afterAi.castling;
                bs.enPassant = afterAi.enPassant;
                bs.turn = otherColor(bs.turn);
                bs.lastMove = { from: aiMove.from, to: aiMove.to };
                triggerAcademyTacticalFx(aiFx);
                renderAcademyBoard();
                setAcademyTutorFeedback(
                  `Coach AI Replied: ${aiSan}`,
                  activePractice.aiReply.note,
                  activePractice.successFeedback,
                  'success'
                );
              }
            }, 680);
          }
          return;
        }

        // Student played a legal move, but not the lesson's target solution -> Explain WHY!
        const beforeBoard = cloneBoard(bs.board);
        const next = nextPosition(bs.board, bs.castling, selectedMove);
        const playedSan = notationForOnBoard(selectedMove, beforeBoard, bs.castling);
        const enemyColor = otherColor(bs.turn);
        const landsOnAttackedSquare = isSquareAttacked(next.board, selectedMove.to, enemyColor);

        bs.selected = null;
        bs.legalMoves = [];
        bs.feedbackSquares = [{ square: sqName, type: 'wrong' }];
        renderAcademyBoard();

        const extraReason = landsOnAttackedSquare
          ? ` Also watch out: ${sqName.toUpperCase()} is guarded by an opponent's piece!`
          : '';
        setAcademyTutorFeedback(
          `You Tried ${playedSan} (${baseUci}) — Let’s See Why Another Move Is Stronger`,
          'That move is legal, but it doesn’t achieve our lesson goal!',
          `${activePractice.errorFeedback}${extraReason} Try again on the board or click "Ask Tutor for Hint".`,
          'error'
        );
        return;
      }

      // Clicking a piece to select or clicking an illegal square
      const clickedPiece = bs.board[row]?.[col];
      if (clickedPiece && colorOf(clickedPiece) === bs.turn) {
        bs.selected = sqObj;
        bs.legalMoves = pseudoMoves(sqObj, bs.board, bs.castling, bs.enPassant).filter((m) =>
          isLegalOnBoard(m, bs.board, bs.castling)
        );
        bs.feedbackSquares = [];
        renderAcademyBoard();
        setAcademyTutorFeedback(
          `Selected ${capitalize(colorOf(clickedPiece))} ${capitalize(pieceName(clickedPiece))} on ${sqName.toUpperCase()}`,
          `${bs.legalMoves.length} legal destination square${bs.legalMoves.length === 1 ? '' : 's'} highlighted on the board`,
          'Now click one of the highlighted legal destination squares on the chessboard to complete your move.',
          'neutral'
        );
      } else if (bs.selected) {
        // Student had a piece selected and clicked a non-legal square -> Explain why that move is illegal!
        const selectedPiece = bs.board[bs.selected.r]?.[bs.selected.c];
        const pieceLabel = selectedPiece ? capitalize(pieceName(selectedPiece)) : 'Piece';
        bs.feedbackSquares = [{ square: sqName, type: 'wrong' }];
        renderAcademyBoard();
        setAcademyTutorFeedback(
          `Illegal Square for ${pieceLabel} (${squareName(bs.selected).toUpperCase()} → ${sqName.toUpperCase()})`,
          `Why can’t the ${pieceLabel} move to ${sqName.toUpperCase()}?`,
          `The ${pieceLabel} on ${squareName(bs.selected).toUpperCase()} can only move to its highlighted legal squares (shown with green dots or capture rings) and can never leave your King in check.`,
          'error'
        );
      }
      return;
    }
  }

  // 3. Handle Intro & Demo Stage Interactive Board Exploration
  const clickedPiece = bs.board[row]?.[col];
  if (clickedPiece) {
    const pieceColor = colorOf(clickedPiece);
    const legalForPiece = pseudoMoves(sqObj, bs.board, bs.castling, bs.enPassant).filter((m) =>
      isLegalOnBoard(m, bs.board, bs.castling)
    );
    bs.selected = sqObj;
    bs.legalMoves = legalForPiece;
    renderAcademyBoard();
    setAcademyTutorFeedback(
      `Interactive Piece Explorer · ${sqName.toUpperCase()}`,
      `${capitalize(pieceColor)} ${capitalize(pieceName(clickedPiece))} Selected`,
      explainPieceMovementForTutor(clickedPiece, sqName, legalForPiece.length),
      'neutral'
    );
  } else {
    bs.selected = null;
    bs.legalMoves = [];
    renderAcademyBoard();
    const isLight = (row + col) % 2 === 0 ? 'Light Square' : 'Dark Square';
    setAcademyTutorFeedback(
      `Square Coordinate Inspector · ${sqName.toUpperCase()}`,
      `Square ${sqName.toUpperCase()} (File ${sqName[0].toUpperCase()}, Rank ${sqName[1]} · ${isLight})`,
      'Click any chess piece on the board to inspect all of its legal moves and movement rules.',
      'neutral'
    );
  }
}

function showAcademyHint() {
  const lesson = getAcademyLessonById(academyUI.activeLessonId);
  if (academyUI.activeStage === 'practice') {
    const activePractice = lesson.practice?.[academyUI.practiceIndex];
    if (activePractice) {
      setAcademyTutorFeedback(
        '💡 Personal Chess Tutor Hint',
        'Here is a clue to guide you without spoiling the move:',
        activePractice.hint,
        'hint'
      );
      return;
    }
  }
  if (
    academyUI.activeStage === 'assessment' &&
    academyUI.assessment.started &&
    !academyUI.assessment.finished
  ) {
    setAcademyTutorFeedback(
      '💡 Assessment Guidance',
      'Apply the C-C-T Checklist (Checks, Captures, Threats)',
      'During the 5-mark mastery test, look closely at undefended pieces, checks against the enemy King, and the key rules from this lesson!',
      'hint'
    );
    return;
  }
  setAcademyTutorFeedback(
    '💡 Personal Chess Tutor Tip',
    lesson.title,
    lesson.summary?.[0] || 'Click any piece on the chessboard to see its legal squares highlighted!',
    'hint'
  );
}

// Academy DOM Event Listeners
academyBoardEl?.addEventListener('click', handleAcademyBoardClick);

document.querySelector('#academyStartRecommendedBtn')?.addEventListener('click', () => {
  const rec = getRecommendedAcademyLesson();
  openAcademyLesson(rec.id, 'intro');
});

document.querySelector('#academyToggleDashboardBtn')?.addEventListener('click', () => {
  academyUI.mode = academyUI.mode === 'lesson' ? 'dashboard' : 'lesson';
  renderAcademyView();
});

document.querySelector('#academyBackToRoadmapBtn')?.addEventListener('click', () => {
  academyUI.mode = 'dashboard';
  renderAcademyView();
});

document.querySelector('#academyModuleFilters')?.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-module-filter]');
  if (!btn) return;
  academyUI.moduleFilter = btn.dataset.moduleFilter;
  renderAcademyDashboard();
});

document.querySelector('#academyStageStepper')?.addEventListener('click', (event) => {
  const tab = event.target.closest('[data-academy-stage]');
  if (!tab) return;
  switchAcademyStage(tab.dataset.academyStage);
});

document.querySelector('#academyResetBoardBtn')?.addEventListener('click', () => {
  renderAcademyLessonWorkspace();
  showToast('Lesson board position reset.');
});

document.querySelector('#academyAnimateDemoBtn')?.addEventListener('click', () => {
  animateCurrentDemoSequence();
});

document.querySelector('#academyHintBtn')?.addEventListener('click', () => {
  showAcademyHint();
});

document.querySelector('#academyFlipBoardBtn')?.addEventListener('click', () => {
  academyUI.flipped = !academyUI.flipped;
  renderAcademyBoard();
});

// Delegated click handlers inside #academyView
document.querySelector('#academyView')?.addEventListener('click', (event) => {
  const openLessonBtn = event.target.closest('[data-open-lesson]');
  if (openLessonBtn) {
    openAcademyLesson(openLessonBtn.dataset.openLesson, 'intro');
    return;
  }

  const openTestBtn = event.target.closest('[data-open-lesson-test]');
  if (openTestBtn) {
    const opened = openAcademyLesson(openTestBtn.dataset.openLessonTest, 'assessment');
    if (opened) startAcademyAssessment();
    return;
  }

  const demoStepBtn = event.target.closest('[data-demo-step]');
  if (demoStepBtn) {
    academyUI.demoIndex = Number(demoStepBtn.dataset.demoStep);
    renderAcademyDemoStage(getAcademyLessonById(academyUI.activeLessonId));
    return;
  }

  const practiceStepBtn = event.target.closest('[data-practice-step]');
  if (practiceStepBtn) {
    academyUI.practiceIndex = Number(practiceStepBtn.dataset.practiceStep);
    renderAcademyPracticeStage(getAcademyLessonById(academyUI.activeLessonId));
    return;
  }

  if (event.target.closest('#academyInlineReplayDemoBtn')) {
    animateCurrentDemoSequence();
    return;
  }

  if (event.target.closest('#academyNextDemoStepBtn')) {
    academyUI.demoIndex += 1;
    renderAcademyDemoStage(getAcademyLessonById(academyUI.activeLessonId));
    return;
  }

  if (event.target.closest('#academyGoPracticeFromDemoBtn')) {
    switchAcademyStage('practice');
    return;
  }

  if (event.target.closest('#academyInlineHintBtn')) {
    showAcademyHint();
    return;
  }

  if (event.target.closest('#academyInlineResetPracticeBtn')) {
    renderAcademyPracticeStage(getAcademyLessonById(academyUI.activeLessonId));
    return;
  }

  if (event.target.closest('#academyNextPracticeStepBtn')) {
    academyUI.practiceIndex += 1;
    renderAcademyPracticeStage(getAcademyLessonById(academyUI.activeLessonId));
    return;
  }

  if (event.target.closest('#academyGoAssessmentFromPracticeBtn')) {
    switchAcademyStage('assessment');
    return;
  }

  if (event.target.closest('#academyStartAssessmentBtn')) {
    startAcademyAssessment();
    return;
  }

  const mcqBtn = event.target.closest('[data-mcq-option]');
  if (mcqBtn) {
    const lesson = getAcademyLessonById(academyUI.activeLessonId);
    const question = lesson.assessment?.[academyUI.assessment.currentIndex];
    if (!question) return;
    const chosenIdx = Number(mcqBtn.dataset.mcqOption);
    const isCorrect = chosenIdx === question.correctIndex;
    recordAssessmentAnswer(isCorrect, question.options[chosenIdx] || '', chosenIdx);
    return;
  }

  if (event.target.closest('#academyNextQuestionBtn')) {
    advanceAcademyAssessmentQuestion();
    return;
  }

  if (event.target.closest('#academyRetryAssessmentBtn')) {
    startAcademyAssessment();
    return;
  }

  if (event.target.closest('#academyReviewLessonBtn')) {
    switchAcademyStage('intro');
    return;
  }

  const nextLessonBtn = event.target.closest('#academyContinueNextLessonBtn');
  if (nextLessonBtn && nextLessonBtn.dataset.nextLesson) {
    openAcademyLesson(nextLessonBtn.dataset.nextLesson, 'intro');
  }
});

applyTheme(savedTheme());
applyBoardTheme(savedBoardTheme());
applySoundToggleUI();
setupHeroKnight3D();
resetGame({ mode: 'local', flipped: false });
renderMatchHistoryDashboard();
populateAnalysisMatchSelect();
renderAcademyDashboard();
switchView(resolveInitialRoute(), false);
initFirebaseServices();
initializeStockfish().catch(() => {
  stockfish.status = 'unavailable';
  if (state) renderReview();
});
initializeAIStockfish().catch(() => {
  aiEngine.status = 'unavailable';
});
