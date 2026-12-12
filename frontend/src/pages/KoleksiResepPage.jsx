import { useEffect, useMemo, useRef, useState } from 'react';
import AppShell from '../components/AppShell';
import DishShowcaseCard from '../components/DishShowcaseCard';
import { ALL_RECIPES } from '../utils/recipes';
import { MODEL_INGREDIENTS_25, formatIngredientLabel } from '../utils/ingredients';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ITEMS_PER_PAGE = 6;

const QUICK_FILTER_KEYS = [
  'ayam',
  'ikan',
  'telur',
  'tempe',
  'tahu',
  'kentang',
  'kacang panjang',
  'terong',
];

function getVisiblePageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages = new Set([1, totalPages, currentPage, currentPage - 1, currentPage + 1]);
  const sorted = Array.from(pages)
    .filter((p) => p >= 1 && p <= totalPages)
    .sort((a, b) => a - b);

  const result = [];
  for (let i = 0; i < sorted.length; i += 1) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) {
      result.push('...');
    }
    result.push(sorted[i]);
  }
  return result;
}

export default function KoleksiResepPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIngredient, setSelectedIngredient] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const catalogTopRef = useRef(null);

  const filteredRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_RECIPES.filter((recipe) => {
      const matchesSearch =
        !q ||
        recipe.nama_resep.toLowerCase().includes(q) ||
        recipe.daerah.toLowerCase().includes(q) ||
        recipe.tag_rasa.toLowerCase().includes(q) ||
        recipe.coreIngredients.some((ing) => ing.includes(q));

      const matchesIngredient =
        !selectedIngredient || recipe.coreIngredients.includes(selectedIngredient);

      return matchesSearch && matchesIngredient;
    });
  }, [searchQuery, selectedIngredient]);

  // Reset ke halaman 1 setiap kali filter atau pencarian berubah
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedIngredient]);

  const totalPages = Math.max(1, Math.ceil(filteredRecipes.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedRecipes = useMemo(() => {
    const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredRecipes.slice(startIdx, startIdx + ITEMS_PER_PAGE);
  }, [filteredRecipes, safePage]);

  const visiblePages = useMemo(
    () => getVisiblePageNumbers(safePage, totalPages),
    [safePage, totalPages]
  );

  useScrollReveal([safePage, filteredRecipes.length, selectedIngredient, searchQuery]);

  const handlePageChange = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === safePage) return;
    setCurrentPage(nextPage);
    if (catalogTopRef.current) {
      catalogTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedIngredient('');
    setCurrentPage(1);
  };

  return (
    <AppShell mainClassName="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 lg:py-12 flex flex-col gap-8">
      {/* Page Header */}
      <section className="flex flex-col gap-3 max-w-2xl">
        <span
          className="animate-hero font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-on-surface-variant"
          style={{ '--hero-delay': '0ms' }}
        >
          KHAZANAH KULINER NUSANTARA
        </span>
        <h1
          className="animate-hero font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance"
          style={{ '--hero-delay': '60ms' }}
        >
          Koleksi Resep Masakan Nusantara
        </h1>
        <p
          className="animate-hero font-body text-body-lg text-on-surface-variant text-pretty"
          style={{ '--hero-delay': '120ms' }}
        >
          Jelajahi ragam sajian klasik Nusantara lengkap dengan daftar komposisi bahan dan panduan memasak bertahap.
        </p>
      </section>

      {/* Search & Ingredient Filter Bar */}
      <section
        ref={catalogTopRef}
        aria-label="Pencarian dan filter resep"
        className="scroll-mt-24 bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-6 flex flex-col gap-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* Search by dish name / region */}
          <div className="md:col-span-7 relative flex items-center">
            <span
              className="material-symbols-outlined text-[20px] text-on-surface-variant absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <label htmlFor="recipe-search" className="sr-only">
              Cari nama masakan atau daerah
            </label>
            <input
              id="recipe-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama masakan, daerah, atau cita rasa..."
              className="w-full min-h-[44px] pl-11 pr-4 py-2.5 rounded-md bg-surface border border-outline-variant text-on-surface font-body text-body-md placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>

          {/* Filter by 25 recognized ingredients */}
          <div className="md:col-span-5">
            <label htmlFor="ingredient-filter-select" className="sr-only">
              Filter berdasarkan bahan
            </label>
            <select
              id="ingredient-filter-select"
              value={selectedIngredient}
              onChange={(e) => setSelectedIngredient(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-surface border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary"
            >
              <option value="">Semua Bahan (25 Kelas)</option>
              {MODEL_INGREDIENTS_25.map((item) => (
                <option key={item.key} value={item.key}>
                  {item.label} ({item.category})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick filter chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setSelectedIngredient('')}
            className={`inline-flex items-center px-3.5 min-h-[38px] py-1.5 rounded-full font-label text-label-md transition-all duration-state-change cursor-pointer ${
              selectedIngredient === ''
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container-low text-on-surface border border-outline-variant hover:border-primary'
            }`}
          >
            Semua
          </button>
          {QUICK_FILTER_KEYS.map((key) => {
            const isSelected = selectedIngredient === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedIngredient(isSelected ? '' : key)}
                className={`inline-flex items-center px-3.5 min-h-[38px] py-1.5 rounded-full font-label text-label-md transition-all duration-state-change cursor-pointer ${
                  isSelected
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-low text-on-surface border border-outline-variant hover:border-primary'
                }`}
              >
                {formatIngredientLabel(key)}
              </button>
            );
          })}

          <span className="ml-auto font-body text-body-sm text-on-surface-variant tabular-nums">
            Halaman {safePage} dari {totalPages}
          </span>
        </div>
      </section>

      {/* Catalog Grid (6 recipes per page) */}
      {paginatedRecipes.length > 0 ? (
        <div className="flex flex-col gap-10">
          <section
            aria-label="Daftar resep Nusantara"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {paginatedRecipes.map((recipe, index) => (
              <DishShowcaseCard
                key={recipe.id}
                recipe={recipe}
                variant="catalog"
                staggerIndex={index}
              />
            ))}
          </section>

          {/* Editorial Pagination Controls */}
          {totalPages > 1 && (
            <nav
              aria-label="Navigasi halaman koleksi resep"
              className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4"
            >
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => handlePageChange(safePage - 1)}
                className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] py-2 rounded-md bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant font-label text-label-lg active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-state-change cursor-pointer"
              >
                <span aria-hidden="true">←</span>
                <span>Sebelumnya</span>
              </button>

              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {visiblePages.map((entry, idx) =>
                  entry === '...' ? (
                    <span
                      key={`ellipsis-${idx}`}
                      className="inline-flex items-center justify-center w-10 h-11 font-label text-label-md text-on-surface-variant select-none"
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={entry}
                      type="button"
                      aria-current={entry === safePage ? 'page' : undefined}
                      onClick={() => handlePageChange(entry)}
                      className={`inline-flex items-center justify-center min-w-[44px] h-11 px-3 rounded-md font-label text-label-md tabular-nums active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-state-change cursor-pointer ${
                        entry === safePage
                          ? 'bg-primary text-on-primary font-semibold'
                          : 'bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low'
                      }`}
                    >
                      {entry}
                    </button>
                  )
                )}
              </div>

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => handlePageChange(safePage + 1)}
                className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] py-2 rounded-md bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant font-label text-label-lg active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-state-change cursor-pointer"
              >
                <span>Selanjutnya</span>
                <span aria-hidden="true">→</span>
              </button>
            </nav>
          )}
        </div>
      ) : (
        <section className="bg-surface-container-low border border-outline-variant rounded-xl p-10 text-center flex flex-col items-center gap-4">
          <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-container text-primary">
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              restaurant_menu
            </span>
          </span>
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-md text-on-surface">
              Resep Tidak Ditemukan
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              Belum ada sajian yang cocok dengan kata kunci atau filter bahan tersebut. Coba ubah pencarian Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover active:scale-[0.98] transition-all duration-state-change cursor-pointer"
          >
            Reset Pencarian
          </button>
        </section>
      )}
    </AppShell>
  );
}
