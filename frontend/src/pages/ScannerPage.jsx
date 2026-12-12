import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '../components/AppShell';
import { detectIngredientsFromImage } from '../utils/onnxDetector';
import { DEFAULT_SCAN_PHOTO } from '../utils/recipes';
import { useScrollReveal } from '../hooks/useScrollReveal';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_JPEG_EXT = /\.jpe?g$/i;

function isSupportedJpegFile(file) {
  if (!file) return false;
  const mime = (file.type || '').toLowerCase();
  if (mime) {
    return mime === 'image/jpeg';
  }
  return Boolean(file.name && ALLOWED_JPEG_EXT.test(file.name));
}

export default function ScannerPage() {
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useScrollReveal([]);

  const runDetectionAndNavigate = async (source, previewUrl, fileName, originalFile = null) => {
    setIsScanning(true);
    setErrorMessage('');
    setScanStatus('Memuat model AI & mendeteksi bahan masakan di browser...');

    try {
      const { detections, uniqueIngredients, imageDimensions } =
        await detectIngredientsFromImage(source, { fileName });

      navigate('/hasil-deteksi', {
        state: {
          imageFile: originalFile,
          photoUrl: previewUrl,
          detections,
          initialIngredients: uniqueIngredients,
          imageDimensions,
          inferenceSource: 'onnx',
        },
      });
    } catch (err) {
      if (typeof previewUrl === 'string' && previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
      setErrorMessage(
        err?.message ||
          'Terjadi kendala saat menjalankan pemindaian AI di browser. Silakan coba lagi.'
      );
      setIsScanning(false);
      setScanStatus('');
    }
  };

  const handleFile = (file) => {
    if (!file || isScanning) return;
    if (!isSupportedJpegFile(file)) {
      setErrorMessage(
        'Format file tidak didukung. Harap unggah foto berformat JPG atau JPEG.'
      );
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrorMessage(
        'Ukuran foto melebihi batas maksimal 5 MB. Pilih foto dengan ukuran maksimal 5 MB.'
      );
      return;
    }

    const normalizedBlob =
      (file.type || '').toLowerCase() === 'image/jpeg'
        ? file
        : new Blob([file], { type: 'image/jpeg' });

    const previewUrl = URL.createObjectURL(normalizedBlob);
    runDetectionAndNavigate(normalizedBlob, previewUrl, file.name, file);
  };

  const handleSampleScan = () => {
    if (isScanning) return;
    runDetectionAndNavigate(DEFAULT_SCAN_PHOTO, DEFAULT_SCAN_PHOTO, 'fotolandingpage.jpeg');
  };

  return (
    <AppShell mainClassName="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-10 lg:py-12 flex flex-col gap-8">
      {/* Centered Header */}
      <section className="max-w-2xl mx-auto text-center flex flex-col items-center gap-2.5">
        <h1
          className="animate-hero font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance"
          style={{ '--hero-delay': '0ms' }}
        >
          Studio Pemindai &amp; Deteksi Bahan
        </h1>
        <p
          className="animate-hero font-body text-body-lg text-on-surface-variant text-pretty"
          style={{ '--hero-delay': '70ms' }}
        >
          Unggah foto bahan masakan mentah untuk mendeteksi 25 jenis bahan dan bumbu Nusantara secara langsung di perangkat Anda.
        </p>
      </section>

      {/* Main Upload Card */}
      <section
        id="upload-area"
        aria-label="Area unggah foto bahan"
        className="reveal-item max-w-3xl w-full mx-auto"
        style={{ '--stagger-index': 1 }}
      >
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-7">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              if (!isScanning) setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              handleFile(e.dataTransfer.files?.[0]);
            }}
            className={`border-2 border-dashed rounded-lg px-5 sm:px-6 py-10 sm:py-12 flex flex-col items-center text-center gap-5 transition-colors duration-state-change ${
              isDragging
                ? 'border-primary bg-primary-container/30'
                : 'border-primary/40 bg-surface-container-low/40'
            }`}
          >
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-container text-primary">
              <span
                className={`material-symbols-outlined text-headline-md ${
                  isScanning ? 'animate-spin' : ''
                }`}
                aria-hidden="true"
              >
                {isScanning ? 'progress_activity' : 'add_a_photo'}
              </span>
            </span>

            <div className="flex flex-col items-center gap-1.5">
              <h2 className="font-headline text-headline-md text-on-surface">
                {isScanning ? 'Memindai Bahan Dapur...' : 'Unggah Foto Bahan Masakan'}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
                {isScanning
                  ? scanStatus
                  : 'Seret & lepas foto di sini atau klik untuk memilih file (Format didukung: JPG, JPEG • Maks 5 MB)'}
              </p>
            </div>

            {errorMessage && (
              <p
                role="alert"
                className="px-4 py-2.5 rounded-md bg-error-container text-on-error-container font-body text-body-sm"
              >
                {errorMessage}
              </p>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,.jpg,.jpeg"
              className="sr-only"
              disabled={isScanning}
              onChange={(e) => {
                handleFile(e.target.files?.[0]);
                e.target.value = '';
              }}
            />

            <div className="flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                disabled={isScanning}
                onClick={() => fileInputRef.current?.click()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 min-h-[44px] py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-state-change ease-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  upload_file
                </span>
                <span>{isScanning ? 'Sedang Memindai...' : 'Pilih Foto dari Perangkat'}</span>
              </button>

              <button
                type="button"
                disabled={isScanning}
                onClick={handleSampleScan}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] py-2.5 px-4 rounded-md bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant font-label text-label-lg active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-state-change ease-state-change cursor-pointer"
              >
                Pindai Foto Contoh →
              </button>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
