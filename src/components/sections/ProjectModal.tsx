import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#131816] text-[#F5F5F0] shadow-2xl"
          >
            <div className="border-b border-white/10 p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-display text-2xl font-extrabold"
                      style={{ color: project.accentColor }}
                    >
                      #{project.number}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-telemetry text-[11px] text-neutral-300">
                      {project.badgeText}
                    </span>
                    <span className="font-telemetry text-[11px] text-neutral-400">
                      {project.role}
                    </span>
                  </div>
                  <h3 id="modal-project-title" className="font-display text-2xl font-extrabold sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-[#38BDF8]">{project.tagline}</p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-neutral-300 transition hover:border-[#D2FF00] hover:text-[#D2FF00] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-5 p-6 sm:p-7">
              <p className="text-sm leading-relaxed text-neutral-200 sm:text-base">
                {project.summary}
              </p>

              <div className="space-y-2.5">
                <div className="font-telemetry text-xs uppercase tracking-widest text-[#D2FF00]">
                  KEY MATCH HIGHLIGHTS
                </div>
                <ul className="space-y-2">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D2FF00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/12 bg-[#0B0E0D] px-3 py-1 font-telemetry text-xs text-neutral-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#D2FF00] px-4 py-2.5 text-xs font-bold text-[#0B0E0D] transition hover:bg-[#dcff38]"
                  >
                    <span>Open Live Deployment</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-telemetry text-xs text-neutral-400">
                    Local / University workspace build · GitHub link ready when added
                  </span>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-white/30 cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
