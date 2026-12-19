/**
 * Expected security assertions for /chessRooms/{roomId} against firestore.rules.
 * Run with @firebase/rules-unit-testing + Firestore emulator when available.
 */
export const DIRTY_DOZEN_CASES = [
  { name: 'unauthenticated_create', expected: 'PERMISSION_DENIED' },
  { name: 'unverified_email_create', expected: 'PERMISSION_DENIED' },
  { name: 'list_collection_scraping', expected: 'PERMISSION_DENIED' },
  { name: 'shadow_field_injection', expected: 'PERMISSION_DENIED' },
  { name: 'white_uid_spoof', expected: 'PERMISSION_DENIED' },
  { name: 'invalid_room_id_length', expected: 'PERMISSION_DENIED' },
  { name: 'host_self_join', expected: 'PERMISSION_DENIED' },
  { name: 'out_of_turn_move', expected: 'PERMISSION_DENIED' },
  { name: 'move_count_skip', expected: 'PERMISSION_DENIED' },
  { name: 'immutable_field_overwrite', expected: 'PERMISSION_DENIED' },
  { name: 'update_after_finished', expected: 'PERMISSION_DENIED' },
  { name: 'oversized_fen_or_moves', expected: 'PERMISSION_DENIED' },
];
