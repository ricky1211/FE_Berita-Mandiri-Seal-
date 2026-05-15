import { CATEGORIES } from '../utils/api.js';

export default function Footer({ setCategory }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-brand-logo">
              <div className="footer-logo-mark">K</div>
              <span className="footer-brand-name">Kabar<span>Indo</span></span>
            </div>
            <p className="footer-desc">
              Portal berita Indonesia terkini dan terpercaya. Mengabarkan dunia, menyambungkan nusantara.
            </p>
          </div>
          <div>
            <div className="footer-col-title">Kategori</div>
            <ul className="footer-links">
              {CATEGORIES.slice(0, 4).map(c => (
                <li key={c}>
                  <a href="#" onClick={e => { e.preventDefault(); setCategory(c); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                    {c.replace('-', ' ')}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Lebih Banyak</div>
            <ul className="footer-links">
              {CATEGORIES.slice(4).map(c => (
                <li key={c}>
                  <a href="#" onClick={e => { e.preventDefault(); setCategory(c); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                    {c.replace('-', ' ')}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Sumber</div>
            <ul className="footer-links">
              {['Antara News', 'CNN Indonesia', 'CNBC Indonesia', 'Tempo', 'Republika'].map(s => (
                <li key={s}><a href="#">{s}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 KabarIndo. Semua berita bersumber dari <a href="https://berita-indo-api-next.vercel.app/" target="_blank" rel="noopener">Berita Indo API</a>.</span>
          <span>Dibuat untuk Tes Magang SEAL</span>
        </div>
      </div>
    </footer>
  );
}
