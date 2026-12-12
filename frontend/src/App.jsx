import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import BerandaPage from './pages/BerandaPage';
import ScannerPage from './pages/ScannerPage';
import HasilDeteksiPage from './pages/HasilDeteksiPage';
import KoleksiResepPage from './pages/KoleksiResepPage';
import DetailResepPage from './pages/DetailResepPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<BerandaPage />} />
        <Route path="/scanner" element={<ScannerPage />} />
        <Route path="/hasil-deteksi" element={<HasilDeteksiPage />} />
        <Route path="/resep" element={<KoleksiResepPage />} />
        <Route path="/resep/:id" element={<DetailResepPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
