import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  show: boolean;
  onComplete: () => void;
}

export function Preloader({ show, onComplete }: PreloaderProps) {
  useEffect(() => {
    if (!show) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(onComplete, reduced ? 250 : 1450);
    return () => window.clearTimeout(timer);
  }, [show, onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader-curtain"
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0E0D] px-6 text-[#F5F5F0]"
        >
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
            <div className="h-56 w-56 rounded-full border border-[#D2FF00]/40 sm:h-72 sm:w-72" />
            <div className="absolute inset-x-0 h-px bg-[#D2FF00]/25" />
          </div>

          <div className="relative flex flex-col items-center gap-5 text-center">
            <motion.svg
              width="124"
              height="68"
              viewBox="0 0 124 68"
              fill="none"
              className="overflow-visible"
              aria-hidden="true"
            >
              <motion.path
                d="M16 52 L28 16 M28 16 L18 24 M44 26 C44 16 62 16 62 26 L62 42 C62 52 44 52 44 42 Z"
                stroke="#D2FF00"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M78 48 C88 38 96 22 108 22 C116 22 114 48 94 46 C86 45 104 38 118 36"
                stroke="#F5F5F0"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.svg>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="space-y-1.5"
            >
              <div className="font-telemetry text-xs uppercase tracking-[0.28em] text-[#D2FF00]">
                10 // KICKOFF · SECTION K4P26BH
              </div>
              <div className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                SIDDHARTH BORA
              </div>
              <div className="font-telemetry text-xs text-neutral-400">
                BTech CSE · Sem 1 CR · NCC Alpha · Striker
              </div>
            </motion.div>

            <button
              type="button"
              onClick={onComplete}
              className="mt-2 rounded-full border border-white/15 px-3.5 py-1 font-telemetry text-[11px] uppercase tracking-wider text-neutral-400 transition hover:border-[#D2FF00] hover:text-[#D2FF00] cursor-pointer"
            >
              Skip Intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
