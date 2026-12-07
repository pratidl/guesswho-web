import React, { useState } from 'react';
import { Clock, Play, RotateCcw, ArrowLeft, CheckCircle2 } from 'lucide-react';
import MascotGuide from '../components/MascotGuide.jsx';
import StoryDialogueOverlay from '../components/StoryDialogueOverlay.jsx';

export default function Story({
  steps = [],
  currentStepIndex = 0,
  returnedHome = false,
  statusMessage = '',
  onStartYearStep,
  onResetProgress,
  onBack
}) {
  const [showDialogue, setShowDialogue] = useState(false);

  const activeStep = steps[currentStepIndex] || steps[0];

  const handleOpenDialogue = () => {
    if (!activeStep) return;
    setShowDialogue(true);
  };

  const handleConfirmStart = () => {
    setShowDialogue(false);
    onStartYearStep(currentStepIndex);
  };

  return (
    <section
      style={{
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '2rem 1.5rem 3.5rem',
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.75rem'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <button
          type="button"
          onClick={onBack}
          className="btn btn-secondary"
        >
          <ArrowLeft size={16} />
          <span>Kembali ke Mode</span>
        </button>

        <button
          type="button"
          onClick={onResetProgress}
          className="btn btn-secondary"
        >
          <RotateCcw size={15} />
          <span>Mulai Ulang dari 1950</span>
        </button>
      </div>

      <MascotGuide
        expression={returnedHome ? 'bangga' : 'berpikir'}
        celebrate={returnedHome}
        message={
          statusMessage ||
          (returnedHome
            ? 'Kita sudah berhasil balik ke tahun 2026! Kamu bisa main ulang dari 1950 kapan saja.'
            : `Kita lagi nyangkut di ${activeStep?.label || '1950'}. Tebak tokohnya biar bisa lompat ke tahun berikutnya!`)
        }
      />

      {/* Timeline Tahun */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '1rem'
        }}
      >
        {steps.map((step, idx) => {
          const isPassed = returnedHome || idx < currentStepIndex;
          const isCurrent = !returnedHome && idx === currentStepIndex;

          return (
            <div
              key={step.id}
              className="glass-panel"
              style={{
                padding: '1.15rem',
                borderRadius: '14px',
                border: isCurrent
                  ? '1px solid #c084fc'
                  : '1px solid rgba(255, 255, 255, 0.12)',
                opacity: isPassed || isCurrent ? 1 : 0.55
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.45rem',
                  fontSize: '0.75rem',
                  color: '#d8b4fe'
                }}
              >
                <span>LANGKAH {idx + 1}</span>
                {isPassed ? (
                  <span style={{ color: '#4ade80', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <CheckCircle2 size={14} /> Lewat
                  </span>
                ) : isCurrent ? (
                  <span style={{ color: '#facc15' }}>Posisi Saat Ini</span>
                ) : (
                  <span style={{ color: '#9ca3af' }}>Berikutnya</span>
                )}
              </div>

              <div style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                {step.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Tombol Utama Tahun Aktif */}
      <div
        className="glass-panel"
        style={{
          padding: '1.5rem',
          borderRadius: '18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <div
            style={{
              fontSize: '0.78rem',
              color: '#d8b4fe',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              marginBottom: '0.35rem'
            }}
          >
            <Clock size={15} />
            <span>{returnedHome ? 'MISI BERES (2026)' : `TARGET WAKTU: ${activeStep?.label}`}</span>
          </div>
          <p style={{ margin: 0, fontSize: '0.9rem', color: '#e2e8f0' }}>
            {returnedHome
              ? 'Kamu sudah kembali ke 2026. Tekan tombol di kanan jika ingin time travel ulang dari 1950.'
              : `Jawab tebakan tokoh di ${activeStep?.label} untuk maju ke langkah waktu berikutnya.`}
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenDialogue}
          className="btn btn-primary"
        >
          <Play size={16} />
          <span>
            {returnedHome
              ? 'Main Ulang dari 1950'
              : `Tebak di ${activeStep?.label}`}
          </span>
        </button>
      </div>

      <StoryDialogueOverlay
        isOpen={showDialogue}
        eraTitle={activeStep?.label || 'TIME TRAVEL'}
        speaker="Host"
        expression="senang"
        dialogues={activeStep?.dialogue || []}
        finalButtonText="Mulai Tebak"
        onFinish={handleConfirmStart}
      />
    </section>
  );
}