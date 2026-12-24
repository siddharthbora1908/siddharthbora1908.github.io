import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, Command, MapPin } from 'lucide-react';
import { PORTFOLIO_FEATURES } from '../../config/features';
import { PROFILE } from '../../data';
import { MagneticButton } from '../ui/MagneticButton';
import { HeroPortraitReveal } from './HeroPortraitReveal';

interface HeroProps {
  onOpenPalette: () => void;
  onJumpToProjects: () => void;
}

export function Hero({ onOpenPalette, onJumpToProjects }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const headlineLines = [
    ['BUILDING', 'BOLD'],
    ['WEB', '&', 'AI.'],
    ['PLAYING', 'LIKE', '#10.'],
  ];

  return (
    <section
      id="hero"
      className="pitch-grid-bg relative min-h-screen overflow-hidden bg-[#0B0E0D] pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Ambient Pitch Lime + Albiceleste Sky Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[460px] w-[460px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #D2FF00 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full opacity-20 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #38BDF8 0%, #A50044 45%, transparent 75%)' }}
      />

      {/* Tactical SVG Pitch Center Arc */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -right-24 top-1/2 h-[540px] w-[540px] -translate-y-1/2 opacity-[0.07]"
      >
        <circle cx="300" cy="300" r="210" stroke="#D2FF00" strokeWidth="1.5" fill="none" />
        <circle cx="300" cy="300" r="6" fill="#D2FF00" />
        <line x1="0" y1="300" x2="600" y2="300" stroke="#D2FF00" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* LEFT: Editorial Typography + Telemetry */}
        <div className="space-y-7 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D2FF00]/35 bg-[#D2FF00]/10 px-3 py-1 font-telemetry text-xs font-medium text-[#D2FF00]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D2FF00] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D2FF00]" />
              </span>
              BTECH CSE YR-01 // SEC {PROFILE.sectionCode}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3 py-1 font-telemetry text-xs text-neutral-300">
              <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
              {PROFILE.hometown} → LPU
            </span>
          </motion.div>

          {/* Kinetic Split-Word Headline */}
          <div className="space-y-1">
            <div className="font-telemetry text-xs uppercase tracking-[0.25em] text-neutral-400">
              10 // {PROFILE.name.toUpperCase()} · AGE {PROFILE.age} · SEM 1 CR
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-[0.96] tracking-tight text-[#F5F5F0] sm:text-6xl xl:text-[4.3rem]">
              {headlineLines.map((line, lIdx) => (
                <span key={lIdx} className="block">
                  {line.map((word, wIdx) => {
                    const isAccent = word === '#10.' || word === 'BOLD';
                    const isSerif = word === 'PLAYING' || word === 'LIKE';
                    return (
                      <span key={word + wIdx} className="mr-3 inline-block overflow-hidden align-bottom">
                        <motion.span
                          initial={{ y: '110%', opacity: 0 }}
                          animate={{ y: '0%', opacity: 1 }}
                          transition={{
                            duration: 0.7,
                            delay: 0.08 * (lIdx * 2 + wIdx),
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`inline-block ${
                            isAccent
                              ? 'text-[#D2FF00]'
                              : isSerif
                              ? 'font-editorial italic font-normal text-[#38BDF8]'
                              : ''
                          }`}
                        >
                          {word}
                        </motion.span>
                      </span>
                    );
                  })}
                </span>
              ))}
            </h1>
          </div>

          {/* Rotating Role Pill */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-telemetry text-xs uppercase tracking-widest text-neutral-400">
              IDENTITY:
            </span>
            <div className="relative h-7 overflow-hidden rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.rotatingRoles[roleIndex]}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  className="block font-telemetry text-xs font-semibold text-[#D2FF00]"
                >
                  {PROFILE.rotatingRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg"
          >
            {PROFILE.bioLead}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <MagneticButton
              onClick={onJumpToProjects}
              className="group inline-flex items-center gap-2.5 rounded-xl bg-[#D2FF00] px-5 py-3 text-sm font-bold text-[#0B0E0D] shadow-[0_0_30px_rgba(210,255,0,0.28)] transition hover:bg-[#dcff38] cursor-pointer"
            >
              <span>Explore Matchday Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            {PORTFOLIO_FEATURES.enableCommandPalette && (
              <MagneticButton
                onClick={onOpenPalette}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-[#F5F5F0] transition hover:border-[#D2FF00] hover:text-[#D2FF00] cursor-pointer"
              >
                <Command className="h-4 w-4 text-[#D2FF00]" />
                <span>Command Palette</span>
              </MagneticButton>
            )}
          </motion.div>

          {/* Mini Player Telemetry Row */}
          <div className="grid max-w-xl grid-cols-2 gap-3 border-t border-white/10 pt-5 sm:grid-cols-4">
            <div>
              <div className="font-telemetry text-[11px] text-neutral-400">FOOTBALL</div>
              <div className="font-display text-sm font-bold text-white sm:text-base">City Champion</div>
            </div>
            <div>
              <div className="font-telemetry text-[11px] text-neutral-400">NCC CERT</div>
              <div className="font-display text-sm font-bold text-[#D2FF00] sm:text-base">Alpha Grade</div>
            </div>
            <div>
              <div className="font-telemetry text-[11px] text-neutral-400">CAMPUS ROLE</div>
              <div className="font-display text-sm font-bold text-white sm:text-base">Sem 1 CR</div>
            </div>
            <div>
              <div className="font-telemetry text-[11px] text-neutral-400">CLUB &amp; IDOL</div>
              <div className="font-display text-sm font-bold text-[#38BDF8] sm:text-base">Messi · Barça</div>
            </div>
          </div>
        </div>

        {/* RIGHT: Interactive Dual-Layer Portrait Reveal */}
        <div className="lg:col-span-5">
          <HeroPortraitReveal
            suitUrl={PROFILE.portraits.suitUrl}
            jerseyUrl={PROFILE.portraits.jerseyUrl}
            name={PROFILE.name}
            sectionCode={PROFILE.sectionCode}
            enableDualReveal={PORTFOLIO_FEATURES.enableDualPortraitReveal}
          />
        </div>
      </div>
    </section>
  );
}
