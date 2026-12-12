import rawRecipes from '../data/recipes_nusantara_v3.json';
import { normalizeIngredientKey } from './ingredients';

const RECIPE_IMAGE_POOL = [
  'https://lh3.googleusercontent.com/aida/ALJJyrBAf5ZdzgE_tWNw5E1CR42RoFbFJ3d9Vd7wJX9L-DtaB2EW4NNRrsyMTBGhTb3MIje6BaHJxoIMzmMzWoy9OuRBeB-lBdAUc970r1m0o1_En65Gp08mhEfcDqzU6rrQmGU6TgctCCivPuVJVURLKLcjY7ZF3vPZifMVvODhhyA-tyM0jV4zTxeOocZZ3jus7MJGSlyC_LemG81Wl12CD6v8nJv7JTbmz7nw_H2CeUKofdIarXPZ9WVkorrW8g',
  'https://lh3.googleusercontent.com/aida/ALJJyrADpYKM6k7t_ImieRKp_DyInsTTxwRaTE2SMuOfv5bGjJEaonwkhjeF2V1J5HvTtoO5FdZQ-cM6GM9w5y0Zv35DAxaI2wQFp266-I-c-H8p5TtLUSF1xfaZBGdleVwNsGqEYRL5Hnwf_L44lPvzQErARJd6hArJxgEULJDQwGR9KQnRbxh0oXuxaMrYeiOPV4HxdWhkNFy9r95MqXOya4uORl_YZ1p3qJ55A5qEmTtXsbHdWC4mkW7_O32U',
  'https://lh3.googleusercontent.com/aida/ALJJyrAaxoxZqy2U88yZZJFtavKhmSJlNgomI4zu2hoF9Gqra_PM29l8SKLAjBGMg2vRrerBQPfG2p7vVbwlvv_g61C5SmIlfECKMSvMk9UM8AzPbXEHtzXwNoEDp2VxkqvCbZfUw9xA5K2m-yJCfqxBBsfeEBeh7JMaPWGCeUoOnVti7pEF_g9cyJoJZMu7VIjIHw7LZq6TQfF2q4qMD99WB7HXlYJ5nVhUn7bXujAOAP0X6UcRGd2hTLvfuGgbg80DsdwCwg',
  'https://lh3.googleusercontent.com/aida/ALJJyrBhAihXQEzdbdZUzvb6q0YJ9o2FpEw8CflCT6tLPNSgIZ-G1iQlbF6iF4Qxhmz40kMQf73NwgFWO-cVvX-1KpGivWVkWAoWtRVBcvzBLR3sfhezkkbNRbjcZbPZiXZZY9ZiuGnKZ2Ll_a21xhgDg0P00WJFEwH1LbuSTdRUgKh1BdjeClebB73qNHx4A1fJRoH91UUCIeigLMksOAmlDfyL6o-u3XR1IPu9KFaMfoUNxC-PuFCv63B1qIC5UsU',
  'https://lh3.googleusercontent.com/aida/ALJJyrAussDo6rCvyOdrjHDxZ1BKgCavqSwkkCL77eRdhmrgYy7iLid6DHA7AXY2ctxdiH_s0eDnY_Fu4mfVnpFYA-bs3PI60qegLeyvvSJdC7xnAimleBS29BHsO1Do_8b0dWh9CKmwsccTiH0FGH2RWAscj9vb3F0unt2RthdowRufd6Iz2q844rroP6OEdbnCwRABLi5ZVBEbH8z1NzOBcZuL5ZDuqudXoIDduHmnRHAuU0MvzL9-ZxEwSx2hh7rN5aS7cXRCEA',
];

export const FALLBACK_RECIPE_IMAGE = '/fotolandingpage.jpeg';

export function handleRecipeImageError(event) {
  const img = event.currentTarget;
  if (img.dataset.fallbackApplied === 'true') return;
  img.dataset.fallbackApplied = 'true';
  img.src = FALLBACK_RECIPE_IMAGE;
}

export const DEFAULT_SCAN_PHOTO = '/fotolandingpage.jpeg';

export const DEFAULT_DETECTIONS = [
  { key: 'ayam', confidence: 96, box: { top: '10%', left: '8%', width: '36%', height: '36%' } },
  { key: 'bawang merah', confidence: 94, box: { top: '12%', right: '10%', width: '34%', height: '34%' } },
  { key: 'serai', confidence: 89, box: { bottom: '10%', left: '10%', width: '36%', height: '34%' } },
  { key: 'kunyit', confidence: 84, box: { bottom: '12%', right: '12%', width: '32%', height: '32%' } },
];

export const DEFAULT_CART_INGREDIENTS = [
  'ayam',
  'bawang merah',
  'serai',
  'kunyit',
  'tomat',
  'kemiri',
];

/**
 * Seluruh 60 resep Nusantara dengan metadata visual yang sudah diperkaya.
 */
export const ALL_RECIPES = rawRecipes.map((recipe, index) => {
  const uniqueCoreIngredients = Array.from(
    new Set([
      ...(recipe.bahan_utama || []).map(normalizeIngredientKey),
      ...(recipe.bumbu || []).map(normalizeIngredientKey),
    ])
  );

  return {
    ...recipe,
    image: RECIPE_IMAGE_POOL[index % RECIPE_IMAGE_POOL.length],
    coreIngredients: uniqueCoreIngredients,
    totalIngredientsCount: uniqueCoreIngredients.length,
    ringkasan: `Sajian ${recipe.daerah.toLowerCase()} bercita rasa ${recipe.tag_rasa.toLowerCase()} yang diracik dari ${uniqueCoreIngredients.length} bahan segar dan rempah Nusantara pilihan.`,
  };
});

export function getRecipeById(id) {
  return ALL_RECIPES.find((recipe) => recipe.id === id) || null;
}

/**
 * Hitung kecocokan resep terhadap daftar bahan pengguna dan urutkan dari skor tertinggi ke terendah.
 */
export function evaluateRecipeMatch(recipe, userIngredientKeys = []) {
  const userSet = new Set(userIngredientKeys.map(normalizeIngredientKey));
  const mainIngredients = (recipe.bahan_utama || []).map(normalizeIngredientKey);
  const spiceIngredients = (recipe.bumbu || []).map(normalizeIngredientKey);
  const allCore = Array.from(new Set([...mainIngredients, ...spiceIngredients]));

  const available = allCore.filter((item) => userSet.has(item));
  const missing = allCore.filter((item) => !userSet.has(item));

  const mainMatched = mainIngredients.filter((item) => userSet.has(item)).length;
  const mainTotal = mainIngredients.length || 1;
  const mainCoverageRatio = mainMatched / mainTotal;
  const overallRatio = allCore.length > 0 ? available.length / allCore.length : 0;

  // Bobot 60% cakupan bahan utama + 40% keseluruhan bahan & bumbu
  const matchScore = Math.round((mainCoverageRatio * 0.6 + overallRatio * 0.4) * 100);

  return {
    recipe,
    available,
    missing,
    mainMatched,
    mainTotal,
    mainCoveragePercent: Math.round(mainCoverageRatio * 100),
    matchScore,
  };
}

export function getRankedRecommendations(userIngredientKeys = [], limit = 8) {
  if (!userIngredientKeys.length) {
    return [];
  }

  return ALL_RECIPES.map((recipe) => evaluateRecipeMatch(recipe, userIngredientKeys))
    .filter((item) => item.available.length > 0)
    .sort((a, b) => {
      if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
      if (b.mainMatched !== a.mainMatched) return b.mainMatched - a.mainMatched;
      return a.missing.length - b.missing.length;
    })
    .slice(0, limit);
}
