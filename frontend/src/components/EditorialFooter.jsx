import { Link, useLocation } from 'react-router-dom';
import BrandLogo from './BrandLogo';

export default function EditorialFooter() {
  const { pathname } = useLocation();
  const isBeranda = pathname === '/';
  const isScanner = pathname.startsWith('/scanner') || pathname.startsWith('/hasil-deteksi');
  const isResep = pathname.startsWith('/resep');

  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <BrandLogo to="/" />

        <nav aria-label="Navigasi footer" className="flex flex-wrap items-center gap-6">
          <Link
            to="/"
            aria-current={isBeranda ? 'page' : undefined}
            className={
              isBeranda
                ? 'font-label text-label-md text-primary font-semibold transition-colors duration-state-change'
                : 'font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change'
            }
          >
            Beranda
          </Link>
          <Link
            to="/scanner"
            aria-current={isScanner ? 'page' : undefined}
            className={
              isScanner
                ? 'font-label text-label-md text-primary font-semibold transition-colors duration-state-change'
                : 'font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change'
            }
          >
            Scanner AI
          </Link>
          <Link
            to="/resep"
            aria-current={isResep ? 'page' : undefined}
            className={
              isResep
                ? 'font-label text-label-md text-primary font-semibold transition-colors duration-state-change'
                : 'font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change'
            }
          >
            Koleksi Resep
          </Link>
        </nav>

        <p className="font-body text-body-sm text-on-surface-variant">
          Pemindai bahan masakan &amp; rekomendasi resep Nusantara berbasis AI.
        </p>
      </div>
    </footer>
  );
}
