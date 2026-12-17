import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/studioData';
import { EditorialReveal, HairlineRule, MaskedImage } from '../components/MotionPrimitives';
import ProcessSection from '../components/ProcessSection';

export default function ServicesPage() {
  return (
    <main className="bg-[#F4F0E8] pt-32">
      <section className="mx-auto max-w-[1440px] px-6 pb-20 md:px-12 md:pb-24 lg:px-16">
        <EditorialReveal className="max-w-3xl">
          <p className="text-[0.6875rem] tracking-[0.22em] text-[#282820]/75 uppercase">
            Services &amp; Disciplines
          </p>
          <h1 className="font-editorial mt-4 text-4xl font-light tracking-tight text-[#282820] sm:text-6xl">
            From spatial architecture to the final tactile layer.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#282820]/75 md:text-lg">
            Each commission is approached holistically—uniting architectural clarity, bespoke
            craftsmanship, and curated furnishings into spaces of enduring calm.
          </p>
        </EditorialReveal>

        <HairlineRule className="my-14 md:my-20" />

        <div className="space-y-24 md:space-y-32">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
            >
              <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <MaskedImage
                  src={service.image}
                  srcSet={service.imageSrcSet}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  alt={service.imageAlt}
                  aspectClass="aspect-[4/5]"
                  priority={index === 0}
                />
              </div>

              <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <EditorialReveal>
                  <p className="text-xs tracking-[0.22em] text-[#282820]/75 uppercase">
                    {service.number} &mdash; Discipline
                  </p>
                  <h2 className="font-editorial mt-3 text-3xl font-light text-[#282820] md:text-5xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-lg font-light text-[#282820]/90">{service.summary}</p>
                  <p className="mt-5 text-base leading-relaxed text-[#282820]/75">
                    {service.description}
                  </p>

                  <div className="mt-8 border-t border-[#282820]/15 pt-6">
                    <p className="text-[0.6875rem] tracking-[0.18em] text-[#282820]/75 uppercase">
                      Key Deliverables
                    </p>
                    <ul className="mt-4 space-y-2.5 text-sm text-[#282820]/80">
                      {service.deliverables.map((item) => (
                        <li key={item} className="border-l border-[#A38D73]/50 pl-3.5">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/contact"
                    className="group mt-9 inline-flex items-center gap-3 border border-[#282820] px-7 py-3.5 text-xs tracking-[0.18em] text-[#282820] uppercase transition-colors duration-300 hover:bg-[#282820] hover:text-[#F4F0E8]"
                  >
                    <span>Discuss This Scope</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </EditorialReveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProcessSection />
    </main>
  );
}
