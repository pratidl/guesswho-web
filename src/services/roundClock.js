import { onValue, ref } from 'firebase/database';
import { db, isFirebaseConfigured } from './firebaseService.js';

// null means "not synchronized yet". Zero is a valid measured offset.
export function subscribeToClock(notify) {
  if (!isFirebaseConfigured || !db) {
    notify(0);
    return () => {};
  }
  let connected = false;
  let offset = null;
  const publish = () => notify(connected ? offset : null);
  const stopOffset = onValue(ref(db, '.info/serverTimeOffset'), (snapshot) => {
    const value = snapshot.val();
    offset = Number.isFinite(value) ? value : null;
    publish();
  });
  const stopConnection = onValue(ref(db, '.info/connected'), (snapshot) => {
    connected = snapshot.val() === true;
    publish();
  });
  return () => {
    stopOffset();
    stopConnection();
  };
}

export function secondsLeft(start, duration, offset, localNow = Date.now()) {
  if (!Number.isFinite(offset) || !Number.isFinite(start) || start <= 0 ||
      !Number.isFinite(duration) || duration <= 0) return null;
  const end = start + duration * 1000;
  return Math.max(0, Math.min(duration, Math.ceil((end - (localNow + offset)) / 1000)));
}
