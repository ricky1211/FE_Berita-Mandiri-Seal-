import { useState, useEffect, useCallback } from 'react';
import { fetchByCategory, fetchLatest, SOURCES } from '../utils/api.js';

export function useNews(category, activeSource) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const srcKeys = activeSource === 'all'
        ? SOURCES.slice(0, 3).map(s => s.key)
        : [SOURCES.find(s => s.id === activeSource)?.key].filter(Boolean);

      const results = await Promise.allSettled(
        srcKeys.map(k =>
          category === 'terbaru' ? fetchLatest(k) : fetchByCategory(category, k)
        )
      );

      const all = results
        .filter(r => r.status === 'fulfilled')
        .flatMap(r => r.value)
        .filter(a => a.title);

      // deduplicate by title
      const seen = new Set();
      const deduped = all.filter(a => {
        if (seen.has(a.title)) return false;
        seen.add(a.title);
        return true;
      });

      setArticles(deduped);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [category, activeSource]);

  useEffect(() => { load(); }, [load]);
  return { articles, loading, error, reload: load };
}

export function useScrolled(threshold = 50) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, [threshold]);
  return scrolled;
}

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('kabar-theme') || 'light';
  });
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('kabar-theme', theme);
  }, [theme]);
  const toggle = () => setTheme(t => t === 'light' ? 'dark' : 'light');
  return { theme, toggle };
}
