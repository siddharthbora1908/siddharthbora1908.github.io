import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_FEATURES } from './config/features';
import { PROFILE } from './data';
import type { NavSectionId, ProjectItem } from './types/portfolio';
import { CustomCursor } from './components/ui/CustomCursor';
import { Preloader } from './components/layout/Preloader';
import { Navbar } from './components/layout/Navbar';
import { CommandPalette } from './components/layout/CommandPalette';
import { Hero } from './components/sections/Hero';
import { VelocityMarquee } from './components/sections/VelocityMarquee';
import { AboutPitchSplit } from './components/sections/AboutPitchSplit';
import { ProjectsHallOfFame } from './components/sections/ProjectsHallOfFame';
import { ProjectModal } from './components/sections/ProjectModal';
import { TrophyCabinet } from './components/sections/TrophyCabinet';
import { ContactSection } from './components/sections/ContactSection';

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(PORTFOLIO_FEATURES.enablePreloader);
  const [activeSection, setActiveSection] = useState<NavSectionId>('hero');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!PORTFOLIO_FEATURES.enableCommandPalette) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const ids: NavSectionId[] = ['hero', 'about', 'projects', 'trophies', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as NavSectionId);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const navigateTo = useCallback((id: NavSectionId) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      notify(`Copied ${PROFILE.email}`);
    } catch {
      notify(`Email: ${PROFILE.email}`);
    }
  }, [notify]);

  return (
    <div className="min-h-screen bg-[#0E0E0E] text-[#F4F3EE]">
      {PORTFOLIO_FEATURES.enablePreloader && (
        <Preloader show={showIntro} onComplete={() => setShowIntro(false)} />
      )}
      {PORTFOLIO_FEATURES.enableCustomCursor && <CustomCursor />}

      <Navbar
        activeSection={activeSection}
        onOpenPalette={
          PORTFOLIO_FEATURES.enableCommandPalette ? () => setPaletteOpen(true) : undefined
        }
      />

      <main>
        <Hero onNavigate={navigateTo} />
        {PORTFOLIO_FEATURES.enableVelocityMarquee && <VelocityMarquee />}
        <AboutPitchSplit />
        <ProjectsHallOfFame onSelectProject={setSelectedProject} />
        <TrophyCabinet />
        <ContactSection
          onNotify={notify}
          onReplayIntro={PORTFOLIO_FEATURES.enablePreloader ? () => setShowIntro(true) : undefined}
        />
      </main>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {PORTFOLIO_FEATURES.enableCommandPalette && (
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onNavigate={navigateTo}
          onSelectProject={setSelectedProject}
          onCopyEmail={copyEmail}
          onReplayIntro={() => setShowIntro(true)}
        />
      )}

      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast-banner"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-5 right-5 z-[95] rounded-lg border border-white/15 bg-[#161616] px-4 py-2 text-xs font-medium text-[#F4F3EE] shadow-xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
