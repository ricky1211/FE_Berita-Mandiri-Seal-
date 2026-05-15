import { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar.jsx';
import Ticker from './components/Ticker.jsx';
import HeroSection from './components/HeroSection.jsx';
import Sidebar from './components/Sidebar.jsx';
import ArticleModal from './components/ArticleModal.jsx';
import SearchOverlay from './components/SearchOverlay.jsx';
import Footer from './components/Footer.jsx';
import { ArticleCard, ArticleCardSkeleton } from './components/ArticleCard.jsx';
import { useNews, useTheme } from './hooks/useNews.js';
import { SOURCES, getTodayString } from './utils/api.js';

const PAGE_SIZE = 9;

export default function App() {
  const [activeCategory, setActiveCategory] = useState('terbaru');
  const [activeSource, setActiveSource] = useState('all');
  const [modalArticle, setModalArticle] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid'); // grid | list
  const [backToTop, setBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { theme, toggle: toggleTheme } = useTheme();

  const { articles, loading, error, reload } = useNews(activeCategory, activeSource);

  // Reset page when category/source changes
  useEffect(() => { setPage(1); }, [activeCategory, activeSource]);

  // Scroll handlers
  useEffect(() => {
    const handler = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0);
      setBackToTop(scrollY > 600);
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Keyboard shortcut for search
  useEffect(() => {
    const handler = e => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const heroArticles = useMemo(() => articles.slice(0, 3), [articles]);
  const gridArticles = useMemo(() => articles.slice(3, 3 + page * PAGE_SIZE), [articles, page]);
  const sidebarArticles = useMemo(() => articles.slice(0, 5), [articles]);
  const trendingArticles = useMemo(() => [...articles].reverse().slice(0, 5), [articles]);
  const tickerArticles = useMemo(() => articles.slice(0, 10), [articles]);
  const hasMore = gridArticles.length < articles.length - 3;

  const handleCategoryChange = cat => {
    setActiveCategory(cat);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Scroll progress bar */}
      <div className="read-progress" style={{ width: `${scrollProgress}%` }} />

      {/* Ticker */}
      {!loading && tickerArticles.length > 0 && (
        <Ticker articles={tickerArticles} onArticleClick={setModalArticle} />
      )}

      {/* Navbar */}
      <Navbar
        activeCategory={activeCategory}
        setActiveCategory={handleCategoryChange}
        theme={theme}
        toggleTheme={toggleTheme}
        onSearchOpen={() => setSearchOpen(true)}
      />

      {/* Date bar */}
      <div className="date-bar">
        <div className="date-inner">
          <span className="date-text">{getTodayString()}</span>
          <span className="edition-badge">⚡ Live Updates</span>
        </div>
      </div>

      {/* Source selector */}
      <div className="source-bar">
        <div className="source-inner">
          <span className="source-label">Sumber:</span>
          <button
            className={`source-btn ${activeSource === 'all' ? 'active' : ''}`}
            onClick={() => setActiveSource('all')}
          >
            Semua
          </button>
          {SOURCES.map(s => (
            <button
              key={s.id}
              className={`source-btn ${activeSource === s.id ? 'active' : ''}`}
              onClick={() => setActiveSource(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="container">
          <div className="error-state">
            <div className="empty-icon">⚠️</div>
            <div className="empty-title">Gagal memuat berita</div>
            <div className="empty-sub">Periksa koneksi internet Anda dan coba lagi</div>
            <button className="btn-retry" onClick={reload}>Coba Lagi</button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      {!error && !loading && heroArticles.length > 0 && (
        <HeroSection articles={heroArticles} onArticleClick={setModalArticle} />
      )}

      {/* Loading hero skeleton */}
      {loading && (
        <section className="hero-section">
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 2 }}>
              <div className="skeleton" style={{ minHeight: 400, borderRadius: 4 }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <div className="skeleton" style={{ flex: 1, borderRadius: 4 }} />
                <div className="skeleton" style={{ flex: 1, borderRadius: 4 }} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main content with sidebar */}
      <div className="container">
        <div className="content-layout">
          <main>
            {/* Section header */}
            <div className="section-header">
              <h2 className="section-title">{activeCategory.replace('-', ' ')}</h2>
              {!loading && <span className="section-count">{articles.length} artikel</span>}
              <div className="section-line" />
              {/* View toggle */}
              <div className="view-toggle">
                <button
                  className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                  title="Tampilan grid"
                >
                  <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
                </button>
                <button
                  className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                  title="Tampilan list"
                >
                  <svg viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
                </button>
              </div>
            </div>

            {/* Grid */}
            <div className={`card-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
              {loading
                ? Array.from({ length: 6 }).map((_, i) => <ArticleCardSkeleton key={i} />)
                : gridArticles.map((a, i) => (
                    <ArticleCard key={a.id || i} article={a} onClick={setModalArticle} />
                  ))
              }
            </div>

            {/* Empty state */}
            {!loading && !error && articles.length === 0 && (
              <div className="empty-state">
                <div className="empty-icon">📰</div>
                <div className="empty-title">Tidak ada berita ditemukan</div>
                <div className="empty-sub">Coba pilih kategori atau sumber yang berbeda</div>
              </div>
            )}

            {/* Load more */}
            {!loading && hasMore && (
              <div className="load-more-wrap">
                <button className="btn-load-more" onClick={() => setPage(p => p + 1)}>
                  Muat Lebih Banyak
                  <svg style={{ width: 16, height: 16, stroke: 'currentColor', fill: 'none', strokeWidth: 2 }} viewBox="0 0 24 24">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </button>
              </div>
            )}
          </main>

          {/* Sidebar */}
          {!loading && (
            <Sidebar
              articles={sidebarArticles}
              trending={trendingArticles}
              onArticleClick={setModalArticle}
            />
          )}
        </div>
      </div>

      <Footer setCategory={handleCategoryChange} />

      {/* Modals & Overlays */}
      {modalArticle && (
        <ArticleModal article={modalArticle} onClose={() => setModalArticle(null)} />
      )}
      {searchOpen && (
        <SearchOverlay
          allArticles={articles}
          onClose={() => setSearchOpen(false)}
          onArticleClick={setModalArticle}
        />
      )}

      {/* Back to top */}
      <button
        className={`back-to-top ${backToTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        title="Kembali ke atas"
      >
        <svg viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>
      </button>
    </>
  );
}
