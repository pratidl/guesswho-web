import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import MascotGuide from './MascotGuide.jsx';

export default function StoryDialogueOverlay({
  isOpen = false,
  eraTitle = '',
  speaker = 'Host',
  expression = 'senang',
  dialogues = [],
  finalButtonText = 'Mulai Tebak',
  celebrate = false,
  onFinish
}) {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setStepIndex(0);
    }
  }, [isOpen, dialogues]);

  if (!isOpen) return null;

  const list =
    Array.isArray(dialogues) && dialogues.length > 0
      ? dialogues
      : ['Selamat datang! Siap menebak tokoh di zaman ini?'];

  const isLastStep = stepIndex >= list.length - 1;
  const currentText = list[stepIndex] || list[0];

  const handleNextClick = () => {
    if (!isLastStep) {
      setStepIndex((prev) => prev + 1);
    } else if (typeof onFinish === 'function') {
      onFinish();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Dialog ${speaker}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'rgba(10, 9, 20, 0.64)',
        backdropFilter: 'blur(5px)',
        WebkitBackdropFilter: 'blur(5px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem'
      }}
    >
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '560px',
          borderRadius: '20px',
          padding: '1.6rem',
          border: '1px solid rgba(192, 132, 252, 0.55)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.42)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          color: '#ffffff'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            fontFamily: 'var(--font-heading)',
            fontSize: '0.72rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#d8b4fe'
          }}
        >
          <span>{eraTitle || 'STORY MODE'}</span>
          <span>
            {speaker} • {stepIndex + 1}/{list.length}
          </span>
        </div>

        <MascotGuide
          expression={expression}
          celebrate={celebrate && isLastStep}
          message={currentText}
        />

        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '0.75rem'
          }}
        >
          <button
            type="button"
            onClick={handleNextClick}
            className="btn btn-primary"
          >
            <span>{isLastStep ? finalButtonText : 'Lanjut'}</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}