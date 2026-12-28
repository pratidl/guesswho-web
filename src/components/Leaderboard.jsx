import React, { useRef, useState } from 'react';
import { Trophy, Crown, Users, ArrowDownUp, Home, RotateCcw, Sparkle } from 'lucide-react';
import { matchStandings } from '../services/scoreCalculator.js';
import { MAX_PLAYERS } from '../services/roomService.js';
import '../styles/match.css';

const format = value => value.toLocaleString('id-ID');

function PlayerList({ rows, playerId, room }) {
  const mine = useRef(null);
  const list = useRef(null);
  const me = rows.find(p => p.id === playerId);
  const live = Boolean(room);
  function findMe() {
    if (!list.current || !mine.current) return;
    const box = list.current;
    box.scrollTop = mine.current.offsetTop - (box.clientHeight - mine.current.offsetHeight) / 2;
    mine.current.focus({ preventScroll: true });
  }
  return (
    <>
      <ol className="gw-list" aria-label={live ? 'Peringkat sementara' : 'Peringkat akhir'}
        ref={list} tabIndex={0}>
        {rows.map(p => {
          const self = p.id === playerId;
          const answer = room?.players?.[p.id]?.roundAnswers?.[room.currentRoundIndex];
          const status = answer?.isCorrect ? 'Terjawab' : answer ? 'Waktu habis' : 'Menebak';
          return (
            <li key={p.id} className={self ? 'gw-row gw-self' : 'gw-row'} data-place={p.rank}
              ref={self ? mine : null} tabIndex={self ? -1 : undefined}>
              <span className="gw-place" aria-label={`Peringkat ${p.rank}`}>{p.rank}</span>
              <div className="gw-player">
                <div className="gw-name">
                  <bdi>{p.name}</bdi>
                  {room?.hostId === p.id && <Crown size={13} aria-label="Host" />}
                  {!live && self && <small>Kamu</small>}
                </div>
                {live && <span className="gw-status" data-done={Boolean(answer?.isCorrect)}>
                  {self && <b>Kamu · </b>}{status}
                </span>}
              </div>
              {!live && <span className="gw-time">{p.totalTimeTaken} dtk</span>}
              <strong className="gw-points">{format(p.score)}{live && <small>poin</small>}</strong>
            </li>
          );
        })}
      </ol>
      {me && rows.length > 5 && (
        <button className="gw-jump" type="button" onClick={findMe} title="Lihat posisimu di daftar">
          <ArrowDownUp size={14} /> Posisimu <strong>#{me.rank}</strong>
          <span>{format(me.score)} poin</span>
        </button>
      )}
    </>
  );
}

export default function Leaderboard({ room, currentPlayerId }) {
  const rows = matchStandings(room);
  const done = rows.filter(p => room.players[p.id].roundAnswers?.[room.currentRoundIndex]?.isCorrect).length;
  return (
    <section className="gw-board gw-live" aria-label="Klasemen sementara">
      <header className="gw-head">
        <Trophy size={18} /><h2>Klasemen</h2>
        <span><Users size={14} />{rows.length}/{MAX_PLAYERS}</span>
      </header>
      <div className="gw-progress">
        <span>{done} dari {rows.length} pemain sudah menjawab</span>
        <div><i style={{width: (100 * done / (rows.length || 1)) + '%'}} /></div>
      </div>
      <PlayerList rows={rows} playerId={currentPlayerId} room={room} />
    </section>
  );
}

function Podium({ rows }) {
  // Do not break a tie just to put someone on the tallest step.
  const tied = rows.slice(0, 4).some((p, i) => i > 0 && p.rank === rows[i-1].rank);
  if (tied) {
    const winners = rows.filter(p => p.rank === 1);
    return <div className="gw-winners">
      <Trophy size={28} />
      <strong>{winners.length > 1 ? 'Juara bersama' : winners[0]?.name}</strong>
      <span>{winners.length > 1 && winners.length + ' pemain · '}{format(winners[0].score)} poin</span>
    </div>;
  }
  return (
    <div className="gw-podium" aria-label="Podium juara">
      {rows.slice(0, 3).map(p => (
        <div key={p.id} className="gw-step" data-place={p.rank}>
          <div className="gw-medal" aria-hidden="true">
            {p.rank === 1 && <Crown className="gw-crown" size={27} />}
            <Trophy size={p.rank === 1 ? 32 : 23} strokeWidth={2.1}/>
            <b>{p.rank}</b>
          </div>
          <div className="gw-platform">
            <bdi>{p.name}</bdi>
            <strong>{format(p.score)} <small>poin</small></strong>
          </div>
        </div>
      ))}
    </div>
  );
}

export function MatchResults({ room, playerId, onReplay, onHome }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const rows = room.finalStandings || matchStandings(room);
  const host = room.hostId === playerId;
  async function run(action) {
    setBusy(true);
    setError('');
    try {
      if (await action() === false) setError('Room berubah. Silakan coba lagi.');
    } catch {
      setError('Gagal memperbarui room. Periksa koneksimu lalu coba lagi.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="gw-final gw-board">
      <header className="gw-title">
        <div><Sparkle size={13} fill="currentColor" /> Pertandingan selesai <Sparkle size={13} fill="currentColor" /></div>
        <h1>Klasemen <span>Akhir</span></h1>
        <p>Room {room.code} <i/> {room.questions?.length || room.currentRoundIndex} ronde <i/> {rows.length} pemain</p>
      </header>
      {rows.length > 0 && <Podium rows={rows} />}
      <div className="gw-results-table">
        <div className="gw-columns"><span>#</span><span>Pemain</span><span>Waktu</span><span>Poin</span></div>
        <PlayerList rows={rows} playerId={playerId} />
      </div>
      <p className="gw-note">Jika poin sama, total waktu yang lebih singkat mendapat peringkat lebih tinggi.</p>
      <div className="gw-actions">
        {host && <button disabled={busy} onClick={() => run(onReplay)}><RotateCcw size={16}/> Main lagi</button>}
        <button disabled={busy} onClick={() => run(onHome)}><Home size={16}/> Kembali ke beranda</button>
      </div>
      {!host && <p className="gw-note">Tunggu host membuka lobi untuk main lagi.</p>}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
