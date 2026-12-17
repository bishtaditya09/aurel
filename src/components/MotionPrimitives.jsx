import { useEffect, useRef, useState } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

// Shared IntersectionObserver avoids per-component scroll listeners and forced synchronous reflows
const observerCallbacks = new Map();
let sharedObserver = null;

function getSharedObserver() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const cb = observerCallbacks.get(entry.target);
          if (!cb) return;
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            cb();
            observerCallbacks.delete(entry.target);
            sharedObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -2% 0px' }
    );
  }
  return sharedObserver;
}

function useReliableReveal(ref) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || revealed) return undefined;

    const observer = getSharedObserver();
    if (!observer) {
      setRevealed(true);
      return undefined;
    }

    observerCallbacks.set(node, () => setRevealed(true));
    observer.observe(node);

    return () => {
      observerCallbacks.delete(node);
      observer.unobserve(node);
    };
  }, [ref, revealed]);

  return revealed;
}

export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  duration = 0.75,
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const revealed = useReliableReveal(ref);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </m.div>
  );
}

export function HairlineRule({ className = '', delay = 0 }) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const revealed = useReliableReveal(ref);

  if (prefersReducedMotion) {
    return <div className={`h-px w-full bg-[#282820]/15 ${className}`} />;
  }

  return (
    <m.div
      ref={ref}
      className={`h-px w-full origin-left bg-[#282820]/15 ${className}`}
      initial={{ scaleX: 0 }}
      animate={revealed ? { scaleX: 1 } : { scaleX: 0 }}
      transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
    />
  );
}

export function MaskedImage({
  src,
  srcSet,
  sizes = '(max-width: 768px) 100vw, 50vw',
  alt,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/5]',
  priority = false,
  hoverZoom = false,
  delay = 0,
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const revealed = useReliableReveal(ref);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-[#D5C8B6]/35 ${aspectClass} ${className}`}>
      <m.img
        src={src}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        initial={prefersReducedMotion ? false : { scale: 1.05, opacity: 0.92 }}
        animate={
          prefersReducedMotion
            ? undefined
            : revealed
              ? { scale: 1, opacity: 1 }
              : { scale: 1.05, opacity: 0.92 }
        }
        transition={{ duration: 0.95, delay, ease: EDITORIAL_EASE }}
        className={`h-full w-full object-cover ${
          hoverZoom
            ? 'transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]'
            : ''
        } ${imgClassName}`}
      />
    </div>
  );
}

function ParallaxImageMotion({ containerRef, src, srcSet, alt }) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <m.div style={{ y }} className="pointer-events-none absolute inset-x-0 -inset-y-14">
      <img
        src={src}
        srcSet={srcSet}
        sizes={srcSet ? '100vw' : undefined}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </m.div>
  );
}

export function ParallaxBackdrop({ src, srcSet, alt, children, className = '' }) {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const nearViewport = useReliableReveal(containerRef);

  return (
    <section ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {!prefersReducedMotion && nearViewport ? (
        <ParallaxImageMotion
          containerRef={containerRef}
          src={src}
          srcSet={srcSet}
          alt={alt}
        />
      ) : (
        <div className="pointer-events-none absolute inset-x-0 -inset-y-14">
          <img
            src={src}
            srcSet={srcSet}
            sizes={srcSet ? '100vw' : undefined}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      )}
      {children}
    </section>
  );
}
