import { formatDate } from '../utils/api.js';

function ImgFallback({ title }) {
  const letter = title ? title[0].toUpperCase() : 'N';
  return (
    <div className="card-img-placeholder">
      <span className="placeholder-letter">{letter}</span>
    </div>
  );
}

export function ArticleCard({ article, onClick }) {
  const { title, description, image, pubDate, source, category } = article;

  return (
    <div className="card" onClick={() => onClick(article)}>
      <div className="card-img">
        {image ? (
          <img
            src={image}
            alt={title}
            loading="lazy"
            onError={e => { e.target.style.display = 'none'; e.target.nextSibling?.style && (e.target.nextSibling.style.display = 'flex'); }}
          />
        ) : null}
        <ImgFallback title={title} />
        <span className="card-source-badge">{source}</span>
      </div>
      <div className="card-body">
        <span className="cat-tag">{(category || '').replace('-', ' ')}</span>
        <h3 className="card-title">{title}</h3>
        {description && <p className="card-desc">{description}</p>}
        <div className="card-footer">
          <span className="article-meta">
            <span>{formatDate(pubDate)}</span>
          </span>
          <span className="card-read-more">Baca →</span>
        </div>
      </div>
    </div>
  );
}

export function ArticleCardSkeleton() {
  return (
    <div className="card">
      <div className="card-img skeleton" style={{ aspectRatio: '16/9' }} />
      <div className="card-body">
        <div className="skeleton" style={{ height: 12, width: 60, marginBottom: 10 }} />
        <div className="skeleton" style={{ height: 18, marginBottom: 6 }} />
        <div className="skeleton" style={{ height: 18, width: '80%', marginBottom: 6 }} />
        <div className="skeleton" style={{ height: 18, width: '60%', marginBottom: 16 }} />
        <div className="skeleton" style={{ height: 12, width: 90 }} />
      </div>
    </div>
  );
}
