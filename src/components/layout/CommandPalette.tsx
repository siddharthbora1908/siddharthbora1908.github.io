import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Copy, FolderGit2, RotateCcw, Search, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../../data';
import type { NavSectionId, ProjectItem } from '../../types/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: NavSectionId) => void;
  onSelectProject: (p: ProjectItem) => void;
  onCopyEmail: () => void;
  onReplayIntro: () => void;
}

interface PaletteAction {
  id: string;
  label: string;
  group: string;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onSelectProject,
  onCopyEmail,
  onReplayIntro,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const navs: PaletteAction[] = [
      { id: 'nav-hero', label: 'Jump to Kickoff Hero (#10)', group: 'Sections', run: () => onNavigate('hero') },
      { id: 'nav-about', label: 'Jump to Pitch & Code Identity', group: 'Sections', run: () => onNavigate('about') },
      { id: 'nav-projects', label: 'Jump to Matchday Projects', group: 'Sections', run: () => onNavigate('projects') },
      { id: 'nav-trophies', label: 'Jump to Trophy Cabinet & Terminal', group: 'Sections', run: () => onNavigate('trophies') },
      { id: 'nav-contact', label: 'Jump to Contact & Connect', group: 'Sections', run: () => onNavigate('contact') },
    ];
    const projActions: PaletteAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: `Inspect Project ${p.number}: ${p.title}`,
      group: 'Projects',
      run: () => onSelectProject(p),
    }));
    const utilActions: PaletteAction[] = [
      { id: 'copy-email', label: `Copy Email (${PROFILE.email})`, group: 'Actions', run: onCopyEmail },
      {
        id: 'open-github',
        label: 'Open GitHub (@siddharthbora1908)',
        group: 'Social',
        run: () => window.open('https://github.com/siddharthbora1908', '_blank', 'noreferrer'),
      },
      {
        id: 'open-linkedin',
        label: 'Open LinkedIn (Siddharth Singh Bora)',
        group: 'Social',
        run: () => window.open('https://www.linkedin.com/in/siddharth-bora-623938370/', '_blank', 'noreferrer'),
      },
      {
        id: 'open-instagram',
        label: 'Open Instagram (@siddharth_bora_19)',
        group: 'Social',
        run: () => window.open('https://www.instagram.com/siddharth_bora_19/?hl=en', '_blank', 'noreferrer'),
      },
      { id: 'replay-intro', label: 'Replay Kickoff Curtain Intro', group: 'Actions', run: onReplayIntro },
    ];
    return [...navs, ...projActions, ...utilActions];
  }, [onNavigate, onSelectProject, onCopyEmail, onReplayIntro]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        onClose();
        filtered[activeIdx].run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIdx, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm sm:pt-28"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#131816] text-[#F5F5F0] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <Search className="h-4 w-4 text-[#D2FF00]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(0);
                }}
                placeholder="Jump to section, inspect project, or copy email..."
                className="w-full bg-transparent text-sm text-white placeholder-neutral-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg border border-white/15 p-1 text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <ul className="max-h-80 divide-y divide-white/5 overflow-y-auto p-1.5">
              {filtered.length === 0 ? (
                <li className="px-4 py-6 text-center font-telemetry text-xs text-neutral-400">
                  No matching commands
                </li>
              ) : (
                filtered.map((item, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIdx(idx)}
                        onClick={() => {
                          onClose();
                          item.run();
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs transition cursor-pointer ${
                          selected
                            ? 'bg-[#D2FF00] text-[#0B0E0D] font-bold'
                            : 'text-neutral-200 hover:bg-white/5'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          {item.group === 'Projects' ? (
                            <FolderGit2 className="h-3.5 w-3.5 opacity-75" />
                          ) : item.id === 'copy-email' ? (
                            <Copy className="h-3.5 w-3.5 opacity-75" />
                          ) : item.id === 'replay-intro' ? (
                            <RotateCcw className="h-3.5 w-3.5 opacity-75" />
                          ) : (
                            <ArrowRight className="h-3.5 w-3.5 opacity-75" />
                          )}
                          <span>{item.label}</span>
                        </span>
                        <span
                          className={`font-telemetry text-[10px] uppercase ${
                            selected ? 'text-[#0B0E0D]/75' : 'text-neutral-500'
                          }`}
                        >
                          {item.group}
                        </span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
