import React, {useEffect, useState} from 'react';
import {BrowserRouter, Route, Routes, useLocation} from 'react-router-dom';
import {BackToTop} from './components/BackToTop';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {PageTransition} from './components/MotionPrimitives';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {GalleryPage} from './pages/GalleryPage';
import {HomePage} from './pages/HomePage';
import {ServicesPage} from './pages/ServicesPage';

function ScrollManager() {
  const {pathname, hash} = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({top: 0, behavior: 'auto'});
      return;
    }

    const targetId = hash.slice(1);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

    const scrollToTarget = () => {
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({behavior, block: 'start'});
        return true;
      }
      return false;
    };

    const rafId = window.requestAnimationFrame(() => {
      if (!scrollToTarget()) {
        window.setTimeout(scrollToTarget, 120);
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [pathname, hash]);

  return null;
}

interface AppRoutesProps {
  mapsQuotaExceeded: boolean;
}

const AppRoutes: React.FC<AppRoutesProps> = ({mapsQuotaExceeded}) => {
  const location = useLocation();

  return (
    <PageTransition key={location.pathname}>
      <Routes location={location}>
        <Route
          path="/"
          element={<HomePage mapsQuotaExceeded={mapsQuotaExceeded} />}
        />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route
          path="/contact"
          element={<ContactPage mapsQuotaExceeded={mapsQuotaExceeded} />}
        />
        <Route
          path="*"
          element={<HomePage mapsQuotaExceeded={mapsQuotaExceeded} />}
        />
      </Routes>
    </PageTransition>
  );
};

export default function App() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="min-h-screen flex flex-col bg-white text-[#333333] overflow-x-hidden">
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Header />

        <main className="flex-1">
          <AppRoutes mapsQuotaExceeded={mapsQuotaExceeded} />
        </main>

        <Footer />
        <BackToTop />
        <FloatingWhatsApp />
      </div>
    </BrowserRouter>
  );
}
