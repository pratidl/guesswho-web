import React, { useState } from 'react';
import { Play, User, Trophy, LogOut, Menu, X } from 'lucide-react';
import logoImg from '../assets/logo_2.png';

export default function Navbar({ currentScreen, onNavigate, userProfile, onLogout }) {
  const [open, setOpen] = useState(false);
  const multi = ['lobby','room-entry','game-multi','results-multi'].includes(currentScreen);
  return (
    <header className={multi ? 'main-navbar gw-nav' : 'main-navbar'}
      onKeyDown={e => { if (e.key === 'Escape') setOpen(false); }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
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
      {multi && <button className="gw-menu" type="button" aria-expanded={open}
        aria-controls="gw-navigation" onClick={() => setOpen(!open)}>
        {open ? <X size={18}/> : <Menu size={18}/>} Menu
      </button>}
      <nav id="gw-navigation" className={open ? 'navbar-menu gw-open' : 'navbar-menu'}
        onClick={() => setOpen(false)}>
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