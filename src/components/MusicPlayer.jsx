import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import lobbyMusic from '../assets/audio/lobby.mp3';
import ingameMusic from '../assets/audio/ingame.mp3';

export default function MusicPlayer({ currentScreen }) {
  const audioRef = useRef(null);
  const [enabled, setEnabled] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.35);
  const [needsInteraction, setNeedsInteraction] = useState(false);

  const isGameplay = currentScreen?.startsWith('game-');
  const activeTrack = isGameplay ? ingameMusic : lobbyMusic;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.pause();
    audio.src = activeTrack;
    audio.loop = true;
    audio.volume = volume;
    audio.load();

    if (!enabled) {
      setPlaying(false);
      return;
    }

    let cancelled = false;
    const startPlayback = async () => {
      try {
        await audio.play();
        if (!cancelled) {
          setPlaying(true);
          setNeedsInteraction(false);
        }
      } catch (error) {
        if (!cancelled) {
          setPlaying(false);
          setNeedsInteraction(true);
        }
      }
    };

    startPlayback();
    return () => {
      cancelled = true;
      audio.pause();
    };
  }, [activeTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!enabled) {
      audio.pause();
      setPlaying(false);
      return;
    }

    audio.play()
      .then(() => {
        setPlaying(true);
        setNeedsInteraction(false);
      })
      .catch(() => {
        setPlaying(false);
        setNeedsInteraction(true);
      });
  }, [enabled]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setEnabled(false);
      setPlaying(false);
      return;
    }

    setEnabled(true);
    try {
      await audio.play();
      setPlaying(true);
      setNeedsInteraction(false);
    } catch (error) {
      setNeedsInteraction(true);
    }
  };

  return (
    <div className="music-player" aria-label="Kontrol musik">
      <audio ref={audioRef} preload="auto" />
      <button
        type="button"
        className="music-player-toggle"
        onClick={toggleMusic}
        title={playing ? 'Matikan musik' : 'Putar musik'}
        aria-label={playing ? 'Matikan musik' : 'Putar musik'}
      >
        {playing ? <Pause size={17} /> : (enabled ? <Play size={17} /> : <VolumeX size={17} />)}
        <span>{needsInteraction && enabled ? 'Putar musik' : (playing ? 'Musik aktif' : 'Musik mati')}</span>
      </button>
      <div className="music-player-volume">
        <Volume2 size={15} />
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(event) => setVolume(Number(event.target.value))}
          aria-label="Volume musik"
          title="Atur volume musik"
        />
      </div>
    </div>
  );
}
