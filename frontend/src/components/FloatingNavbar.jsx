import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import BrandLogo from './BrandLogo';

const NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda', to: '/' },
  { id: 'scanner', label: 'Scanner AI', to: '/scanner' },
  { id: 'resep', label: 'Koleksi Resep', to: '/resep' },
];

function getActiveNavId(pathname) {
  if (pathname === '/') return 'beranda';
  if (pathname.startsWith('/scanner') || pathname.startsWith('/hasil-deteksi')) return 'scanner';
  if (pathname.startsWith('/resep')) return 'resep';
  return '';
}

export default function FloatingNavbar() {
  const { pathname } = useLocation();
  const activeId = getActiveNavId(pathname);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-5 pb-2">
      <div
        className={`w-full h-16 px-4 sm:px-5 rounded-full border border-outline-variant flex items-center justify-between gap-2 sm:gap-4 transition-all duration-200 ${
          isScrolled
            ? 'bg-surface-container-lowest/95 backdrop-blur-md shadow-[0_6px_24px_rgba(30,36,33,0.08)]'
            : 'bg-surface-container-lowest shadow-[0_2px_12px_rgba(30,36,33,0.03)]'
        }`}
      >
        <BrandLogo to="/" />

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                to={item.to}
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'font-label text-label-lg font-semibold text-on-surface border-b-2 border-primary pb-0.5'
                    : 'font-label text-label-lg font-medium text-on-surface-variant hover:text-on-surface transition-all duration-150 pb-0.5'
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/scanner"
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 min-h-[44px] py-2 rounded-full bg-primary hover:bg-primary-hover active:scale-[0.98] text-on-primary font-label text-[13px] font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
              photo_camera
            </span>
            <span>Scan Bahan</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-on-surface hover:bg-surface-container-low active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Navigasi mobile"
          className="md:hidden mt-2 rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-[0_8px_24px_rgba(30,36,33,0.08)] p-2.5 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                to={item.to}
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'min-h-[44px] flex items-center px-4 py-2.5 rounded-xl bg-primary-container text-primary font-label text-label-lg font-semibold'
                    : 'min-h-[44px] flex items-center px-4 py-2.5 rounded-xl text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface font-label text-label-lg font-medium transition-colors duration-150'
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
