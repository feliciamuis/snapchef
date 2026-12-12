import { useEffect, useMemo, useRef, useState } from 'react';
import {
  MODEL_INGREDIENTS_25,
  formatIngredientLabel,
  getIngredientMeta,
  normalizeIngredientKey,
} from '../utils/ingredients';

/**
 * Panel Keranjang Bahan Terdeteksi di HasilDeteksiPage.
 * Dropdown "Tambah Bahan Manual" dibatasi HANYA pada 25 kelas resmi model AI
 * dan otomatis mencegah duplikasi bahan yang sudah ada di keranjang.
 */
export default function IngredientCartPanel({
  ingredients,
  onAddIngredient,
  onRemoveIngredient,
  onRefreshRecommendations,
  isDirty = false,
}) {
  const [query, setQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const comboboxRef = useRef(null);

  const selectedKeySet = useMemo(
    () => new Set(ingredients.map(normalizeIngredientKey)),
    [ingredients]
  );

  // Opsi dropdown hanya dari 25 kelas resmi dan menyembunyikan yang sudah terpilih
  const availableOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MODEL_INGREDIENTS_25.filter((item) => {
      if (selectedKeySet.has(item.key)) return false;
      if (!q) return true;
      return (
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [query, selectedKeySet]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (comboboxRef.current && !comboboxRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectOption = (ingredientKey) => {
    if (selectedKeySet.has(ingredientKey)) return;
    onAddIngredient(ingredientKey);
    setQuery('');
    setDropdownOpen(false);
  };

  const remainingCount = MODEL_INGREDIENTS_25.length - selectedKeySet.size;

  return (
    <aside
      className="animate-hero lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6 flex flex-col gap-6"
      style={{ '--hero-delay': '80ms' }}
    >
      {/* Top: Keranjang Bahan Terdeteksi */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-headline text-headline-sm text-on-surface">
            Keranjang Bahan Terdeteksi
          </h2>
          <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm tabular-nums shrink-0">
            {ingredients.length} bahan
          </span>
        </div>

        {/* Active ingredient chips */}
        {ingredients.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {ingredients.map((rawKey) => {
              const meta = getIngredientMeta(rawKey);
              const cleanLabel = formatIngredientLabel(rawKey);
              return (
                <span
                  key={meta.key}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-low border font-label text-label-md text-on-surface ${
                    meta.isMain ? 'border-primary/40' : 'border-outline-variant'
                  }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${meta.dotClass}`}
                    aria-hidden="true"
                  />
                  <span>{cleanLabel}</span>
                  {meta.isMain && (
                    <span className="px-1.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                      Utama
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onRemoveIngredient(meta.key)}
                    aria-label={`Hapus ${cleanLabel}`}
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-body-md">close</span>
                  </button>
                </span>
              );
            })}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-outline-variant bg-surface-container-low/50 p-4 text-center">
            <p className="font-body text-body-sm text-on-surface-variant">
              Keranjang bahan kosong. Pilih bahan dari daftar 25 kelas di bawah ini.
            </p>
          </div>
        )}

        {/* Curated 25-class dropdown / combobox */}
        <div className="flex flex-col gap-2" ref={comboboxRef}>
          <label htmlFor="manual-ingredient-combobox" className="font-label text-label-sm text-on-surface-variant">
            Tambah Bahan Manual ({remainingCount} dari 25 kelas tersisa)
          </label>
          <div className="relative">
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                id="manual-ingredient-combobox"
                type="text"
                role="combobox"
                aria-expanded={dropdownOpen}
                aria-controls="ingredient-25-listbox"
                aria-autocomplete="list"
                value={query}
                disabled={remainingCount === 0}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setDropdownOpen(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setDropdownOpen(false);
                  if (e.key === 'Enter' && availableOptions.length > 0) {
                    e.preventDefault();
                    handleSelectOption(availableOptions[0].key);
                  }
                }}
                placeholder={
                  remainingCount === 0
                    ? 'Seluruh 25 bahan sudah ada di keranjang'
                    : '+ Pilih dari 25 bahan dikenali...'
                }
                className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-md bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-60"
              />
              <button
                type="button"
                disabled={remainingCount === 0}
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-label="Tampilkan daftar 25 bahan"
                className="absolute right-2 inline-flex items-center justify-center w-8 h-8 rounded-md text-on-surface-variant hover:text-on-surface cursor-pointer disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  {dropdownOpen ? 'expand_less' : 'expand_more'}
                </span>
              </button>
            </div>

            {dropdownOpen && remainingCount > 0 && (
              <ul
                id="ingredient-25-listbox"
                role="listbox"
                aria-label="Daftar 25 kelas bahan resmi"
                className="absolute z-30 mt-1.5 w-full max-h-60 overflow-y-auto rounded-xl bg-surface-container-lowest border border-outline-variant shadow-[0_8px_24px_rgba(30,36,33,0.1)] p-1.5 flex flex-col gap-0.5"
              >
                {availableOptions.length > 0 ? (
                  availableOptions.map((item) => (
                    <li key={item.key} role="option" aria-selected="false">
                      <button
                        type="button"
                        onClick={() => handleSelectOption(item.key)}
                        className="w-full min-h-[44px] px-3 py-2 rounded-lg flex items-center justify-between gap-2 text-left hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2.5 font-label text-label-md text-on-surface">
                          <span
                            className={`w-2.5 h-2.5 rounded-full shrink-0 ${item.dotClass}`}
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {item.category}
                        </span>
                      </button>
                    </li>
                  ))
                ) : (
                  <li className="px-3 py-3 text-center font-body text-body-sm text-on-surface-variant">
                    Bahan tidak ditemukan dalam 25 kelas yang dikenali atau sudah ada di keranjang.
                  </li>
                )}
              </ul>
            )}
          </div>

          <p className="font-body text-body-sm text-on-surface-variant pt-1">
            Pencocokan berbasis jenis bahan (tanpa estimasi berat/takaran)
          </p>
        </div>
      </div>

      {/* Primary CTA */}
      <button
        type="button"
        onClick={onRefreshRecommendations}
        className="w-full inline-flex items-center justify-center gap-2 px-5 min-h-[44px] py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-state-change ease-state-change cursor-pointer"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          refresh
        </span>
        <span>
          {isDirty ? 'Terapkan Perubahan & Perbarui Resep' : 'Perbarui Rekomendasi Resep'}
        </span>
      </button>
    </aside>
  );
}
