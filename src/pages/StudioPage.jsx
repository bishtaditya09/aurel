import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STUDIO_MEDIA } from '../data/studioData';
import { EditorialReveal, HairlineRule, MaskedImage } from '../components/MotionPrimitives';
import ProcessSection from '../components/ProcessSection';

const MATERIAL_PILLARS = [
  {
    name: 'Honed Travertine & Limestone',
    note: 'Quarried stone left unsealed or gently honed so subtle veining and mineral pores anchor each space in geological permanence.',
  },
  {
    name: 'Smoked & Pale European Oak',
    note: 'Quarter-sawn timber brushed and oiled to preserve natural grain texture across custom joinery, wall fluting, and wide-plank flooring.',
  },
  {
    name: 'Hand-Troweled Limewash',
    note: 'Breathable mineral plaster applied in thin, translucent passes that softly diffuse daylight and deepen tonal warmth over time.',
  },
  {
    name: 'Undyed Linen & Bouclé',
    note: 'Raw Belgian textiles chosen for acoustic absorption, gentle drape, and understated tactile contrast against stone and timber.',
  },
];

export default function StudioPage() {
  return (
    <main className="bg-[#F4F0E8] pt-32">
      <section className="mx-auto max-w-[1440px] px-6 pb-20 md:px-12 md:pb-28 lg:px-16">
        <EditorialReveal className="max-w-4xl">
          <p className="text-[0.6875rem] tracking-[0.22em] text-[#282820]/75 uppercase">
            The Studio &mdash; Ethos
          </p>
          <h1 className="font-editorial mt-4 text-4xl leading-[1.06] font-light tracking-tight text-[#282820] sm:text-6xl lg:text-[4.5rem]">
            Quiet architecture shaped by light, material honesty, and human rhythm.
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#282820]/80 md:text-lg">
            AUREL is an independent architectural and interior design studio concept dedicated to
            spaces that feel composed rather than decorated—balancing European minimalism with warm
            tactile permanence.
          </p>
        </EditorialReveal>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <MaskedImage
              src={STUDIO_MEDIA.studioIntro.src}
              srcSet={STUDIO_MEDIA.studioIntro.srcSet}
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt={STUDIO_MEDIA.studioIntro.alt}
              aspectClass="aspect-[3/4]"
              priority
            />
          </div>

          <div className="lg:col-span-6">
            <EditorialReveal>
              <h2 className="font-editorial text-3xl font-light text-[#282820] md:text-4xl">
                Design beyond the visible.
              </h2>
              <HairlineRule className="my-6" />
              <div className="space-y-5 text-base leading-relaxed text-[#282820]/80">
                <p>
                  Every space carries an emotional temperature before a single piece of furniture is
                  chosen. Our work begins with proportion, natural orientation, and acoustic calm—ensuring
                  rooms feel effortless in stillness as well as in daily gathering.
                </p>
                <p>
                  Rather than following seasonal aesthetics, we return consistently to elemental
                  materials: stone that cools underfoot, timber warmed by hand oils, and mineral
                  walls that register every shifting hour of daylight.
                </p>
              </div>
              <Link
                to="/projects"
                className="group mt-9 inline-flex items-center gap-3 border border-[#282820] px-7 py-3.5 text-xs tracking-[0.18em] text-[#282820] uppercase transition-colors duration-300 hover:bg-[#282820] hover:text-[#F4F0E8]"
              >
                <span>View Selected Works</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </EditorialReveal>
          </div>
        </div>
      </section>

      <section className="border-t border-[#282820]/10 bg-[#D5C8B6]/25 py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
          <EditorialReveal className="max-w-2xl">
            <p className="text-[0.6875rem] tracking-[0.22em] text-[#282820]/75 uppercase">
              Material Library
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-light text-[#282820] md:text-5xl">
              Surfaces selected to age with grace.
            </h2>
          </EditorialReveal>

          <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-12 border-t border-[#282820]/15 pt-12 md:grid-cols-2">
            {MATERIAL_PILLARS.map((pillar, index) => (
              <EditorialReveal key={pillar.name} delay={index * 0.06}>
                <p className="text-xs tracking-[0.2em] text-[#282820]/75 uppercase">
                  0{index + 1}
                </p>
                <h3 className="font-editorial mt-2 text-2xl font-normal text-[#282820] md:text-3xl">
                  {pillar.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#282820]/75">{pillar.note}</p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
    </main>
  );
}
