import { formatDate } from '../utils/api.js';

export default function Sidebar({ articles, trending, onArticleClick }) {
  const recentArticles = articles.slice(0, 5);

  return (
    <aside className="sidebar">
      {/* Trending */}
      {trending.length > 0 && (
        <div className="sidebar-block">
          <div className="sidebar-title">Paling Banyak Dibaca</div>
          <div className="trending-list">
            {trending.slice(0, 5).map((a, i) => (
              <div key={a.id || i} className="trending-item" onClick={() => onArticleClick(a)}>
                <span className="trending-num">0{i + 1}</span>
                <div>
                  <p className="trending-title">{a.title}</p>
                  <div className="sidebar-card-meta">{formatDate(a.pubDate)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent */}
      {recentArticles.length > 0 && (
        <div className="sidebar-block">
          <div className="sidebar-title">Berita Terkini</div>
          {recentArticles.map((a, i) => (
            <div key={a.id || i} className="sidebar-card" onClick={() => onArticleClick(a)}>
              <div className="sidebar-card-img">
                {a.image ? (
                  <img src={a.image} alt={a.title} loading="lazy" onError={e => e.target.style.display='none'} />
                ) : (
                  <div style={{ width:'100%', height:'100%', background:'var(--mist)' }} />
                )}
              </div>
              <div>
                <span className="cat-tag" style={{ fontSize: 9 }}>{(a.category||'').replace('-',' ')}</span>
                <p className="sidebar-card-title">{a.title}</p>
                <p className="sidebar-card-meta">{formatDate(a.pubDate)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}
