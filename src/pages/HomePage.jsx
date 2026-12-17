import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { STUDIO_MEDIA } from '../data/studioData';
import {
  EditorialReveal,
  HairlineRule,
  MaskedImage,
  ParallaxBackdrop,
} from '../components/MotionPrimitives';
import ProjectsGallery from '../components/ProjectsGallery';

const ServicesSection = lazy(() => import('../components/ServicesSection'));
const ProcessSection = lazy(() => import('../components/ProcessSection'));
const ConsultationForm = lazy(() => import('../components/ConsultationForm'));

export default function HomePage() {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main>
      {/* B. Hero Section — CSS-composited entrance for instant first paint & LCP */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#282820] text-white">
        <div className="hero-image-settle absolute inset-0">
          <img
            src={STUDIO_MEDIA.hero.src}
            srcSet={STUDIO_MEDIA.hero.srcSet}
            sizes="100vw"
            alt={STUDIO_MEDIA.hero.alt}
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#282820]/75 via-[#282820]/30 to-[#282820]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#282820]/60 via-[#282820]/20 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-32 pb-16 md:px-12 md:pb-24 lg:px-16">
          <div className="hero-text-settle max-w-3xl">
            <p className="text-[0.6875rem] tracking-[0.26em] text-white/80 uppercase">
              AUREL &mdash; Architecture &amp; Interior Direction
            </p>

            <h1 className="font-editorial mt-5 text-[2.85rem] leading-[1.04] font-light tracking-[-0.015em] text-white sm:text-6xl lg:text-[5.25rem]">
              Spaces that feel like you.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed font-light text-white/85 md:text-lg">
              Thoughtfully designed interiors, shaped by the way we live, feel and belong.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-3 border border-white bg-white px-7 py-3.5 text-xs tracking-[0.18em] text-[#282820] uppercase transition-all duration-300 hover:bg-transparent hover:text-white"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <Link
                to="/studio"
                className="group inline-flex items-center gap-2 border-b border-white/45 py-2 text-xs tracking-[0.18em] text-white/90 uppercase transition-colors duration-300 hover:border-white hover:text-white"
              >
                <span>Discover Our Studio</span>
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToProjects}
            aria-label="Scroll to selected projects"
            className="absolute right-6 bottom-10 hidden items-center gap-3 text-[0.6875rem] tracking-[0.22em] text-white/75 uppercase transition-colors hover:text-white md:right-12 md:flex lg:right-16"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* C. Studio Introduction */}
      <section className="bg-[#F4F0E8] py-24 md:py-36">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <MaskedImage
                src={STUDIO_MEDIA.studioIntro.src}
                srcSet={STUDIO_MEDIA.studioIntro.srcSet}
                sizes="(max-width: 1024px) 100vw, 42vw"
                alt={STUDIO_MEDIA.studioIntro.alt}
                aspectClass="aspect-[3/4]"
              />
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <EditorialReveal>
                <p className="text-[0.6875rem] tracking-[0.22em] text-[#282820]/75 uppercase">
                  The Studio
                </p>
                <h2 className="font-editorial mt-4 text-4xl leading-[1.08] font-light tracking-tight text-[#282820] md:text-5xl lg:text-[3.5rem]">
                  Design beyond the visible.
                </h2>
              </EditorialReveal>

              <HairlineRule className="my-8" delay={0.1} />

              <EditorialReveal delay={0.14} className="space-y-5 text-base leading-relaxed text-[#282820]/80">
                <p>
                  At AUREL, architecture and interior design begin long before an object enters a
                  room. We study how natural light grazes limewash plaster, how honed stone grounds
                  a threshold, and how quiet proportions allow daily life to unfold effortlessly.
                </p>
                <p>
                  Working across residential sanctuaries and considered commercial spaces, our
                  approach favours tactile honesty—warm European oak, travertine, unbleached linen,
                  and calm negative space that grows richer with time.
                </p>
              </EditorialReveal>

              <EditorialReveal delay={0.22}>
                <Link
                  to="/studio"
                  className="group mt-9 inline-flex items-center gap-3 border-b border-[#282820]/30 pb-1.5 text-xs tracking-[0.18em] text-[#282820] uppercase transition-colors duration-300 hover:border-[#A38D73] hover:text-[#A38D73]"
                >
                  <span>Explore Our Studio Philosophy</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* D. Selected Projects */}
      <section id="projects" className="scroll-mt-20 border-t border-[#282820]/10 bg-[#F4F0E8] py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
          <div className="mb-16 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
            <EditorialReveal>
              <p className="text-[0.6875rem] tracking-[0.22em] text-[#282820]/75 uppercase">
                Selected Works
              </p>
              <h2 className="font-editorial mt-3 text-4xl font-light tracking-tight text-[#282820] md:text-5xl">
                Concept studies in light, form and silence.
              </h2>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#282820] uppercase transition-colors hover:text-[#A38D73]"
              >
                <span>View Portfolio Index</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </EditorialReveal>
          </div>

          <ProjectsGallery />
        </div>
      </section>

      {/* E. Services */}
      <Suspense fallback={<div className="min-h-[680px] bg-[#D5C8B6]/30" aria-hidden="true" />}>
        <ServicesSection />
      </Suspense>

      {/* F. Design Process */}
      <Suspense fallback={<div className="min-h-[380px] bg-[#F4F0E8]" aria-hidden="true" />}>
        <ProcessSection />
      </Suspense>

      {/* G. Design Philosophy */}
      <ParallaxBackdrop
        src={STUDIO_MEDIA.philosophy.src}
        srcSet={STUDIO_MEDIA.philosophy.srcSet}
        alt={STUDIO_MEDIA.philosophy.alt}
        className="flex min-h-[72vh] items-center bg-[#282820] py-28 text-white md:min-h-[82vh]"
      >
        <div aria-hidden="true" className="absolute inset-0 bg-[#282820]/55" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
          <EditorialReveal className="mx-auto max-w-4xl text-center">
            <p className="text-[0.6875rem] tracking-[0.24em] text-[#D5C8B6] uppercase">
              Design Philosophy
            </p>
            <blockquote className="font-editorial mt-6 text-3xl leading-[1.2] font-light text-white sm:text-5xl lg:text-[3.6rem]">
              &ldquo;Good design is not about adding more. It is about finding what belongs.&rdquo;
            </blockquote>
          </EditorialReveal>
        </div>
      </ParallaxBackdrop>

      {/* H. Contact Section */}
      <section id="contact" className="scroll-mt-20 bg-[#F4F0E8] py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <EditorialReveal>
                <p className="text-[0.6875rem] tracking-[0.22em] text-[#282820]/75 uppercase">
                  Private Consultation
                </p>
                <h2 className="font-editorial mt-3 text-4xl leading-[1.1] font-light tracking-tight text-[#282820] md:text-5xl">
                  Let&apos;s create something meaningful.
                </h2>
                <p className="mt-6 text-base leading-relaxed text-[#282820]/75">
                  Whether shaping a private residence, boutique commercial environment, or bespoke
                  styling direction, every project begins with an unhurried conversation around
                  architecture, light, and intention.
                </p>

                <div className="mt-10 border-t border-[#282820]/15 pt-8">
                  <p className="text-[0.6875rem] tracking-[0.18em] text-[#282820]/75 uppercase">
                    Included in Initial Dialogue
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#282820]/75">
                    <li>Spatial brief &amp; architectural alignment</li>
                    <li>Material direction &amp; preliminary scope</li>
                    <li>Timeline &amp; phased project framework</li>
                  </ul>
                </div>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-7">
              <EditorialReveal delay={0.1}>
                <Suspense fallback={<div className="min-h-[460px]" aria-hidden="true" />}>
                  <ConsultationForm />
                </Suspense>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
