import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/studioData';
import { EDITORIAL_EASE, EditorialReveal } from './MotionPrimitives';

export default function ServicesSection({ showHeaderLink = true }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeService = SERVICES[activeIndex];

  return (
    <section className="bg-[#D5C8B6]/30 py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <EditorialReveal>
              <p className="text-[0.6875rem] tracking-[0.22em] text-[#282820]/75 uppercase">
                Disciplines
              </p>
              <h2 className="font-editorial mt-3 text-4xl font-light tracking-tight text-[#282820] md:text-5xl">
                Crafted for residential and commercial stillness.
              </h2>
              {showHeaderLink && (
                <Link
                  to="/services"
                  className="group mt-6 inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#282820] uppercase transition-colors hover:text-[#A38D73]"
                >
                  <span>Explore All Services</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              )}
            </EditorialReveal>

            <div className="relative mt-10 hidden overflow-hidden bg-[#D5C8B6]/40 lg:block lg:aspect-[4/5]">
              <AnimatePresence mode="wait">
                <m.img
                  key={activeService.id}
                  src={activeService.image}
                  srcSet={activeService.imageSrcSet}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  alt={activeService.imageAlt}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-8">
            <div className="border-t border-[#282820]/15">
              {SERVICES.map((service, index) => {
                const isOpen = activeIndex === index;
                return (
                  <div key={service.id} className="border-b border-[#282820]/15">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-expanded={isOpen}
                      aria-controls={`service-panel-${service.id}`}
                      className="flex w-full items-start justify-between gap-6 py-8 text-left transition-colors"
                    >
                      <div className="flex items-baseline gap-5 md:gap-8">
                        <span className="text-xs tracking-[0.2em] text-[#282820]/75">
                          {service.number}
                        </span>
                        <div>
                          <h3 className="font-editorial text-3xl font-normal text-[#282820] md:text-[2.35rem]">
                            {service.title}
                          </h3>
                          <p className="mt-2 text-sm text-[#282820]/75 md:text-base">
                            {service.summary}
                          </p>
                        </div>
                      </div>
                      <span
                        className="mt-2 flex h-8 w-8 shrink-0 items-center justify-center border border-[#282820]/20 text-[#282820] transition-colors hover:border-[#282820]"
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <m.div
                          id={`service-panel-${service.id}`}
                          initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pb-9 pl-9 md:pl-14">
                            <p className="max-w-xl text-sm leading-relaxed text-[#282820]/80 md:text-[0.95rem]">
                              {service.description}
                            </p>

                            <ul className="mt-6 space-y-2 border-l border-[#A38D73]/50 pl-4">
                              {service.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="text-xs tracking-[0.06em] text-[#282820]/75 uppercase"
                                >
                                  {item}
                                </li>
                              ))}
                            </ul>

                            <div className="mt-7 overflow-hidden bg-[#D5C8B6]/40 aspect-[16/10] lg:hidden">
                              <img
                                src={service.image}
                                srcSet={service.imageSrcSet}
                                sizes="100vw"
                                alt={service.imageAlt}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover"
                              />
                            </div>
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
