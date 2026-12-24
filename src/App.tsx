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
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Global Ctrl+K / Cmd+K shortcut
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

  // Scrollspy via IntersectionObserver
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
      notify(`Copied ${PROFILE.email} to clipboard!`);
    } catch {
      notify(`Email: ${PROFILE.email}`);
    }
  }, [notify]);

  return (
    <div className="min-h-screen bg-[#0B0E0D] text-[#F5F5F0]">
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
        <Hero
          onOpenPalette={() => setPaletteOpen(true)}
          onJumpToProjects={() => navigateTo('projects')}
        />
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
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-5 right-5 z-[95] rounded-2xl border border-[#D2FF00]/40 bg-[#131816] px-4 py-2.5 font-telemetry text-xs font-medium text-[#D2FF00] shadow-2xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
