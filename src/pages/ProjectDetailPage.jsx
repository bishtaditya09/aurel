import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/studioData';
import { EditorialReveal, HairlineRule, MaskedImage } from '../components/MotionPrimitives';
import NotFoundPage from './NotFoundPage';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const projectIndex = PROJECTS.findIndex((item) => item.slug === slug);

  if (projectIndex === -1) {
    return <NotFoundPage />;
  }

  const project = PROJECTS[projectIndex];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <main className="bg-[#F4F0E8] pt-32 pb-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <EditorialReveal>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs tracking-[0.18em] text-[#282820]/70 uppercase transition-colors hover:text-[#282820]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-[0.6875rem] tracking-[0.22em] text-[#282820]/75 uppercase">
                {project.number} &mdash; {project.category} &bull; {project.status}
              </p>
              <h1 className="font-editorial mt-3 text-4xl font-light tracking-tight text-[#282820] sm:text-6xl lg:text-[4.5rem]">
                {project.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#282820]/80 md:text-lg">
                {project.concept}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#282820]/15 pt-6 text-xs lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <dt className="tracking-[0.16em] text-[#282820]/75 uppercase">Typology</dt>
                <dd className="mt-1.5 text-sm text-[#282820]">{project.typology}</dd>
              </div>
              <div>
                <dt className="tracking-[0.16em] text-[#282820]/75 uppercase">Area</dt>
                <dd className="mt-1.5 text-sm text-[#282820]">{project.area}</dd>
              </div>
              <div className="col-span-2">
                <dt className="tracking-[0.16em] text-[#282820]/75 uppercase">Scope</dt>
                <dd className="mt-1.5 text-sm text-[#282820]">{project.scope}</dd>
              </div>
            </dl>
          </div>
        </EditorialReveal>

        <div className="mt-14">
          <MaskedImage
            src={project.heroImage}
            srcSet={project.heroSrcSet}
            sizes="100vw"
            alt={project.heroAlt}
            aspectClass="aspect-[16/10]"
            priority
          />
        </div>

        <div className="mt-20 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <EditorialReveal>
              <p className="text-[0.6875rem] tracking-[0.22em] text-[#282820]/75 uppercase">
                Architectural Narrative
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-light text-[#282820] md:text-4xl">
                Materiality and spatial quietude.
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-[#282820]/80">
                {project.narrative.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.1} className="mt-12 border-t border-[#282820]/15 pt-8">
              <p className="text-[0.6875rem] tracking-[0.2em] text-[#282820]/75 uppercase">
                Material Palette
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.materials.map((material) => (
                  <li
                    key={material}
                    className="border-l border-[#A38D73]/50 pl-3.5 text-sm text-[#282820]/85"
                  >
                    {material}
                  </li>
                ))}
              </ul>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-6">
            <MaskedImage
              src={project.detailImage}
              srcSet={project.detailSrcSet}
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt={project.detailAlt}
              aspectClass="aspect-[4/5]"
            />
          </div>
        </div>

        <HairlineRule className="my-20" />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {project.spatialNotes.map((note, idx) => (
            <EditorialReveal key={note.title} delay={idx * 0.08}>
              <p className="text-xs tracking-[0.2em] text-[#282820]/75 uppercase">0{idx + 1}</p>
              <h3 className="font-editorial mt-2 text-2xl font-normal text-[#282820]">
                {note.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#282820]/75">{note.detail}</p>
            </EditorialReveal>
          ))}
        </div>

        <div className="mt-24 border-t border-[#282820]/15 pt-14">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-[0.6875rem] tracking-[0.2em] text-[#282820]/75 uppercase">
                Next Concept Study
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-light text-[#282820] md:text-4xl">
                {nextProject.title}
              </h2>
            </div>

            <Link
              to={`/projects/${nextProject.slug}`}
              className="group inline-flex items-center gap-3 border border-[#282820] px-7 py-3.5 text-xs tracking-[0.18em] text-[#282820] uppercase transition-colors duration-300 hover:bg-[#282820] hover:text-[#F4F0E8]"
            >
              <span>Explore Project</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
