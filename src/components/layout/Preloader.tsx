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
    const timer = window.setTimeout(onComplete, reduced ? 150 : 1050);
    return () => window.clearTimeout(timer);
  }, [show, onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader-curtain"
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0E0E0E] px-6 text-[#F4F3EE]"
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <motion.svg
              width="86"
              height="48"
              viewBox="0 0 124 68"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M16 52 L28 16 M28 16 L18 24 M44 26 C44 16 62 16 62 26 L62 42 C62 52 44 52 44 42 Z"
                stroke="#F4F3EE"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.svg>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.15 }}
              className="font-display text-lg font-bold tracking-[0.18em] text-[#F4F3EE]"
            >
              SIDDHARTH SINGH BORA
            </motion.div>

            <button
              type="button"
              onClick={onComplete}
              className="mt-1 text-xs text-neutral-500 transition hover:text-[#F4F3EE] cursor-pointer"
            >
              Skip
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
