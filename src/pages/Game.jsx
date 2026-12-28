import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Trophy,
  ArrowRight,
  LogOut,
  Volume2,
  VolumeX
} from 'lucide-react';

import BlurImage from '../components/BlurImage.jsx';
import Timer from '../components/Timer.jsx';
import HintPanel from '../components/HintPanel.jsx';
import AnswerInput from '../components/AnswerInput.jsx';
import ScoreBoard from '../components/ScoreBoard.jsx';
import Leaderboard from '../components/Leaderboard.jsx';
import MascotGuide from '../components/MascotGuide.jsx';

import { subscribeToClock, secondsLeft } from '../services/roundClock.js';
import { useGameTimer } from '../hooks/useGameTimer.js';
import { validateAnswer } from '../services/answerValidator.js';
import { calculateScore } from '../services/scoreCalculator.js';
import { soundService } from '../services/soundService.js';

import {
  submitRoomAnswer,
  revealRoomRound,
  nextRoomRound
} from '../services/roomService.js';

export default function Game({
  mode = 'solo',
  accumulatedScore = 0,
  questions = [],
  currentRoundIndex = 0,
  roundDuration = 30,
  categoryName = 'Semua Kategori',
  room = null,
  playerId = null,
  onGameOver,
  onLeaveGame,
  enableConfetti = true
}) {
  const currentPerson = questions[currentRoundIndex] || null;
  const isMultiplayer = mode === 'multi';
  const isHost = isMultiplayer && room?.hostId === playerId;

  const [isAnswered, setIsAnswered] = useState(false);
  const [soloRevealed, setIsRevealed] = useState(false);
  const isRevealed = isMultiplayer ? room?.status === 'round_reveal' : soloRevealed;
  const [clockOffset, setClockOffset] = useState(null);
  const [pending, setPending] = useState(false);
  const [syncError, setSyncError] = useState('');
  const start = room?.roundStartTime;
  const code = room?.code;
  const playing = room?.status === 'playing';
  const synced = !isMultiplayer || secondsLeft(start, roundDuration, clockOffset) !== null;

  useEffect(() => {
    if (isMultiplayer) return subscribeToClock(setClockOffset);
  }, [isMultiplayer]);
  const [feedback, setFeedback] = useState(null);
  const [soloScore, setSoloScore] = useState(0);
  const [lastAddedScore, setLastAddedScore] = useState(null);
  const [roundStats, setRoundStats] = useState([]);
  const [isMuted, setIsMuted] = useState(false);

  const prevHintCountRef = useRef(0);

  useLayoutEffect(() => {
    setIsAnswered(false);
    setIsRevealed(false);
    setFeedback(null);
    setLastAddedScore(null);
    prevHintCountRef.current = 0;
  }, [currentRoundIndex]);

  useEffect(() => {
    if (isMultiplayer && room) {
      const myAnswer =
        room.players?.[playerId]?.roundAnswers?.[currentRoundIndex];

      if (myAnswer) {
        setIsAnswered(true);

        if (!feedback) {
          setFeedback({
            isCorrect: myAnswer.isCorrect,
            message: myAnswer.isCorrect
              ? `Jawaban Benar! (+${myAnswer.score ?? 0} pts)`
              : 'Menyerah / Salah',
            similarity: myAnswer.isCorrect ? 1.0 : 0
          });
        }
      }
    }
  }, [
    isMultiplayer,
    room,
    playerId,
    currentRoundIndex,
    feedback
  ]);

  const handleTimeUp = () => {
    if (isMultiplayer) return;
    setIsRevealed(true);
    if (!isAnswered) {
      soundService.playWrong();
      setFeedback({
        isCorrect: false,
        message: `Waktu Habis! Jawabannya adalah: ${currentPerson?.name}`,
        similarity: 0
      });
      setRoundStats(prev => [...prev, {
        person: currentPerson, isCorrect: false, score: 0, timeTaken: roundDuration
      }]);
    }
  };

  const {
    remainingTime,
    elapsedTime,
    blurAmount,
    activeHintCount
  } = useGameTimer({
    duration: roundDuration,
    resetKey: currentRoundIndex,
    isActive: Boolean(currentPerson && !isRevealed && synced && (!isMultiplayer || playing)),
    isRevealed,
    roundStartTime: isMultiplayer ? room?.roundStartTime : null,
    clockOffset: isMultiplayer ? clockOffset : 0,
    onTimeUp: handleTimeUp
  });

  // Re-evaluate on reconnect and when a new host takes over at zero.
  useEffect(() => {
    if (!isHost || !synced || !playing || remainingTime !== 0 || !code) return;
    let cancelled = false;
    let retry;
    const closeRound = async () => {
      try {
        if (await revealRoomRound(code, playerId, { index: currentRoundIndex, start }, clockOffset)) {
          if (!cancelled) setSyncError('');
          return;
        }
      } catch (error) {
        console.error('Gagal mengakhiri ronde:', error);
        if (!cancelled) setSyncError('Gagal menutup ronde. Mencoba lagi…');
      }
      if (!cancelled) retry = window.setTimeout(closeRound, 2000);
    };
    closeRound();
    return () => { cancelled = true; window.clearTimeout(retry); };
  }, [code, currentRoundIndex, start, clockOffset, playerId, playing, isHost, synced, remainingTime]);

  const waiting = isMultiplayer && (!synced || !playing || remainingTime === 0);

  const effectiveHintCount = (() => {
    if (isRevealed) return 3;

    if (Number(roundDuration) <= 20) {
      if (remainingTime <= 7) return 3;
      if (remainingTime <= 13) return 2;
      return 1;
    }

    return activeHintCount;
  })();

  useEffect(() => {
    if (
      effectiveHintCount > prevHintCountRef.current &&
      !isRevealed
    ) {
      soundService.playHint();
      prevHintCountRef.current = effectiveHintCount;
    }
  }, [effectiveHintCount, isRevealed]);

  const handleToggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (typeof soundService.setMuted === 'function') {
      soundService.setMuted(nextMuted);
    }
  };

  const handleSubmitAnswer = async (userAnswer) => {
    if (isAnswered || isRevealed || !currentPerson || pending || waiting) return;
    const left = isMultiplayer ? secondsLeft(start, roundDuration, clockOffset) : remainingTime;
    if (isMultiplayer && !(left > 0)) return;

    const validation = validateAnswer(userAnswer, currentPerson);

    if (validation.isCorrect) {
      const score = calculateScore(
        left,
        roundDuration,
        1000
      );

      const timeTaken = roundDuration - left;
      if (isMultiplayer) {
        setPending(true);
        setSyncError('');
        try {
          const saved = await submitRoomAnswer(code, playerId,
            { index: currentRoundIndex, start },
            { isCorrect: true, score, timeTaken, guess: userAnswer }, clockOffset);
          if (!saved) return;
        } catch (error) {
          console.error('Gagal mengirim jawaban:', error);
          setSyncError('Jawaban belum tersimpan. Coba kirim lagi.');
          return;
        } finally {
          setPending(false);
        }
      }

      soundService.playCorrect();

      if (enableConfetti) {
        try {
          confetti({
            particleCount: 75,
            spread: 60,
            origin: { y: 0.7 }
          });
        } catch {
          // ignore
        }
      }

      setIsAnswered(true);
      setLastAddedScore(score);

      setFeedback({
        isCorrect: true,
        message: `Tepat sekali! "${validation.matchedAnswer}" (+${score} pts)`,
        similarity: validation.similarity
      });

      if (!isMultiplayer) {
        setSoloScore((prev) => prev + score);

        setRoundStats((prev) => [
          ...prev,
          {
            person: currentPerson,
            isCorrect: true,
            score,
            timeTaken
          }
        ]);

        setIsRevealed(true);
      }
    } else {
      soundService.playWrong();

      setFeedback({
        isCorrect: false,
        message: validation.feedback,
        similarity: validation.similarity
      });
    }
  };

  const handleGiveUp = () => {
    if (isAnswered || isRevealed || !currentPerson) return;

    soundService.playWrong();

    setIsAnswered(true);
    setIsRevealed(true);

    setFeedback({
      isCorrect: false,
      message: `Menyerah! Jawabannya adalah: ${currentPerson.name}`,
      similarity: 0
    });

    setRoundStats((prev) => [
      ...prev,
      {
        person: currentPerson,
        isCorrect: false,
        score: 0,
        timeTaken: roundDuration - remainingTime
      }
    ]);
  };

  const handleNextRound = async () => {
    soundService.playTick();

    const nextIdx = currentRoundIndex + 1;

    if (!isMultiplayer) {
      if (nextIdx >= questions.length) {
        onGameOver({
          totalScore: soloScore,
          rounds: roundStats,
          categoryName,
          totalQuestions: questions.length
        });
      } else {
        onGameOver({
          nextRoundIndex: nextIdx,
          currentSoloScore: soloScore,
          currentRoundStats: roundStats
        });
      }
    } else {
      if (isHost && code && synced && !pending && isRevealed) {
        setPending(true);
        setSyncError('');
        try {
          await nextRoomRound(code, playerId, { index: currentRoundIndex, start });
        } catch (error) {
          console.error('Gagal melanjutkan ronde:', error);
          setSyncError('Gagal melanjutkan ronde. Coba lagi.');
        } finally {
          setPending(false);
        }
      }
    }
  };

  const isLastRound = currentRoundIndex >= questions.length - 1;

  let mascotExpression = 'berpikir';
  let mascotMessage = 'Perhatikan foto blur dan petunjuknya ya!';

  if (feedback?.isCorrect) {
    mascotExpression = 'bangga';
    mascotMessage = 'Mantap! Tebakanmu benar!';
  } else if (feedback && !feedback.isCorrect) {
    mascotExpression = 'sedih';
    mascotMessage = 'Yah, belum pas. Coba perhatikan lagi petunjuknya!';
  } else if (!isRevealed && !isAnswered) {
    if (remainingTime > 0 && remainingTime <= 5) {
      mascotExpression = 'kaget';
      mascotMessage = `Waktunya tinggal ${remainingTime} detik lagi!`;
    } else if (effectiveHintCount > 0 && elapsedTime < 3) {
      mascotExpression = 'kaget';
      mascotMessage = 'Ada petunjuk baru muncul!';
    } else if (elapsedTime < 2 && effectiveHintCount === 0) {
      mascotExpression = 'senang';
      mascotMessage = `Ronde ${currentRoundIndex + 1} dimulai! Ayo tebak!`;
    } else {
      mascotExpression = 'berpikir';
      mascotMessage = 'Hmm... siapa tokoh ini ya?';
    }
  }

  if (!currentPerson) {
    return (
      <div className="container game-empty-page">
        <div className="glass-panel game-empty-card">
          <Trophy size={28} />
          <h2>Pertanyaan belum tersedia</h2>
          <p>
            Kategori ini belum memiliki cukup data tokoh untuk dimainkan.
          </p>
          <button onClick={onLeaveGame} className="btn btn-primary">
            Kembali
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`container game-page${isMultiplayer ? ' game-multi' : ''}`}>
      <div className="game-topbar">
        <div className="game-score-area">
          <ScoreBoard
            score={
              isMultiplayer
                ? (room?.players?.[playerId]?.score || 0)
                : (Number(accumulatedScore) || 0) + soloScore
            }
            currentRound={currentRoundIndex + 1}
            totalRounds={questions.length}
            categoryName={categoryName}
            lastAddedScore={lastAddedScore}
          />
        </div>

        <button
          onClick={onLeaveGame}
          className="btn btn-secondary game-exit-button"
          title="Keluar dari permainan"
        >
          <LogOut size={15} />
          <span>Keluar</span>
        </button>

        <button
          type="button"
          onClick={handleToggleSound}
          className="btn btn-secondary btn-icon game-sound-button"
          title={isMuted ? 'Nyalakan suara' : 'Matikan suara'}
          aria-label={isMuted ? 'Nyalakan suara' : 'Matikan suara'}
        >
          {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
        </button>
      </div>

      <div className="game-arena-layout">
        <div className="glass-panel game-main-card">
          <div className="game-timer-area">
            {isMultiplayer && !synced ? (
              <span role="status">Menyinkronkan waktu dan koneksi…</span>
            ) : (
              <Timer remainingTime={isMultiplayer && isRevealed ? 0 : remainingTime}
                totalDuration={roundDuration} />
            )}
            {synced && waiting && !isRevealed && (
              <span role="status">Waktu habis. Menunggu konfirmasi host…</span>
            )}
            {syncError && <span role="alert">{syncError}</span>}
          </div>

          <div className="game-image-hints">
            <div className="game-image-column">
              <BlurImage
                src={currentPerson?.imageUrl}
                alt={currentPerson?.name}
                blurAmount={isRevealed ? 0 : blurAmount}
                isRevealed={isRevealed}
                sourceName={currentPerson?.imageSource}
                wikiTitle={currentPerson?.wikiTitle}
              />
            </div>

            <div className="game-hints-column">
            <HintPanel
              hints={currentPerson?.hints || []}
              nationality={currentPerson?.nationality}
              profession={currentPerson?.profession}
              activeHintCount={effectiveHintCount}
              elapsedTime={elapsedTime}
              roundDuration={roundDuration}
              isRevealed={isRevealed}
            />
            </div>
          </div>

          <div className="game-mascot-area">
            <MascotGuide
              expression={mascotExpression}
              message={mascotMessage}
              celebrate={enableConfetti && Boolean(feedback?.isCorrect)}
            />
          </div>

          {isRevealed && currentPerson && (
            <div className="game-reveal-banner">
              <div className="game-reveal-info">
                <span className="game-reveal-label">
                  IDENTITAS TOKOH TERUNGKAP
                </span>
                <h3>{currentPerson.name}</h3>
                <p>
                  {currentPerson.profession}
                  {' • '}
                  {currentPerson.nationality}
                </p>
              </div>

              {(!isMultiplayer || isHost) && (
                <button
                  onClick={handleNextRound}
                  disabled={!synced || pending}
                  className="btn btn-primary game-next-button"
                >
                  <span>
                    {isLastRound
                      ? (mode === 'story' ? 'Selesaikan Zaman' : 'Lihat Hasil')
                      : 'Ronde Berikutnya'}
                  </span>
                  <ArrowRight size={16} />
                </button>
              )}

              {isMultiplayer && !isHost && (
                <div className="game-waiting-message">
                  Menunggu host melanjutkan ke ronde berikutnya...
                </div>
              )}
            </div>
          )}

          {!isRevealed && (
            <div className="game-answer-area">
              <AnswerInput
                onSubmitAnswer={handleSubmitAnswer}
                disabled={waiting || pending}
                onGiveUp={!isMultiplayer ? handleGiveUp : null}
                isAnswered={isAnswered}
                isRevealed={isRevealed}
                feedback={feedback}
                placeholder="Ketik nama tokoh di sini..."
              />
            </div>
          )}
        </div>

        {isMultiplayer && (
          <div className="glass-panel game-leaderboard">
            <Leaderboard
              room={room}
              currentPlayerId={playerId}
            />
          </div>
        )}
      </div>
    </div>
  );
}