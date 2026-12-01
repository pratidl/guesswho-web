import React from 'react';
import { User, Users } from 'lucide-react';
import { soundService } from '../services/soundService.js';

export default function PlayGameModes({ onNavigate }) {
  const handleSelectSolo = () => {
    soundService.playTick();
    onNavigate('category-selection');
  };

  const handleSelectMulti = () => {
    soundService.playTick();
    onNavigate('room-entry');
  };

  return (
    <section
      style={{
        maxWidth: '1040px',
        margin: '0 auto',
        padding: '2.25rem 1.5rem 3.5rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '2.25rem',
        color: '#ffffff'
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '640px' }}>
        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.72rem',
            letterSpacing: '0.16em',
            color: '#9ca3af',
            marginBottom: '0.65rem',
            textTransform: 'uppercase'
          }}
        >
          MODE GAME
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
            fontWeight: 800,
            margin: '0 0 0.75rem',
            color: '#ffffff'
          }}
        >
          Dua Cara untuk Bermain
        </h1>

        <p
          style={{
            margin: 0,
            fontSize: '0.92rem',
            lineHeight: 1.6,
            color: '#9ca3af'
          }}
        >
          Mulai dari babak solo yang berlangsung secepat kilat hingga
          pertempuran multipemain secara waktu nyata
        </p>
      </div>

      {/* Two Cards Grid */}
      <div
        style={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.75rem'
        }}
      >
        {/* SINGLE PLAYER CARD */}
        <div
          role="button"
          tabIndex={0}
          onClick={handleSelectSolo}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleSelectSolo();
          }}
          style={{
            background: 'rgba(6, 5, 11, 0.96)',
            border: '1px solid #9333ea',
            borderRadius: '18px',
            padding: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.5rem',
            cursor: 'pointer',
            boxShadow: '0 0 28px rgba(147, 51, 234, 0.14)',
            transition: 'transform 0.2s ease, border-color 0.2s ease'
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                marginBottom: '1.35rem'
              }}
            >
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '12px',
                  border: '1px solid #9333ea',
                  background: 'rgba(147, 51, 234, 0.12)',
                  color: '#a855f7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <User size={21} />
              </div>

              <span
                style={{
                  padding: '0.45rem 0.9rem',
                  borderRadius: '999px',
                  border: '1px solid #9333ea',
                  background: 'rgba(147, 51, 234, 0.1)',
                  color: '#c084fc',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em'
                }}
              >
                SHARPEN YOUR INSTINCTS
              </span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.35rem',
                fontWeight: 700,
                margin: '0 0 0.75rem',
                color: '#ffffff'
              }}
            >
              Single Player
            </h2>

            <p
              style={{
                margin: 0,
                fontSize: '0.84rem',
                lineHeight: 1.65,
                color: '#9ca3af'
              }}
            >
              Pilih dari berbagai kategori tokoh dan tantangan. Gambar
              awalnya tampak kabur, lalu perlahan menjadi semakin jelas setiap
              detiknya. Tebak secepat mungkin, kumpulkan skor tinggi, dan
              selesaikan seluruh ronde.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '0.75rem'
            }}
          >
            {[
              { label: 'CORRECT', value: '+10 pts', color: '#ffffff' },
              { label: 'COMBO', value: '+20 bonus', color: '#c084fc' },
              { label: 'TIMER', value: '10 sec', color: '#facc15' }
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  background: 'rgba(15, 14, 22, 0.95)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '11px',
                  padding: '0.75rem 0.85rem'
                }}
              >
                <div
                  style={{
                    fontSize: '0.62rem',
                    letterSpacing: '0.08em',
                    color: '#9ca3af',
                    marginBottom: '0.25rem'
                  }}
                >
                  {stat.label}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.92rem',
                    fontWeight: 700,
                    color: stat.color
                  }}
                >
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MULTI-PLAYER CARD */}
        <div
          role="button"
          tabIndex={0}
          onClick={handleSelectMulti}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleSelectMulti();
          }}
          style={{
            background: 'rgba(6, 5, 11, 0.96)',
            border: '1px solid #eab308',
            borderRadius: '18px',
            padding: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.5rem',
            cursor: 'pointer',
            boxShadow: '0 0 28px rgba(234, 179, 8, 0.1)',
            transition: 'transform 0.2s ease, border-color 0.2s ease'
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                marginBottom: '1.35rem'
              }}
            >
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '12px',
                  border: '1px solid #eab308',
                  background: 'rgba(234, 179, 8, 0.1)',
                  color: '#facc15',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Users size={21} />
              </div>

              <span
                style={{
                  padding: '0.45rem 0.9rem',
                  borderRadius: '999px',
                  border: '1px solid #eab308',
                  background: 'rgba(234, 179, 8, 0.1)',
                  color: '#facc15',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em'
                }}
              >
                REAL-TIME ROOMS
              </span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.35rem',
                fontWeight: 700,
                margin: '0 0 0.75rem',
                color: '#ffffff'
              }}
            >
              Multi-Player
            </h2>

            <p
              style={{
                margin: 0,
                fontSize: '0.84rem',
                lineHeight: 1.65,
                color: '#9ca3af'
              }}
            >
              Masuklah ke ruang permainan langsung, tebak lebih cepat
              daripada lawanmu, dan raih kemenangan. Pengaturan ronde,
              kategori, dan validasi skor tersinkronisasi real-time
              bersama teman.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '0.75rem'
            }}
          >
            {[
              { label: 'MODES', value: 'Rooms', color: '#ffffff' },
              { label: 'COMMUNICATION', value: 'Instant', color: '#facc15' },
              { label: 'PLAYERS', value: 'Real-time', color: '#c084fc' }
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  background: 'rgba(15, 14, 22, 0.95)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '11px',
                  padding: '0.75rem 0.85rem'
                }}
              >
                <div
                  style={{
                    fontSize: '0.62rem',
                    letterSpacing: '0.08em',
                    color: '#9ca3af',
                    marginBottom: '0.25rem'
                  }}
                >
                  {stat.label}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.92rem',
                    fontWeight: 700,
                    color: stat.color
                  }}
                >
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}