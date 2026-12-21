import React, { useState, useRef, useEffect } from 'react';
import { Send, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

export default function AnswerInput({
  onSubmitAnswer,
  onGiveUp,
  isAnswered = false,
  isRevealed = false,
  feedback = null,
  disabled = false,
  placeholder = 'Ketik nama tokoh di sini...'
}) {
  const [inputText, setInputText] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isAnswered && !isRevealed && !disabled && inputRef.current) {
      setInputText('');
      inputRef.current.focus();
    }
  }, [isAnswered, isRevealed, disabled]);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed || isAnswered || isRevealed || disabled) return;
    onSubmitAnswer(trimmed);
  };

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.55rem',
          width: '100%'
        }}
      >
        <input
          ref={inputRef}
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          disabled={isAnswered || isRevealed || disabled}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck="false"
          style={{
            flex: 1,
            minWidth: 0,
            height: '38px',
            padding: '0 0.85rem',
            background: 'rgba(20, 16, 4, 0.82)',
            border: feedback?.isCorrect
              ? '1.5px solid #10b981'
              : '1px solid #b79b00',
            borderRadius: '8px',
            color: '#f8fafc',
            fontSize: '0.8rem',
            fontFamily: 'var(--font-body)',
            outline: 'none'
          }}
        />

        <button
          type="submit"
          disabled={!inputText.trim() || isAnswered || isRevealed || disabled}
          style={{
            height: '38px',
            padding: '0 1rem',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.38rem',
            borderRadius: '8px',
            border: '1px solid #facc15',
            background: '#eab308',
            color: '#09090b',
            fontFamily: 'var(--font-body)',
            fontSize: '0.78rem',
            fontWeight: 700,
            cursor:
              !inputText.trim() || isAnswered || isRevealed || disabled
                ? 'not-allowed'
                : 'pointer',
            opacity: !inputText.trim() || isAnswered || isRevealed || disabled ? 0.55 : 1,
            whiteSpace: 'nowrap'
          }}
        >
          <Send size={14} />
          <span>Kirim</span>
        </button>

        {onGiveUp && !isAnswered && !isRevealed && (
          <button
            type="button"
            onClick={onGiveUp}
            style={{
              height: '38px',
              padding: '0 0.95rem',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '8px',
              border: '1px solid #e11d48',
              background: '#be123c',
              color: '#ffffff',
              fontFamily: 'var(--font-body)',
              fontSize: '0.78rem',
              fontWeight: 700,
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
            title="Menyerah dan lihat jawaban benar"
          >
            Menyerah
          </button>
        )}
      </form>

      {feedback && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.55rem 0.85rem',
            borderRadius: '8px',
            fontSize: '0.8rem',
            fontWeight: 600,
            background: feedback.isCorrect
              ? 'rgba(16, 185, 129, 0.15)'
              : feedback.similarity > 0.65
              ? 'rgba(245, 158, 11, 0.15)'
              : 'rgba(244, 63, 94, 0.15)',
            border: `1px solid ${
              feedback.isCorrect
                ? 'rgba(16, 185, 129, 0.45)'
                : feedback.similarity > 0.65
                ? 'rgba(245, 158, 11, 0.45)'
                : 'rgba(244, 63, 94, 0.45)'
            }`,
            color: feedback.isCorrect
              ? '#6ee7b7'
              : feedback.similarity > 0.65
              ? '#fcd34d'
              : '#fda4af'
          }}
        >
          {feedback.isCorrect ? (
            <CheckCircle2 size={16} color="#10b981" />
          ) : feedback.similarity > 0.65 ? (
            <AlertCircle size={16} color="#f59e0b" />
          ) : (
            <XCircle size={16} color="#f43f5e" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}
    </div>
  );
}