import { Link } from 'react-router-dom';
import { formatIngredientLabel } from '../utils/ingredients';
import { handleRecipeImageError } from '../utils/recipes';

/**
 * Kartu editorial resep untuk Khazanah Rasa (Beranda) & Katalog Koleksi Resep (/resep).
 * Tidak menampilkan status perbandingan scan.
 */
export default function DishShowcaseCard({
  recipe,
  variant = 'overlay',
  staggerIndex = 0,
}) {
  const detailPath = `/resep/${recipe.id}`;
  const previewIngredients = (recipe.bahan_utama || []).slice(0, 3);

  if (variant === 'overlay') {
    return (
      <Link
        to={detailPath}
        style={{ '--stagger-index': staggerIndex }}
        className="reveal-item relative rounded-xl overflow-hidden aspect-[4/3] bg-on-surface border border-outline-variant block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <img
          src={recipe.image}
          alt={recipe.nama_resep}
          onError={handleRecipeImageError}
          className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/35 to-transparent" />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-surface-container-lowest/95 text-on-surface font-label text-label-sm tabular-nums">
            {recipe.waktu_masak}
          </span>
          <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm tabular-nums">
            {recipe.totalIngredientsCount} bahan
          </span>
        </div>
        <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-1">
          <h3 className="font-headline text-headline-md text-surface">
            {recipe.nama_resep}
          </h3>
          <p className="font-body text-body-sm text-surface/85 line-clamp-2">
            {recipe.daerah} · {recipe.tag_rasa}
          </p>
        </div>
      </Link>
    );
  }

  return (
    <article
      style={{ '--stagger-index': Math.min(staggerIndex, 8) }}
      className="reveal-item group h-full bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-state-change hover:border-primary/40"
    >
      <Link
        to={detailPath}
        className="flex flex-col flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
      >
        <div className="relative overflow-hidden aspect-[4/3] bg-surface-container-low">
          <img
            src={recipe.image}
            alt={recipe.nama_resep}
            loading="lazy"
            onError={handleRecipeImageError}
            className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
          />
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-surface-container-lowest/95 text-on-surface font-label text-label-sm tabular-nums shadow-sm">
              {recipe.waktu_masak}
            </span>
            <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm tabular-nums">
              {recipe.totalIngredientsCount} bahan
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-6 flex flex-col gap-3 flex-1">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface-variant">
              {recipe.daerah} · {recipe.tag_rasa}
            </span>
            <h3 className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors duration-state-change">
              {recipe.nama_resep}
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
            {previewIngredients.map((item) => (
              <span
                key={item}
                className="px-2.5 py-1 rounded-full bg-surface-container-low border border-outline-variant text-on-surface font-label text-label-sm"
              >
                {formatIngredientLabel(item)}
              </span>
            ))}
            {(recipe.bahan_utama || []).length > 3 && (
              <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label text-label-sm tabular-nums">
                +{(recipe.bahan_utama || []).length - 3}
              </span>
            )}
          </div>
        </div>
      </Link>

      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
        <Link
          to={detailPath}
          className="inline-flex items-center justify-center w-full min-h-[44px] py-2.5 px-4 rounded-md bg-surface-container-low text-on-surface border border-outline-variant font-label text-label-lg hover:bg-surface-container active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-state-change ease-state-change"
        >
          Lihat Resep Lengkap →
        </Link>
      </div>
    </article>
  );
}
