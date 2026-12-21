import React from 'react';
import { Clock, User, Users, CheckCircle2 } from 'lucide-react';
import { soundService } from '../services/soundService.js';

export default function PlayGameModes({
  storyReturnedHome = false,
  currentYearLabel = '1950',
  onNavigate
}) {
  const handleSelectStory = () => {
    soundService.playTick();
    onNavigate('story');
  };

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
        maxWidth: '1120px',
        margin: '0 auto',
        padding: '2.25rem 1.5rem 3.5rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '2.25rem',
        color: '#ffffff'
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: '680px' }}>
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
          Pilih Mode Bermain
        </h1>

        <p
          style={{
            margin: 0,
            fontSize: '0.92rem',
            lineHeight: 1.6,
            color: '#9ca3af'
          }}
        >
          Mainkan Story Time Travel (1950 → 1970 → dst. sampai 2026), atau
          langsung main Single Player / With Friends kapan saja.
        </p>
      </div>

      <div
        style={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '1.5rem'
        }}
      >
        {/* STORY TIME TRAVEL */}
        <div
          role="button"
          tabIndex={0}
          onClick={handleSelectStory}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleSelectStory();
          }}
          style={{
            background: 'rgba(6, 5, 11, 0.96)',
            border: '1px solid #c084fc',
            borderRadius: '18px',
            padding: '1.65rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.35rem',
            cursor: 'pointer',
            boxShadow: '0 0 24px rgba(192, 132, 252, 0.14)'
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                marginBottom: '1.25rem'
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  border: '1px solid #c084fc',
                  background: 'rgba(192, 132, 252, 0.12)',
                  color: '#d8b4fe',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Clock size={20} />
              </div>

              <span
                style={{
                  padding: '0.4rem 0.8rem',
                  borderRadius: '999px',
                  border: '1px solid #c084fc',
                  background: 'rgba(192, 132, 252, 0.1)',
                  color: storyReturnedHome ? '#4ade80' : '#d8b4fe',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                {storyReturnedHome ? (
                  <>
                    <CheckCircle2 size={13} /> BALIK KE 2026
                  </>
                ) : (
                  'TIME TRAVEL'
                )}
              </span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.3rem',
                fontWeight: 700,
                margin: '0 0 0.65rem',
                color: '#ffffff'
              }}
            >
              Story Mode
            </h2>

            <p
              style={{
                margin: 0,
                fontSize: '0.84rem',
                lineHeight: 1.65,
                color: '#9ca3af'
              }}
            >
              Nyangkut di masa lalu (mulai 1950 → 1970 → dst.). Tebak tokoh
              sesuai urutan tahun supaya bisa balik ke 2026!
            </p>
          </div>

          <div
            style={{
              fontSize: '0.78rem',
              color: '#e9d5ff',
              background: 'rgba(192, 132, 252, 0.08)',
              border: '1px solid rgba(192, 132, 252, 0.25)',
              borderRadius: '10px',
              padding: '0.65rem 0.8rem'
            }}
          >
            {storyReturnedHome
              ? 'Sudah berhasil kembali ke 2026 (progres tersimpan)'
              : `Posisi waktu tersimpan: ${currentYearLabel}`}
          </div>
        </div>

        {/* SINGLE PLAYER */}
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
            padding: '1.65rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.35rem',
            cursor: 'pointer',
            boxShadow: '0 0 24px rgba(147, 51, 234, 0.14)'
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                marginBottom: '1.25rem'
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  border: '1px solid #9333ea',
                  background: 'rgba(147, 51, 234, 0.12)',
                  color: '#a855f7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <User size={20} />
              </div>

              <span
                style={{
                  padding: '0.4rem 0.8rem',
                  borderRadius: '999px',
                  border: '1px solid #9333ea',
                  background: 'rgba(147, 51, 234, 0.1)',
                  color: '#c084fc',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em'
                }}
              >
                SINGLE PLAYER
              </span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.3rem',
                fontWeight: 700,
                margin: '0 0 0.65rem',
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
              Langsung main tebak tokoh sendiri dengan pilihan kategori, jumlah
              ronde, dan durasi.
            </p>
          </div>

          <div
            style={{
              fontSize: '0.78rem',
              color: '#d8b4fe',
              background: 'rgba(147, 51, 234, 0.08)',
              border: '1px solid rgba(147, 51, 234, 0.25)',
              borderRadius: '10px',
              padding: '0.65rem 0.8rem'
            }}
          >
            Bisa dimainkan langsung kapan saja
          </div>
        </div>

        {/* WITH FRIENDS / MULTI-PLAYER */}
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
            padding: '1.65rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.35rem',
            cursor: 'pointer',
            boxShadow: '0 0 24px rgba(234, 179, 8, 0.1)'
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                marginBottom: '1.25rem'
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  border: '1px solid #eab308',
                  background: 'rgba(234, 179, 8, 0.1)',
                  color: '#facc15',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Users size={20} />
              </div>

              <span
                style={{
                  padding: '0.4rem 0.8rem',
                  borderRadius: '999px',
                  border: '1px solid #eab308',
                  background: 'rgba(234, 179, 8, 0.1)',
                  color: '#facc15',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em'
                }}
              >
                WITH FRIENDS
              </span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.3rem',
                fontWeight: 700,
                margin: '0 0 0.65rem',
                color: '#ffffff'
              }}
            >
              With Friends
            </h2>

            <p
              style={{
                margin: 0,
                fontSize: '0.84rem',
                lineHeight: 1.65,
                color: '#9ca3af'
              }}
            >
              Buat atau gabung room kode untuk bermain bersama teman secara
              real-time.
            </p>
          </div>

          <div
            style={{
              fontSize: '0.78rem',
              color: '#fef08a',
              background: 'rgba(234, 179, 8, 0.08)',
              border: '1px solid rgba(234, 179, 8, 0.25)',
              borderRadius: '10px',
              padding: '0.65rem 0.8rem'
            }}
          >
            Bisa dimainkan langsung kapan saja
          </div>
        </div>
      </div>
    </section>
  );
}