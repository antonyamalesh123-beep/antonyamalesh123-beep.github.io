import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  Globe,
  Layers,
  Server,
  Target,
  Wrench,
} from 'lucide-react';
import type { FeaturedProject } from '../data/portfolioData';
import { ModalFrame } from './ModalFrame';

interface ProjectModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

/**
 * Detailed engineering case study modal covering overview, problem statement,
 * objectives, tech stack, implementation details, live vs. backend boundaries,
 * challenges, future roadmap, and interactive screenshot gallery.
 */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeScreenshot, setActiveScreenshot] = useState(0);

  useEffect(() => {
    setActiveScreenshot(0);
  }, [project?.id]);

  if (!project) return null;

  const currentShot = project.screenshots[activeScreenshot] ?? project.screenshots[0];

  return (
    <ModalFrame
      open={Boolean(project)}
      onClose={onClose}
      title={project.title}
      subtitle={`${project.subtitle} • ${project.badge}`}
    >
      <div className="space-y-7">
        {/* Interactive Screenshot Gallery */}
        <div>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#071426] dark:border-[#1D3557]">
            <img
              src={currentShot.src}
              alt={currentShot.alt}
              className="max-h-[420px] w-full object-contain bg-[#071426]"
            />
            <div className="border-t border-white/10 bg-[#071426] px-4 py-2.5 text-xs text-slate-200">
              {currentShot.caption}
            </div>
          </div>

          {project.screenshots.length > 1 && (
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {project.screenshots.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setActiveScreenshot(idx)}
                  className={`overflow-hidden rounded-lg border text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                    idx === activeScreenshot
                      ? 'border-[#155EEF] ring-2 ring-[#155EEF]/30 dark:border-[#38BDF8] dark:ring-[#38BDF8]/30'
                      : 'border-slate-200 opacity-75 hover:opacity-100 dark:border-[#1D3557]'
                  }`}
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="h-20 w-full object-cover object-top"
                  />
                  <div className="truncate bg-slate-50 px-2 py-1 font-mono text-[10px] text-slate-700 dark:bg-[#071426] dark:text-slate-300">
                    {shot.caption.split('—')[0].trim()}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Action Links & Test Status */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-[#1D3557] dark:bg-[#071426]">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#155EEF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1249C4]"
            >
              <span>Open Live Website</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-[#155EEF] dark:border-[#24426B] dark:bg-[#0B1B33] dark:text-slate-200"
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>GitHub Repository</span>
            </a>
          </div>
          <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
            {project.testSummary}
          </span>
        </div>

        {/* Overview & Problem Statement */}
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-4 dark:border-[#1D3557]">
            <h4 className="font-display text-sm font-bold text-[#071426] dark:text-white">
              Project Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.overview}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4 dark:border-[#1D3557]">
            <h4 className="font-display text-sm font-bold text-[#071426] dark:text-white">
              Problem Statement
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.problemStatement}
            </p>
          </div>
        </div>

        {/* Main Objectives & Technologies */}
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-4 dark:border-[#1D3557]">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-[#155EEF] dark:text-[#38BDF8]" />
              <h4 className="font-display text-sm font-bold text-[#071426] dark:text-white">
                Main Objectives
              </h4>
            </div>
            <ul className="mt-3 space-y-2">
              {project.objectives.map((obj) => (
                <li
                  key={obj}
                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 dark:border-[#1D3557]">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-[#155EEF] dark:text-[#38BDF8]" />
              <h4 className="font-display text-sm font-bold text-[#071426] dark:text-white">
                Technologies Used
              </h4>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-[#1D3557] dark:bg-[#071426] dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Features & Implementation Details */}
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-4 dark:border-[#1D3557]">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#155EEF] dark:text-[#38BDF8]" />
              <h4 className="font-display text-sm font-bold text-[#071426] dark:text-white">
                Verified Features
              </h4>
            </div>
            <ul className="mt-3 space-y-2">
              {project.verifiedFeatures.map((feat) => (
                <li
                  key={feat}
                  className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm"
                >
                  • {feat}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 dark:border-[#1D3557]">
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-[#155EEF] dark:text-[#38BDF8]" />
              <h4 className="font-display text-sm font-bold text-[#071426] dark:text-white">
                Implementation Architecture
              </h4>
            </div>
            <ul className="mt-3 space-y-2">
              {project.implementationDetails.map((detail) => (
                <li
                  key={detail}
                  className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm"
                >
                  • {detail}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Live Static Website vs Backend-Required Comparison */}
        <div className="rounded-xl border border-[#155EEF]/35 bg-[#155EEF]/5 p-5 dark:border-[#38BDF8]/35 dark:bg-[#071426]">
          <h4 className="font-display text-sm font-bold text-[#071426] dark:text-white sm:text-base">
            Static Live Demo vs. Full Backend Scope
          </h4>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Clear separation between browser-executed capabilities on GitHub Pages and workflows requiring the Node.js server.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-500/30 bg-white p-4 dark:bg-[#0B1B33]">
              <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <Globe className="h-4 w-4" />
                <span>Works Live in Static GitHub Pages</span>
              </div>
              <ul className="mt-2.5 space-y-1.5">
                {project.liveStaticCapabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#EF4444]/30 bg-white p-4 dark:bg-[#0B1B33]">
              <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[#EF4444] dark:text-rose-400">
                <AlertCircle className="h-4 w-4" />
                <span>Requires Node.js Backend Server</span>
              </div>
              <ul className="mt-2.5 space-y-1.5">
                {project.backendRequiredCapabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200"
                  >
                    <Server className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EF4444] dark:text-rose-400" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Challenges & Future Improvements */}
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-4 dark:border-[#1D3557]">
            <h4 className="font-display text-sm font-bold text-[#071426] dark:text-white">
              Engineering Challenges
            </h4>
            <ul className="mt-2.5 space-y-1.5">
              {project.challenges.map((ch) => (
                <li
                  key={ch}
                  className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm"
                >
                  • {ch}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 dark:border-[#1D3557]">
            <h4 className="font-display text-sm font-bold text-[#071426] dark:text-white">
              Future Improvements
            </h4>
            <ul className="mt-2.5 space-y-1.5">
              {project.futureImprovements.map((imp) => (
                <li
                  key={imp}
                  className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm"
                >
                  • {imp}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </ModalFrame>
  );
}
