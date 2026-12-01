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
import AdminImages from './pages/AdminImages.jsx';
import { getGameQuestions } from './data/people.js';
import { subscribeToRoom, leaveRoom } from './services/roomService.js';
import { db } from './services/firebaseService.js';
import { syncPeopleOverridesFromFirebase } from './services/peopleOverridesService.js';
import { onValue, ref } from 'firebase/database';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');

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
          {/* Home */}
          {currentScreen === 'home' && (
            <Home onNavigate={handleNavigate} />
          )}

          {/* Category Selection */}
          {currentScreen === 'category-selection' && (
            <CategorySelection
              onStartSoloGame={handleStartSoloGame}
              onNavigate={handleNavigate}
            />
          )}

          {/* Multiplayer Entry */}
          {currentScreen === 'room-entry' && (
            <RoomJoinCreate
              onJoinedRoom={handleJoinedRoom}
              onNavigate={handleNavigate}
            />
          )}

          {/* Multiplayer Lobby */}
          {currentScreen === 'lobby' && (
            <RoomLobby
              room={roomData}
              playerId={playerId}
              onLeave={handleLeaveMultiplayer}
            />
          )}

          {/* Play Game Mode Choice */}
          {currentScreen === 'play-modes' && (
            <PlayGameModes onNavigate={handleNavigate} />
          )}

          {/* Solo Game */}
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

          {/* Multiplayer Game */}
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

          {/* Solo Results */}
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

          {/* Multiplayer Results */}
          {currentScreen === 'results-multi' && (
            <Results
              mode="multi"
              room={roomData}
              playerId={playerId}
              onPlayAgain={() => {}}
              onBackToHome={handleLeaveMultiplayer}
            />
          )}

          {/* Admin Images */}
          {currentScreen === 'admin-images' && (
            <AdminImages onNavigate={handleNavigate} />
          )}

          {/* How to Play */}
          {currentScreen === 'how-to-play' && (
            <HowToPlay onNavigate={handleNavigate} />
          )}
        </div>
      </main>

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