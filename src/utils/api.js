const BASE = 'https://berita-indo-api-next.vercel.app/api';

export const CATEGORIES = [
  'terbaru', 'nasional', 'internasional', 'ekonomi',
  'olahraga', 'teknologi', 'hiburan', 'gaya-hidup'
];

export const SOURCES = [
  { id: 'antara', label: 'Antara News', key: 'antara-news' },
  { id: 'cnn', label: 'CNN Indonesia', key: 'cnn-news' },
  { id: 'cnbc', label: 'CNBC Indonesia', key: 'cnbc-news' },
  { id: 'tempo', label: 'Tempo', key: 'tempo-news' },
  { id: 'republika', label: 'Republika', key: 'republika-news' },
];

// Cache to avoid redundant fetches
const cache = {};

async function fetchJSON(url) {
  if (cache[url]) return cache[url];
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  cache[url] = data;
  return data;
}

export function normalizeArticle(item, source, category) {
  return {
    id: item.link || item.url || Math.random().toString(36),
    title: item.title || item.judul || '',
    description: item.description || item.konten || item.contentSnippet || '',
    image: item.image?.large || item.image?.small || item.urlToImage || item.thumbnail || null,
    link: item.link || item.url || '#',
    pubDate: item.pubDate || item.isoDate || item.publishedAt || null,
    source: source,
    category: category,
  };
}

export async function fetchByCategory(category, sourceKey) {
  const cat = category === 'gaya-hidup' ? 'gaya-hidup' : category;
  const url = `${BASE}/${sourceKey}/${cat}`;
  try {
    const data = await fetchJSON(url);
    const articles = data.data || data.articles || data.posts || [];
    const src = SOURCES.find(s => s.key === sourceKey)?.label || sourceKey;
    return articles.map(a => normalizeArticle(a, src, category));
  } catch {
    return [];
  }
}

export async function fetchLatest(sourceKey) {
  const url = `${BASE}/${sourceKey}`;
  try {
    const data = await fetchJSON(url);
    const articles = data.data || data.articles || data.posts || [];
    const src = SOURCES.find(s => s.key === sourceKey)?.label || sourceKey;
    return articles.map(a => normalizeArticle(a, src, 'terbaru'));
  } catch {
    return [];
  }
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    const d = new Date(dateStr);
    const now = new Date();
    const diff = now - d;
    const mins = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (mins < 1) return 'Baru saja';
    if (mins < 60) return `${mins} menit lalu`;
    if (hours < 24) return `${hours} jam lalu`;
    if (days < 7) return `${days} hari lalu`;
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch {
    return '';
  }
}

export function getTodayString() {
  return new Date().toLocaleDateString('id-ID', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}
