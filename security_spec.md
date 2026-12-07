# Knightfall Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Path & Identity Binding**: A match document at `/users/{userId}/matches/{matchId}` can only be read, listed, created, or deleted by the authenticated, email-verified user whose `request.auth.uid == userId`, and the payload's `userId` and `id` fields must match the path variables `{userId}` and `{matchId}`.
2. **Strict Schema & Volumetric Bounds**: Every `MatchRecord` creation must contain the exact 15 required keys (`hasAll` and `hasOnly`) with strict string length bounds, integer bounds (`0 <= moveCount <= 600`), and enum checks (`category`, `playerColor`, `result`, `timeControl`).
3. **Terminal Immutability**: Match history records represent completed games. Once created, a match record is immutable (`allow update: if false;`), preventing post-facto tampering with match results or timestamps.
4. **Temporal Integrity**: `createdAt` must strictly equal `request.time`.

## 2. The "Dirty Dozen" Payloads
1. **Unauthenticated Write**: `auth = null` attempting to create `/users/user_1/matches/match_1`.
2. **Unverified Email Spoof**: `auth.uid = 'user_1'`, `email_verified = false` attempting to create `/users/user_1/matches/match_1`.
3. **Cross-User Identity Spoofing**: `auth.uid = 'attacker_1'` attempting to create `/users/victim_1/matches/match_1`.
4. **Payload UID Mismatch**: `auth.uid = 'user_1'` creating `/users/user_1/matches/match_1` with `data.userId = 'user_2'`.
5. **Shadow / Ghost Field Injection**: Including an undeclared field `isAdmin: true` in `MatchRecord`.
6. **Missing Required Field**: Omitting `finalFen` from `MatchRecord`.
7. **ID Poisoning**: Creating a document with a 500-character or special-character `{matchId}`.
8. **Denial-of-Wallet String Overflow**: Sending a 100KB `pgn` string exceeding the 15,000-character limit.
9. **Invalid Enum Value**: Setting `category: 'ranked_hack'` or `result: 'superwin'`.
10. **Client Timestamp Forgery**: Setting `createdAt` to a past timestamp instead of `request.time`.
11. **Terminal State Mutation**: Attempting to `update` an existing match document's `result` from `'loss'` to `'win'`.
12. **Cross-User List Scraping**: `auth.uid = 'attacker_1'` attempting to `list` `/users/victim_1/matches`.
