import { Link, useLocation, useParams } from 'react-router-dom';
import AppShell from '../components/AppShell';
import { evaluateRecipeMatch, getRecipeById, handleRecipeImageError } from '../utils/recipes';
import { formatIngredientLabel } from '../utils/ingredients';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function DetailResepPage() {
  const { id } = useParams();
  const location = useLocation();
  const recipe = getRecipeById(id);

  const navState = location.state || {};
  const isScanMode =
    navState.from === 'hasil-deteksi' && Array.isArray(navState.userIngredients);

  const matchResult =
    recipe && isScanMode
      ? evaluateRecipeMatch(recipe, navState.userIngredients)
      : null;

  useScrollReveal([id, isScanMode]);

  if (!recipe) {
    return (
      <AppShell mainClassName="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-8 py-16 text-center flex flex-col items-center gap-5">
        <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-warning-container text-on-warning-container">
          <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
            menu_book
          </span>
        </span>
        <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          Resep Tidak Ditemukan
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant max-w-md">
          Resep yang Anda cari tidak tersedia atau tautannya sudah berubah. Silakan jelajahi katalog lengkap resep Nusantara kami.
        </p>
        <Link
          to="/resep"
          className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover active:scale-[0.98] transition-all duration-state-change"
        >
          ← Kembali ke Koleksi Resep
        </Link>
      </AppShell>
    );
  }

  return (
    <AppShell mainClassName="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 lg:py-10 flex flex-col gap-8">
      {/* Back Navigation & Dish Hero Section */}
      <div className="flex flex-col gap-4">
        <div className="animate-hero" style={{ '--hero-delay': '0ms' }}>
          {isScanMode ? (
            <Link
              to="/hasil-deteksi"
              state={{
                restoredIngredients: navState.userIngredients,
                scanSnapshot: navState.scanSnapshot,
              }}
              className="inline-flex items-center gap-1.5 min-h-[44px] font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change"
            >
              <span aria-hidden="true">←</span>
              <span>Kembali ke Hasil Deteksi</span>
            </Link>
          ) : (
            <Link
              to="/resep"
              className="inline-flex items-center gap-1.5 min-h-[44px] font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change"
            >
              <span aria-hidden="true">←</span>
              <span>Kembali ke Koleksi Resep</span>
            </Link>
          )}
        </div>

        <section
          aria-label="Ringkasan hidangan"
          className="animate-hero group bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          style={{ '--hero-delay': '70ms' }}
        >
          {/* Left (~45%): Dish Photo */}
          <div className="lg:col-span-5 relative min-h-64 sm:min-h-72 overflow-hidden">
            <img
              src={recipe.image}
              alt={recipe.nama_resep}
              onError={handleRecipeImageError}
              className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
            />
          </div>

          {/* Right (~55%): Editorial Title, Description & Pills */}
          <div className="lg:col-span-7 bg-surface-container-low/50 p-6 sm:p-10 flex flex-col justify-center gap-5">
            <div className="flex flex-col items-start gap-3">
              {isScanMode ? (
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                  <span className="w-2 h-2 rounded-full bg-on-warning-container" aria-hidden="true" />
                  <span>Rekomendasi Peringkat #{navState.rank || 1}</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                  <span>{recipe.daerah} · {recipe.tag_rasa}</span>
                </span>
              )}

              <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                {recipe.nama_resep}
              </h1>

              <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
                {recipe.ringkasan}
              </p>
            </div>

            {/* 3 Culinary Pills */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-outline-variant">
              {isScanMode && matchResult ? (
                <>
                  <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm tabular-nums">
                    {matchResult.matchScore}% Selaras Bahan
                  </span>
                  <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface font-label text-label-sm tabular-nums">
                    {recipe.waktu_masak}
                  </span>
                  <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm tabular-nums">
                    Cakupan Bahan Utama: {matchResult.mainMatched}/{matchResult.mainTotal} ({matchResult.mainCoveragePercent}%)
                  </span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface font-label text-label-sm tabular-nums">
                    {recipe.waktu_masak}
                  </span>
                  <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm tabular-nums">
                    {recipe.totalIngredientsCount} Bahan &amp; Bumbu
                  </span>
                  <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface font-label text-label-sm tabular-nums">
                    {recipe.langkah_memasak.length} Langkah Memasak
                  </span>
                </>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Two-Column Recipe Content (35% Left / 65% Right) */}
      <section
        aria-label="Komposisi bahan dan langkah memasak"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left Card (~35%): Komposisi Bahan */}
        <aside
          className="reveal-item lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-6"
          style={{ '--stagger-index': 0 }}
        >
          <div className="flex flex-col gap-1 pb-4 border-b border-outline-variant">
            <h2 className="font-headline text-headline-md text-on-surface">
              Komposisi Bahan
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant text-balance">
              {isScanMode
                ? 'Dicocokkan langsung dari hasil deteksi foto dapur Anda'
                : 'Komposisi lengkap bahan utama, bumbu aromatik, dan pelengkap'}
            </p>
          </div>

          {isScanMode && matchResult ? (
            <>
              {/* Scan Mode Group 1: Bahan Tersedia */}
              <div className="flex flex-col gap-3">
                <h3 className="font-title text-title-sm text-on-surface tabular-nums">
                  Bahan Tersedia ({matchResult.available.length})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {matchResult.available.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-md"
                    >
                      <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                        check
                      </span>
                      <span>{formatIngredientLabel(item)}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Scan Mode Group 2: Bahan Perlu Dilengkapi */}
              {matchResult.missing.length > 0 && (
                <div className="flex flex-col gap-3 pt-5 border-t border-outline-variant">
                  <h3 className="font-title text-title-sm text-on-warning-container tabular-nums">
                    Bahan Perlu Dilengkapi ({matchResult.missing.length})
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {matchResult.missing.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-md"
                      >
                        <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                          add
                        </span>
                        <span>{formatIngredientLabel(item)}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Optional Pantry Pelengkap */}
              {recipe.bahan_pelengkap?.length > 0 && (
                <div className="flex flex-col gap-3 pt-5 border-t border-outline-variant">
                  <h3 className="font-title text-title-sm text-on-surface-variant tabular-nums">
                    Bahan Pelengkap ({recipe.bahan_pelengkap.length})
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {recipe.bahan_pelengkap.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center px-3 py-1.5 rounded-full bg-surface-container-low border border-outline-variant text-on-surface-variant font-label text-label-md"
                      >
                        {formatIngredientLabel(item)}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {/* Catalog Mode Group 1: Bahan Utama */}
              <div className="flex flex-col gap-3">
                <h3 className="font-title text-title-sm text-on-surface tabular-nums">
                  Bahan Utama ({recipe.bahan_utama.length})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {recipe.bahan_utama.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center px-3 py-1.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-md"
                    >
                      {formatIngredientLabel(item)}
                    </span>
                  ))}
                </div>
              </div>

              {/* Catalog Mode Group 2: Bumbu & Aromatik */}
              <div className="flex flex-col gap-3 pt-5 border-t border-outline-variant">
                <h3 className="font-title text-title-sm text-on-surface tabular-nums">
                  Bumbu &amp; Aromatik ({recipe.bumbu.length})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {recipe.bumbu.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center px-3 py-1.5 rounded-full bg-surface-container-low border border-outline-variant text-on-surface font-label text-label-md"
                    >
                      {formatIngredientLabel(item)}
                    </span>
                  ))}
                </div>
              </div>

              {/* Catalog Mode Group 3: Bahan Pelengkap */}
              {recipe.bahan_pelengkap?.length > 0 && (
                <div className="flex flex-col gap-3 pt-5 border-t border-outline-variant">
                  <h3 className="font-title text-title-sm text-on-surface-variant tabular-nums">
                    Bahan Pelengkap ({recipe.bahan_pelengkap.length})
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {recipe.bahan_pelengkap.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center px-3 py-1.5 rounded-full bg-surface-container-low/70 border border-outline-variant text-on-surface-variant font-label text-label-md"
                      >
                        {formatIngredientLabel(item)}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </aside>

        {/* Right Card (~65%): Langkah Memasak */}
        <article className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-7">
          <div className="flex flex-col gap-1 pb-4 border-b border-outline-variant">
            <h2 className="font-headline text-headline-md text-on-surface">
              Langkah Memasak
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Panduan bertahap untuk hasil masakan yang harum rempah dan meresap sempurna
            </p>
          </div>

          <ol className="flex flex-col gap-6">
            {recipe.langkah_memasak.map((stepText, idx) => (
              <li
                key={idx}
                style={{ '--stagger-index': idx }}
                className={`reveal-item flex items-start gap-4 ${
                  idx > 0 ? 'pt-5 border-t border-outline-variant' : ''
                }`}
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary font-label text-label-md shrink-0 mt-0.5 tabular-nums">
                  {idx + 1}
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-title-md text-on-surface">
                    Langkah {idx + 1}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
                    {stepText}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <footer className="pt-6 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
            <span className="font-body text-body-sm text-on-surface-variant">
              Ingin mencari ide masakan dari kombinasi bahan lain?
            </span>
            <Link
              to="/scanner"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-4 rounded-md bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant font-label text-label-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-state-change ease-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
                photo_camera
              </span>
              <span>Scan Bahan Lain</span>
            </Link>
          </footer>
        </article>
      </section>
    </AppShell>
  );
}
