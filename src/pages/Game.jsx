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
  questions = [],
  currentRoundIndex = 0,
  roundDuration = 30,
  categoryName = 'Semua Kategori',
  room = null,
  playerId = null,
  onGameOver,
  onLeaveGame
}) {
  const currentPerson = questions[currentRoundIndex] || null;
  const isMultiplayer = mode === 'multi';
  const isHost = isMultiplayer && room?.hostId === playerId;

  // =====================================
  // STATE
  // =====================================

  const [isAnswered, setIsAnswered] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [soloScore, setSoloScore] = useState(0);
  const [lastAddedScore, setLastAddedScore] = useState(null);
  const [roundStats, setRoundStats] = useState([]);
  const [isMuted, setIsMuted] = useState(false);

  const prevHintCountRef = useRef(0);

  // =====================================
  // RESET ROUND
  // =====================================

  useLayoutEffect(() => {
    setIsAnswered(false);
    setIsRevealed(false);
    setFeedback(null);
    setLastAddedScore(null);
    prevHintCountRef.current = 0;
  }, [currentRoundIndex]);

  // =====================================
  // MULTIPLAYER SYNCHRONIZATION
  // =====================================

  useEffect(() => {
    if (isMultiplayer && room) {
      if (room.status === 'round_reveal') {
        setIsRevealed(true);
      }

      const myAnswer =
        room.players?.[playerId]?.roundAnswers?.[currentRoundIndex];

      if (myAnswer) {
        setIsAnswered(true);

        if (!feedback) {
          setFeedback({
            isCorrect: myAnswer.isCorrect,
            message: myAnswer.isCorrect
              ? `Jawaban Benar! (+${myAnswer.score} pts)`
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

  // =====================================
  // TIME UP
  // =====================================

  const handleTimeUp = () => {
    setIsRevealed(true);

    if (!isAnswered) {
      soundService.playWrong();

      setFeedback({
        isCorrect: false,
        message: `Waktu Habis! Jawabannya adalah: ${currentPerson?.name}`,
        similarity: 0
      });

      if (!isMultiplayer) {
        setRoundStats((prev) => [
          ...prev,
          {
            person: currentPerson,
            isCorrect: false,
            score: 0,
            timeTaken: roundDuration
          }
        ]);
      } else {
        submitRoomAnswer(
          room.code,
          playerId,
          currentRoundIndex,
          {
            isCorrect: false,
            score: 0,
            timeTaken: roundDuration,
            guess: 'WAKTU_HABIS'
          }
        );
      }
    }

    if (
      isMultiplayer &&
      isHost &&
      room?.status !== 'round_reveal'
    ) {
      revealRoomRound(room.code);
    }
  };

  // =====================================
  // TIMER
  // =====================================

  const {
    remainingTime,
    elapsedTime,
    blurAmount,
    activeHintCount
  } = useGameTimer({
    duration: roundDuration,
    resetKey: currentRoundIndex,
    isActive: Boolean(currentPerson && !isRevealed),
    isRevealed,
    roundStartTime: isMultiplayer ? room?.roundStartTime : null,
    roundEndTime: isMultiplayer ? room?.roundEndTime : null,
    onTimeUp: handleTimeUp
  });

  // =====================================
  // HINT SOUND
  // =====================================

  useEffect(() => {
    if (
      activeHintCount > prevHintCountRef.current &&
      !isRevealed
    ) {
      soundService.playHint();
      prevHintCountRef.current = activeHintCount;
    }
  }, [activeHintCount, isRevealed]);

  // =====================================
  // SOUND TOGGLE
  // =====================================

  const handleToggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (typeof soundService.setMuted === 'function') {
      soundService.setMuted(nextMuted);
    }
  };

  // =====================================
  // SUBMIT ANSWER
  // =====================================

  const handleSubmitAnswer = (userAnswer) => {
    if (isAnswered || isRevealed || !currentPerson) return;

    const validation = validateAnswer(userAnswer, currentPerson);

    if (validation.isCorrect) {
      const score = calculateScore(
        remainingTime,
        roundDuration,
        1000
      );

      const timeTaken = roundDuration - remainingTime;

      soundService.playCorrect();

      try {
        confetti({
          particleCount: 75,
          spread: 60,
          origin: { y: 0.7 }
        });
      } catch {
        // ignore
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
      } else {
        submitRoomAnswer(
          room.code,
          playerId,
          currentRoundIndex,
          {
            isCorrect: true,
            score,
            timeTaken,
            guess: userAnswer
          }
        );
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

  // =====================================
  // GIVE UP
  // =====================================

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

  // =====================================
  // NEXT ROUND
  // =====================================

  const handleNextRound = () => {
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
      if (isHost && room?.code) {
        nextRoomRound(room.code, nextIdx, roundDuration);
      }
    }
  };

  const isLastRound = currentRoundIndex >= questions.length - 1;

  // =====================================
  // EMPTY QUESTION
  // =====================================

  if (!currentPerson) {
    return (
      <div className="container game-empty-page">
        <div className="glass-panel game-empty-card">
          <Trophy size={28} />
          <h2>Pertanyaan belum tersedia</h2>
          <p>
            Kategori ini belum memiliki cukup data tokoh
            untuk dimainkan. Pilih kategori lain atau
            kembali ke beranda.
          </p>
          <button
            onClick={onLeaveGame}
            className="btn btn-primary"
          >
            Kembali
          </button>
        </div>
      </div>
    );
  }

  // =====================================
  // MAIN GAME UI
  // =====================================

  return (
    <div className="container game-page">
      {/* TOP BAR */}
      <div className="game-topbar">
        <div className="game-score-area">
          <ScoreBoard
            score={
              isMultiplayer
                ? (room?.players?.[playerId]?.score || 0)
                : soloScore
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

      {/* GAME ARENA */}
      <div className="game-arena-layout">
        {/* MAIN GAME CARD */}
        <div className="glass-panel game-main-card">
          {/* TIMER */}
          <div className="game-timer-area">
            <Timer
              remainingTime={remainingTime}
              totalDuration={roundDuration}
            />
          </div>

          {/* PHOTO AND HINTS */}
          <div className="game-image-hints">
            {/* LEFT: BLUR PHOTO */}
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

            {/* RIGHT: HINTS */}
            <div className="game-hints-column">
              <HintPanel
                hints={currentPerson?.hints || []}
                nationality={currentPerson?.nationality}
                profession={currentPerson?.profession}
                activeHintCount={activeHintCount}
                elapsedTime={elapsedTime}
                isRevealed={isRevealed}
              />
            </div>
          </div>

          {/* REVEALED PERSON */}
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

              {/* NEXT ROUND */}
              {(!isMultiplayer || isHost) && (
                <button
                  onClick={handleNextRound}
                  className="btn btn-primary game-next-button"
                >
                  <span>
                    {isLastRound
                      ? 'Lihat Hasil Akhir'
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

          {/* ANSWER INPUT */}
          {!isRevealed && (
            <div className="game-answer-area">
              <AnswerInput
                onSubmitAnswer={handleSubmitAnswer}
                onGiveUp={!isMultiplayer ? handleGiveUp : null}
                isAnswered={isAnswered}
                isRevealed={isRevealed}
                feedback={feedback}
                placeholder="Ketik nama tokoh di sini..."
              />
            </div>
          )}
        </div>

        {/* MULTIPLAYER LEADERBOARD */}
        {isMultiplayer && (
          <div className="glass-panel game-leaderboard">
            <Leaderboard
              players={room?.players || {}}
              currentPlayerId={playerId}
              currentRoundIndex={currentRoundIndex}
              showRoundStatus={true}
            />
          </div>
        )}
      </div>
    </div>
  );
}