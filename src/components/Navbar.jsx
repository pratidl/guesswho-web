
import React from 'react';
import { Play, User } from 'lucide-react';

export default function Navbar({ currentScreen, onNavigate }) {

  return (
    <header className="main-navbar">

      {/* LOGO */}
      <div
        className="navbar-logo"
        onClick={() => onNavigate('home')}
      >

        <div className="logo-icon">
          <span>🎭</span>
        </div>

        <div className="logo-text">
          <h2>GUESS WHO</h2>
          <small>WHO IS THE CHARACTER?</small>
        </div>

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
            currentScreen === 'category-selection' ? 'nav-active' : ''
          }`}
          onClick={() => onNavigate('category-selection')}
        >
          Mode Game
        </button>

        <button
          className="nav-play-button"
          onClick={() => onNavigate('room-entry')}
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

      </nav>

    </header>
  );
}
