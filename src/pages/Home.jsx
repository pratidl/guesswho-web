
import React from 'react';
import { Play, Users, User, UsersRound } from 'lucide-react';
import { soundService } from '../services/soundService.js';

export default function Home({ onNavigate }) {

  const handleStartSolo = () => {
    soundService.playTick();
    onNavigate('category-selection');
  };

  const handleStartMultiplayer = () => {
    soundService.playTick();
    onNavigate('room-entry');
  };

  return (
    <main className="home-page">

      {/* JUDUL */}
      <section className="home-hero">
        <h1>
          Tebak Tokoh Terkenal
          <br />
          Dari <span>Foto Blur</span>
        </h1>
      </section>

      {/* PILIH MODE */}
      <section className="home-mode-list">

        {/* SOLO */}
        <article
          className="home-mode-card solo-card"
          onClick={handleStartSolo}
        >

          <div className="mode-icon solo-icon">
            <User size={23} />
          </div>

          <div className="mode-content">
            <h2>Bermain Solo</h2>

            <p>
              Mainkan tebakan sendiri dengan timer kecepatan
              untuk mengumpulkan skor tertinggi.
            </p>

            <button
              className="mode-button solo-button"
              onClick={(e) => {
                e.stopPropagation();
                handleStartSolo();
              }}
            >
              <Play size={13} />
              Mulai Solo
            </button>
          </div>

        </article>


        {/* MULTIPLAYER */}
        <article
          className="home-mode-card multiplayer-card"
          onClick={handleStartMultiplayer}
        >

          <div className="mode-icon multiplayer-icon">
            <UsersRound size={23} />
          </div>

          <div className="mode-content">
            <h2>Bermain Bersama</h2>

            <p>
              Buat room multiplayer, bagikan kode unik,
              dan adu kecepatan tebak foto bersama teman
              secara real-time.
            </p>

            <button
              className="mode-button multiplayer-button"
              onClick={(e) => {
                e.stopPropagation();
                handleStartMultiplayer();
              }}
            >
              <Play size={13} />
              Masuk Room
            </button>
          </div>

        </article>

      </section>

    </main>
  );
}
