# KabarIndo — Portal Berita Indonesia

Website berita Indonesia terkini menggunakan React + Vite, mengonsumsi [Berita Indo API](https://berita-indo-api-next.vercel.app/).

## Fitur

- ✅ Semua 8 kategori: terbaru, nasional, internasional, ekonomi, olahraga, teknologi, hiburan, gaya hidup
- ✅ Multi-sumber: Antara News, CNN Indonesia, CNBC Indonesia, Tempo, Republika
- ✅ Filter per sumber berita
- ✅ Pencarian berita real-time (Ctrl/Cmd + K)
- ✅ Dark mode / Light mode
- ✅ Hero layout editorial (berita utama + sub)
- ✅ Ticker berita berjalan
- ✅ Sidebar trending + berita terkini
- ✅ Tampilan Grid & List
- ✅ Load more / pagination
- ✅ Scroll progress bar
- ✅ Skeleton loading
- ✅ Modal artikel dengan link ke sumber asli
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Siap deploy ke Vercel

## Cara Menjalankan Lokal

```bash
npm install
npm run dev
```

## Deploy ke Vercel

### Opsi 1: Via GitHub (Rekomendasi)
1. Push project ini ke GitHub repository baru
2. Buka [vercel.com](https://vercel.com) → New Project
3. Import repository dari GitHub
4. Klik Deploy — Vercel otomatis deteksi Vite!

### Opsi 2: Via Vercel CLI
```bash
npm install -g vercel
vercel
```

## Teknologi
- React 18
- Vite 5
- Vanilla CSS (no UI library)
- Berita Indo API

## Struktur Proyek
```
src/
  components/
    Navbar.jsx        # Navigasi + kategori
    Ticker.jsx        # Breaking news ticker
    HeroSection.jsx   # Layout hero editorial
    ArticleCard.jsx   # Card + skeleton
    Sidebar.jsx       # Trending + recent
    SearchOverlay.jsx # Pencarian realtime
    ArticleModal.jsx  # Detail artikel
    Footer.jsx        # Footer lengkap
  hooks/
    useNews.js        # Custom hooks (data, theme, scroll)
  utils/
    api.js            # API calls + normalisasi data
```
