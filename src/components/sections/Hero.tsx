import { ArrowDown } from 'lucide-react';
import { PORTFOLIO_FEATURES } from '../../config/features';
import { PROFILE } from '../../data';
import type { NavSectionId } from '../../types/portfolio';
import { HeroPortraitReveal } from './HeroPortraitReveal';

interface HeroProps {
  onNavigate: (id: NavSectionId) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between bg-[#0E0E0E] px-5 pt-24 pb-8 text-[#F4F3EE] sm:px-8 sm:pt-28 sm:pb-10"
    >
      {/* Top quiet line */}
      <div className="mx-auto flex w-full max-w-6xl items-baseline justify-between gap-4">
        <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
          {PROFILE.name}
        </h1>
        <span className="text-xs text-neutral-400">
          BTech CSE · Section {PROFILE.sectionCode}
        </span>
      </div>

      {/* Center: clean, spacious dual-layer portrait */}
      <div className="my-auto py-8">
        <HeroPortraitReveal
          suitUrl={PROFILE.portraits.suitUrl}
          jerseyUrl={PROFILE.portraits.jerseyUrl}
          name={PROFILE.name}
          enableDualReveal={PORTFOLIO_FEATURES.enableDualPortraitReveal}
        />
      </div>

      {/* Bottom edge: few words + direct section navigation */}
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-end">
        <div className="space-y-0.5">
          <p className="text-sm font-medium text-[#F4F3EE]">
            Striker #10 · Born Leader · Developer
          </p>
          <p className="text-xs text-neutral-400">
            {PROFILE.hometown} — {PROFILE.university}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-neutral-300">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="transition hover:text-[#D2FF00] cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="transition hover:text-[#D2FF00] cursor-pointer"
          >
            Work
          </button>
          <button
            type="button"
            onClick={() => onNavigate('trophies')}
            className="transition hover:text-[#D2FF00] cursor-pointer"
          >
            Honors
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="transition hover:text-[#D2FF00] cursor-pointer"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            aria-label="Scroll to About"
            className="inline-flex items-center gap-1 text-[#D2FF00] transition hover:opacity-80 cursor-pointer"
          >
            <span>Explore</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
