import { useState } from 'react';
import { CATEGORIES } from '../utils/api.js';
import { useScrolled } from '../hooks/useNews.js';

export default function Navbar({ activeCategory, setActiveCategory, theme, toggleTheme, onSearchOpen }) {
  const scrolled = useScrolled();

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#" className="nav-logo" onClick={() => setActiveCategory('terbaru')}>
          <div className="logo-mark">K</div>
          <div className="logo-text">Kabar<span>Indo</span></div>
        </a>

        <div className="nav-cats">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`nav-cat ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat.replace('-', ' ')}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <button className="btn-icon" onClick={onSearchOpen} title="Cari berita">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          </button>
          <button className="btn-icon" onClick={toggleTheme} title="Toggle tema">
            {theme === 'light' ? (
              <svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            ) : (
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
