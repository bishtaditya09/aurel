import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { EDITORIAL_EASE } from './MotionPrimitives';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Studio', to: '/studio' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const restoreFocusOnCloseRef = useRef(false);

  const isHeroRoute = pathname === '/';
  const isTransparent = isHeroRoute && !scrolled && !mobileOpen;

  const closeMobileMenu = useCallback((shouldRestoreFocus = true) => {
    restoreFocusOnCloseRef.current = shouldRestoreFocus;
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      restoreFocusOnCloseRef.current = false;
      setMobileOpen(false);
    }
    // Close mobile menu on route transitions without stealing focus from the new view
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      if (restoreFocusOnCloseRef.current) {
        restoreFocusOnCloseRef.current = false;
        window.requestAnimationFrame(() => {
          menuButtonRef.current?.focus();
        });
      }
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMobileMenu(true);
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen, closeMobileMenu]);

  const handleConsultationClick = (e) => {
    e.preventDefault();
    closeMobileMenu(false);
    if (pathname === '/') {
      const target = document.getElementById('contact');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/contact');
  };

  return (
    <>
      <header
        aria-hidden={mobileOpen ? true : undefined}
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          isTransparent
            ? 'bg-gradient-to-b from-[#282820]/35 to-transparent text-white'
            : 'border-b border-[#282820]/10 bg-[#F4F0E8]/95 text-[#282820] backdrop-blur-[2px]'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-16">
          <Link
            to="/"
            aria-label="AUREL Home"
            tabIndex={mobileOpen ? -1 : undefined}
            className="font-editorial text-[1.45rem] font-normal tracking-[0.28em] uppercase transition-opacity duration-300 hover:opacity-75"
          >
            AUREL
          </Link>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 xl:gap-10 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[0.8125rem] tracking-[0.14em] uppercase transition-colors duration-300 ${
                    isTransparent
                      ? isActive
                        ? 'text-white'
                        : 'text-white/75 hover:text-white'
                      : isActive
                        ? 'text-[#282820]'
                        : 'text-[#282820]/65 hover:text-[#282820]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className={`absolute inset-x-0 -bottom-0.5 h-px ${
                          isTransparent ? 'bg-white' : 'bg-[#282820]'
                        }`}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center lg:flex">
            <a
              href="/contact"
              onClick={handleConsultationClick}
              className={`group inline-flex items-center gap-2 border px-5 py-2.5 text-[0.75rem] tracking-[0.16em] uppercase transition-all duration-300 ${
                isTransparent
                  ? 'border-white/45 text-white hover:border-white hover:bg-white hover:text-[#282820]'
                  : 'border-[#282820]/30 text-[#282820] hover:border-[#282820] hover:bg-[#282820] hover:text-[#F4F0E8]'
              }`}
            >
              <span>Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label="Open navigation menu"
            tabIndex={mobileOpen ? -1 : undefined}
            className="inline-flex h-10 w-10 items-center justify-center lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <m.div
            ref={dialogRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#282820] px-6 pb-12 text-[#F4F0E8] md:px-12 lg:hidden"
          >
            <div className="flex h-20 items-center justify-between">
              <Link
                to="/"
                onClick={() => closeMobileMenu(false)}
                aria-label="AUREL Home"
                className="font-editorial text-[1.45rem] font-normal tracking-[0.28em] text-[#F4F0E8] uppercase"
              >
                AUREL
              </Link>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => closeMobileMenu(true)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center text-[#F4F0E8] transition-opacity hover:opacity-75"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile Primary Navigation" className="flex flex-col gap-5">
              {NAV_ITEMS.map((item, idx) => (
                <m.div
                  key={item.to}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: prefersReducedMotion ? 0 : 0.08 + idx * 0.055,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => closeMobileMenu(false)}
                    className={({ isActive }) =>
                      `font-editorial block py-1 text-4xl font-light tracking-wide transition-colors ${
                        isActive ? 'text-[#D5C8B6]' : 'text-[#F4F0E8] hover:text-[#D5C8B6]'
                      }`
                    }
                  >
                    <span className="mr-4 font-sans text-xs tracking-[0.2em] text-[#A38D73]">
                      0{idx + 1}
                    </span>
                    {item.label}
                  </NavLink>
                </m.div>
              ))}
            </nav>

            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35, ease: EDITORIAL_EASE }}
              className="border-t border-[#F4F0E8]/15 pt-8"
            >
              <p className="text-xs tracking-[0.18em] text-[#A38D73] uppercase">
                Spaces with intention
              </p>
              <a
                href="/contact"
                onClick={handleConsultationClick}
                className="mt-5 inline-flex w-full items-center justify-between border border-[#F4F0E8]/35 px-6 py-4 text-xs tracking-[0.18em] text-[#F4F0E8] uppercase transition-colors hover:bg-[#F4F0E8] hover:text-[#282820]"
              >
                <span>Request a Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
