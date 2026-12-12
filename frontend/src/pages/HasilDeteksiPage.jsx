import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AppShell from '../components/AppShell';
import IngredientCartPanel from '../components/IngredientCartPanel';
import RecipeRecommendationCard from '../components/RecipeRecommendationCard';
import {
  DEFAULT_CART_INGREDIENTS,
  DEFAULT_DETECTIONS,
  DEFAULT_SCAN_PHOTO,
  getRankedRecommendations,
  handleRecipeImageError,
} from '../utils/recipes';
import { detectIngredientsFromImage } from '../utils/onnxDetector';
import { formatIngredientLabel, normalizeIngredientKey } from '../utils/ingredients';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function HasilDeteksiPage() {
  const location = useLocation();
  const restoredState = location.state || {};

  const isOnnxInference = restoredState.inferenceSource === 'onnx';
  const passedFile = restoredState.imageFile || restoredState.scanSnapshot?.imageFile || null;
  const initialPhoto =
    restoredState.scanSnapshot?.photoUrl ||
    restoredState.photoUrl ||
    DEFAULT_SCAN_PHOTO;
  const initialDims =
    restoredState.scanSnapshot?.imageDimensions ||
    restoredState.imageDimensions ||
    { width: 4, height: 3 };
  const initialDetections =
    restoredState.scanSnapshot?.detections ||
    (isOnnxInference ? restoredState.detections || [] : DEFAULT_DETECTIONS);
  const initialIngredients =
    restoredState.restoredIngredients ||
    (isOnnxInference
      ? restoredState.initialIngredients || []
      : DEFAULT_CART_INGREDIENTS);

  // Toggle Mode: 'deteksi' (Hasil Deteksi) vs 'asli' (Foto Asli)
  const [viewMode, setViewMode] = useState('deteksi');
  const [photoDims, setPhotoDims] = useState(initialDims);
  const [detections, setDetections] = useState(initialDetections);
  const [isDetecting, setIsDetecting] = useState(false);
  const [cartIngredients, setCartIngredients] = useState(() =>
    Array.from(new Set(initialIngredients.map(normalizeIngredientKey)))
  );
  const [appliedIngredients, setAppliedIngredients] = useState(() =>
    Array.from(new Set(initialIngredients.map(normalizeIngredientKey)))
  );
  const recommendationsRef = useRef(null);

  // Jika halaman /hasil-deteksi menerima objek File tanpa hasil deteksi, jalankan onnxDetector.js
  useEffect(() => {
    if (!passedFile || isOnnxInference) return undefined;
    let cancelled = false;
    setIsDetecting(true);
    detectIngredientsFromImage(passedFile, { fileName: passedFile.name })
      .then((res) => {
        if (cancelled) return;
        setDetections(res.detections);
        setPhotoDims(res.imageDimensions);
        const normalized = Array.from(new Set(res.uniqueIngredients.map(normalizeIngredientKey)));
        setCartIngredients(normalized);
        setAppliedIngredients(normalized);
      })
      .catch((err) => {
        console.error('[SnapChef Debug] HasilDeteksiPage detect error:', err);
      })
      .finally(() => {
        if (!cancelled) setIsDetecting(false);
      });
    return () => {
      cancelled = true;
    };
  }, [passedFile, isOnnxInference]);

  const isDirty = useMemo(() => {
    if (cartIngredients.length !== appliedIngredients.length) return true;
    return cartIngredients.some((item, idx) => item !== appliedIngredients[idx]);
  }, [cartIngredients, appliedIngredients]);

  const rankedRecommendations = useMemo(
    () => getRankedRecommendations(appliedIngredients, 8),
    [appliedIngredients]
  );

  useScrollReveal([viewMode, rankedRecommendations.length, appliedIngredients.join(',')]);

  const handleAddIngredient = (key) => {
    const normalized = normalizeIngredientKey(key);
    setCartIngredients((prev) => {
      if (prev.includes(normalized)) return prev;
      const next = [...prev, normalized];
      setAppliedIngredients(next);
      return next;
    });
  };

  const handleRemoveIngredient = (key) => {
    const normalized = normalizeIngredientKey(key);
    setCartIngredients((prev) => {
      const next = prev.filter((item) => item !== normalized);
      setAppliedIngredients(next);
      return next;
    });
  };

  const handleRefreshRecommendations = () => {
    setAppliedIngredients([...cartIngredients]);
    setViewMode('deteksi');
    if (recommendationsRef.current) {
      recommendationsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scanSnapshot = {
    imageFile: passedFile,
    photoUrl: initialPhoto,
    detections,
    imageDimensions: photoDims,
    inferenceSource: restoredState.scanSnapshot?.inferenceSource || restoredState.inferenceSource,
  };

  return (
    <AppShell mainClassName="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 lg:py-10 flex flex-col gap-12">
      {/* Top Workspace: Left Detection Canvas / Right Ingredient Cart */}
      <section
        aria-label="Ruang kerja deteksi bahan"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Left Column (7/12): Photo Canvas + Mode Toggle */}
        <div
          className="animate-hero lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-5 flex flex-col gap-4"
          style={{ '--hero-delay': '0ms' }}
        >
          {/* Card Top Toolbar: Foto Asli vs Hasil Deteksi */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Mode tampilan foto"
              className="inline-flex p-1 rounded-md bg-surface-container-low border border-outline-variant"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'asli'}
                onClick={() => setViewMode('asli')}
                className={`px-3.5 min-h-[40px] py-1.5 rounded-sm font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                  viewMode === 'asli'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Foto Asli
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'deteksi'}
                onClick={() => setViewMode('deteksi')}
                className={`px-3.5 min-h-[40px] py-1.5 rounded-sm font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                  viewMode === 'deteksi'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Hasil Deteksi
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                {isDetecting
                  ? 'Memindai bahan dengan model AI...'
                  : viewMode === 'deteksi'
                    ? `${detections.length} objek terdeteksi pada foto`
                    : 'Menampilkan foto asli tanpa kotak deteksi'}
              </span>
              <Link
                to="/scanner"
                className="font-label text-label-sm text-primary hover:underline"
              >
                Scan Ulang
              </Link>
            </div>
          </div>

          {/* Main Photo Canvas with Aspect-Exact Bounding Box Overlay */}
          <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface-container-low flex items-center justify-center p-2 sm:p-3">
            <div
              className="relative max-w-full"
              style={{
                aspectRatio: `${photoDims.width} / ${photoDims.height}`,
                width:
                  photoDims.height > photoDims.width
                    ? `min(100%, ${((540 * photoDims.width) / photoDims.height).toFixed(2)}px)`
                    : '100%',
                maxHeight: '540px',
              }}
            >
              <img
                src={initialPhoto}
                alt="Foto bahan dapur yang dipindai"
                onLoad={(e) => {
                  const { naturalWidth, naturalHeight } = e.currentTarget;
                  if (naturalWidth && naturalHeight) {
                    setPhotoDims({ width: naturalWidth, height: naturalHeight });
                  }
                }}
                onError={handleRecipeImageError}
                className="w-full h-full object-fill block rounded-md"
              />

              {viewMode === 'deteksi' && detections.length > 0 && (
                <div className="absolute inset-0 pointer-events-none">
                  {detections.map((det, idx) => (
                    <div
                      key={det.id || `${det.key}-${idx}`}
                      style={det.box}
                      className="absolute border-2 border-primary/85 rounded-md bg-primary/5"
                    >
                      <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-primary/85 backdrop-blur-md border border-on-primary/25 text-on-primary font-mono text-mono-sm -translate-y-3.5 translate-x-1 shadow-sm tabular-nums whitespace-nowrap">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-primary-container"
                          aria-hidden="true"
                        />
                        {formatIngredientLabel(det.key)} • {det.confidence}%
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column (5/12): Ingredient Cart with 25-Class Curated Dropdown */}
        <IngredientCartPanel
          ingredients={cartIngredients}
          onAddIngredient={handleAddIngredient}
          onRemoveIngredient={handleRemoveIngredient}
          onRefreshRecommendations={handleRefreshRecommendations}
          isDirty={isDirty}
        />
      </section>

      {/* Bottom Section: Recipe Recommendations (only shown in 'deteksi' mode) */}
      {viewMode === 'deteksi' ? (
        <section
          ref={recommendationsRef}
          aria-label="Rekomendasi Resep Nusantara"
          className="flex flex-col gap-6 pt-4 border-t border-outline-variant"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Rekomendasi Resep Nusantara
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Diurutkan otomatis dari tingkat keselarasan bahan tertinggi berdasarkan {appliedIngredients.length} bahan di keranjang Anda.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm tabular-nums">
              {rankedRecommendations.length} resep terbaik
            </span>
          </div>

          {rankedRecommendations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {rankedRecommendations.map((matchItem, index) => (
                <RecipeRecommendationCard
                  key={matchItem.recipe.id}
                  matchItem={matchItem}
                  rank={index + 1}
                  userIngredients={appliedIngredients}
                  scanSnapshot={scanSnapshot}
                  staggerIndex={index}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-surface-container-low border border-outline-variant p-8 text-center flex flex-col items-center gap-3">
              <span
                className="material-symbols-outlined text-[28px] text-on-surface-variant"
                aria-hidden="true"
              >
                shopping_basket
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Belum Ada Bahan Terdeteksi di Keranjang
              </h3>
              <p className="font-body text-body-md text-on-surface-variant max-w-md">
                Model AI tidak menemukan bahan pada foto ini atau keranjang sedang kosong. Tambahkan bahan secara manual dari daftar 25 kelas di panel kanan untuk melihat rekomendasi resep.
              </p>
            </div>
          )}
        </section>
      ) : (
        <section
          aria-label="Mode Foto Asli aktif"
          className="pt-4 border-t border-outline-variant"
        >
          <div className="rounded-xl bg-surface-container-low border border-outline-variant p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-sm text-on-surface">
                Mode Foto Asli Sedang Aktif
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Beralih ke mode <strong>Hasil Deteksi</strong> untuk melihat kotak deteksi bahan dan kurasi rekomendasi resep Nusantara.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setViewMode('deteksi')}
              className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-state-change cursor-pointer shrink-0"
            >
              <span>Tampilkan Hasil Deteksi</span>
            </button>
          </div>
        </section>
      )}
    </AppShell>
  );
}
