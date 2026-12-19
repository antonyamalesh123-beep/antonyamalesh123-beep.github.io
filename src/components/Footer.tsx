import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function Footer() {
  const github = PORTFOLIO_DATA.socials.find((s) => s.id === 'github');
  const linkedin = PORTFOLIO_DATA.socials.find((s) => s.id === 'linkedin');

  return (
    <footer className="border-t border-slate-200 bg-white py-8 text-xs text-slate-600 dark:border-[#1D3557] dark:bg-[#071426] dark:text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-bold text-[#071426] dark:text-white">
            {PORTFOLIO_DATA.profile.fullName}
          </p>
          <p className="mt-0.5">
            ECE Student • Embedded Systems &amp; IoT Enthusiast • Software Developer
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {github?.href && (
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-[#155EEF] dark:text-slate-300 dark:hover:text-[#38BDF8]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          )}
          {linkedin?.href && (
            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-[#155EEF] dark:text-slate-300 dark:hover:text-[#38BDF8]"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          )}
          <span className="font-mono text-[11px] text-slate-500">
            Verified Data &amp; Transparent Drafts
          </span>
        </div>
      </div>
    </footer>
  );
}
