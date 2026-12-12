/**
 * 25 kelas bahan resmi yang dikenali oleh model AI SnapChef.
 * Urutan indeks 0..24 disinkronkan 100% dengan metadata `names` pada
 * `backend/artifacts/snapchef_yolo_v3.onnx`.
 */
export const MODEL_INGREDIENTS_25 = [
  { classId: 0, onnxName: 'bawang_merah', key: 'bawang merah', label: 'Bawang Merah', category: 'Bumbu Utama', dotClass: 'bg-cat-bumbu-utama', isMain: false },
  { classId: 1, onnxName: 'bawang_putih', key: 'bawang putih', label: 'Bawang Putih', category: 'Bumbu Utama', dotClass: 'bg-cat-bumbu-utama', isMain: false },
  { classId: 2, onnxName: 'cabai', key: 'cabai', label: 'Cabai', category: 'Bumbu Utama', dotClass: 'bg-cat-bumbu-utama', isMain: false },
  { classId: 3, onnxName: 'jahe', key: 'jahe', label: 'Jahe', category: 'Aromatik', dotClass: 'bg-cat-aromatik', isMain: false },
  { classId: 4, onnxName: 'kunyit', key: 'kunyit', label: 'Kunyit', category: 'Aromatik', dotClass: 'bg-cat-aromatik', isMain: false },
  { classId: 5, onnxName: 'lengkuas', key: 'lengkuas', label: 'Lengkuas', category: 'Aromatik', dotClass: 'bg-cat-aromatik', isMain: false },
  { classId: 6, onnxName: 'kencur', key: 'kencur', label: 'Kencur', category: 'Aromatik', dotClass: 'bg-cat-aromatik', isMain: false },
  { classId: 7, onnxName: 'serai', key: 'serai', label: 'Serai', category: 'Aromatik', dotClass: 'bg-cat-aromatik', isMain: false },
  { classId: 8, onnxName: 'daun_jeruk', key: 'daun jeruk', label: 'Daun Jeruk', category: 'Aromatik', dotClass: 'bg-cat-aromatik', isMain: false },
  { classId: 9, onnxName: 'daun_salam', key: 'daun salam', label: 'Daun Salam', category: 'Aromatik', dotClass: 'bg-cat-aromatik', isMain: false },
  { classId: 10, onnxName: 'kemiri', key: 'kemiri', label: 'Kemiri', category: 'Rempah', dotClass: 'bg-cat-rempah', isMain: false },
  { classId: 11, onnxName: 'ketumbar', key: 'ketumbar', label: 'Ketumbar', category: 'Rempah', dotClass: 'bg-cat-rempah', isMain: false },
  { classId: 12, onnxName: 'lada', key: 'lada', label: 'Lada', category: 'Rempah', dotClass: 'bg-cat-rempah', isMain: false },
  { classId: 13, onnxName: 'tomat', key: 'tomat', label: 'Tomat', category: 'Sayuran', dotClass: 'bg-cat-sayuran', isMain: true },
  { classId: 14, onnxName: 'kentang', key: 'kentang', label: 'Kentang', category: 'Sayuran', dotClass: 'bg-cat-sayuran', isMain: true },
  { classId: 15, onnxName: 'wortel', key: 'wortel', label: 'Wortel', category: 'Sayuran', dotClass: 'bg-cat-sayuran', isMain: true },
  { classId: 16, onnxName: 'kol', key: 'kol', label: 'Kol', category: 'Sayuran', dotClass: 'bg-cat-sayuran', isMain: true },
  { classId: 17, onnxName: 'terong', key: 'terong', label: 'Terong', category: 'Sayuran', dotClass: 'bg-cat-sayuran', isMain: true },
  { classId: 18, onnxName: 'jagung', key: 'jagung', label: 'Jagung', category: 'Sayuran', dotClass: 'bg-cat-sayuran', isMain: true },
  { classId: 19, onnxName: 'kacang_panjang', key: 'kacang panjang', label: 'Kacang Panjang', category: 'Sayuran', dotClass: 'bg-cat-sayuran', isMain: true },
  { classId: 20, onnxName: 'ayam', key: 'ayam', label: 'Ayam', category: 'Protein', dotClass: 'bg-cat-protein', isMain: true },
  { classId: 21, onnxName: 'ikan', key: 'ikan', label: 'Ikan', category: 'Protein', dotClass: 'bg-cat-protein', isMain: true },
  { classId: 22, onnxName: 'telur', key: 'telur', label: 'Telur', category: 'Protein', dotClass: 'bg-cat-protein', isMain: true },
  { classId: 23, onnxName: 'tahu', key: 'tahu', label: 'Tahu', category: 'Protein', dotClass: 'bg-cat-protein', isMain: true },
  { classId: 24, onnxName: 'tempe', key: 'tempe', label: 'Tempe', category: 'Protein', dotClass: 'bg-cat-protein', isMain: true },
];

const INGREDIENT_META_MAP = new Map(
  MODEL_INGREDIENTS_25.map((item) => [item.key, item])
);

const EXTRA_DICTIONARY = {
  cabai_merah: 'Cabai Merah',
  cabai_rawit: 'Cabai Rawit',
  daun_kemangi: 'Daun Kemangi',
  daun_pandan: 'Daun Pandan',
  daun_bawang: 'Daun Bawang',
  air_jeruk_nipis: 'Air Jeruk Nipis',
  jeruk_nipis: 'Jeruk Nipis',
  gula_pasir: 'Gula Pasir',
  gula_merah: 'Gula Merah',
  minyak_goreng: 'Minyak Goreng',
  kecap_manis: 'Kecap Manis',
  bawang_goreng: 'Bawang Goreng',
  asam_jawa: 'Asam Jawa',
};

/**
 * Normalisasi identifier bahan (baik snake_case maupun Title Case)
 * menjadi key huruf kecil berspasi (contoh: "bawang_merah" -> "bawang merah").
 */
export function normalizeIngredientKey(raw) {
  if (!raw) return '';
  return String(raw)
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/**
 * Format nama bahan menjadi Bahasa Indonesia Title Case bersih tanpa underscore (_).
 */
export function formatIngredientLabel(raw) {
  if (!raw) return '';
  const normalized = normalizeIngredientKey(raw);
  const modelMeta = INGREDIENT_META_MAP.get(normalized);
  if (modelMeta) return modelMeta.label;

  const snakeKey = normalized.replace(/\s+/g, '_');
  if (EXTRA_DICTIONARY[snakeKey]) return EXTRA_DICTIONARY[snakeKey];

  return normalized.replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Ambil metadata kategori & warna titik untuk sebuah bahan.
 */
export function getIngredientMeta(raw) {
  const normalized = normalizeIngredientKey(raw);
  const found = INGREDIENT_META_MAP.get(normalized);
  if (found) return found;
  return {
    classId: -1,
    onnxName: normalized.replace(/\s+/g, '_'),
    key: normalized,
    label: formatIngredientLabel(raw),
    category: 'Bahan Dapur',
    dotClass: 'bg-primary',
    isMain: false,
  };
}
