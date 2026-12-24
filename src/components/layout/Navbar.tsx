import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Command, Menu, X } from 'lucide-react';
import type { NavSectionId } from '../../types/portfolio';
import { PROFILE } from '../../data';

interface NavbarProps {
  activeSection: NavSectionId;
  onOpenPalette?: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string; num: string }[] = [
  { id: 'hero', label: 'Kickoff', num: '00' },
  { id: 'about', label: 'Pitch & Code', num: '01' },
  { id: 'projects', label: 'Matchday Work', num: '02' },
  { id: 'trophies', label: 'Trophies & CLI', num: '03' },
  { id: 'contact', label: 'Connect', num: '04' },
];

export function Navbar({ activeSection, onOpenPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const scrollTo = (id: NavSectionId) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-[#D2FF00]"
      />

      <header className="fixed inset-x-0 top-3 z-40 px-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-white/12 bg-[#0B0E0D]/80 px-3.5 py-2.5 backdrop-blur-xl shadow-2xl">
          <button
            type="button"
            onClick={() => scrollTo('hero')}
            className="group flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D2FF00] font-display text-sm font-extrabold text-[#0B0E0D] transition-transform group-hover:scale-105">
              10
            </span>
            <div className="hidden sm:block leading-tight">
              <div className="font-display text-sm font-bold tracking-tight text-[#F5F5F0]">
                {PROFILE.name.toUpperCase()}
              </div>
              <div className="font-telemetry text-[10px] uppercase tracking-widest text-neutral-400">
                SEC {PROFILE.sectionCode} · LPU
              </div>
            </div>
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-[#0B0E0D] font-semibold' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#D2FF00]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span
                      className={`font-telemetry text-[10px] ${
                        isActive ? 'text-[#0B0E0D]/70' : 'text-[#D2FF00]'
                      }`}
                    >
                      {item.num}
                    </span>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {onOpenPalette && (
              <button
                type="button"
                onClick={onOpenPalette}
                className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-neutral-200 transition hover:border-[#D2FF00] hover:text-[#D2FF00] cursor-pointer"
                aria-label="Open command palette"
              >
                <Command className="h-3.5 w-3.5 text-[#D2FF00]" />
                <span className="hidden sm:inline font-medium">Quick Nav</span>
                <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-telemetry text-[10px] text-neutral-300">
                  Ctrl K
                </kbd>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white md:hidden cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/12 bg-[#0B0E0D]/95 p-3 backdrop-blur-xl md:hidden"
          >
            <div className="grid grid-cols-1 gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium cursor-pointer ${
                      isActive
                        ? 'bg-[#D2FF00] text-[#0B0E0D] font-bold'
                        : 'text-neutral-200 hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-telemetry text-xs opacity-75">{item.num}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </header>
    </>
  );
}
