import { useRef, useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { PROJECTS } from '../../data';
import type { ProjectCategory, ProjectItem } from '../../types/portfolio';

interface ProjectsHallOfFameProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Featured', 'Web Apps', 'AI & Python', '3D & Hardware'];

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (p: ProjectItem) => void;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 10,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, delay: index * 0.06 }}
      style={{ perspective: 1000 }}
    >
      <button
        ref={cardRef}
        type="button"
        data-cursor-label="INSPECT"
        onClick={() => onSelect(project)}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.active ? 1.015 : 1})`,
          transition: 'transform 160ms ease-out',
        }}
        className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-[#131816] p-6 text-left shadow-xl hover:border-[#D2FF00]/60 cursor-pointer"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: tilt.active ? 0.16 : 0,
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, ${project.accentColor} 0%, transparent 60%)`,
          }}
        />

        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className="font-display text-3xl font-extrabold leading-none"
              style={{ color: project.accentColor }}
            >
              {project.number}
            </span>
            <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-telemetry text-[10px] font-semibold uppercase tracking-wider text-neutral-300">
              {project.badgeText}
            </span>
          </div>

          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-neutral-300 transition group-hover:border-[#D2FF00] group-hover:bg-[#D2FF00] group-hover:text-[#0B0E0D]">
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <div className="relative z-10 mt-6 space-y-2.5">
          <div className="font-telemetry text-[11px] text-neutral-400">
            {project.role} · {project.year}
          </div>
          <h3 className="font-display text-xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#D2FF00] sm:text-2xl">
            {project.title}
          </h3>
          <p className="text-sm font-medium text-[#38BDF8]">{project.tagline}</p>
          <p className="line-clamp-3 text-sm leading-relaxed text-neutral-300">
            {project.summary}
          </p>
        </div>

        <div className="relative z-10 mt-6 flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-4">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-[#0B0E0D]/80 px-2.5 py-1 font-telemetry text-[11px] text-neutral-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </button>
    </motion.div>
  );
}

export function ProjectsHallOfFame({ onSelectProject }: ProjectsHallOfFameProps) {
  const [filter, setFilter] = useState<ProjectCategory>('All');

  const filtered = PROJECTS.filter((p) => {
    if (filter === 'All') return true;
    if (filter === 'Featured') return p.featured;
    return p.category === filter;
  });

  return (
    <section id="projects" className="pitch-grid-bg relative bg-[#0B0E0D] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D2FF00]/30 bg-[#D2FF00]/10 px-3 py-1 font-telemetry text-xs font-semibold text-[#D2FF00]">
              <Sparkles className="h-3.5 w-3.5" />
              02 // MATCHDAY HALL OF FAME
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              FEATURED{' '}
              <span className="font-editorial italic font-normal text-[#D2FF00]">
                Builds &amp; Sprints
              </span>
            </h2>
            <p className="max-w-xl text-sm text-neutral-400 sm:text-base">
              Real builds from my first year — Hybrid AI notebooks, Group P:24 team-led platforms, CSE 326 portals, and Python vision tools. Click any card to inspect the match report.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active ? 'text-[#0B0E0D]' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-[#D2FF00]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
