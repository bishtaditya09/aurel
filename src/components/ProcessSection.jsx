import { PROCESS_STAGES } from '../data/studioData';
import { EditorialReveal, HairlineRule } from './MotionPrimitives';

export default function ProcessSection() {
  return (
    <section className="bg-[#F4F0E8] py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <EditorialReveal className="max-w-2xl">
          <p className="text-[0.6875rem] tracking-[0.22em] text-[#282820]/75 uppercase">
            Methodology
          </p>
          <h2 className="font-editorial mt-3 text-4xl font-light tracking-tight text-[#282820] md:text-5xl">
            A measured sequence from first study to final stillness.
          </h2>
        </EditorialReveal>

        <div className="relative mt-16 lg:mt-20">
          <div className="hidden lg:block">
            <HairlineRule />
          </div>

          <div className="grid grid-cols-1 border-l border-[#282820]/15 pl-6 lg:grid-cols-4 lg:gap-10 lg:border-l-0 lg:pl-0">
            {PROCESS_STAGES.map((stage, index) => (
              <EditorialReveal
                key={stage.number}
                delay={index * 0.08}
                className="relative pb-12 last:pb-0 lg:pt-10 lg:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[28.5px] h-2 w-2 rounded-full border border-[#A38D73] bg-[#F4F0E8] lg:-top-[4.5px] lg:left-0"
                />

                <p className="text-xs tracking-[0.22em] text-[#282820]/75 uppercase">
                  {stage.number} &mdash;
                </p>
                <h3 className="font-editorial mt-2 text-2xl font-normal text-[#282820] md:text-3xl">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#282820]/75">
                  {stage.description}
                </p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
