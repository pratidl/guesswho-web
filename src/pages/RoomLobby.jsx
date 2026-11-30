
import React, { useState } from 'react';
import {
  Users,
  Crown,
  Play,
  Settings,
  LogOut,
  Clock,
  Check
} from 'lucide-react';

import RoomCode from '../components/RoomCode.jsx';
import { CATEGORIES } from '../data/people.js';

import {
  updateRoomSettings,
  startRoomGame,
  leaveRoom
} from '../services/roomService.js';

import { soundService } from '../services/soundService.js';


export default function RoomLobby({
  room,
  playerId,
  onGameStarted,
  onLeave
}) {

  const [starting, setStarting] = useState(false);

  const isHost = room?.hostId === playerId;

  const playerList = Object.values(room?.players || {});

  const settings = room?.settings || {
    category: 'all',
    roundCount: 5,
    roundDuration: 30
  };


  // =====================================
  // UPDATE ROOM SETTINGS
  // =====================================

  const handleUpdateSettings = async (updates) => {

    if (!isHost || !room?.code) return;

    try {
      await updateRoomSettings(room.code, updates);
    } catch (e) {
      console.error('Gagal memperbarui pengaturan:', e);
    }
  };


  // =====================================
  // START GAME
  // =====================================

  const handleStartGame = async () => {

    if (!isHost || starting || !room?.code) return;

    setStarting(true);

    soundService.playTick();

    try {
      await startRoomGame(room.code, settings);
    } catch (e) {
      console.error('Failed to start game:', e);
      setStarting(false);
    }
  };


  // =====================================
  // LEAVE ROOM
  // =====================================

  const handleLeaveRoom = async () => {

    soundService.playTick();

    try {

      if (room?.code && playerId) {
        await leaveRoom(room.code, playerId);
      }

      onLeave();

    } catch (e) {

      console.error('Gagal keluar room:', e);

    }
  };


  // =====================================
  // CATEGORY NAME
  // =====================================

  const selectedCategory =
    CATEGORIES.find(cat => cat.id === settings.category)?.name ||
    'Semua Kategori (Acak)';


  // =====================================
  // MAIN UI
  // =====================================

  return (

    <div className="container room-lobby-page">


      {/* =================================
          TOP BAR
      ================================= */}

      <div className="lobby-topbar">

        <div className="lobby-room-info">

          <RoomCode code={room?.code || ''} />

          <div className="lobby-room-status">
            <span className="lobby-status-dot" />
            Multiplayer Room
          </div>

        </div>


        <button
          onClick={handleLeaveRoom}
          className="lobby-leave-button"
        >
          <LogOut size={13} />
          <span>Keluar</span>
        </button>

      </div>


      {/* =================================
          MAIN TWO COLUMN LAYOUT
      ================================= */}

      <div className="lobby-main-grid">


        {/* =================================
            LEFT COLUMN - PLAYERS
        ================================= */}

        <section className="glass-panel lobby-player-card">


          {/* PLAYER HEADER */}

          <div className="lobby-section-header">

            <div className="lobby-section-title">

              <Users size={15} />

              <h2>Daftar Pemain</h2>

            </div>

            <span className="lobby-player-count">
              {playerList.length}/8
            </span>

          </div>


          {/* PLAYER LIST */}

          <div className="lobby-player-list">

            {playerList.length > 0 ? (

              playerList.map((player, index) => {

                const isThisMe = player.id === playerId;

                return (

                  <div
                    key={player.id || index}
                    className={`lobby-player-item ${
                      isThisMe ? 'is-me' : ''
                    }`}
                  >


                    {/* AVATAR */}

                    <div className="lobby-player-avatar">

                      {player.name?.charAt(0)?.toUpperCase() || '?'}

                    </div>


                    {/* PLAYER INFO */}

                    <div className="lobby-player-info">

                      <div className="lobby-player-name">

                        <span>{player.name || 'Pemain'}</span>

                        {player.isHost && (
                          <Crown
                            size={12}
                            className="lobby-host-crown"
                          />
                        )}

                        {isThisMe && (
                          <span className="lobby-you-label">
                            Kamu
                          </span>
                        )}

                      </div>


                      <div className="lobby-player-ready">

                        <span className="lobby-status-dot" />

                        <span>Siap bermain</span>

                      </div>

                    </div>


                    {/* READY ICON */}

                    <div className="lobby-ready-icon">
                      <Check size={12} />
                    </div>

                  </div>

                );

              })

            ) : (

              <div className="lobby-empty-player">
                Belum ada pemain.
              </div>

            )}

          </div>


          {/* PLAYER FOOTER */}

          <div className="lobby-player-footer">

            <Users size={13} />

            <span>
              Bagikan kode room kepada temanmu!
            </span>

          </div>


          {/* WAITING HOST */}

          {!isHost && (

            <div className="lobby-waiting-banner">

              <Clock size={14} />

              <span>
                Menunggu Host memulai permainan...
              </span>

            </div>

          )}

        </section>



        {/* =================================
            RIGHT COLUMN - SETTINGS
        ================================= */}

        <section className="glass-panel lobby-settings-card">


          {/* SETTINGS HEADER */}

          <div className="lobby-section-header lobby-settings-header">

            <div className="lobby-section-title">

              <Settings size={15} />

              <h2>
                {isHost
                  ? 'Pengaturan Room (Host)'
                  : 'Pengaturan Room'}
              </h2>

            </div>

          </div>


          {/* CATEGORY */}

          <div className="lobby-setting-group">

            <label>
              Kategori Tokoh
            </label>


            {isHost ? (

              <select
                value={settings.category || 'all'}
                onChange={(e) =>
                  handleUpdateSettings({
                    category: e.target.value
                  })
                }
              >

                {CATEGORIES.map(cat => (

                  <option
                    key={cat.id}
                    value={cat.id}
                  >
                    {cat.name}
                  </option>

                ))}

              </select>

            ) : (

              <div className="lobby-setting-value">
                {selectedCategory}
              </div>

            )}

          </div>



          {/* ROUND COUNT */}

          <div className="lobby-setting-group">

            <label>
              Jumlah Ronde
              <span>
                {settings.roundCount || 5} Ronde
              </span>
            </label>


            {isHost ? (

              <div className="lobby-option-group">

                {[3, 5, 8, 10].map(num => (

                  <button
                    key={num}
                    type="button"
                    onClick={() =>
                      handleUpdateSettings({
                        roundCount: num
                      })
                    }
                    className={
                      settings.roundCount === num
                        ? 'active purple'
                        : ''
                    }
                  >
                    {num}
                  </button>

                ))}

              </div>

            ) : (

              <div className="lobby-setting-value">
                {settings.roundCount || 5} Ronde
              </div>

            )}

          </div>



          {/* ROUND DURATION */}

          <div className="lobby-setting-group">

            <label>
              Durasi per Ronde
              <span>
                {settings.roundDuration || 30}s
              </span>
            </label>


            {isHost ? (

              <div className="lobby-option-group">

                {[20, 30, 45].map(sec => (

                  <button
                    key={sec}
                    type="button"
                    onClick={() =>
                      handleUpdateSettings({
                        roundDuration: sec
                      })
                    }
                    className={
                      settings.roundDuration === sec
                        ? 'active yellow'
                        : ''
                    }
                  >
                    {sec}s
                  </button>

                ))}

              </div>

            ) : (

              <div className="lobby-setting-value">
                {settings.roundDuration || 30} Detik
              </div>

            )}

          </div>



          {/* HOST START BUTTON */}

          {isHost && (

            <div className="lobby-start-area">

              <button
                onClick={handleStartGame}
                disabled={starting || playerList.length < 1}
                className="lobby-start-button"
              >

                <Play size={14} />

                <span>
                  {starting
                    ? 'Memulai Permainan...'
                    : 'Mulai Permainan'}
                </span>

              </button>

            </div>

          )}


          {/* NON HOST INFO */}

          {!isHost && (

            <div className="lobby-nonhost-info">

              <Clock size={13} />

              Menunggu host memulai permainan

            </div>

          )}

        </section>

      </div>

    </div>

  );

}
