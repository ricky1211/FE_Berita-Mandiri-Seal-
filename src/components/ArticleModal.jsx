import { useEffect } from 'react';
import { formatDate } from '../utils/api.js';

export default function ArticleModal({ article, onClose }) {
  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!article) return null;

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="modal-img-wrap">
          {article.image && (
            <div className="modal-img">
              <img src={article.image} alt={article.title} onError={e => e.target.style.display='none'} />
            </div>
          )}
          <button className="modal-close" onClick={onClose}>
            <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div className="modal-body">
          <div className="modal-meta">
            <span className="cat-tag" style={{ fontSize: 11 }}>{(article.category||'').replace('-',' ')}</span>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--mist)', display:'inline-block' }}/>
            <span className="article-meta">{article.source}</span>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--mist)', display:'inline-block' }}/>
            <span className="article-meta">{formatDate(article.pubDate)}</span>
          </div>
          <h2 className="modal-title">{article.title}</h2>
          {article.description && (
            <p className="modal-desc">{article.description}</p>
          )}
          <a
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            className="modal-link"
          >
            Baca artikel lengkap
            <svg style={{ width: 16, height: 16, stroke: 'white', fill: 'none', strokeWidth: 2 }} viewBox="0 0 24 24">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
