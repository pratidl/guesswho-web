import { ref, set, update, onValue, serverTimestamp, runTransaction } from 'firebase/database';
import { db, isFirebaseConfigured } from './firebaseService.js';
import { getGameQuestions } from '../data/people.js';
import { syncPeopleOverridesFromFirebase } from './peopleOverridesService.js';
import { matchStandings } from './scoreCalculator.js';
import { secondsLeft } from './roundClock.js';

export const MAX_PLAYERS = 20;
const ROOMS_STORAGE_KEY = 'guesswho_local_rooms';
const BROADCAST_CHANNEL_NAME = 'guesswho_multiplayer_sync';

// Local event emitter & broadcast fallback for instant multi-tab testing
let broadcastChannel = null;
if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
  try {
    broadcastChannel = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
  } catch (e) {
    console.warn('[BroadcastChannel] Not available, falling back to storage events', e);
  }
}

/**
 * Generates an uppercase 6-character room code (avoiding ambiguous characters 0, O, 1, I)
 */
export function generateRoomCode() {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Reads local storage room registry
 */
function getLocalRooms() {
  try {
    const raw = localStorage.getItem(ROOMS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/**
 * Saves local storage room registry and notifies other tabs
 */
function saveLocalRooms(rooms) {
  try {
    localStorage.setItem(ROOMS_STORAGE_KEY, JSON.stringify(rooms));
    // Storage and BroadcastChannel skip the sender.
    window.dispatchEvent(new Event('guesswho-local-room'));
    if (broadcastChannel) {
      broadcastChannel.postMessage({ type: 'ROOM_UPDATE', timestamp: Date.now() });
    }
  } catch (e) {
    console.error('Failed to save local rooms', e);
  }
}

/**
 * Creates a new multiplayer room
 */
export async function createRoom({ hostName, hostId, settings }) {
  const code = generateRoomCode();
  const initialSettings = {
    category: settings?.category || 'all',
    roundCount: settings?.roundCount || 5,
    roundDuration: settings?.roundDuration || 30
  };

  const initialRoom = {
    code,
    createdAt: Date.now(),
    hostId,
    status: 'lobby', // 'lobby' | 'playing' | 'round_reveal' | 'finished'
    settings: initialSettings,
    currentRoundIndex: 0,
    roundStartTime: null,
    roundEndTime: null,
    questions: [],
    players: {
      [hostId]: {
        id: hostId,
        name: hostName,
        score: 0,
        isHost: true,
        isConnected: true,
        avatarSeed: Math.floor(Math.random() * 100),
        roundAnswers: {}
      }
    }
  };

  if (isFirebaseConfigured && db) {
    const roomRef = ref(db, `rooms/${code}`);
    await set(roomRef, initialRoom);
  } else {
    const rooms = getLocalRooms();
    rooms[code] = initialRoom;
    saveLocalRooms(rooms);
  }

  return { code, room: initialRoom };
}

/**
 * Join an existing room
 */
export async function joinRoom(code, { playerId, playerName }) {
  const cleanCode = (code || '').trim().toUpperCase();

  const avatarSeed = Math.floor(Math.random() * 100);
  // Check capacity on each transaction retry. Rejoining never overwrites a score.
  let reason;
  const joined = await changeRoom(cleanCode, room => {
    if (room.status === 'finished') {
      reason = 'Permainan pada room ini telah selesai.';
      return;
    }
    const players = room.players ??= {};
    const previous = players[playerId];
    if (!previous && Object.keys(players).length >= MAX_PLAYERS) {
      reason = `Room sudah penuh (maksimal ${MAX_PLAYERS} pemain).`;
      return;
    }
    players[playerId] = {
      ...(previous || { id: playerId, score: 0, avatarSeed }),
      name: playerName, isHost: room.hostId === playerId, isConnected: true
    };
    return room;
  });
  if (!joined) throw new Error(reason || `Room dengan kode ${cleanCode} tidak ditemukan!`);
  return { code: cleanCode };
}

/**
 * Subscribe to real-time updates for a room
 */
export function subscribeToRoom(code, onUpdate, onError) {
  const cleanCode = (code || '').trim().toUpperCase();

  if (isFirebaseConfigured && db) {
    const roomRef = ref(db, `rooms/${cleanCode}`);
    const listener = onValue(
      roomRef,
      (snapshot) => {
        if (snapshot.exists()) {
          onUpdate(snapshot.val());
        } else {
          onUpdate(null);
        }
      },
      (error) => {
        if (onError) onError(error);
      }
    );

    return listener;
  } else {
    // Local storage & BroadcastChannel real-time subscription
    const notify = () => {
      const rooms = getLocalRooms();
      const room = rooms[cleanCode] || null;
      onUpdate(room);
    };

    // Initial load
    notify();

    const handleBroadcast = (e) => {
      if (e.data && e.data.type === 'ROOM_UPDATE') {
        notify();
      }
    };

    const handleStorageEvent = (e) => {
      if (e.key === ROOMS_STORAGE_KEY) {
        notify();
      }
    };

    if (broadcastChannel) {
      broadcastChannel.addEventListener('message', handleBroadcast);
    }
    window.addEventListener('storage', handleStorageEvent);
    window.addEventListener('guesswho-local-room', notify);

    return () => {
      if (broadcastChannel) {
        broadcastChannel.removeEventListener('message', handleBroadcast);
      }
      window.removeEventListener('storage', handleStorageEvent);
      window.removeEventListener('guesswho-local-room', notify);
    };
  }
}

/**
 * Update room settings (Host only)
 */
export async function updateRoomSettings(code, newSettings) {
  const cleanCode = (code || '').trim().toUpperCase();

  if (isFirebaseConfigured && db) {
    await update(ref(db, `rooms/${cleanCode}/settings`), newSettings);
  } else {
    const rooms = getLocalRooms();
    if (rooms[cleanCode]) {
      rooms[cleanCode].settings = {
        ...rooms[cleanCode].settings,
        ...newSettings
      };
      saveLocalRooms(rooms);
    }
  }
}

// A joining client can have a cold cache. Returning null for an empty
// first read lets Firebase compare the cached value and retry with real data.
// An absent room must never be created by a join.
async function changeRoom(code, change) {
  const key = code.trim().toUpperCase();
  if (isFirebaseConfigured && db) {
    const result = await runTransaction(ref(db, 'rooms/' + key),
      room => room ? change(room) : null, { applyLocally: false });
    return result.committed && result.snapshot.exists();
  }
  const write = () => {
    const rooms = getLocalRooms();
    const updated = rooms[key] && change(rooms[key]);
    if (updated === undefined) return false;
    if (updated === null) delete rooms[key];
    else rooms[key] = updated;
    saveLocalRooms(rooms);
    return true;
  };
  return globalThis.navigator?.locks
    ? navigator.locks.request(ROOMS_STORAGE_KEY, write)
    : write();
}

function startTimestamp() {
  return isFirebaseConfigured && db ? serverTimestamp() : Date.now();
}

function matchesRound(room, expected, status) {
  return room.status === status &&
    room.currentRoundIndex === expected.index &&
    Number.isFinite(expected.start) && room.roundStartTime === expected.start;
}

export async function startRoomGame(code, settings, playerId) {
  const count = settings?.roundCount || 5;
  const category = settings?.category || 'all';
  const duration = Number(settings?.roundDuration || 30);
  try { await syncPeopleOverridesFromFirebase(); }
  catch (error) { console.warn('[GuessWho] Gagal menyinkronkan override tokoh:', error); }
  const questions = getGameQuestions(category, count);
  if (!questions.length) throw new Error('Pertanyaan tidak tersedia.');

  const started = await changeRoom(code, room => {
    if (room.hostId !== playerId || room.status !== 'lobby' ||
        room.settings?.category !== category || room.settings?.roundCount !== count ||
        Number(room.settings?.roundDuration) !== duration) return;
    for (const player of Object.values(room.players || {})) {
      player.score = 0;
      delete player.roundAnswers;
    }
    delete room.finalStandings;
    room.status = 'playing';
    room.currentRoundIndex = 0;
    room.roundStartTime = startTimestamp();
    delete room.roundEndTime;
    room.questions = questions;
    return room;
  });
  if (!started) throw new Error('Room berubah. Periksa pengaturan lalu coba lagi.');
}

export function submitRoomAnswer(code, playerId, expected, answer, offset) {
  return changeRoom(code, room => {
    const player = room.players?.[playerId];
    if (!player || !matchesRound(room, expected, 'playing') ||
        !(secondsLeft(expected.start, room.settings.roundDuration, offset) > 0) ||
        player.roundAnswers?.[expected.index]) return;
    player.roundAnswers ??= {};
    player.roundAnswers[expected.index] = answer;
    if (answer.isCorrect && answer.score > 0) {
      player.score = (Number(player.score) || 0) + Number(answer.score);
    }
    return room;
  });
}

// Only the host closes a round. Fill missing answers in the same commit so
// individual clients never submit their own timeout or race a correct answer.
export function revealRoomRound(code, playerId, expected, offset) {
  return changeRoom(code, room => {
    if (room.hostId !== playerId || !matchesRound(room, expected, 'playing') ||
        secondsLeft(expected.start, room.settings.roundDuration, offset) !== 0) return;
    for (const player of Object.values(room.players || {})) {
      player.roundAnswers ??= {};
      player.roundAnswers[expected.index] ??= {
        isCorrect: false, score: 0, timeTaken: room.settings.roundDuration, guess: 'WAKTU_HABIS'
      };
    }
    room.status = 'round_reveal';
    return room;
  });
}

export function nextRoomRound(code, playerId, expected) {
  return changeRoom(code, room => {
    if (room.hostId !== playerId || !matchesRound(room, expected, 'round_reveal')) return;
    const next = expected.index + 1;
    const finished = next >= (room.questions?.length || 0);
    // Save the match once. Leaving the results screen must not change the podium.
    if (finished) room.finalStandings = matchStandings(room);
    room.currentRoundIndex = next;
    room.status = finished ? 'finished' : 'playing';
    room.roundStartTime = finished ? null : startTimestamp();
    delete room.roundEndTime;
    return room;
  });
}

/**
 * Restart room to lobby for another game
 */
export function resetRoomToLobby(code, playerId) {
  return changeRoom(code, room => {
    if (room.hostId !== playerId || room.status !== 'finished') return;
    for (const player of Object.values(room.players || {})) {
      player.score = 0;
      delete player.roundAnswers;
    }
    delete room.finalStandings;
    delete room.questions;
    delete room.roundStartTime;
    delete room.roundEndTime;
    room.currentRoundIndex = 0;
    room.status = 'lobby';
    return room;
  });
}

export async function leaveRoom(code, playerId) {
  if (!code || !playerId) return;
  await changeRoom(code, room => {
    if (!room.players?.[playerId]) return;
    delete room.players[playerId];
    const ids = Object.keys(room.players).sort();
    if (!ids.length) return null;
    if (room.hostId === playerId) {
      room.hostId = ids[0];
      room.players[ids[0]].isHost = true;
    }
    return room;
  });
}
