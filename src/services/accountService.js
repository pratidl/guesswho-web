import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth';
import { get, onValue, ref, runTransaction, set, update } from 'firebase/database';
import { auth, db, isFirebaseConfigured } from './firebaseService.js';

export async function registerAccount({ email, password, nickname }) {
  if (!auth || !db) throw new Error('Firebase belum dikonfigurasi. Periksa .env.local.');
  const cleanNickname = nickname.trim();
  const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
  await updateProfile(credential.user, { displayName: cleanNickname });
  const profile = {
    uid: credential.user.uid,
    nickname: cleanNickname,
    email: credential.user.email || email.trim(),
    createdAt: Date.now()
  };
  await set(ref(db, `users/${credential.user.uid}`), profile);
  return { user: credential.user, profile };
}

export async function loginAccount({ email, password }) {
  if (!auth || !db) throw new Error('Firebase belum dikonfigurasi. Periksa .env.local.');
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
  const profile = await getUserProfile(credential.user);
  return { user: credential.user, profile };
}

export async function getUserProfile(user) {
  if (!user || !db) return null;
  const snapshot = await get(ref(db, `users/${user.uid}`));
  if (snapshot.exists()) return snapshot.val();
  const profile = {
    uid: user.uid,
    nickname: user.displayName || user.email?.split('@')[0] || 'Pemain',
    email: user.email || '',
    createdAt: Date.now()
  };
  await set(ref(db, `users/${user.uid}`), profile);
  return profile;
}

export async function updateNickname(user, nickname) {
  if (!user || !db) throw new Error('Akun belum tersedia.');
  const cleanNickname = nickname.trim();
  if (!cleanNickname) throw new Error('Nickname tidak boleh kosong.');
  await updateProfile(user, { displayName: cleanNickname });
  await update(ref(db, `users/${user.uid}`), { nickname: cleanNickname });
  return { uid: user.uid, nickname: cleanNickname, email: user.email || '' };
}

// Hanya mengganti skor jika hasil terbaru lebih tinggi dari best score akun.
export async function saveBestScore({ user, nickname, score, mode }) {
  if (!user || !db || !isFirebaseConfigured) return null;
  const scoreValue = Math.max(0, Math.floor(Number(score) || 0));
  const scoreRef = ref(db, `leaderboard/${user.uid}`);
  const result = await runTransaction(scoreRef, (current) => {
    const previousBest = Number(current?.bestScore) || 0;
    return {
      uid: user.uid,
      nickname: nickname || user.displayName || user.email?.split('@')[0] || 'Pemain',
      bestScore: Math.max(previousBest, scoreValue),
      gamesPlayed: (Number(current?.gamesPlayed) || 0) + 1,
      bestMode: scoreValue > previousBest ? mode : (current?.bestMode || mode),
      updatedAt: Date.now()
    };
  });
  return result.snapshot.val();
}

export function subscribeLeaderboard(callback, onError) {
  if (!db) {
    callback([]);
    return () => {};
  }
  const leaderboardRef = ref(db, 'leaderboard');
  return onValue(leaderboardRef, (snapshot) => {
    const values = Object.values(snapshot.val() || {});
    values.sort((a, b) => (Number(b.bestScore) || 0) - (Number(a.bestScore) || 0));
    callback(values);
  }, onError);
}

export async function logoutAccount() {
  if (auth) await signOut(auth);
}
