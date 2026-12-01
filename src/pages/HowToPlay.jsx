import React from 'react';
import { ArrowLeft, Eye, Sparkles, Keyboard, Trophy, Users } from 'lucide-react';
import { soundService } from '../services/soundService.js';

export default function HowToPlay({ onNavigate }) {
  const iconBoxStyle = {
    width: '42px',
    height: '42px',
    borderRadius: '10px',
    background: 'rgba(234, 179, 8, 0.08)',
    border: '1px solid #eab308',
    color: '#facc15',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  };

  const cardStyle = {
    padding: '1.35rem 1.5rem',
    display: 'flex',
    gap: '1.1rem',
    alignItems: 'flex-start',
    background: 'rgba(6, 5, 11, 0.96)',
    border: '1px solid #9333ea',
    borderRadius: '14px',
    boxShadow: '0 0 24px rgba(147, 51, 234, 0.12)'
  };

  return (
    <div
      className="container"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        maxWidth: '880px',
        padding: '2rem 1.25rem 3.5rem'
      }}
    >
      {/* Back button & Title */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'auto 1fr auto',
          alignItems: 'center',
          gap: '1rem'
        }}
      >
        <button
          onClick={() => {
            soundService.playTick();
            onNavigate('home');
          }}
          className="btn btn-secondary"
          style={{
            padding: '0.55rem 1rem',
            fontSize: '0.82rem',
            borderRadius: '9px',
            background: 'rgba(12, 12, 18, 0.92)',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            color: '#f3f4f6'
          }}
        >
          <ArrowLeft size={15} />
          <span>Kembali ke Beranda</span>
        </button>

        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.5rem, 2.8vw, 2rem)',
            fontWeight: 800,
            textAlign: 'center',
            color: '#ffffff',
            margin: 0
          }}
        >
          Panduan & <span style={{ color: '#a855f7' }}>Cara Bermain</span>
        </h1>

        <div style={{ width: '120px' }} />
      </div>

      {/* Guide Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem' }}>
        {/* Step 1: Konsep Foto Blur */}
        <div style={cardStyle}>
          <div style={iconBoxStyle}>
            <Eye size={20} strokeWidth={2.1} />
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.05rem',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '0.3rem'
              }}
            >
              1. Foto Awalnya Sangat Blur
            </h3>
            <p
              style={{
                color: '#cbd5e1',
                fontSize: '0.86rem',
                lineHeight: 1.55,
                margin: 0
              }}
            >
              Di awal setiap ronde (detik ke-0), foto tokoh terkenal ditampilkan dalam kondisi blur
              tinggi (26px). Seiring detik waktu berjalan, foto akan menjadi semakin jelas secara
              halus hingga blur berkurang menjadi 0px.
            </p>
          </div>
        </div>

        {/* Step 2: Petunjuk Bertahap */}
        <div style={cardStyle}>
          <div style={iconBoxStyle}>
            <Sparkles size={20} strokeWidth={2.1} />
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.05rem',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '0.3rem'
              }}
            >
              2. Petunjuk Informasi Muncul Bertahap
            </h3>
            <p
              style={{
                color: '#cbd5e1',
                fontSize: '0.86rem',
                lineHeight: 1.55,
                marginBottom: '0.45rem'
              }}
            >
              Jangan khawatir jika foto masih sulit dikenali! Petunjuk berharga akan terbuka secara
              otomatis:
            </p>
            <ul
              style={{
                color: '#9ca3af',
                fontSize: '0.82rem',
                paddingLeft: '1.2rem',
                lineHeight: 1.65,
                margin: 0
              }}
            >
              <li>
                <strong style={{ color: '#e5e7eb' }}>Detik ke-8:</strong> Petunjuk #1 (Profesi &amp;
                Bidang Tokoh) terbuka.
              </li>
              <li>
                <strong style={{ color: '#e5e7eb' }}>Detik ke-15:</strong> Petunjuk #2 (Negara Asal /
                Kebangsaan) terbuka.
              </li>
              <li>
                <strong style={{ color: '#e5e7eb' }}>Detik ke-22:</strong> Petunjuk #3 (Prestasi atau
                Karya Kunci) terbuka.
              </li>
            </ul>
          </div>
        </div>

        {/* Step 3: Tebak Manual & Toleransi Typo */}
        <div style={cardStyle}>
          <div style={iconBoxStyle}>
            <Keyboard size={20} strokeWidth={2.1} />
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.05rem',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '0.3rem'
              }}
            >
              3. Input Jawaban Manual Cerdas
            </h3>
            <p
              style={{
                color: '#cbd5e1',
                fontSize: '0.86rem',
                lineHeight: 1.55,
                margin: 0
              }}
            >
              Ketik nama tokoh pada kolom input dan tekan <strong>Enter</strong> atau klik{' '}
              <strong>Submit</strong>. Sistem dilengkapi algoritma <em>Levenshtein Distance</em> dan
              pengenalan nama panggung/alias sehingga toleran terhadap sedikit kesalahan ketik
              (typo), huruf besar/kecil, spasi, atau tanda baca.
            </p>
          </div>
        </div>

        {/* Step 4: Sistem Skor Kecepatan */}
        <div style={cardStyle}>
          <div style={iconBoxStyle}>
            <Trophy size={20} strokeWidth={2.1} />
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.05rem',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '0.3rem'
              }}
            >
              4. Sistem Skor Berdasarkan Kecepatan
            </h3>
            <p
              style={{
                color: '#cbd5e1',
                fontSize: '0.86rem',
                lineHeight: 1.55,
                marginBottom: '0.7rem'
              }}
            >
              Semakin cepat kamu menebak dengan benar saat foto masih blur, semakin melimpah poin
              yang kamu raih!
            </p>
            <div
              style={{
                padding: '0.65rem 1rem',
                borderRadius: '9px',
                background: 'rgba(20, 16, 4, 0.85)',
                border: '1px solid #b79b00',
                fontFamily: 'monospace',
                fontSize: '0.84rem',
                color: '#facc15',
                marginBottom: '0.65rem'
              }}
            >
              score = round(maxScore x {'{remainingTime / totalTime}'})
            </div>
            <p style={{ fontSize: '0.8rem', color: '#9ca3af', margin: 0 }}>
              Skor maksimal per ronde adalah 1000 poin. Menjawab di detik ke-3 menghasilkan ~900
              poin, sedangkan menjawab di detik ke-15 menghasilkan ~500 poin.
            </p>
          </div>
        </div>

        {/* Step 5: Bermain Bersama Teman */}
        <div style={cardStyle}>
          <div style={iconBoxStyle}>
            <Users size={20} strokeWidth={2.1} />
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.05rem',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '0.3rem'
              }}
            >
              5. Multiplayer Online Real-Time
            </h3>
            <p
              style={{
                color: '#cbd5e1',
                fontSize: '0.86rem',
                lineHeight: 1.55,
                margin: 0
              }}
            >
              Pilih menu <strong>Play With Friends</strong> untuk membuat room atau bergabung dengan
              kode 6 karakter. Seluruh pemain menerima foto, timer server, dan petunjuk yang
              tersinkronisasi serentak. Papan peringkat (leaderboard) akan diperbarui secara
              real-time setiap kali pemain menebak benar!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}