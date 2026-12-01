
import React from 'react';
import { Play, Users, UserRound } from 'lucide-react';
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
      <div className="home-content">
        <h1 className="home-title">
          Tebak Tokoh Terkenal
          <br />
          Dari <span>Foto Blur</span>
        </h1>

        <div className="home-game-options">
          <section className="home-game-card home-solo-card">
            <div className="home-game-icon">
              <UserRound size={21} />
            </div>

            <div className="home-game-info">
              <h2>Bermain Solo</h2>
              <p>
                Mainkan tebakan sendiri dengan timer kecepatan
                untuk mengumpulkan skor tertinggi.
              </p>

              <button
                type="button"
                className="home-game-button"
                onClick={handleStartSolo}
              >
                <Play size={13} />
                Mulai Solo
              </button>
            </div>
          </section>

          <section className="home-game-card home-multiplayer-card">
            <div className="home-game-icon">
              <Users size={22} />
            </div>

            <div className="home-game-info">
              <h2>Bermain Bersama</h2>
              <p>
                Buat room multiplayer, bagikan kode unik, dan adu
                kecepatan tebak foto bersama teman secara real-time.
              </p>

              <button
                type="button"
                className="home-game-button"
                onClick={handleStartMultiplayer}
              >
                <Play size={13} />
                Masuk Room
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
