import { useEffect, useState } from 'react';
import { Download, Loader2, Menu, Moon, Sun, X } from 'lucide-react';
import type { ThemeMode } from '../data/portfolioData';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onDownloadPortfolioPdf: () => void;
  isGeneratingPdf: boolean;
}

/**
 * Sticky responsive navigation bar with active section tracking,
 * theme switch, Portfolio PDF export, and accessible mobile menu drawer.
 */
export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onDownloadPortfolioPdf,
  isGeneratingPdf,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md transition-colors dark:border-[#1D3557]/80 dark:bg-[#071426]/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#155EEF]/40 bg-[#071426] font-mono text-xs font-semibold tracking-wider text-[#38BDF8] shadow-sm transition-transform group-hover:scale-105">
            AAJ
          </span>
          <div className="leading-tight">
            <span className="font-display block text-sm font-bold tracking-tight text-[#071426] dark:text-white sm:text-base">
              ANTONY AMALESH J
            </span>
            <span className="font-mono block text-[10px] tracking-widest text-[#155EEF] dark:text-[#38BDF8]">
              ECE • EMBEDDED • IoT
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                  isActive
                    ? 'text-[#155EEF] dark:text-[#38BDF8]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#071426] dark:text-slate-300 dark:hover:bg-[#0D213F] dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-[#155EEF] dark:bg-[#38BDF8]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-700 transition-colors hover:border-[#155EEF] hover:text-[#155EEF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] dark:border-[#1D3557] dark:bg-[#0B1E38] dark:text-slate-200 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onDownloadPortfolioPdf}
            disabled={isGeneratingPdf}
            aria-busy={isGeneratingPdf}
            title="Download complete portfolio as A4 PDF"
            className="hidden items-center gap-1.5 rounded-lg border border-[#155EEF]/35 bg-[#155EEF]/10 px-3 py-2 text-xs font-semibold text-[#155EEF] transition-colors hover:bg-[#155EEF] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] disabled:cursor-wait disabled:opacity-70 dark:border-[#38BDF8]/35 dark:bg-[#0B1E38] dark:text-[#38BDF8] dark:hover:bg-[#38BDF8] dark:hover:text-[#071426] sm:inline-flex"
          >
            {isGeneratingPdf ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            <span>{isGeneratingPdf ? 'Preparing...' : 'Portfolio PDF'}</span>
          </button>

          <a
            href="#contact"
            className="hidden rounded-lg bg-[#155EEF] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1249C4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] md:inline-flex"
          >
            Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-700 transition-colors hover:border-[#155EEF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] dark:border-[#1D3557] dark:bg-[#0B1E38] dark:text-slate-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 dark:border-[#1D3557] dark:bg-[#071426] lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleLinkClick}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#155EEF]/10 text-[#155EEF] dark:bg-[#155EEF]/20 dark:text-[#38BDF8]'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-[#0B1E38]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDownloadPortfolioPdf();
              }}
              disabled={isGeneratingPdf}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-[#155EEF]/40 bg-[#155EEF]/10 px-3 py-2.5 text-sm font-semibold text-[#155EEF] dark:border-[#38BDF8]/40 dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]"
            >
              {isGeneratingPdf ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Preparing your portfolio PDF...</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>DOWNLOAD PORTFOLIO PDF</span>
                </>
              )}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
