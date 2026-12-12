import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../components/AppShell';
import DishShowcaseCard from '../components/DishShowcaseCard';
import {
  ALL_RECIPES,
  getRankedRecommendations,
  handleRecipeImageError,
} from '../utils/recipes';
import {
  MODEL_INGREDIENTS_25,
  formatIngredientLabel,
} from '../utils/ingredients';
import { useScrollReveal } from '../hooks/useScrollReveal';

const INITIAL_FRIDGE_KEYS = [
  'ayam',
  'kunyit',
  'serai',
  'bawang merah',
  'tempe',
  'tomat',
  'cabai',
  'kacang panjang',
  'telur',
];

export default function BerandaPage() {
  const [availableChips, setAvailableChips] = useState(INITIAL_FRIDGE_KEYS);
  const [selectedIngredients, setSelectedIngredients] = useState([
    'ayam',
    'kunyit',
    'serai',
    'bawang merah',
  ]);
  const [addMenuOpen, setAddMenuOpen] = useState(false);
  const addMenuRef = useRef(null);

  useScrollReveal([]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (addMenuRef.current && !addMenuRef.current.contains(event.target)) {
        setAddMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const extraIngredients = useMemo(
    () => MODEL_INGREDIENTS_25.filter((item) => !availableChips.includes(item.key)),
    [availableChips]
  );

  const toggleIngredient = (key) => {
    setSelectedIngredients((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const handleAddExtraIngredient = (key) => {
    if (!availableChips.includes(key)) {
      setAvailableChips((prev) => [...prev, key]);
    }
    if (!selectedIngredients.includes(key)) {
      setSelectedIngredients((prev) => [...prev, key]);
    }
    setAddMenuOpen(false);
  };

  const topSpotlight = useMemo(() => {
    const ranked = getRankedRecommendations(selectedIngredients, 1);
    if (ranked.length > 0) return ranked[0];
    return {
      recipe: ALL_RECIPES[0],
      matchScore: 72,
      missing: ALL_RECIPES[0].bahan_utama.slice(0, 1),
    };
  }, [selectedIngredients]);

  const curatedDishes = useMemo(() => ALL_RECIPES.slice(0, 3), []);

  return (
    <AppShell>
      {/* 1. CENTERED EDITORIAL HERO + FULL-WIDTH BOTTOM PHOTO */}
      <section className="w-full bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 pt-10 sm:pt-12 pb-8 sm:pb-10 flex flex-col items-center text-center gap-5">
          <p
            className="animate-hero font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-on-surface-variant"
            style={{ '--hero-delay': '0ms' }}
          >
            KURASI KULINER NUSANTARA · DETEKSI BAHAN PINTAR
          </p>

          <h1
            className="animate-hero text-[32px] sm:text-[42px] lg:text-[52px] leading-[1.12] tracking-[-0.02em] text-on-surface text-balance"
            style={{ '--hero-delay': '60ms' }}
          >
            <span className="block font-title font-bold">Merawat rasa dari</span>
            <span className="block font-display italic font-semibold text-primary">
              setiap bahan dapur.
            </span>
          </h1>

          <p
            className="animate-hero font-body text-[15px] leading-[1.6] text-on-surface-variant max-w-[520px] text-pretty"
            style={{ '--hero-delay': '120ms' }}
          >
            Abadikan potret bahan segar maupun rempah di meja dapur Anda. Kami mengurasi hidangan klasik Nusantara yang siap disajikan.
          </p>

          <div className="animate-hero pt-1" style={{ '--hero-delay': '180ms' }}>
            <a
              href="#simulasi-kulkas"
              className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-state-change ease-state-change cursor-pointer"
            >
              <span>Pindai Bahan Dapur</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        {/* Full-Width Edge-to-Edge Hero Photograph */}
        <div className="relative w-full border-b border-outline-variant overflow-hidden">
          <img
            src="/fotolandingpage.jpeg"
            alt="Sajian klasik Nusantara di atas meja batu krem hangat dengan aksen serai dan daun jeruk"
            className="w-full h-[240px] sm:h-[360px] lg:h-[450px] object-cover object-center block"
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[15%] bg-gradient-to-b from-surface via-surface/40 to-transparent"
            aria-hidden="true"
          />
        </div>
      </section>

      {/* 2. INTERACTIVE "SIMULASI ISI KULKAS" PLAYGROUND */}
      <section
        id="simulasi-kulkas"
        className="bg-surface-container-low border-b border-outline-variant"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Side: Interactive Ingredient Chips (tanpa reveal-item agar tidak menghilang saat toggle) */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase tracking-[0.16em] text-on-surface-variant">
                  KURASI INTERAKTIF
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                  Pilih Bahan yang Tersedia di Dapur Anda
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Tandai bahan segar maupun rempah di bawah ini untuk melihat bagaimana SnapChef meracik rekomendasi hidangan klasik secara seketika.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {availableChips.map((key) => {
                  const isSelected = selectedIngredients.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => toggleIngredient(key)}
                      className={`inline-flex items-center gap-2 px-4 min-h-[44px] py-2 rounded-full font-label text-label-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change cursor-pointer ${
                        isSelected
                          ? 'bg-primary text-on-primary hover:bg-primary-hover'
                          : 'bg-surface-container-lowest text-on-surface border border-outline-variant hover:border-primary'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-body-md ${
                          isSelected ? '' : 'text-on-surface-variant'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected ? 'check_circle' : 'add_circle'}
                      </span>
                      <span>{formatIngredientLabel(key)}</span>
                    </button>
                  );
                })}

                {/* Dropdown "+ Tambah Bahan" dari sisa 25 kelas model */}
                {extraIngredients.length > 0 && (
                  <div className="relative" ref={addMenuRef}>
                    <button
                      type="button"
                      aria-expanded={addMenuOpen}
                      aria-haspopup="listbox"
                      onClick={() => setAddMenuOpen((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 px-4 min-h-[44px] py-2 rounded-full bg-surface-container-lowest text-primary border border-dashed border-primary/50 hover:border-primary hover:bg-primary-container/40 font-label text-label-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-state-change cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        add
                      </span>
                      <span>Tambah Bahan</span>
                    </button>

                    {addMenuOpen && (
                      <ul
                        role="listbox"
                        aria-label="Tambah bahan lain dari 25 kelas model"
                        className="absolute left-0 z-30 mt-2 w-60 max-h-60 overflow-y-auto rounded-xl bg-surface-container-lowest border border-outline-variant shadow-[0_8px_24px_rgba(30,36,33,0.12)] p-1.5 flex flex-col gap-0.5"
                      >
                        {extraIngredients.map((item) => (
                          <li key={item.key} role="option" aria-selected="false">
                            <button
                              type="button"
                              onClick={() => handleAddExtraIngredient(item.key)}
                              className="w-full min-h-[40px] px-3 py-1.5 rounded-lg flex items-center justify-between gap-2 text-left hover:bg-surface-container-low font-label text-label-md text-on-surface transition-colors cursor-pointer"
                            >
                              <span className="inline-flex items-center gap-2">
                                <span
                                  className={`w-2 h-2 rounded-full shrink-0 ${item.dotClass}`}
                                  aria-hidden="true"
                                />
                                <span>{item.label}</span>
                              </span>
                              <span className="font-body text-body-sm text-on-surface-variant">
                                {item.category}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right Side: Live-Updating Recipe Spotlight Card */}
            <div className="lg:col-span-6 reveal-item" style={{ '--stagger-index': 1 }}>
              <article className="group bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant">
                <div className="relative overflow-hidden">
                  <img
                    src={topSpotlight.recipe.image}
                    alt={topSpotlight.recipe.nama_resep}
                    onError={handleRecipeImageError}
                    className="w-full h-64 object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm tabular-nums">
                    {topSpotlight.matchScore}% selaras dengan bahan Anda
                  </span>
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-surface-container-lowest/95 text-on-surface font-label text-label-sm tabular-nums">
                    {topSpotlight.recipe.waktu_masak}
                  </span>
                </div>

                <div className="p-6 flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-headline text-headline-md text-on-surface">
                      {topSpotlight.recipe.nama_resep}
                    </h3>
                    {topSpotlight.missing?.length > 0 && (
                      <p className="inline-flex items-center gap-1.5 font-body text-body-md text-on-warning-container">
                        <span
                          className="material-symbols-outlined text-body-md text-on-warning-container"
                          aria-hidden="true"
                        >
                          shopping_basket
                        </span>
                        <span>
                          Lengkapi dengan:{' '}
                          {topSpotlight.missing
                            .slice(0, 2)
                            .map(formatIngredientLabel)
                            .join(', ')}
                        </span>
                      </p>
                    )}
                  </div>

                  <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant">
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Pilihan utama dari bahan terpilih
                    </span>
                    <Link
                      to={`/resep/${topSpotlight.recipe.id}`}
                      className="inline-flex items-center justify-center min-h-[44px] py-2.5 px-4 rounded-md bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant font-label text-label-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-state-change ease-state-change cursor-pointer"
                    >
                      Telusuri Resep Lengkap →
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CURATED NUSANTARA DISH SHOWCASE */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-14 lg:py-16 flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-[0.16em] text-on-surface-variant">
              KHAZANAH RASA
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Sajian Klasik dari Bahan Pilihan
            </h2>
          </div>

          <Link
            to="/resep"
            className="inline-flex items-center justify-center min-h-[44px] py-2.5 px-4 rounded-md bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant font-label text-label-lg active:scale-[0.98] transition-all duration-state-change"
          >
            Lihat Semua Resep →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {curatedDishes.map((recipe, idx) => (
            <DishShowcaseCard
              key={recipe.id}
              recipe={recipe}
              variant="overlay"
              staggerIndex={idx}
            />
          ))}
        </div>
      </section>

      {/* 4. FOREST GREEN AI ENGINE SHOWCASE */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 pb-14">
        <div
          className="reveal-item rounded-xl bg-primary text-on-primary p-6 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
          style={{ '--stagger-index': 0 }}
        >
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-label-sm uppercase tracking-[0.16em] text-primary-container">
              ARSITEKTUR AI
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary text-balance">
              Kecerdasan Visual di Balik Dapur Nusantara
            </h2>
            <p className="font-body text-body-md text-primary-container text-pretty max-w-xl">
              Dirancang untuk mengenali 25 ragam bahan segar dan bumbu khas Nusantara secara visual langsung di perangkat Anda dengan cermat dan seketika.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl bg-surface text-on-surface p-5 border border-outline-variant flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-outline-variant pb-3">
                <span className="font-label text-label-md text-on-surface">
                  Deteksi Visual Bahan
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="relative rounded-md overflow-hidden border-2 border-primary">
                  <img
                    src="https://lh3.googleusercontent.com/aida/ALJJyrA9kivLxh9Z1bW9IGz7MzZgqu4z7MV2KxDz3f1WDZ_FwzKX0EwnowGNC-ILtroWW9jw3o0TXWLssxMBWUgihIj5vH3dIKcfjsNX5P-7zov1co7HcQxx_3-81YxaIx3xJHVzsrT-S9B5E_EsXNo767EK0mbt_pCkhPVkfjx7OSUB2QxoLz8hfBYM25kxkaHH0wzs9vC6T3UKfcE3ibu_TVpl9afKC_dKbTdOIaKLAopf3m-WInERnw"
                    alt="Zoom Kunyit"
                    onError={handleRecipeImageError}
                    className="w-full h-32 object-cover"
                  />
                  <span className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-full bg-primary text-on-primary font-mono text-mono-sm tabular-nums">
                    Kunyit 94%
                  </span>
                </div>
                <div className="relative rounded-md overflow-hidden border-2 border-cat-aromatik">
                  <img
                    src="https://lh3.googleusercontent.com/aida/ALJJyrBcqIYZFZWJDogsuJhzm1xivKCfrMCfbnX3UxJxzQqPnDc-sNs1RhvOi9LoO86F4NWT74qMznNBmioX-YbS1Eif7O1GL2aU-NseBJv0FdB6wtC3GxyX9r0yW3qVmI9OC4hc7KiO19PKcV28aUex8VxZSsZjdiW3i9664uh-HI0fjIDCseNPjtO1IjXgVqZZpcxRTUK4n9iJhKPBHQ1gLtmq60juZpkYiNkwk7uMRD8bLeaXzxU"
                    alt="Zoom Jahe"
                    onError={handleRecipeImageError}
                    className="w-full h-32 object-cover"
                  />
                  <span className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-mono text-mono-sm tabular-nums">
                    Jahe 91%
                  </span>
                </div>
              </div>

              <p className="font-body text-body-sm text-on-surface-variant">
                Identifikasi otomatis ragam bumbu dapur dalam satu tangkapan kamera.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLOSING BANNER */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 pb-16">
        <div
          className="reveal-item rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant grid grid-cols-1 lg:grid-cols-12 items-center"
          style={{ '--stagger-index': 0 }}
        >
          <div className="lg:col-span-6 h-full">
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrAst9hjdj__OwKXsSVxlOklATXkAJmax3o-i70V44ojMlefQyoHwiwKKEi4hmRy36dIBqSaicwOD94aTcEJS_89f9PSSoNtKf0sA4bmSjLA6VY5Ly_FL6-3n4ON2B5GklMOPHnsV9_Rb-zk9SSeqN-xxPQv9vO8v4siz2z9oHckiyzaLnJwxQ_5y2RZyhABYOeJngcq-XQfKfclWIfTJmngUjBOe7f5pLu64bOw7c5sl9bbTaR6JIEPFbgn1lEDloM"
              alt="Tangan menata hidangan hangat Nusantara di mangkuk keramik"
              onError={handleRecipeImageError}
              className="w-full h-72 lg:h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-6 sm:p-12 flex flex-col items-start gap-5">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Siap Meracik Hidangan Hari Ini?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Unggah potret bahan pangan yang tersedia di dapur Anda dan temukan inspirasi kuliner Nusantara terbaik.
            </p>
            <Link
              to="/scanner"
              className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-state-change ease-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                photo_camera
              </span>
              <span>Mulai Scan Sekarang</span>
            </Link>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
