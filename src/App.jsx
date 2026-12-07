import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import CategorySelection from './pages/CategorySelection.jsx';
import RoomJoinCreate from './pages/RoomJoinCreate.jsx';
import RoomLobby from './pages/RoomLobby.jsx';
import Game from './pages/Game.jsx';
import Results from './pages/Results.jsx';
import HowToPlay from './pages/HowToPlay.jsx';
import PlayGameModes from './pages/PlayGameModes.jsx';
import Story from './pages/Story.jsx';
import StoryDialogueOverlay from './components/StoryDialogueOverlay.jsx';
import AdminImages from './pages/AdminImages.jsx';
import { getGameQuestions } from './data/people.js';
import {
  TIME_TRAVEL_STEPS,
  getQuestionForYear
} from './data/timeTravel.js';
import { subscribeToRoom, leaveRoom } from './services/roomService.js';
import { db } from './services/firebaseService.js';
import { syncPeopleOverridesFromFirebase } from './services/peopleOverridesService.js';
import { onValue, ref } from 'firebase/database';

const STORY_PROGRESS_KEY = 'guesswho_time_travel_progress';

function loadTimeTravelProgress() {
  try {
    const raw = localStorage.getItem(STORY_PROGRESS_KEY);
    if (!raw) {
      return { currentStepIndex: 0, returnedHome: false };
    }
    const parsed = JSON.parse(raw);
    return {
      currentStepIndex:
        typeof parsed.currentStepIndex === 'number'
          ? Math.max(
              0,
              Math.min(parsed.currentStepIndex, TIME_TRAVEL_STEPS.length - 1)
            )
          : 0,
      returnedHome: Boolean(parsed.returnedHome)
    };
  } catch {
    return { currentStepIndex: 0, returnedHome: false };
  }
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');

  // Time Travel Story State
  const [ttProgress, setTtProgress] = useState(loadTimeTravelProgress);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [ttQuestions, setTtQuestions] = useState([]);
  const [ttUsedPersonIds, setTtUsedPersonIds] = useState([]);
  const [ttStatusBanner, setTtStatusBanner] = useState('');
  const [ttDialogueModal, setTtDialogueModal] = useState(null);

  // Solo State
  const [soloQuestions, setSoloQuestions] = useState([]);
  const [soloRoundIndex, setSoloRoundIndex] = useState(0);
  const [soloSettings, setSoloSettings] = useState({
    category: 'all',
    roundCount: 5,
    roundDuration: 30
  });
  const [soloResultsData, setSoloResultsData] = useState(null);
  const [soloAccumulatedRounds, setSoloAccumulatedRounds] = useState([]);
  const [soloAccumulatedScore, setSoloAccumulatedScore] = useState(0);

  // Multiplayer State
  const [roomCode, setRoomCode] = useState(null);
  const [roomData, setRoomData] = useState(null);
  const [playerId] = useState(() => {
    return (
      localStorage.getItem('guesswho_player_id') ||
      'player_' + Math.random().toString(36).substring(2, 9)
    );
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORY_PROGRESS_KEY, JSON.stringify(ttProgress));
    } catch {
      // ignore storage errors
    }
  }, [ttProgress]);

  // Sync admin-edited person data from Firebase
  useEffect(() => {
    if (!db) return undefined;

    return onValue(
      ref(db, 'adminOverrides/people'),
      (snapshot) => {
        const overrides = snapshot.val() || {};

        localStorage.setItem(
          'guesswho_people_overrides',
          JSON.stringify(overrides)
        );

        const images = Object.fromEntries(
          Object.entries(overrides)
            .filter(([, value]) => value?.imageUrl)
            .map(([id, value]) => [id, value.imageUrl])
        );

        localStorage.setItem(
          'guesswho_image_overrides',
          JSON.stringify(images)
        );

        window.dispatchEvent(
          new Event('guesswho-overrides-updated')
        );
      },
      (error) => {
        console.error(
          '[GuessWho] Failed to sync admin overrides:',
          error
        );
      }
    );
  }, []);

  // Subscribe to multiplayer room updates
  useEffect(() => {
    if (!roomCode) return;

    const unsubscribe = subscribeToRoom(
      roomCode,
      (updatedRoom) => {
        if (!updatedRoom) {
          setRoomData(null);
          setRoomCode(null);
          setCurrentScreen('room-entry');
          return;
        }

        setRoomData(updatedRoom);

        if (updatedRoom.status === 'lobby') {
          setCurrentScreen('lobby');
        } else if (
          updatedRoom.status === 'playing' ||
          updatedRoom.status === 'round_reveal'
        ) {
          setCurrentScreen('game-multi');
        } else if (updatedRoom.status === 'finished') {
          setCurrentScreen('results-multi');
        }
      },
      (err) => {
        console.error('Room subscription error:', err);
      }
    );

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [roomCode]);

  // Time Travel Handlers
  const handleStartYearStep = async (stepIdx) => {
    const startIdx = ttProgress.returnedHome ? 0 : stepIdx;
    if (ttProgress.returnedHome) {
      setTtProgress({ currentStepIndex: 0, returnedHome: false });
      setTtUsedPersonIds([]);
    }

    const step = TIME_TRAVEL_STEPS[startIdx] || TIME_TRAVEL_STEPS[0];

    try {
      await syncPeopleOverridesFromFirebase();
    } catch (error) {
      console.warn(
        '[GuessWho] Gagal menyinkronkan data tokoh dari Firebase:',
        error
      );
    }

    const person = getQuestionForYear(step, ttUsedPersonIds);
    setActiveStepIndex(startIdx);
    setTtQuestions(person ? [person] : []);
    setTtStatusBanner('');
    setCurrentScreen('game-story');
  };

  const handleStoryStepFinished = (finalStats) => {
    const rounds = finalStats.rounds || [];
    const answeredRight = rounds.some((r) => r.isCorrect);
    const currentStep =
      TIME_TRAVEL_STEPS[activeStepIndex] || TIME_TRAVEL_STEPS[0];

    if (rounds[0]?.person?.id) {
      setTtUsedPersonIds((prev) =>
        prev.includes(rounds[0].person.id)
          ? prev
          : [...prev, rounds[0].person.id]
      );
    }

    if (answeredRight) {
      const isFinalPortal = activeStepIndex >= TIME_TRAVEL_STEPS.length - 1;

      if (isFinalPortal) {
        setTtProgress({
          currentStepIndex: TIME_TRAVEL_STEPS.length - 1,
          returnedHome: true
        });
        setTtStatusBanner(
          `Berhasil di ${currentStep.label}! Koordinat 2026 terkunci dan perjalanan waktu selesai.`
        );
        setTtDialogueModal({
          eraTitle: 'KEMBALI KE TAHUN 2026',
          expression: 'bangga',
          celebrate: true,
          dialogues: [
            `Tepat! Daya mesin waktu penuh setelah berhasil menebak tokoh di ${currentStep.label}.`,
            'Portal 2026 sudah terkunci sempurna—selamat datang kembali di masa kini!'
          ],
          buttonText: 'Selesai & Kembali'
        });
      } else {
        const nextIdx = activeStepIndex + 1;
        const nextStep = TIME_TRAVEL_STEPS[nextIdx];

        setTtProgress({
          currentStepIndex: nextIdx,
          returnedHome: false
        });
        setTtStatusBanner(
          `Benar di ${currentStep.label}! Sekarang bergeser ke ${nextStep.label}.`
        );
        setTtDialogueModal({
          eraTitle: `LOMPAT KE ${nextStep.label.toUpperCase()}`,
          expression: 'bangga',
          celebrate: false,
          dialogues: [
            `Tepat! Kita berhasil bergeser dari ${currentStep.label} ke ${nextStep.label}.`,
            ...nextStep.dialogue
          ],
          buttonText: `Lanjut ke ${nextStep.label}`
        });
      }
    } else {
      setTtStatusBanner(
        `Belum tepat di ${currentStep.label}. Kita masih nyangkut di ${currentStep.label}!`
      );
      setTtDialogueModal({
        eraTitle: `MASIH DI ${currentStep.label.toUpperCase()}`,
        expression: 'sedih',
        celebrate: false,
        dialogues: [
          `Yah, belum berhasil menebak tokoh di ${currentStep.label}.`,
          'Mesin waktunya belum bisa lompat—coba lagi di tahun ini ya!'
        ],
        buttonText: 'Kembali ke Peta Waktu'
      });
    }

    setCurrentScreen('story');
  };

  const handleResetTimeTravel = () => {
    setTtProgress({ currentStepIndex: 0, returnedHome: false });
    setTtUsedPersonIds([]);
    setTtStatusBanner('Waktu direset kembali ke tahun 1950.');
  };

  // Solo Handlers
  const handleStartSoloGame = async (settings) => {
    try {
      await syncPeopleOverridesFromFirebase();
    } catch (error) {
      console.warn(
        '[GuessWho] Gagal menyinkronkan data tokoh dari Firebase:',
        error
      );
    }

    const questions = getGameQuestions(
      settings.category,
      settings.roundCount
    );

    setSoloSettings(settings);
    setSoloQuestions(questions);
    setSoloRoundIndex(0);
    setSoloResultsData(null);
    setSoloAccumulatedRounds([]);
    setSoloAccumulatedScore(0);
    setCurrentScreen('game-solo');
  };

  const handleSoloRoundAdvance = ({
    nextRoundIndex,
    currentSoloScore,
    currentRoundStats
  }) => {
    setSoloAccumulatedRounds((prev) => [
      ...prev,
      ...(currentRoundStats || [])
    ]);

    setSoloAccumulatedScore(
      (prev) => prev + (Number(currentSoloScore) || 0)
    );

    setSoloRoundIndex(nextRoundIndex);
  };

  const handleSoloGameOver = (finalStats) => {
    const allRounds = [
      ...soloAccumulatedRounds,
      ...(finalStats.rounds || [])
    ];

    const totalScore =
      soloAccumulatedScore +
      (Number(finalStats.totalScore) || 0);

    setSoloResultsData({
      ...finalStats,
      totalScore,
      rounds: allRounds,
      totalQuestions:
        soloQuestions.length ||
        finalStats.totalQuestions ||
        allRounds.length
    });

    setCurrentScreen('results-solo');
  };

  // Multiplayer Handlers
  const handleJoinedRoom = ({ code, playerId: pId }) => {
    if (pId) {
      localStorage.setItem('guesswho_player_id', pId);
    }
    setRoomCode(code);
    setCurrentScreen('lobby');
  };

  const handleLeaveMultiplayer = async () => {
    if (roomCode && playerId) {
      await leaveRoom(roomCode, playerId);
    }

    setRoomCode(null);
    setRoomData(null);
    setCurrentScreen('room-entry');
  };

  const handleNavigate = (targetScreen) => {
    setCurrentScreen(targetScreen);
  };

  const currentYearLabel =
    TIME_TRAVEL_STEPS[ttProgress.currentStepIndex]?.label || 'Tahun 1950';

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <Navbar
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
      />

      <main className="app-background">
        {/* Background Decoration */}
        <svg
          className="home-decoration home-decoration-left"
          viewBox="0 0 180 250"
          fill="none"
          aria-hidden="true"
        >
          <path d="M0 0H24C54 0 73 17 81 49L103 139C111 174 96 193 63 207L0 230" />
          <path d="M0 0H39C67 0 86 19 94 52L116 143C124 179 108 201 76 215L0 238" />
          <path d="M0 0H54C80 0 99 21 107 55L129 147C137 184 121 207 89 221L0 246" />
          <path d="M0 0H69C94 0 112 23 120 58L142 151C150 189 134 214 102 228L0 254" />
          <path d="M0 0H84C107 0 125 25 133 61L155 155C163 194 147 220 115 235L0 262" />
        </svg>

        <svg
          className="home-decoration home-decoration-right"
          viewBox="0 0 300 240"
          fill="none"
          aria-hidden="true"
        >
          <path d="M300 0C250 0 214 12 173 36L49 109C5 135 0 164 28 202L55 240" />
          <path d="M300 19C254 19 219 31 181 54L61 123C19 147 14 175 40 211L61 240" />
          <path d="M300 38C258 38 224 50 189 72L73 137C33 159 28 185 52 220L68 240" />
          <path d="M300 57C263 57 230 69 197 90L85 151C48 171 42 195 64 228L76 240" />
          <path d="M300 76C267 76 236 88 205 108L97 165C62 183 56 205 76 235L84 240" />
        </svg>

        {/* Page Content */}
        <div className="app-content">
          {currentScreen === 'home' && (
            <Home onNavigate={handleNavigate} />
          )}

          {currentScreen === 'category-selection' && (
            <CategorySelection
              onStartSoloGame={handleStartSoloGame}
              onNavigate={handleNavigate}
            />
          )}

          {currentScreen === 'room-entry' && (
            <RoomJoinCreate
              onJoinedRoom={handleJoinedRoom}
              onNavigate={handleNavigate}
            />
          )}

          {currentScreen === 'lobby' && (
            <RoomLobby
              room={roomData}
              playerId={playerId}
              onLeave={handleLeaveMultiplayer}
            />
          )}

          {currentScreen === 'play-modes' && (
            <PlayGameModes
              storyReturnedHome={ttProgress.returnedHome}
              currentYearLabel={currentYearLabel}
              onNavigate={handleNavigate}
            />
          )}

          {currentScreen === 'story' && (
            <Story
              steps={TIME_TRAVEL_STEPS}
              currentStepIndex={ttProgress.currentStepIndex}
              returnedHome={ttProgress.returnedHome}
              statusMessage={ttStatusBanner}
              onStartYearStep={handleStartYearStep}
              onResetProgress={handleResetTimeTravel}
              onBack={() => setCurrentScreen('play-modes')}
            />
          )}

          {currentScreen === 'game-story' && (
            <Game
              key={`tt-${activeStepIndex}`}
              mode="solo"
              questions={ttQuestions}
              currentRoundIndex={0}
              roundDuration={30}
              categoryName={
                TIME_TRAVEL_STEPS[activeStepIndex]?.label || 'Time Travel'
              }
              onGameOver={(stats) => {
                if (stats.nextRoundIndex === undefined) {
                  handleStoryStepFinished(stats);
                }
              }}
              onLeaveGame={() => setCurrentScreen('story')}
            />
          )}

          {currentScreen === 'game-solo' && (
            <Game
              key={`solo-${soloRoundIndex}`}
              mode="solo"
              questions={soloQuestions}
              currentRoundIndex={soloRoundIndex}
              roundDuration={soloSettings.roundDuration || 30}
              categoryName={soloSettings.category}
              onGameOver={(stats) => {
                if (stats.nextRoundIndex !== undefined) {
                  handleSoloRoundAdvance(stats);
                } else {
                  handleSoloGameOver(stats);
                }
              }}
              onLeaveGame={() => setCurrentScreen('home')}
            />
          )}

          {currentScreen === 'game-multi' && (
            <Game
              key={`multi-${roomCode}-${roomData?.currentRoundIndex ?? 0}`}
              mode="multi"
              questions={roomData?.questions || []}
              currentRoundIndex={
                roomData?.currentRoundIndex || 0
              }
              roundDuration={
                roomData?.settings?.roundDuration || 30
              }
              categoryName={
                roomData?.settings?.category || 'all'
              }
              room={roomData}
              playerId={playerId}
              onGameOver={() =>
                setCurrentScreen('results-multi')
              }
              onLeaveGame={handleLeaveMultiplayer}
            />
          )}

          {currentScreen === 'results-solo' && (
            <Results
              mode="solo"
              soloData={soloResultsData}
              onPlayAgain={() =>
                handleStartSoloGame(soloSettings)
              }
              onBackToHome={() =>
                setCurrentScreen('home')
              }
            />
          )}

          {currentScreen === 'results-multi' && (
            <Results
              mode="multi"
              room={roomData}
              playerId={playerId}
              onPlayAgain={() => {}}
              onBackToHome={handleLeaveMultiplayer}
            />
          )}

          {currentScreen === 'admin-images' && (
            <AdminImages onNavigate={handleNavigate} />
          )}

          {currentScreen === 'how-to-play' && (
            <HowToPlay onNavigate={handleNavigate} />
          )}
        </div>
      </main>

      <StoryDialogueOverlay
        isOpen={Boolean(ttDialogueModal)}
        eraTitle={ttDialogueModal?.eraTitle || ''}
        speaker="Host"
        expression={ttDialogueModal?.expression || 'senang'}
        celebrate={Boolean(ttDialogueModal?.celebrate)}
        dialogues={ttDialogueModal?.dialogues || []}
        finalButtonText={ttDialogueModal?.buttonText || 'Lanjut'}
        onFinish={() => setTtDialogueModal(null)}
      />

      {/* Footer */}
      <footer
        style={{
          textAlign: 'center',
          padding: '1.25rem',
          borderTop: '1px solid var(--border-subtle)',
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
          background: 'rgba(10, 15, 29, 0.8)'
        }}
      >
        <div>
          <strong>GuessWho</strong> — Famous People Guessing Game by CIMAHI JPG
        </div>
      </footer>
    </div>
  );
}