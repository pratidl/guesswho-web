import React from 'react';
import { Lock, Unlock } from 'lucide-react';

export default function HintPanel({
  hints = [],
  nationality = '',
  profession = '',
  activeHintCount = 0,
  elapsedTime = 0,
  isRevealed = false
}) {
  const hintConfigs = [
    {
      title: 'PROFESI & BIDANG',
      unlockAt: 8,
      content:
        hints[0] ||
        (profession ? `Berprofesi sebagai: ${profession}` : 'Tokoh terkemuka di bidangnya.')
    },
    {
      title: 'KEWARGANEGARAAN & ASAL',
      unlockAt: 15,
      content:
        hints[1] ||
        (nationality ? `Berasal dari: ${nationality}` : 'Memiliki pengaruh internasional.')
    },
    {
      title: 'PRESTASI & KARYA KUNCI',
      unlockAt: 22,
      content: hints[2] || 'Dikenal atas kontribusi besarnya dalam sejarah.'
    }
  ];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.55rem',
        width: '100%'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.72rem',
          color: '#cbd5e1',
          fontWeight: 600
        }}
      >
        <span>Petunjuk Bertahap</span>
        <span style={{ color: '#9ca3af' }}>
          {isRevealed ? 3 : Math.min(3, activeHintCount)}/3 Terbuka
        </span>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.55rem'
        }}
      >
        {hintConfigs.map((hint, idx) => {
          const isUnlocked = isRevealed || activeHintCount > idx;
          const timeLeft = Math.max(0, Math.ceil(hint.unlockAt - elapsedTime));

          return (
            <div
              key={idx}
              style={{
                padding: '0.62rem 0.8rem',
                borderRadius: '8px',
                background: isUnlocked
                  ? 'rgba(38, 28, 4, 0.88)'
                  : 'rgba(28, 22, 2, 0.72)',
                border: isUnlocked
                  ? '1px solid #facc15'
                  : '1px solid rgba(202, 168, 0, 0.65)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.7rem',
                transition: 'all 0.25s ease'
              }}
            >
              <div
                style={{
                  color: isUnlocked ? '#facc15' : '#d4b300',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                {isUnlocked ? <Unlock size={16} /> : <Lock size={16} />}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    letterSpacing: '0.03em',
                    color: '#facc15',
                    marginBottom: '2px'
                  }}
                >
                  PETUNJUK #{idx + 1} - {hint.title}
                </div>

                {isUnlocked ? (
                  <p
                    style={{
                      fontSize: '0.78rem',
                      color: '#f8fafc',
                      lineHeight: 1.35,
                      margin: 0
                    }}
                  >
                    {hint.content}
                  </p>
                ) : (
                  <div
                    style={{
                      fontSize: '0.68rem',
                      color: '#b8ad7a',
                      lineHeight: 1.3
                    }}
                  >
                    Terkunci - Terbuka dalam {timeLeft} detik
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}