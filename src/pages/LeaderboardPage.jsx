import React, { useEffect, useState } from 'react';
import { Crown, Medal, Trophy } from 'lucide-react';
import { subscribeLeaderboard } from '../services/accountService.js';

export default function LeaderboardPage({ currentUid }) {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => subscribeLeaderboard((items) => { setPlayers(items); setLoading(false); }, (err) => { setError(err.message); setLoading(false); }), []);

  return <main className="container leaderboard-page">
    <header className="leaderboard-heading"><div className="leaderboard-heading-icon"><Trophy size={30} /></div><h1>Leaderboard <span>GuessWho</span></h1><p>Peringkat gabungan Singleplayer dan Multiplayer berdasarkan skor tertinggi setiap akun.</p></header>
    <section className="leaderboard-card">
      <div className="leaderboard-table-head"><span>Peringkat</span><span>Pemain</span><span>Best Score</span></div>
       {loading ? <p className="leaderboard-message">Memuat leaderboard...</p> : error ? <div className="leaderboard-message"><strong>Leaderboard belum mendapat izin akses.</strong><br />Buka Firebase Console → Realtime Database → Rules, lalu terapkan rules pada file FIREBASE_RULES_FIX.json di folder project dan klik Publish.</div> : players.length === 0 ? <p className="leaderboard-message">Belum ada skor. Selesaikan permainan untuk mengisi leaderboard!</p> : players.map((player, index) => <div className={`leaderboard-row ${player.uid === currentUid ? 'is-current-player' : ''}`} key={player.uid}><div className="leaderboard-rank">{index === 0 ? <Crown size={22} /> : index === 1 ? <Medal size={21} /> : index === 2 ? <Medal size={20} /> : `#${index + 1}`}</div><div className="leaderboard-player"><strong>{player.nickname || 'Pemain'}</strong>{player.uid === currentUid && <small>Anda</small>}</div><strong className="leaderboard-score">{(Number(player.bestScore) || 0).toLocaleString('id-ID')} pts</strong></div>)}
    </section>
  </main>;
}
