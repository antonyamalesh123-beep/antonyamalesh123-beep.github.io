import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, X } from 'lucide-react';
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
  const [pdfStatus, setPdfStatus] = useState<'idle' | 'generating' | 'success' | 'error'>('idle');
  const [pdfStatusMessage, setPdfStatusMessage] = useState<string>('');
  const pdfLockRef = useRef(false);
  const pdfToastTimerRef = useRef<number | null>(null);

  const handleDownloadPortfolioPdf = useCallback(async () => {
    if (pdfLockRef.current) return;
    pdfLockRef.current = true;
    if (pdfToastTimerRef.current) {
      window.clearTimeout(pdfToastTimerRef.current);
      pdfToastTimerRef.current = null;
    }

    setPdfStatus('generating');
    setPdfStatusMessage('Preparing your portfolio PDF...');

    try {
      const { generatePortfolioPdf } = await import('./utils/generatePortfolioPdf');
      const result = await generatePortfolioPdf();
      setPdfStatus('success');
      setPdfStatusMessage(
        `${result.filename} downloaded (${result.pageCount} A4 pages).`
      );
      pdfToastTimerRef.current = window.setTimeout(() => {
        setPdfStatus('idle');
      }, 6000);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to generate PDF.';
      setPdfStatus('error');
      setPdfStatusMessage(`PDF generation failed: ${msg}`);
    } finally {
      pdfLockRef.current = false;
    }
  }, []);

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

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onDownloadPortfolioPdf={handleDownloadPortfolioPdf}
          isGeneratingPdf={pdfStatus === 'generating'}
        />

        <main id="main-content">
          <HeroSection
            onOpenResume={() => setResumeOpen(true)}
            onDownloadPortfolioPdf={handleDownloadPortfolioPdf}
            isGeneratingPdf={pdfStatus === 'generating'}
          />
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

        {pdfStatus !== 'idle' && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-4 left-4 right-4 z-50 mx-auto flex max-w-md items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/95 px-4 py-3 text-xs font-medium text-[#071426] shadow-xl backdrop-blur-md dark:border-[#1E3B63] dark:bg-[#0B1B33]/95 dark:text-white sm:bottom-6 sm:left-6 sm:right-auto"
          >
            <div className="flex items-center gap-2.5">
              {pdfStatus === 'generating' && (
                <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#155EEF] dark:text-[#38BDF8]" />
              )}
              {pdfStatus === 'success' && (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
              {pdfStatus === 'error' && (
                <AlertCircle className="h-4 w-4 shrink-0 text-[#EF4444]" />
              )}
              <span>{pdfStatusMessage}</span>
            </div>
            {pdfStatus !== 'generating' && (
              <button
                type="button"
                onClick={() => setPdfStatus('idle')}
                aria-label="Dismiss PDF notification"
                className="rounded p-1 text-slate-500 hover:text-[#071426] dark:text-slate-400 dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
