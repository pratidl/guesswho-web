import React from 'react';

export default function ScoreBoard({
  score = 0,
  currentRound = 1,
  totalRounds = 10,
  lastAddedScore = null
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.55rem 1rem',
        borderRadius: '10px',
        background: 'rgba(7, 6, 12, 0.95)',
        border: '1px solid #9333ea',
        width: '100%',
        minHeight: '42px',
        position: 'relative',
        boxShadow: '0 0 20px rgba(147, 51, 234, 0.12)'
      }}
    >
      <div
        style={{
          padding: '0.28rem 0.75rem',
          borderRadius: '7px',
          background: 'rgba(234, 179, 8, 0.1)',
          border: '1px solid #eab308',
          color: '#facc15',
          fontFamily: 'var(--font-heading)',
          fontSize: '0.82rem',
          fontWeight: 700,
          lineHeight: 1.2
        }}
      >
        Ronde {currentRound}/{totalRounds}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: '0.2rem',
          position: 'relative',
          fontFamily: 'var(--font-heading)'
        }}
      >
        <span
          style={{
            fontWeight: 800,
            fontSize: '1.05rem',
            color: '#facc15'
          }}
        >
          {score}
        </span>
        <span
          style={{
            fontSize: '0.72rem',
            fontWeight: 600,
            color: '#9ca3af'
          }}
        >
          pts
        </span>

        {lastAddedScore && lastAddedScore > 0 && (
          <div
            className="animate-float-score"
            style={{
              position: 'absolute',
              right: '0px',
              top: '-18px',
              color: '#34d399',
              fontWeight: 800,
              fontSize: '0.95rem',
              pointerEvents: 'none',
              textShadow: '0 0 10px rgba(52, 211, 153, 0.6)'
            }}
          >
            +{lastAddedScore}
          </div>
        )}
      </div>
    </div>
  );
}