import React, { useEffect, useMemo, useState } from 'react';
import { Clock } from 'lucide-react';
import { CATEGORIES, getAllPeopleWithOverrides } from '../data/people.js';

export default function Home() {
  const [highScore, setHighScore] = useState(0);
  const people = useMemo(() => getAllPeopleWithOverrides(), []);
  const previewPerson = people.find((person) => person.imageUrl) || people[0];
  const categoryCount = CATEGORIES.filter((category) => category.id !== 'all').length;

  useEffect(() => {
    const readHighScore = () => {
      try {
        setHighScore(Number(localStorage.getItem('guesswho_high_score') || 0));
      } catch {
        setHighScore(0);
      }
    };
    readHighScore();
    window.addEventListener('storage', readHighScore);
    return () => window.removeEventListener('storage', readHighScore);
  }, []);

  return (
    <main className="home-page home-landing-page">
      <div className="home-landing-content">
        <header className="home-landing-intro">
          <h1 className="home-title">
            Tebak Tokoh Terkenal
            <br />
            Dari <span>Foto Blur</span>
          </h1>
          <p className="home-description">
            Uji ketajaman mata dan wawasanmu! Tebak nama tokoh nasional &amp; dunia
            dari foto yang awalnya sangat blur hingga perlahan semakin jelas
            bersama petunjuk bertahap.
          </p>
        </header>

        <section className="home-preview-section" aria-label="Preview permainan GuessWho">
          <div className="home-preview-frame">
            {previewPerson?.imageUrl ? (
              <img
                className="home-preview-image"
                src={previewPerson.imageUrl}
                alt="Contoh foto tokoh yang diburamkan"
                draggable="false"
              />
            ) : (
              <div className="home-preview-placeholder" />
            )}
            <div className="home-preview-blur" />
          </div>
          <div className="home-preview-timer" aria-label="Durasi contoh 10 detik">
            <Clock size={18} strokeWidth={2.5} />
            <span>10s</span>
          </div>
        </section>

        <section className="home-statistics" aria-label="Statistik GuessWho">
          <div className="home-stat-item">
            <span className="home-stat-label">High Score Solo</span>
            <strong className="home-stat-score">{highScore.toLocaleString('id-ID')} pts</strong>
          </div>
          <div className="home-stat-item">
            <span className="home-stat-label">Total Tokoh</span>
            <strong className="home-stat-people">{people.length}+ Tokoh</strong>
          </div>
          <div className="home-stat-item">
            <span className="home-stat-label">Kategori Tersedia</span>
            <strong className="home-stat-categories">{categoryCount} Kategori</strong>
          </div>
        </section>
      </div>
    </main>
  );
}
