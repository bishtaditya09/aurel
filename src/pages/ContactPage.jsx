import { EditorialReveal, HairlineRule } from '../components/MotionPrimitives';
import ConsultationForm from '../components/ConsultationForm';

export default function ContactPage() {
  return (
    <main className="bg-[#F4F0E8] pt-32 pb-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <EditorialReveal>
              <p className="text-[0.6875rem] tracking-[0.22em] text-[#282820]/75 uppercase">
                Private Consultation
              </p>
              <h1 className="font-editorial mt-4 text-4xl leading-[1.08] font-light tracking-tight text-[#282820] sm:text-6xl">
                Let&apos;s create something meaningful.
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[#282820]/75">
                Share your vision, spatial aspirations and project requirements. We welcome
                enquiries about this design concept and bespoke website collaborations.
              </p>
            </EditorialReveal>

            <HairlineRule className="my-10" />

            <EditorialReveal delay={0.1} className="space-y-6 text-sm text-[#282820]/80">
              <div>
                <p className="text-[0.6875rem] tracking-[0.18em] text-[#282820]/75 uppercase">
                  Project Enquiries
                </p>
                <p className="mt-2 leading-relaxed">
                  Private residential architecture, full interior direction, boutique commercial
                  spaces, and curated finishing.
                </p>
              </div>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-7">
            <EditorialReveal delay={0.12}>
              <ConsultationForm />
            </EditorialReveal>
          </div>
        </div>
      </div>
    </main>
  );
}
