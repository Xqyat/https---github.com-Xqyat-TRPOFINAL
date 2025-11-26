import React from 'react';
import './Header.css';

export function Header({ currentPage, setCurrentPage, onLogout }) {
  return (
    <header className="header">
      <div className="logo" onClick={() => setCurrentPage('home')}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
          <path d="M8 14h.01"></path>
          <path d="M12 14h.01"></path>
          <path d="M16 14h.01"></path>
        </svg>
      </div>
      <nav className="nav">
        <span 
          className={currentPage === 'home' ? 'active' : ''} 
          onClick={() => setCurrentPage('home')}
        >
          Главная
        </span>
        <span 
          className={currentPage === 'my-schedule' ? 'active' : ''} 
          onClick={() => setCurrentPage('my-schedule')}
        >
          Моё расписание
        </span>
      </nav>
      <div className="profile-menu">
        <div className="profile-icon" onClick={() => setCurrentPage('profile')}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </div>
        <button className="logout-btn" onClick={onLogout}>Выйти</button>
      </div>
    </header>
  );
}
