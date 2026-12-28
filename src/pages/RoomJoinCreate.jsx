
import React, { useState, useEffect } from 'react';
import {
  Users,
  PlusCircle,
  LogIn,
  ArrowLeft,
  AlertCircle
} from 'lucide-react';

import {
  MAX_PLAYERS,
  createRoom,
  joinRoom
} from '../services/roomService.js';

import { soundService } from '../services/soundService.js';

export default function RoomJoinCreate({ onJoinedRoom, onNavigate, playerId: accountPlayerId, userProfile }) {

  const [activeTab, setActiveTab] = useState('join');
  const [nickname, setNickname] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const storedName = localStorage.getItem('guesswho_nickname');
      if (userProfile?.nickname) setNickname(userProfile.nickname);
      else if (storedName) setNickname(storedName);
    } catch {
      // ignore
    }
  }, [userProfile?.nickname]);

  const getPlayerId = () => {
    if (accountPlayerId) return accountPlayerId;
    let pId = localStorage.getItem('guesswho_player_id');

    if (!pId) {
      pId = 'player_' + Math.random().toString(36).substring(2, 9);
      localStorage.setItem('guesswho_player_id', pId);
    }

    return pId;
  };

  const saveNickname = (name) => {
    try {
      localStorage.setItem('guesswho_nickname', name.trim());
    } catch {
      // ignore
    }
  };

  // CREATE ROOM
  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');

    const cleanNick = nickname.trim();

    if (!cleanNick) {
      setError('Harap masukkan nama / nickname kamu.');
      return;
    }

    setLoading(true);
    soundService.playTick();
    saveNickname(cleanNick);

    try {
      const playerId = getPlayerId();

      const { code } = await createRoom({
        hostName: cleanNick,
        hostId: playerId,
        settings: {
          category: 'all',
          roundCount: 5,
          roundDuration: 30
        }
      });

      onJoinedRoom({
        code,
        playerId,
        playerName: cleanNick,
        isHost: true
      });

    } catch (err) {
      setError(err.message || 'Gagal membuat room. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  // JOIN ROOM
  const handleJoin = async (e) => {
    e.preventDefault();
    setError('');

    const cleanNick = nickname.trim();
    const cleanCode = roomCode.trim().toUpperCase();

    if (!cleanNick) {
      setError('Harap masukkan nama / nickname kamu.');
      return;
    }

    if (!cleanCode || cleanCode.length < 4) {
      setError('Harap masukkan kode room yang valid.');
      return;
    }

    setLoading(true);
    soundService.playTick();
    saveNickname(cleanNick);

    try {
      const playerId = getPlayerId();

      await joinRoom(cleanCode, {
        playerId,
        playerName: cleanNick
      });

      onJoinedRoom({
        code: cleanCode,
        playerId,
        playerName: cleanNick,
        isHost: false
      });

    } catch (err) {
      setError(err.message || 'Gagal bergabung ke room.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="room-page">

      <div className="room-content">

        {/* BACK BUTTON */}
        <button
          className="room-back-button"
          onClick={() => onNavigate('home')}
        >
          <ArrowLeft size={12} />
          Kembali ke Beranda
        </button>


        {/* ROOM CARD */}
        <section className="room-card">

          {/* ICON */}
          <div className="room-icon">
            <Users size={23} />
          </div>

          <h1>Multiplayer Room</h1>

          <p className="room-description">
            Main tebak tokoh bersama hingga {MAX_PLAYERS} pemain.
          </p>


          {/* NICKNAME */}
          <form
            onSubmit={activeTab === 'join' ? handleJoin : handleCreate}
          >

            <div className="room-field">

              <label>Nama/Nickname Kamu</label>

              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Masukkan nama kamu"
                maxLength={15}
              />

            </div>


            {/* JOIN / CREATE TABS */}
            <div className="room-tabs">

              <button
                type="button"
                className={activeTab === 'join' ? 'active' : ''}
                onClick={() => {
                  setActiveTab('join');
                  setError('');
                }}
              >
                <LogIn size={11} />
                Join Room
              </button>

              <button
                type="button"
                className={activeTab === 'create' ? 'active' : ''}
                onClick={() => {
                  setActiveTab('create');
                  setError('');
                }}
              >
                <PlusCircle size={11} />
                Create Room
              </button>

            </div>


            {/* ERROR */}
            {error && (
              <div className="room-error">
                <AlertCircle size={14} />
                <span>{error}</span>
              </div>
            )}


            {/* JOIN FORM */}
            {activeTab === 'join' ? (

              <>
                <div className="room-field room-code-field">

                  <label>Kode Room (6 Karakter)</label>

                  <input
                    type="text"
                    value={roomCode}
                    onChange={(e) =>
                      setRoomCode(e.target.value.toUpperCase())
                    }
                    placeholder="G7K9P2"
                    maxLength={6}
                  />

                </div>

                <button
                  type="submit"
                  className="room-submit-button"
                  disabled={loading}
                >
                  <LogIn size={12} />
                  {loading ? 'Menghubungkan...' : 'Gabung ke Room'}
                </button>
              </>

            ) : (

              <div className="create-room-content">

                <p>
                  Kamu akan menjadi Host. Kode room akan
                  dibuat secara otomatis.
                </p>

                <button
                  type="submit"
                  className="room-submit-button"
                  disabled={loading}
                >
                  <PlusCircle size={13} />
                  {loading ? 'Membuat Room...' : 'Buat Room Baru'}
                </button>

              </div>

            )}

          </form>

        </section>

      </div>

    </main>
  );
}
