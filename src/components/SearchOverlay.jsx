import { useState, useEffect, useRef } from 'react';

export default function SearchOverlay({ allArticles, onClose, onArticleClick }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    const handler = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  const results = query.length < 2 ? [] : allArticles.filter(a =>
    a.title.toLowerCase().includes(query.toLowerCase()) ||
    (a.description || '').toLowerCase().includes(query.toLowerCase())
  ).slice(0, 8);

  return (
    <div className="search-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="search-box">
        <div className="search-input-row">
          <svg style={{ width: 18, height: 18, flexShrink: 0, stroke: 'var(--stone)', fill: 'none', strokeWidth: 2 }} viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            ref={inputRef}
            className="search-input"
            type="text"
            placeholder="Cari berita..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button className="btn-icon" onClick={onClose}>
            <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div className="search-results">
          {query.length < 2 ? (
            <div className="search-empty">Ketik minimal 2 karakter untuk mencari</div>
          ) : results.length === 0 ? (
            <div className="search-empty">Tidak ada hasil untuk "<strong>{query}</strong>"</div>
          ) : results.map((a, i) => (
            <div key={i} className="search-result-item" onClick={() => { onArticleClick(a); onClose(); }}>
              <div className="sri-cat">{a.source} · {(a.category||'').replace('-',' ')}</div>
              <div className="sri-title">{a.title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
