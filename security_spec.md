# Security Specification — Online Chess Rooms

## Data Invariants
1. Every document in `/chessRooms/{roomId}` uses a 6-character uppercase alphanumeric `roomId` (`^[A-Z0-9]{6}$`) matching `data.roomCode`.
2. Listing `/chessRooms` is disabled (`allow list: if false;`) so players can only access a room by knowing its exact 6-character code.
3. No PII (`email`, `phone`, `address`) is stored in room documents; only display names (max 60 chars) and Firebase Auth UIDs are stored.
4. All reads and writes require a signed-in, email-verified Firebase user (`request.auth != null && request.auth.token.email_verified == true`).
5. On `create`, `whiteUid` must equal `request.auth.uid`, `blackUid` must be `""`, `status` must be `"waiting"`, `winner` must be `""`, `turn` must be `"w"`, `moveCount` must be `0`, and `createdAt == updatedAt == request.time`.
6. On `update`, `roomCode`, `whiteUid`, and `createdAt` are immutable, `updatedAt == request.time`, and updates are blocked once `status == 'finished'`.
7. Only a second distinct player may join a `waiting` room (setting `blackUid = request.auth.uid` and `status = 'playing'`).
8. Only the active player (`whiteUid` on White's turn, `blackUid` on Black's turn) can submit a move that increments `moveCount` by 1 and flips `turn`.
9. Either participant may resign an active game, setting `status = 'finished'` and `winner` to the opponent.
10. Only the host (`whiteUid`) may delete a room while it is still `waiting`.

## Dirty Dozen Adversarial Payloads
1. **Unauthenticated read/create**: `auth = null` attempting `get`/`create` on `/chessRooms/ABC123`.
2. **Unverified email spoof**: `auth.token.email_verified = false` attempting `create`.
3. **Room scraping**: `list` query against `/chessRooms`.
4. **Shadow/ghost field injection**: `create` with extra field `isAdmin: true`.
5. **Identity spoofing on create**: `whiteUid = "other-user-id"` != `request.auth.uid`.
6. **Bad room ID poisoning**: `roomId = "a".repeat(200)` or `"abc-def!"`.
7. **Host self-join**: `whiteUid` trying to join their own room as `blackUid`.
8. **Out-of-turn move**: `blackUid` submitting a move when `turn == 'w'`.
9. **Turn/counter manipulation**: Moving with `moveCount` jumping by +2 or keeping `turn` unchanged.
10. **Immutable field overwrite**: Updating `whiteUid`, `roomCode`, or `createdAt` on an existing room.
11. **Terminal state mutation**: Moving or resigning after `status == 'finished'`.
12. **Value/array poisoning**: Setting `fen` to a 10KB string or `moves` to > 250 items / non-string first element.
