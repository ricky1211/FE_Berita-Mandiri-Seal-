export default function Ticker({ articles, onArticleClick }) {
  if (!articles.length) return null;
  const items = [...articles, ...articles]; // duplicate for seamless loop

  return (
    <div className="ticker-bar">
      <div className="ticker-label">⚡ Breaking</div>
      <div className="ticker-track">
        <div className="ticker-inner">
          {items.map((a, i) => (
            <span
              key={i}
              className="ticker-item"
              onClick={() => onArticleClick(a)}
            >
              {a.title}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
