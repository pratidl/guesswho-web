
import React, { useState } from 'react';
import { ArrowLeft, Play } from 'lucide-react';
import { CATEGORIES } from '../data/people.js';
import { soundService } from '../services/soundService.js';

export default function CategorySelection({ onStartSoloGame, onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [roundCount, setRoundCount] = useState(3);
  const [roundDuration, setRoundDuration] = useState(20);

  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
    soundService.playTick();
  };

  const handleStart = () => {
    soundService.playTick();

    onStartSoloGame({
      category: selectedCategory,
      roundCount,
      roundDuration
    });
  };

  return (
    <main className="category-page">

      {/* HEADER */}
      <div className="category-header">

        <button
          className="back-button"
          onClick={() => onNavigate('home')}
        >
          <ArrowLeft size={14} />
          Kembali
        </button>

        <h1>
          Pilih <span>Kategori Tokoh</span>
        </h1>

        <div className="header-space"></div>

      </div>


      {/* CATEGORY GRID */}
      <section className="category-grid">

        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              className={`category-card ${isSelected ? 'selected' : ''}`}
              onClick={() => handleSelectCategory(cat.id)}
            >

              <h3>{cat.name}</h3>

              <p>{cat.desc}</p>

            </button>
          );
        })}

      </section>


      {/* GAME SETTINGS */}
      <section className="game-settings">

        {/* JUMLAH RONDE */}
        <div className="setting-group">

          <label>Jumlah Ronde:</label>

          <div className="option-list">

            {[3, 5, 8, 10].map((num) => (
              <button
                key={num}
                type="button"
                className={`option-button ${
                  roundCount === num ? 'active' : ''
                }`}
                onClick={() => {
                  setRoundCount(num);
                  soundService.playTick();
                }}
              >
                {num} Ronde
              </button>
            ))}

          </div>

        </div>


        {/* DURASI */}
        <div className="setting-group duration-group">

          <label>Durasi per Ronde:</label>

          <div className="option-list">

            {[20, 30, 45].map((sec) => (
              <button
                key={sec}
                type="button"
                className={`option-button ${
                  roundDuration === sec ? 'active' : ''
                }`}
                onClick={() => {
                  setRoundDuration(sec);
                  soundService.playTick();
                }}
              >
                {sec}s
              </button>
            ))}

          </div>

        </div>


        {/* START GAME */}
        <div className="start-game-wrapper">

          <button
            type="button"
            className="start-game-button"
            onClick={handleStart}
          >
            <Play size={16} />
            Masuk Room
          </button>

        </div>

      </section>

    </main>
  );
}
