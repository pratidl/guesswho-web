import React from 'react';
import { Clock, AlertTriangle } from 'lucide-react';

export default function Timer({ remainingTime = 30, totalDuration = 30 }) {
  const percentage = Math.max(0, Math.min(100, (remainingTime / totalDuration) * 100));
  const isCritical = remainingTime <= 5;
  const isWarning = remainingTime <= 12 && remainingTime > 5;

  let textColor = '#f8fafc';
  let barColor = '#f8fafc';
  if (isCritical) {
    textColor = '#fb7185';
    barColor = '#f43f5e';
  } else if (isWarning) {
    textColor = '#facc15';
    barColor = '#eab308';
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        width: '100%'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.82rem',
          fontWeight: 600
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: isCritical ? '#fb7185' : '#e2e8f0'
          }}
        >
          {isCritical ? <AlertTriangle size={14} /> : <Clock size={14} />}
          <span>Sisa Waktu</span>
        </div>

        <div
          className={isCritical ? 'timer-critical' : ''}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.92rem',
            fontWeight: 800,
            color: textColor
          }}
        >
          {remainingTime}s
        </div>
      </div>

      <div
        style={{
          width: '100%',
          height: '6px',
          background: 'rgba(255, 255, 255, 0.14)',
          borderRadius: '999px',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${percentage}%`,
            background: barColor,
            borderRadius: '999px',
            transition: 'width 0.25s linear, background 0.3s ease'
          }}
        />
      </div>
    </div>
  );
}