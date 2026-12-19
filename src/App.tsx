import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutEducationSection } from './components/AboutEducationSection';
import { BackToTop } from './components/BackToTop';
import { CertificateModal } from './components/CertificateModal';
import { CertificationsAchievementsSection } from './components/CertificationsAchievementsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { NAV_ITEMS, Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import type { CertificationItem, FeaturedProject, ThemeMode } from './data/portfolioData';

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('aa-portfolio-theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificationItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  // Sync Tailwind .dark root class & persist preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('aa-portfolio-theme', theme);
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
  }, [theme]);

  // Active navigation scrollspy across primary section anchors
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((n) => n.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}

      <div
        className={`min-h-screen transition-colors duration-300 ${
          theme === 'dark'
            ? 'engineering-grid-dark bg-[#071426] text-[#E5E7EB]'
            : 'engineering-grid-light bg-slate-50 text-[#071426]'
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#155EEF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content">
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <AboutEducationSection />
          <SkillsSection />
          <ProjectsSection onExploreProject={setSelectedProject} />
          <CertificationsAchievementsSection onViewCertificate={setSelectedCertificate} />
          <JourneySection />
          <ContactSection />
        </main>

        <Footer />
        <BackToTop />

        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
