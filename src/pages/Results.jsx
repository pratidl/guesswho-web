
import React, { useEffect, useMemo, useRef } from 'react';
import {
  Trophy,
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  Home
} from 'lucide-react';

import { soundService } from '../services/soundService.js';
import { saveBestScore } from '../services/accountService.js';

export default function Results({
  mode = 'solo',
  soloData = null,
  results = {},
  totalScore,
  rounds,
  categoryName,
  totalQuestions,
  room = null,
  playerId = null,
  authUser = null,
  userProfile = null,
  onPlayAgain,
  onBackHome,
  onBackToHome,
  onNavigate
}) {
  const isMulti = mode === 'multi';
  const player = room?.players?.[playerId] || {};

  // =====================================
  // DATA RONDE
  // =====================================

  const roundData = useMemo(() => {
    if (!isMulti) {
      const data = soloData || results || {};
      return rounds ?? data.rounds ?? [];
    }

    const answers = player.roundAnswers || {};
    const questions = room?.questions || [];

    return Object.keys(answers)
      .sort((a, b) => Number(a) - Number(b))
      .map((key) => {
        const answer = answers[key] || {};

        return {
          person: questions[Number(key)] || {},
          isCorrect: Boolean(answer.isCorrect),
          score: Number(answer.score) || 0,
          timeTaken: Number(answer.timeTaken) || 0,
          guess: answer.guess || ''
        };
      });
  }, [
    isMulti,
    soloData,
    results,
    rounds,
    player.roundAnswers,
    room?.questions
  ]);

  const data = soloData || results || {};

  const finalScore = isMulti
    ? Number(player.score) || 0
    : Number(totalScore ?? data.totalScore ?? 0);

  const total = isMulti
    ? room?.questions?.length || room?.settings?.roundCount || roundData.length
    : totalQuestions ?? data.totalQuestions ?? roundData.length;

  const category = isMulti
    ? room?.settings?.category === 'all'
      ? 'Semua Kategori'
      : room?.settings?.category || 'Multiplayer'
    : categoryName ?? data.categoryName ?? 'Semua Kategori';

  const correctAnswers = roundData.filter(
    (round) => round.isCorrect
  ).length;

  const accuracy = roundData.length
    ? Math.round((correctAnswers / roundData.length) * 100)
    : 0;

  const totalTime = roundData.reduce(
    (sum, round) => sum + (Number(round.timeTaken) || 0),
    0
  );

  const averageTime = roundData.length
    ? (totalTime / roundData.length).toFixed(1)
    : '0.0';

  const wrongAnswers = Math.max(0, roundData.length - correctAnswers);

  // =====================================
  // HIGH SCORE
  // =====================================

  useEffect(() => {
    soundService.playCorrect();

    if (isMulti) return;

    try {
      const oldScore = Number(
        localStorage.getItem('guesswho_high_score') || 0
      );

      if (finalScore > oldScore) {
        localStorage.setItem(
          'guesswho_high_score',
          String(finalScore)
        );
      }

      const oldGames = Number(
        localStorage.getItem('guesswho_total_games') || 0
      );

      localStorage.setItem(
        'guesswho_total_games',
        String(oldGames + 1)
      );
    } catch (error) {
      console.error('Gagal menyimpan hasil:', error);
    }
  }, []);

  const savedResultKey = useRef('');
  useEffect(() => {
    if (!authUser?.uid) return;
    const resultKey = `${authUser.uid}:${isMulti ? 'multi' : 'solo'}:${finalScore}:${room?.code || 'solo'}`;
    if (savedResultKey.current === resultKey) return;
    savedResultKey.current = resultKey;
    saveBestScore({
      user: authUser,
      nickname: userProfile?.nickname,
      score: finalScore,
      mode: isMulti ? 'Multiplayer' : 'Singleplayer'
    }).catch((error) => {
      console.error('[GuessWho] Gagal menyimpan best score:', error);
      savedResultKey.current = '';
    });
  }, [authUser?.uid, userProfile?.nickname, isMulti, finalScore, room?.code]);

  // =====================================
  // NAVIGATION
  // =====================================

  const handlePlayAgain = () => {
    soundService.playTick();

    if (onPlayAgain) {
      onPlayAgain();
    } else if (onNavigate) {
      onNavigate('category-selection');
    }
  };

  const handleHome = () => {
    soundService.playTick();

    const backAction = onBackHome || onBackToHome;

    if (backAction) {
      backAction();
    } else if (onNavigate) {
      onNavigate('home');
    }
  };

  // =====================================
  // UI
  // =====================================

  return (
    <div className="container results-page results-v2">

      <div className="results-v2-content">

        {/* HEADER */}

        <header className="results-v2-hero">

          <div className="results-v2-trophy">
            <Trophy size={36} strokeWidth={1.8} />
          </div>

          <h1>
            Permainan <span>Selesai!</span>
          </h1>

          <p>
            Berikut rangkuman performa dan skor permainanmu.
          </p>

        </header>

        {/* STATISTICS */}

        <section className="results-v2-stats">

          <div className="results-v2-stat">
            <span>Total Skor</span>
            <strong className="stat-yellow">
              {finalScore.toLocaleString('id-ID')}
            </strong>
          </div>

          <div className="results-v2-stat">
            <span>Jawaban Benar</span>
            <strong className="stat-green">
              {correctAnswers}/{total}
            </strong>
          </div>

          <div className="results-v2-stat">
            <span>Akurasi</span>
            <strong className="stat-cyan">
              {accuracy}%
            </strong>
          </div>

          <div className="results-v2-stat">
            <span>Rata-rata Waktu</span>
            <strong className="stat-purple">
              {averageTime}s
            </strong>
          </div>

        </section>

        {/* ROUND DETAILS */}

        <section className="results-v2-history">

          <h2>Rincian Setiap Ronde</h2>

          <div className="results-v2-round-list">

            {roundData.length > 0 ? (
              roundData.map((round, index) => (

                <div
                  className={`results-v2-round ${
                    round.isCorrect ? 'round-correct' : 'round-wrong'
                  }`}
                  key={index}
                >

                  <div className="results-v2-status">
                    {round.isCorrect
                      ? <CheckCircle2 size={16} />
                      : <XCircle size={16} />}
                  </div>

                  <div className="results-v2-person">
                    <strong>
                      {round.person?.name || `Ronde ${index + 1}`}
                    </strong>

                    <span>
                      {[round.person?.profession, round.person?.nationality]
                        .filter(Boolean)
                        .join(' - ') || `Ronde ${index + 1}`}
                    </span>
                  </div>

                  <div className="results-v2-round-info">

                    <strong className={
                      round.isCorrect ? 'round-score-positive' : 'round-score-negative'
                    }>
                      {round.isCorrect ? '+' : ''}
                      {Number(round.score || 0).toLocaleString('id-ID')} pts
                    </strong>

                    <span>
                      Waktu {Number(round.timeTaken || 0).toFixed(1)}s
                    </span>

                  </div>

                </div>

              ))
            ) : (
              <div className="results-v2-empty">
                Belum ada rincian ronde yang tersedia.
              </div>
            )}

          </div>
        </section>

        {/* FOOTER BUTTONS */}

        <div className="results-v2-actions">

          <button
            className="results-v2-replay"
            onClick={handlePlayAgain}
          >
            <RotateCcw size={15} />
            Main Lagi
          </button>

          <button
            className="results-v2-home"
            onClick={handleHome}
          >
            <Home size={15} />
            Kembali ke Beranda
          </button>

        </div>

        <div className="results-v2-footer">
          GUESS WHO • THANK YOU FOR PLAYING
        </div>

      </div>
    </div>
  );
}