import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../../data';
import type { ProjectCategory, ProjectItem } from '../../types/portfolio';

interface ProjectsHallOfFameProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Featured', 'Web Apps', 'AI & Python', '3D & Hardware'];

export function ProjectsHallOfFame({ onSelectProject }: ProjectsHallOfFameProps) {
  const [filter, setFilter] = useState<ProjectCategory>('All');

  const filtered = PROJECTS.filter((p) => {
    if (filter === 'All') return true;
    if (filter === 'Featured') return p.featured;
    return p.category === filter;
  });

  return (
    <section id="projects" className="bg-[#0E0E0E] py-24 text-[#F4F3EE] sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean Editorial Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/12 pb-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
              02 — Selected Work
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Projects &amp;{' '}
              <span className="font-editorial italic font-normal text-[#D2FF00]">
                Builds
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-5 text-xs font-medium">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative pb-1 transition cursor-pointer ${
                    active ? 'text-[#F4F3EE]' : 'text-neutral-500 hover:text-neutral-300'
                  }`}
                >
                  {cat}
                  {active && (
                    <motion.span
                      layoutId="work-filter-line"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#D2FF00]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Architectural List (Zero neon box clutter) */}
        <div className="divide-y divide-white/12 border-b border-white/12">
          {filtered.map((project, idx) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="group grid w-full grid-cols-1 items-center gap-4 py-7 text-left transition-colors hover:bg-white/[0.02] md:grid-cols-12 md:gap-6 cursor-pointer"
            >
              <div className="flex items-baseline gap-4 md:col-span-5">
                <span className="font-telemetry text-xs text-neutral-500 group-hover:text-[#D2FF00] transition-colors">
                  {project.number}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#F4F3EE] transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                    {project.title}
                  </h3>
                  <div className="mt-0.5 text-xs text-neutral-400">{project.tagline}</div>
                </div>
              </div>

              <p className="line-clamp-2 text-sm text-neutral-400 md:col-span-4">
                {project.summary}
              </p>

              <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                <span className="text-xs text-neutral-500">
                  {project.stack.slice(0, 2).join(' · ')}
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-neutral-300 transition group-hover:border-[#D2FF00] group-hover:text-[#D2FF00]">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
