// Phase 0 Security Rules Test Suite for Knightfall Match History
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { doc, setDoc, getDoc, updateDoc, collection, getDocs, serverTimestamp } from 'firebase/firestore';
import fs from 'fs';

export async function runSecurityRulesTests() {
  const testEnv = await initializeTestEnvironment({
    projectId: 'plexiform-karst-z6rpq',
    firestore: {
      rules: fs.readFileSync('firestore.rules', 'utf8'),
    },
  });

  const validPayload = (overrides = {}) => ({
    id: 'match_101',
    userId: 'user_alice',
    category: 'ai',
    opponentName: 'Paul Morphy',
    opponentElo: '1900',
    playerColor: 'white',
    result: 'win',
    resultText: 'Checkmate — White wins',
    timeControl: 'blitz',
    moveCount: 42,
    pgn: '1. e4 e5 2. Nf3 Nc6',
    finalFen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
    uciTranscript: 'e2e4|best|Best|+0.25|e2e4',
    playedAtMs: 1765000000000,
    createdAt: serverTimestamp(),
    ...overrides,
  });

  const aliceCtx = testEnv.authenticatedContext('user_alice', { email_verified: true });
  const unverifiedCtx = testEnv.authenticatedContext('user_alice', { email_verified: false });
  const malloryCtx = testEnv.authenticatedContext('user_mallory', { email_verified: true });
  const unauthCtx = testEnv.unauthenticatedContext();

  // Dirty Dozen Assertions (All 12 MUST fail with PERMISSION_DENIED)
  await assertFails(setDoc(doc(unauthCtx.firestore(), 'users/user_alice/matches/match_101'), validPayload()));
  await assertFails(setDoc(doc(unverifiedCtx.firestore(), 'users/user_alice/matches/match_101'), validPayload()));
  await assertFails(setDoc(doc(malloryCtx.firestore(), 'users/user_alice/matches/match_101'), validPayload()));
  await assertFails(setDoc(doc(aliceCtx.firestore(), 'users/user_alice/matches/match_101'), validPayload({ userId: 'user_mallory' })));
  await assertFails(setDoc(doc(aliceCtx.firestore(), 'users/user_alice/matches/match_101'), validPayload({ ghostField: true })));
  const missingFen = validPayload();
  delete missingFen.finalFen;
  await assertFails(setDoc(doc(aliceCtx.firestore(), 'users/user_alice/matches/match_101'), missingFen));
  await assertFails(setDoc(doc(aliceCtx.firestore(), 'users/user_alice/matches/bad$id!'), validPayload({ id: 'bad$id!' })));
  await assertFails(setDoc(doc(aliceCtx.firestore(), 'users/user_alice/matches/match_101'), validPayload({ pgn: 'x'.repeat(20000) })));
  await assertFails(setDoc(doc(aliceCtx.firestore(), 'users/user_alice/matches/match_101'), validPayload({ category: 'hacked' })));
  await assertFails(setDoc(doc(aliceCtx.firestore(), 'users/user_alice/matches/match_101'), validPayload({ createdAt: new Date(0) })));

  // Valid creation by verified owner succeeds
  await assertSucceeds(setDoc(doc(aliceCtx.firestore(), 'users/user_alice/matches/match_101'), validPayload()));

  // Terminal state lock: updating a completed match record must fail
  await assertFails(updateDoc(doc(aliceCtx.firestore(), 'users/user_alice/matches/match_101'), { result: 'loss' }));

  // Cross-user list query must fail
  await assertFails(getDocs(collection(malloryCtx.firestore(), 'users/user_alice/matches')));

  await testEnv.cleanup();
}
