import { useState } from 'react';
import { PROJECTS } from '../data/studioData';
import { EditorialReveal, HairlineRule } from '../components/MotionPrimitives';
import ProjectsGallery from '../components/ProjectsGallery';

const CATEGORIES = ['All', 'Residential', 'Commercial'];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <main className="bg-[#F4F0E8] pt-32 pb-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <EditorialReveal className="max-w-2xl">
            <p className="text-[0.6875rem] tracking-[0.22em] text-[#282820]/75 uppercase">
              Portfolio Index
            </p>
            <h1 className="font-editorial mt-4 text-4xl font-light tracking-tight text-[#282820] sm:text-6xl">
              Selected architectural &amp; interior concepts.
            </h1>
          </EditorialReveal>

          <EditorialReveal delay={0.08} className="flex flex-wrap gap-3">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`border px-5 py-2.5 text-xs tracking-[0.16em] uppercase transition-colors duration-300 ${
                    active
                      ? 'border-[#282820] bg-[#282820] text-[#F4F0E8]'
                      : 'border-[#282820]/25 text-[#282820]/75 hover:border-[#282820] hover:text-[#282820]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </EditorialReveal>
        </div>

        <HairlineRule className="my-12 md:my-16" />

        <ProjectsGallery items={filteredProjects} />
      </div>
    </main>
  );
}
