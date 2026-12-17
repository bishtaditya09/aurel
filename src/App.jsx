import { Suspense, lazy, useEffect, useRef } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, m, useReducedMotion } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { EDITORIAL_EASE } from './components/MotionPrimitives';
import HomePage from './pages/HomePage';

const loadMotionFeatures = () =>
  new Promise((resolve) => {
    const load = () => import('./motionFeatures').then((mod) => resolve(mod.default));
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      window.requestIdleCallback(load, { timeout: 300 });
    } else {
      window.setTimeout(load, 150);
    }
  });

const StudioPage = lazy(() => import('./pages/StudioPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteFallback() {
  return <div className="min-h-[70vh] bg-[#F4F0E8]" aria-hidden="true" />;
}

function AnimatedRoutes() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const isFirstMountRef = useRef(true);

  useEffect(() => {
    isFirstMountRef.current = false;
  }, [location.pathname]);

  const skipInitialEnter = prefersReducedMotion || isFirstMountRef.current;

  return (
    <AnimatePresence mode="wait">
      <m.div
        key={location.pathname}
        initial={skipInitialEnter ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
      >
        <Suspense fallback={<RouteFallback />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/studio" element={<StudioPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </m.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-[#F4F0E8] text-[#282820]">
          <Navbar />
          <div className="flex-1">
            <AnimatedRoutes />
          </div>
          <Footer />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
