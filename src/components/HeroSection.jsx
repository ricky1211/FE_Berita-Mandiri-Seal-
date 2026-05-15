import { formatDate } from '../utils/api.js';

function HeroImg({ src, alt }) {
  if (!src) return <div style={{ background: 'var(--mist)', width: '100%', height: '100%' }} />;
  return (
    <img
      src={src}
      alt={alt}
      onError={e => { e.target.style.display = 'none'; }}
    />
  );
}

export default function HeroSection({ articles, onArticleClick }) {
  if (!articles.length) return null;
  const [main, ...rest] = articles;
  const sub1 = rest[0];
  const sub2 = rest[1];

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Main hero */}
          <div className="hero-main" onClick={() => onArticleClick(main)}>
            <div className="hero-main-img">
              <HeroImg src={main.image} alt={main.title} />
            </div>
            <div className="hero-main-body">
              <span className="cat-tag">{(main.category || '').replace('-', ' ')} · {main.source}</span>
              <h1 className="hero-main-title">{main.title}</h1>
              {main.description && <p className="hero-main-desc">{main.description}</p>}
              <div className="article-meta">
                <span>{formatDate(main.pubDate)}</span>
              </div>
            </div>
          </div>

          {/* Sub hero 1 */}
          {sub1 && (
            <div className="hero-sub-1" onClick={() => onArticleClick(sub1)}>
              <div className="hero-sub-img">
                <HeroImg src={sub1.image} alt={sub1.title} />
              </div>
              <div>
                <span className="cat-tag">{(sub1.category || '').replace('-', ' ')}</span>
                <p className="hero-sub-title">{sub1.title}</p>
                <div className="article-meta" style={{ marginTop: 6 }}>
                  <span>{formatDate(sub1.pubDate)}</span>
                  <span className="dot">·</span>
                  <span>{sub1.source}</span>
                </div>
              </div>
            </div>
          )}

          {/* Sub hero 2 */}
          {sub2 && (
            <div className="hero-sub-2" onClick={() => onArticleClick(sub2)}>
              <div className="hero-sub-img">
                <HeroImg src={sub2.image} alt={sub2.title} />
              </div>
              <div>
                <span className="cat-tag">{(sub2.category || '').replace('-', ' ')}</span>
                <p className="hero-sub-title">{sub2.title}</p>
                <div className="article-meta" style={{ marginTop: 6 }}>
                  <span>{formatDate(sub2.pubDate)}</span>
                  <span className="dot">·</span>
                  <span>{sub2.source}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
