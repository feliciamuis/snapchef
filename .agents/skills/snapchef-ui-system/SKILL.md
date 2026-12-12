---
name: snapchef-ui-system
description: >-
  Design system, brand logo SVG spec, layout architecture, uniform floating pill navbar rules,
  motion and scroll standards, responsive mobile navigation audit, clean Indonesian label
  formatting (no underscores), and reusable component catalog for SnapChef frontend development.
  Use this skill whenever designing, building, styling, or reviewing SnapChef web pages or UI
  components.
---

# SnapChef UI Design System

Panduan resmi antarmuka frontend **SnapChef** yang 100% disinkronkan dengan seluruh aset & file referensi terbaru di `design-reference/` (`logo.jpeg`, `fotolandingpage.jpeg`, `landingpage.html`, `scanner.html`, `hasildeteksi.html`, `detailresep.html`).

Arah visual SnapChef adalah **Editorial Nusantara Culinary**: kanvas alabaster/pasir yang hangat, aksen hijau hutan (*Forest Green*) yang tenang, tipografi serif editorial (termasuk aksen italic Playfair Display) berpadu sans-serif modern, garis tepi tipis (*hairline borders*), gerakan halus yang ramah aksesibilitas, dan elevasi minimalis tanpa efek neon atau bayangan berat.

---

## 1. Identitas Brand & Logo (`BrandLogo`)

Acuan visual resmi: `design-reference/logo.jpeg`. Logo SnapChef terdiri dari **ikon SVG vektor presisi `36px × 36px` tanpa kotak pembungkus persegi** (siluet topi koki di belakang menyatu dengan kamera klasik di depan) dan **wordmark dua gaya tipografi rapat tanpa spasi (`SnapChef`)**.

Ukuran, proporsi, dan warna `BrandLogo` **WAJIB IDENTIK** di Floating Pill Navbar maupun Editorial Footer pada seluruh halaman.

- **Spesifikasi Ikon SVG (`36px × 36px` / `w-9 h-9 shrink-0`)**:
  - **Tanpa kotak pembungkus persegi** (emblem bebas menyatu langsung di atas latar putih/pasir).
  - Garis tepi luar gelap: `#1E2421` (`on-surface`).
  - Garis aksen dalam & dek atas kamera: `#F4F1EB` (`surface-container-low`).
  - Bodi utama topi koki, bodi bawah kamera & jendela flash: `#2C4A3E` (`primary` / Forest Green).
  - Lensa bulat berlapis cincin krem (`#F4F1EB`) dan bezel gelap (`#1E2421`) dengan **2 titik pantulan cahaya putih (`#FFFFFF`)** (besar di kiri atas, kecil di kanan bawah).
- **Spesifikasi Wordmark (`gap-2.5`, rapat tanpa spasi)**:
  - **`Snap`**: `Plus Jakarta Sans` Bold (`font-title font-bold text-primary` / `#2C4A3E`).
  - **`Chef`**: `Playfair Display` Italic SemiBold (`font-display italic font-semibold text-on-surface` / `#1E2421`).
  - Ukuran seragam: `text-[21px] leading-none tracking-[-0.015em]`.
- **Markup & SVG Referensi Resmi**:
```html
<a href="#" class="flex items-center gap-2.5 text-on-surface shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg">
  <svg class="w-9 h-9 shrink-0" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Chef hat 3-lobe silhouette -->
    <path d="M11.5 28.5C6.2 27.6 3.5 23.2 4.2 18.2C4.8 13.7 8.8 10.6 13.4 11.4C15.2 6.8 19.3 4 24 4C28.7 4 32.8 6.8 34.6 11.4C39.2 10.6 43.2 13.7 43.8 18.2C44.5 23.2 41.8 27.6 36.5 28.5H11.5Z" fill="#2C4A3E" stroke="#1E2421" stroke-width="2.5" stroke-linejoin="round" />
    <!-- Inner cream contour accent inside chef hat -->
    <path d="M11.8 26.2C8 25.4 6 22.1 6.6 18.5C7.1 15.3 10.1 13.1 13.5 13.9C14.5 14.1 15.2 13.5 15.4 12.6C16.4 8.6 19.9 6.3 24 6.3C28.1 6.3 31.6 8.6 32.6 12.6C32.8 13.5 33.5 14.1 34.5 13.9C37.9 13.1 40.9 15.3 41.4 18.5C42 22.1 40 25.4 36.2 26.2" stroke="#F4F1EB" stroke-width="1.4" stroke-linecap="round" />
    <!-- Curved chef hat lower base -->
    <path d="M11.5 34.5V37.2C11.5 40.4 17.2 42.5 24 42.5C30.8 42.5 36.5 40.4 36.5 37.2V34.5H11.5Z" fill="#2C4A3E" stroke="#1E2421" stroke-width="2.4" stroke-linejoin="round" />
    <path d="M13.6 37.2C14.4 39.2 18.6 40.4 24 40.4C29.4 40.4 33.6 39.2 34.4 37.2" stroke="#F4F1EB" stroke-width="1.3" stroke-linecap="round" />
    <!-- Shutter button -->
    <rect x="13.2" y="16" width="4.2" height="2.4" rx="1" fill="#1E2421" />
    <!-- Classic camera body -->
    <path d="M10.5 21.5C10.5 19.6 12 18.2 13.8 18.2H18.2L20 15.3C20.5 14.5 21.3 14.1 22.2 14.1H25.8C26.7 14.1 27.5 14.5 28 15.3L29.8 18.2H34.2C36 18.2 37.5 19.6 37.5 21.5V33.2C37.5 35 36 36.5 34.2 36.5H13.8C12 36.5 10.5 35 10.5 33.2V21.5Z" fill="#2C4A3E" stroke="#1E2421" stroke-width="2.4" stroke-linejoin="round" />
    <!-- Cream upper camera deck & viewfinder -->
    <path d="M11.8 23.2V21.4C11.8 20.3 12.7 19.4 13.8 19.4H18.9L20.8 16.2C21.1 15.6 21.7 15.3 22.3 15.3H25.7C26.3 15.3 26.9 15.6 27.2 16.2L29.1 19.4H34.2C35.3 19.4 36.2 20.3 36.2 21.4V23.2H11.8Z" fill="#F4F1EB" />
    <!-- Flash window -->
    <rect x="31.4" y="20.4" width="3.4" height="1.9" rx="0.8" fill="#2C4A3E" />
    <!-- Concentric layered lens -->
    <circle cx="24" cy="28" r="8.2" fill="#1E2421" />
    <circle cx="24" cy="28" r="6.7" fill="#F4F1EB" />
    <circle cx="24" cy="28" r="5.1" fill="#1E2421" />
    <circle cx="24" cy="28" r="4.1" fill="#2C4A3E" stroke="#F4F1EB" stroke-width="0.9" />
    <circle cx="24" cy="28" r="2.7" fill="#1E2421" />
    <!-- 2 white lens reflection dots -->
    <circle cx="22.4" cy="26.4" r="1.2" fill="#FFFFFF" />
    <circle cx="25.8" cy="29.7" r="0.65" fill="#FFFFFF" />
  </svg>
  <span class="inline-flex items-baseline text-[21px] leading-none tracking-[-0.015em]">
    <span class="font-title font-bold text-primary">Snap</span><span class="font-display italic font-semibold text-on-surface">Chef</span>
  </span>
</a>
```

---

## 2. Design Tokens

Konfigurasikan token berikut di Tailwind CSS agar seluruh halaman dan komponen konsisten 100%.

### 2.1 Palet Warna

| Kategori | Token | Hex | Penggunaan |
| :--- | :--- | :--- | :--- |
| **Brand (Forest Green)** | `primary` | `#2C4A3E` | CTA utama, aksen italic hero, underline nav aktif, bounding box, nomor langkah, logo |
| | `on-primary` | `#FFFFFF` | Teks & ikon di atas `primary`, pantulan lensa logo |
| | `primary-hover` | `#21382F` | State hover tombol utama |
| | `primary-container` | `#E8F0EC` | Latar pill bahan tersedia, badge persentase kecocokan, ikon dropzone |
| | `on-primary-container` | `#2C4A3E` | Teks & ikon di atas `primary-container` |
| **Surface & Sand** | `background` / `surface` | `#FAF8F5` | Latar utama halaman (*Alabaster Sand*) |
| | `on-background` / `on-surface` | `#1E2421` | Teks utama (*Deep Charcoal Green*), garis tepi luar logo, `Chef` wordmark |
| | `surface-container-lowest` | `#FFFFFF` | Kartu konten, floating pill navbar, dropdown mobile, input, footer |
| | `surface-container-low` | `#F4F1EB` | Section alternatif, chip keranjang, tombol sekunder, aksen krem logo & dropzone |
| | `surface-container` | `#EFECE5` | State hover tombol sekunder |
| | `surface-container-high` | `#E5E0D8` | Kontainer penekanan halus / `secondary-container` |
| | `on-surface-variant` | `#55615B` | Teks deskripsi, metadata, nav non-aktif (`secondary`) |
| | `outline` | `#727974` | Garis tepi kontras tinggi (opsional) |
| | `outline-variant` | `#E5E0D8` | Garis tepi standar 1px untuk kartu, navbar, divider, input |
| | `scrim` | `#1E2421` | Overlay gelap untuk teks di atas foto |
| **Status Semantik** | `warning-container` | `#FEF3C7` | Pill bahan kurang / perlu dilengkapi, badge peringkat rekomendasi |
| | `on-warning-container` | `#92400E` | Teks & ikon di atas `warning-container` |
| | `error` / `on-error` | `#BA1A1A` / `#FFFFFF` | Pesan error kritis & validasi |
| | `error-container` / `on-error-container` | `#FFDAD6` / `#93000A` | Banner/alert error lembut |
| **Kategori Bahan (Dot)** | `cat-protein` | `#C2410C` | Titik indikator kategori Protein (mis. Ayam, Telur, Tempe) |
| | `cat-sayuran` | `#2C4A3E` | Titik indikator kategori Sayuran (mis. Tomat, Kacang Panjang, Kol) |
| | `cat-bumbu-utama` | `#B91C1C` | Titik indikator kategori Bumbu Utama (mis. Bawang Merah, Cabai) |
| | `cat-aromatik` | `#D97706` | Titik indikator kategori Aromatik (mis. Serai, Kunyit, Jahe, Daun Jeruk) |
| | `cat-rempah` | `#6D4C41` | Titik indikator kategori Rempah (mis. Kemiri, Lengkuas) |

### 2.2 Tipografi

Muat Google Fonts di **semua halaman**: **Playfair Display** (`ital,wght@0,600;0,700;1,600` — wajib menyertakan *italic 600* untuk wordmark `Chef` dan aksen Hero Beranda), **Plus Jakarta Sans** (`400; 500; 600; 700`), **JetBrains Mono** (`500`), serta ikon **Material Symbols Outlined**.

| Token | Font Family | Size / Line-Height | Tracking | Weight | Penggunaan |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `display-lg` | Playfair Display | `48px / 56px` | `-0.5px` | 700 | Display desktop (hero Beranda memakai fluid `text-[32px] sm:text-[42px] lg:text-[52px] leading-[1.12]`) |
| `display-lg-mobile` | Playfair Display | `32px / 40px` | `-0.25px` | 700 | Display mobile |
| `headline-lg` | Playfair Display | `36px / 44px` | `-0.25px` | 700 | Judul section & judul halaman detail/scanner desktop |
| `headline-lg-mobile` | Playfair Display | `28px / 34px` | `-0.2px` | 700 | Judul section & halaman mobile |
| `headline-md` | Playfair Display | `24px / 32px` | `-0.1px` | 600 | Judul kartu spotlight, kartu showcase, sub-kartu detail |
| `headline-sm` | Playfair Display | `20px / 28px` | `0px` | 600 | Judul kartu resep, judul keranjang |
| `title-md` | Plus Jakarta Sans | `18px / 26px` | `0px` | 600 | Judul langkah memasak |
| `title-sm` | Plus Jakarta Sans | `16px / 24px` | `0px` | 600 | Sub-judul grup komposisi bahan |
| `body-lg` | Plus Jakarta Sans | `16px / 26px` | `0px` | 400 | Paragraf pengantar & deskripsi resep |
| `body-md` | Plus Jakarta Sans | `14px / 22px` | `0px` | 400 | Paragraf isi, instruksi memasak, input |
| `body-sm` | Plus Jakarta Sans | `13px / 20px` | `0px` | 400 | Catatan kaki, keterangan sekunder, deskripsi overlay |
| `label-lg` | Plus Jakarta Sans | `14px / 20px` | `0.1px` | 600 | Link navbar, label tombol utama/sekunder |
| `label-md` | Plus Jakarta Sans | `13px / 18px` | `0.1px` | 500 | Pill bahan, link footer, toggle mode, nomor langkah |
| `label-sm` | Plus Jakarta Sans | `12px / 16px` | `0.2px` | 600 | Eyebrow (`uppercase tracking-[0.16em]`), badge status/kecocokan |
| `mono-sm` | JetBrains Mono | `12px / 16px` | `0px` | 500 | Label confidence bounding box (`Bawang Merah • 94%`) |

**Aturan angka**: Selalu gunakan class `tabular-nums` untuk persentase kecocokan, confidence score, durasi masak, jumlah bahan, rasio cakupan (`2/3`), dan nomor urut langkah.

### 2.3 Aturan Radius & Perbedaan Tombol

- **`rounded-md` (`12px`) — Tombol Aksi Konten**: Semua tombol CTA utama dan sekunder di dalam body/kartu halaman (`Pindai Bahan Dapur`, `Mulai Scan Sekarang`, `Pilih Foto dari Perangkat`, `Perbarui Rekomendasi Resep`, `Telusuri Resep Lengkap →`, `Lihat Contoh Hasil Deteksi →`, `Scan Bahan Lain`) serta input teks dan bounding box.
- **`rounded-full` (`9999px`) — Pill, Chip, Badge & Navbar CTA**: Kontainer Floating Pill Navbar, tombol CTA di dalam Navbar (`Scan Bahan`), tombol hamburger mobile, semua chip bahan (Simulasi Isi Kulkas, Keranjang Bahan, Bahan Tersedia/Kurang), badge metrik/peringkat, dan lingkaran nomor langkah.
- **Radius Elemen Lain**:
  - `sm` (`6px`): tombol di dalam `SegmentedControl` (`Foto Asli` / `Hasil Deteksi`).
  - `lg` (`16px`) / `2xl` (`16px–24px`): kanvas foto deteksi, area dropzone dashed, dropdown menu mobile (`rounded-2xl`).
  - `xl` (`24px`): seluruh kartu utama (`RecipeCard`, `UploadCard`, `IngredientCart`, `DishHero`, `AIEngineShowcase`, `ClosingBanner`).

---

## 3. Aturan Navbar Seragam (Floating Pill Navbar), Mobile Menu & Footer

> **WAJIB 100% SERAGAM DI SEMUA HALAMAN**: Seluruh halaman SnapChef (**Beranda**, **Scanner AI**, **Hasil Deteksi**, dan **Koleksi / Detail Resep**) menggunakan **Floating Pill Navbar** (lengkap dengan Mobile Navigation dropdown) dan **Editorial Footer** yang identik.

### 3.1 Spesifikasi Floating Pill Navbar & Mobile Menu

1. **Wrapper luar**: `sticky top-0 z-40 w-full max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-5 pb-2`
2. **Kontainer Pill**: `w-full h-16 px-4 sm:px-5 rounded-full bg-surface-container-lowest border border-outline-variant shadow-[0_2px_12px_rgba(30,36,33,0.03)] flex items-center justify-between gap-2 sm:gap-4 transition-all duration-200`
   - Saat halaman digulir (`scrollY > 16`): aktifkan class tambahan `bg-surface-container-lowest/95 backdrop-blur-md shadow-[0_6px_24px_rgba(30,36,33,0.08)]`.
3. **Kiri — Brand Lockup**: Komponen `BrandLogo` (`w-9 h-9` SVG topi koki + kamera tanpa kotak + wordmark `Snap` Bold `#2C4A3E` & `Chef` Italic SemiBold `#1E2421`).
4. **Tengah — Navigasi Desktop (`hidden md:flex items-center gap-8`)**:
   - Label seragam: **`Beranda`**, **`Scanner AI`** (aktif di Scanner & Hasil Deteksi), **`Koleksi Resep`** (aktif di Daftar & Detail Resep).
   - State aktif: `font-label text-label-lg font-semibold text-on-surface border-b-2 border-primary pb-0.5` (+ `aria-current="page"`).
   - State non-aktif: `font-label text-label-lg font-medium text-on-surface-variant hover:text-on-surface transition-all duration-150 pb-0.5`.
5. **Kanan — CTA Pill & Tombol Hamburger Mobile**:
   - Wrapper kanan: `flex items-center gap-2`
   - CTA Pill **`Scan Bahan`**: `inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 min-h-[44px] py-2 rounded-full bg-primary hover:bg-primary-hover active:scale-[0.98] text-on-primary font-label text-[13px] font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap` (ikon `photo_camera` `text-[17px]`).
   - Tombol Hamburger (`md:hidden`): `inline-flex items-center justify-center w-11 h-11 rounded-full text-on-surface hover:bg-surface-container-low active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer` dengan `aria-expanded="false"`, `aria-controls="mobile-nav-menu"`, `aria-label="Buka menu navigasi"`, ikon `menu` / `close`.
6. **Dropdown Panel Mobile (`md:hidden`)**:
   - Muncul tepat di bawah pill di dalam `<header>`: `rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-[0_8px_24px_rgba(30,36,33,0.08)] p-2.5 mt-2`.
   - Berisi 3 tautan vertikal (`Beranda`, `Scanner AI`, `Koleksi Resep`), masing-masing `min-h-[44px] flex items-center px-4 py-2.5 rounded-xl font-label text-label-lg` (aktif: `bg-primary-container text-primary font-semibold`; non-aktif: `text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface`).

### 3.2 Spesifikasi Editorial Footer Seragam

- Wrapper: `border-t border-outline-variant bg-surface-container-lowest` (`mt-8` bila diperlukan pemisah).
- Konten: `max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6`.
- Kiri: `BrandLogo` **100% identik** ukurannya dengan navbar (`w-9 h-9` SVG + `SnapChef` dual-style wordmark).
- Tengah: Navigasi footer seragam (**`Beranda`**, **`Scanner AI`**, **`Koleksi Resep`**) — aktif: `font-label text-label-md text-primary font-semibold`; non-aktif: `font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change`.
- Kanan: Tagline `Pemindai bahan masakan & rekomendasi resep Nusantara berbasis AI.` (`font-body text-body-sm text-on-surface-variant`).

---

## 4. Aturan Format Label Bersih Bahasa Indonesia (Tanpa Underscore `_`)

> **LARANGAN KERAS**: Label kelas mentah dari model AI / backend berformat `snake_case` atau huruf kecil semua (mis. `bawang_merah`, `kacang_panjang`, `daun_jeruk`, `ayam`) **TIDAK BOLEH** tampil mentah di permukaan UI mana pun—termasuk bounding box pill, chip keranjang bahan, dropdown autocomplete, badge bahan resep, tooltip, maupun `aria-label`.

### 4.1 Utilitas Formatter Wajib (`formatIngredientLabel`)

Buat satu fungsi terpusat (mis. `utils/formatIngredient.ts`) yang selalu dipanggil sebelum merender nama bahan dari API/model:

1. **Kamus eksplisit** (prioritas pertama): `ayam` → `Ayam`, `bawang_merah` → `Bawang Merah`, `bawang_putih` → `Bawang Putih`, `cabai_merah` → `Cabai Merah`, `cabai_rawit` → `Cabai Rawit`, `daun_jeruk` → `Daun Jeruk`, `daun_salam` → `Daun Salam`, `kacang_panjang` → `Kacang Panjang`, `kemiri` → `Kemiri`, `kentang` → `Kentang`, `kol` → `Kol`, `kunyit` → `Kunyit`, `jahe` → `Jahe`, `lengkuas` → `Lengkuas`, `serai` → `Serai`, `telur` → `Telur`, `tempe` → `Tempe`, `tahu` → `Tahu`, `tomat` → `Tomat`, `wortel` → `Wortel`.
2. **Fallback otomatis**: `raw.replace(/[_-]+/g, ' ').trim().replace(/\b\w/g, c => c.toUpperCase())`.
3. **Format tampilan konsisten**:
   - Bounding box pill: **`Bawang Merah • 94%`**, **`Ayam • 96%`**, **`Serai • 89%`**, **`Kunyit • 84%`**.
   - Chip keranjang bahan: **`Bawang Merah`** dengan `aria-label="Hapus Bawang Merah"`.
   - Badge bahan tersedia / kurang: **`Kacang Panjang`**, **`Daun Jeruk`**.

### 4.2 Konvensi Microcopy Bahasa Indonesia

- Bebas istilah teknis mentah (`YOLO`, `JSON`, `confidence threshold`, `dataset`).
- Istilah standar: `94% Selaras Bahan`, `Cakupan Bahan Utama: 2/3`, `Bahan Tersedia`, `Bahan Kurang` / `Bahan Perlu Dilengkapi`, `Telusuri Resep Lengkap →`, `Pencocokan berbasis jenis bahan (tanpa estimasi berat/takaran)`.

---

## 5. Struktur Layout per Halaman & Audit Responsivitas

Seluruh halaman membungkus konten utama dengan `min-h-screen flex flex-col overflow-x-hidden` agar bebas *horizontal overflow* pada viewport **Desktop (`1440px`)**, **Tablet (`768px`)**, dan **Mobile (`375px`)**. Semua elemen interaktif memiliki target sentuh minimal `44px` (`min-h-[44px]`).

### 5.1 Beranda (`landingpage.html`)
1. **Floating Pill Navbar** (`Beranda` aktif).
2. **Centered Editorial Hero + Full-Width Bottom Photo**:
   - Blok teks terpusat (`max-w-3xl mx-auto px-4 sm:px-8 pt-10 sm:pt-12 pb-8 sm:pb-10 text-center gap-5`):
     - Eyebrow (`text-[11px] font-semibold uppercase tracking-[0.16em] text-on-surface-variant`): `KURASI KULINER NUSANTARA · DETEKSI BAHAN PINTAR`.
     - H1 Dual-Style fluid (`text-[32px] sm:text-[42px] lg:text-[52px] leading-[1.12] tracking-[-0.02em] text-balance`): baris 1 `font-title font-bold` (`Merawat rasa dari`) + baris 2 `font-display italic font-semibold text-primary` (`setiap bahan dapur.`).
     - Subjudul (`font-body text-[15px] leading-[1.6] text-on-surface-variant max-w-[520px]`).
     - CTA primer `rounded-md min-h-[44px]`: `Pindai Bahan Dapur ↓`.
   - **Full-Width Edge-to-Edge Hero Photo**: `src="./fotolandingpage.jpeg"`, `alt="Sajian klasik Nusantara di atas meja batu krem hangat dengan aksen serai dan daun jeruk"`, class `w-full h-[240px] sm:h-[360px] lg:h-[450px] object-cover object-center block` dengan `border-b border-outline-variant` dan gradasi atas `h-[15%] bg-gradient-to-b from-surface via-surface/40 to-transparent`.
3. **Simulasi Isi Kulkas** (`bg-surface-container-low border-b border-outline-variant`): kontainer lebar desktop `max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12`, grid `grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12` (6-col chip bahan interaktif `flex-wrap min-h-[44px]` **tanpa kelas `reveal-item`/`opacity-0`** agar tidak menghilang saat toggle, dilengkapi dropdown `+ Tambah Bahan` dari sisa 25 kelas model + 6-col kartu *Recipe Spotlight* dengan `onError` image fallback).
4. **Khazanah Rasa**: grid `grid-cols-1 md:grid-cols-3 gap-6`, kartu foto `aspect-[4/3] rounded-xl` dengan scrim gradient bawah.
5. **Arsitektur AI Showcase**: `rounded-xl bg-primary text-on-primary p-6 sm:p-12 lg:p-14`, grid `grid-cols-1 lg:grid-cols-12`.
6. **Closing CTA Banner**: `rounded-xl bg-surface-container-low border border-outline-variant`, split `grid-cols-1 lg:grid-cols-12` + tombol `rounded-md min-h-[44px]`.
7. **Editorial Footer**.

### 5.2 Scanner AI — Upload (`/scanner` — `ScannerPage.jsx`)
1. **Floating Pill Navbar** (`Scanner AI` aktif).
2. **Centered Header** (`max-w-2xl mx-auto text-center`).
3. **Main Upload Card** (`max-w-3xl w-full mx-auto`): kartu `rounded-xl p-5 sm:p-7`, dropzone `border-2 border-dashed border-primary/40 rounded-lg`, panduan `JPG, PNG, WEBP • Maks 5 MB` (validasi maksimal `5 * 1024 * 1024` bytes), menjalankan inferensi client-side ONNX (`onnxruntime-web` dengan `/models/snapchef_yolo_v3.onnx`, input `[1, 3, 640, 640]`, output `[1, 29, 8400]` + NMS), tombol primer & sekunder `rounded-md min-h-[44px]`.
4. **Editorial Footer**.

### 5.3 Hasil Deteksi & Rekomendasi Resep (`/hasil-deteksi` — `HasilDeteksiPage.jsx`)
1. **Floating Pill Navbar** (`Scanner AI` aktif).
2. **Top Workspace (`grid-cols-1 lg:grid-cols-12 gap-6 items-start`)**:
   - **Kiri (`lg:col-span-7`) — Detection Canvas Card**: toolbar atas dengan segmented toggle **`Foto Asli` vs `Hasil Deteksi`**, diikuti kanvas foto `aspect-[4/3]`.
     - Saat **`Foto Asli`** aktif: sembunyikan overlay bounding box pada kanvas DAN sembunyikan section `Rekomendasi Resep Nusantara` (ganti dengan catatan halus untuk beralih ke `Hasil Deteksi`).
     - Saat **`Hasil Deteksi`** aktif: tampilkan overlay bounding box berlabel bersih (`Nama Bahan • XX%`) dan tampilkan section `Rekomendasi Resep Nusantara` yang diurutkan otomatis dari skor keselarasan tertinggi ke terendah.
   - **Kanan (`lg:col-span-5`) — Keranjang Bahan Terdeteksi (`IngredientCartPanel`)**: header + badge jumlah, chip `flex-wrap` dengan dot kategori (`cat-*`), tag `Utama`, tombol hapus `×`, **combobox/dropdown terkurasi "Tambah Bahan Manual" yang dibatasi HANYA pada 25 kelas resmi model AI** (mencegah duplikasi bahan yang sudah ada di keranjang), catatan disclaimer, dan tombol penuh `rounded-md min-h-[44px]` (`Perbarui Rekomendasi Resep`).
3. **Rekomendasi Resep Nusantara**: grid `grid-cols-1 md:grid-cols-2 gap-6 items-stretch` dengan kartu resep `RecipeRecommendationCard`. Klik `Telusuri Resep Lengkap →` mengarahkan ke `/resep/:id` sambil membawa state daftar bahan pengguna.
4. **Editorial Footer**.

### 5.4 Koleksi Resep Nusantara (`/resep` — `KoleksiResepPage.jsx`)
1. **Floating Pill Navbar** (`Koleksi Resep` aktif — tujuan resmi link `Koleksi Resep` di Navbar dan Footer).
2. **Header Katalog**: eyebrow `KHAZANAH KULINER NUSANTARA`, H1 `Koleksi Resep Masakan Nusantara`, dan subjudul editorial bersih tanpa angka jumlah hardcoded (`"Jelajahi ragam sajian klasik Nusantara lengkap dengan daftar komposisi bahan dan panduan memasak bertahap."`).
3. **Pencarian & Filter**: kolom pencarian nama masakan/daerah/rasa, dropdown filter 25 kelas bahan, dan quick-filter chip bahan utama (`flex-wrap`).
4. **Grid Katalog Resep & Paginasi**: grid 3 kolom (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`) menampilkan **6 kartu resep per halaman** memakai `DishShowcaseCard` varian `catalog` (dengan `onError` image fallback, tanpa status perbandingan scan), dilengkapi navigasi halaman editorial (`← Sebelumnya`, nomor halaman `1, 2, 3...`, `Selanjutnya →`, reset ke halaman 1 saat filter/pencarian berubah, dan smooth scroll ke atas katalog).
5. **Editorial Footer**.

### 5.5 Detail Resep Masakan (`/resep/:id` — `DetailResepPage.jsx`)
1. **Floating Pill Navbar** (`Koleksi Resep` aktif).
2. **Dual Mode Otomatis**:
   - **Mode Katalog Standar** (dibuka dari `/resep` atau Beranda): back link `← Kembali ke Koleksi Resep`, badge daerah & cita rasa, 3 pill metrik resep standar, dan kartu `Komposisi Bahan` terbagi menjadi `Bahan Utama`, `Bumbu & Aromatik`, serta `Bahan Pelengkap`.
   - **Mode Perbandingan Hasil Scan** (dibuka dari `/hasil-deteksi` membawa state bahan pengguna): back link `← Kembali ke Hasil Deteksi` (memulihkan keranjang bahan), badge peringkat rekomendasi, 3 pill kecocokan (`% Selaras Bahan`, durasi, `Cakupan Bahan Utama`), dan kartu `Komposisi Bahan` terbagi menjadi `Bahan Tersedia` (hijau `primary-container`) dan `Bahan Perlu Dilengkapi` (kuning `warning-container`).
3. **Dish Hero Card (`grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden`)** + **Two-Column Content (`lg:col-span-4` Komposisi Bahan / `lg:col-span-8` Langkah Memasak `<ol>` & CTA `Scan Bahan Lain`)**.
4. **Editorial Footer**.

---

## 6. Daftar Komponen Reusable untuk Tahap Frontend

### 6.1 Identitas, Layout & Navigasi
1. **`BrandLogo`** — Ikon SVG topi koki + kamera `36px × 36px` tanpa kotak persegi + wordmark `Snap` (`Plus Jakarta Sans` Bold `#2C4A3E`) & `Chef` (`Playfair Display` Italic SemiBold `#1E2421`), identik di Navbar & Footer.
2. **`AppShell`** — Pembungkus halaman (`min-h-screen flex flex-col overflow-x-hidden bg-surface text-on-surface`) dengan `FloatingNavbar`, `<main>`, dan `EditorialFooter`.
3. **`FloatingNavbar`** — Pill navbar sticky dengan transisi scroll, `BrandLogo`, link desktop dengan underline aktif, CTA pill `Scan Bahan`, tombol hamburger `md:hidden`, dan panel dropdown mobile `rounded-2xl`.
4. **`EditorialFooter`** — Footer seragam dengan `BrandLogo`, navigasi (`Beranda`, `Scanner AI`, `Koleksi Resep`), dan tagline Nusantara.
5. **`SectionHeader`** — Header section dengan `eyebrow`, `title` (`Playfair Display`), `description`, dan `align` (`left` | `center`).

### 6.2 Primitif UI & Tombol
6. **`Button`** — Varian: `primary` (`rounded-md`), `secondary` (`rounded-md`), `pill` (`rounded-full` khusus CTA navbar), dan `ghost`; `min-h-[44px]`, `active:scale-[0.98]`, state `loading` & `disabled`.
7. **`Badge` / `StatusPill`** — Selalu `rounded-full` (`primary`, `warning`, `neutral`, `solid`) dengan `tabular-nums`.
8. **`SegmentedControl`** — Toggle tab mini (`rounded-md` luar, `rounded-sm` dalam) untuk `Foto Asli` vs `Hasil Deteksi`.

### 6.3 Domain Deteksi & Bahan
9. **`UploadDropzone`** — Drag-and-drop & file picker foto (JPG/PNG/WEBP, Maks 5 MB, preview, inferensi ONNX client-side, loading/error).
10. **`DetectionCanvas`** — Kanvas `aspect-[4/3]` + `SegmentedControl` + `BoundingBoxOverlay` berlabel bersih (`Nama Bahan • XX%`).
11. **`IngredientChip`** — Selalu `rounded-full`, mendukung mode `toggle`, `cart` (dot `cat-*` + tag `Utama` + tombol hapus), dan `status` (`available`/`missing`).
12. **`IngredientCartPanel`** — Panel kanan hasil deteksi: header + counter, daftar `IngredientChip`, `IngredientAutocompleteInput`, disclaimer, dan tombol `Perbarui Rekomendasi Resep`.

### 6.4 Domain Resep
13. **`RecipeSpotlightCard`** — Kartu spotlight dinamis di Beranda.
14. **`DishShowcaseCard`** — Kartu foto `aspect-[4/3]` ber-scrim gelap untuk *Khazanah Rasa*.
15. **`RecipeRecommendationCard`** — Kartu rekomendasi 2-kolom (`card-action`) dengan `Cakupan Bahan Utama`, `Bahan Tersedia`, `Bahan Kurang`, dan tombol `Telusuri Resep Lengkap →`.
16. **`DishHeroCard`** — Kartu hero detail resep split 5/7.
17. **`CookingStepList`** — Daftar `<ol>` langkah memasak bernomor lingkaran hijau (`rounded-full`) + CTA `Scan Bahan Lain`.

---

## 7. Motion & Scroll Standards

Seluruh animasi SnapChef bersifat ringan, tenang, editorial, dan menghormati preferensi aksesibilitas pengguna.

### 7.1 Smooth Scroll & Floating Navbar Scroll Transition
- Aktifkan `html { scroll-behavior: smooth; }`.
- Floating Pill Navbar menggunakan `transition-all duration-200`. Saat `window.scrollY > 16`, tambahkan latar translusen halus dan elevasi lembut (`bg-surface-container-lowest/95 backdrop-blur-md shadow-[0_6px_24px_rgba(30,36,33,0.08)]`) agar pill tetap terbaca saat melayang di atas konten.

### 7.2 Hero Entrance (`fade-in-up`)
- Elemen hero (eyebrow, H1, subheadline, dan CTA) masuk lembut dengan animasi `fade-in-up` (`translateY(12px) → 0`, `opacity: 0 → 1`) berdurasi **`220ms cubic-bezier(0.2, 0, 0, 1)`** dengan jeda bertahap ringan (`0ms`, `60ms`, `120ms`, `180ms`).

### 7.3 Scroll Reveal (`IntersectionObserver` Staggered)
- Elemen berulang—seperti **chip bahan di Simulasi Isi Kulkas**, **kartu *Khazanah Rasa***, **kartu rekomendasi resep**, dan **langkah memasak**—memakai `.reveal-item` yang diamati oleh `IntersectionObserver` (`threshold: 0.12`, `rootMargin: '0px 0px -32px 0px'`).
- Setiap item dalam satu grup mendapatkan *staggered delay* **`50ms` per indeks** (`transition-delay: calc(var(--stagger-index, 0) * 50ms)`) dengan durasi `220ms cubic-bezier(0.2, 0, 0, 1)` lalu di-unobserve setelah muncul (sekali jalan, tidak mengulang-ulang).

### 7.4 Micro-Interactions & Reduced Motion
- **Kartu foto**: `group-hover:scale-[1.02]` dengan `duration-[220ms] ease-surface-enter`.
- **Tombol & chip**: `active:scale-[0.98]` dengan `duration-150 ease-out`.
- **Fokus keyboard**: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`.
- **Wajib `@media (prefers-reduced-motion: reduce)`**:
```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .reveal-item {
    opacity: 1 !important;
    transform: none !important;
  }
}
```

---

## 8. Checklist Verifikasi Sebelum Selesai

Sebelum menganggap implementasi halaman/komponen frontend selesai, pastikan:
- [ ] Logo di Navbar dan Footer memakai `BrandLogo` SVG topi koki + kamera `36px × 36px` tanpa kotak persegi + wordmark `Snap` (`Plus Jakarta Sans` Bold `#2C4A3E`) & `Chef` (`Playfair Display` Italic SemiBold `#1E2421`).
- [ ] Semua halaman memakai **Floating Pill Navbar** (lengkap dengan hamburger + dropdown mobile `md:hidden`, underline aktif desktop, transisi scroll, dan CTA pill `Scan Bahan`) serta **Editorial Footer** seragam.
- [ ] Foto Hero Beranda memakai `./fotolandingpage.jpeg` edge-to-edge full-width dengan gradasi atas halus.
- [ ] Perbedaan radius tombol terjaga: `rounded-md` untuk tombol aksi konten vs `rounded-full` untuk pill, chip, badge, dan CTA navbar.
- [ ] Motion & Scroll Standards aktif (`fade-in-up` hero, `IntersectionObserver` staggered `50ms`, hover/active micro-interactions, dan `@media (prefers-reduced-motion: reduce)`).
- [ ] Bebas *horizontal overflow* (`overflow-x-hidden`) di `1440px`, `768px`, dan `375px`, serta target sentuh minimal `44px`.
- [ ] Tidak ada satu pun karakter underscore `_` pada nama bahan di seluruh UI, dan semua metrik angka memakai `tabular-nums`.
