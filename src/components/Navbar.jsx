import React from 'react';
import { Play, User, Trophy, LogOut } from 'lucide-react';
import logoImg from '../assets/logo_2.png';

export default function Navbar({ currentScreen, onNavigate, userProfile, onLogout }) {
  return (
    <header className="main-navbar">
      {/* LOGO UTUH & NYATU */}
      <div
        className="navbar-logo"
        onClick={() => onNavigate('home')}
        style={{
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          flexShrink: 0,
          background: 'transparent'
        }}
      >
        <img
          src={logoImg}
          alt="Guess Who - Tebak Tokoh Terkenal"
          style={{
            height: '76px',
            width: 'auto',
            maxWidth: '460px',
            objectFit: 'contain',
            mixBlendMode: 'screen',
            display: 'block'
          }}
        />
      </div>

      {/* NAVIGATION */}
      <nav className="navbar-menu">
        <button
          className={`nav-link ${
            currentScreen === 'home' ? 'nav-active' : ''
          }`}
          onClick={() => onNavigate('home')}
        >
          Beranda
        </button>

        <button
          className={`nav-link ${
            currentScreen === 'how-to-play' ? 'nav-active' : ''
          }`}
          onClick={() => onNavigate('how-to-play')}
        >
          Mode Game
        </button>

        <button
          className={`nav-link ${currentScreen === 'leaderboard' ? 'nav-active' : ''}`}
          onClick={() => onNavigate('leaderboard')}
        >
          <Trophy size={14} /> Leaderboard
        </button>

        <button
          className="nav-play-button"
          onClick={() => onNavigate('play-modes')}
        >
          <Play size={15} />
          Play Game
        </button>

        <button
          className={`nav-admin-button ${
            currentScreen === 'admin-images' ? 'nav-admin-active' : ''
          }`}
          onClick={() => onNavigate('admin-images')}
        >
          <User size={15} />
          Admin
        </button>
        {userProfile?.nickname && <span className="navbar-nickname">{userProfile.nickname}</span>}
        {onLogout && <button className="nav-link navbar-logout" onClick={onLogout} title="Logout"><LogOut size={14} /> Keluar</button>}
      </nav>
    </header>
  );
}