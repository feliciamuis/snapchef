import { Link } from 'react-router-dom';
import { formatIngredientLabel } from '../utils/ingredients';
import { handleRecipeImageError } from '../utils/recipes';

/**
 * Kartu rekomendasi resep untuk HasilDeteksiPage.
 * Membawa state bahan pengguna saat membuka DetailResepPage (/resep/:id).
 */
export default function RecipeRecommendationCard({
  matchItem,
  rank,
  userIngredients,
  scanSnapshot,
  staggerIndex = 0,
}) {
  const { recipe, available, missing, mainMatched, mainTotal, matchScore } = matchItem;

  return (
    <article
      style={{ '--stagger-index': Math.min(staggerIndex, 6) }}
      className="reveal-item group h-full bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col justify-between"
    >
      <div>
        <div className="relative overflow-hidden">
          <img
            src={recipe.image}
            alt={recipe.nama_resep}
            loading="lazy"
            onError={handleRecipeImageError}
            className="w-full aspect-video object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
          />
          <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-primary text-on-primary font-label text-label-sm tabular-nums shadow-sm">
              {matchScore}% Selaras Bahan
            </span>
            <span className="px-3 py-1 rounded-full bg-surface-container-lowest/95 text-on-surface font-label text-label-sm tabular-nums shadow-sm">
              {recipe.waktu_masak}
            </span>
          </div>
        </div>

        <div className="p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-headline text-headline-sm text-on-surface">
              {recipe.nama_resep}
            </h3>
            <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm tabular-nums">
              Cakupan Bahan Utama: {mainMatched}/{mainTotal}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm text-on-surface-variant">
              Bahan Tersedia
            </span>
            <div className="flex flex-wrap gap-1.5">
              {available.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm"
                >
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                    check
                  </span>
                  {formatIngredientLabel(item)}
                </span>
              ))}
            </div>
          </div>

          {missing.length > 0 && (
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm text-on-surface-variant">
                Bahan Kurang
              </span>
              <div className="flex flex-wrap gap-1.5">
                {missing.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm"
                  >
                    <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                      add
                    </span>
                    {formatIngredientLabel(item)}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <footer className="p-6 pt-0">
        <Link
          to={`/resep/${recipe.id}`}
          state={{
            from: 'hasil-deteksi',
            rank,
            userIngredients,
            scanSnapshot,
          }}
          className="inline-flex items-center justify-center w-full min-h-[44px] py-2.5 px-4 rounded-md bg-surface-container-low text-on-surface border border-outline-variant font-label text-label-lg hover:bg-surface-container active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-state-change ease-state-change cursor-pointer"
        >
          <span>Telusuri Resep Lengkap →</span>
        </Link>
      </footer>
    </article>
  );
}
