import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/studioData';
import { EditorialReveal, MaskedImage } from './MotionPrimitives';

function ProjectCard({ project, aspectClass, className = '', delay = 0 }) {
  return (
    <EditorialReveal delay={delay} className={className}>
      <article className="group">
        <Link to={`/projects/${project.slug}`} className="block focus-visible:outline-offset-4">
          <MaskedImage
            src={project.heroImage}
            srcSet={project.heroSrcSet}
            sizes="(max-width: 768px) 100vw, 55vw"
            alt={project.heroAlt}
            aspectClass={aspectClass}
            hoverZoom
          />

          <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#282820]/15 pb-4">
            <div>
              <p className="text-[0.6875rem] tracking-[0.2em] text-[#282820]/75 uppercase">
                {project.number} &mdash; {project.category}
              </p>
              <h3 className="font-editorial mt-1.5 text-2xl font-normal tracking-tight text-[#282820] transition-colors duration-300 group-hover:text-[#A38D73] md:text-[2rem]">
                {project.title}
              </h3>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-xs tracking-[0.15em] text-[#282820]/70 uppercase transition-colors duration-300 group-hover:text-[#282820]">
              <span>View</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#282820]/75">{project.concept}</p>
        </Link>
      </article>
    </EditorialReveal>
  );
}

export default function ProjectsGallery({ items = PROJECTS }) {
  const [stillHouse, casaForma, oliveResidence, atelier] = items;

  if (items.length !== 4) {
    return (
      <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
        {items.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            aspectClass={index % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[3/4]'}
            className={index % 2 === 1 ? 'md:mt-16' : ''}
            delay={index * 0.06}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-20 md:space-y-28">
      <div className="grid grid-cols-1 gap-y-16 md:grid-cols-12 md:items-start md:gap-x-10 lg:gap-x-14">
        <ProjectCard
          project={stillHouse}
          aspectClass="aspect-[4/3]"
          className="md:col-span-7"
        />
        <ProjectCard
          project={casaForma}
          aspectClass="aspect-[3/4]"
          className="md:col-span-5 md:mt-20 lg:mt-28"
          delay={0.08}
        />
      </div>

      <div className="grid grid-cols-1 gap-y-16 md:grid-cols-12 md:items-start md:gap-x-10 lg:gap-x-14">
        <ProjectCard
          project={oliveResidence}
          aspectClass="aspect-[16/10]"
          className="md:col-span-6 md:mt-14"
        />
        <ProjectCard
          project={atelier}
          aspectClass="aspect-[3/4]"
          className="md:col-span-5 md:col-start-8"
          delay={0.08}
        />
      </div>
    </div>
  );
}
