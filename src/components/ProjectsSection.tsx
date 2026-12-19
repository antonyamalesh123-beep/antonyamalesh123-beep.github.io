import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Eye,
  FolderGit2,
  Layers,
  Server,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA, type FeaturedProject } from '../data/portfolioData';

type ProjectFilter = 'All' | 'AI & GIS Web' | 'Full-Stack & APIs' | 'Embedded & IoT Drafts';

const PROJECT_FILTERS: ProjectFilter[] = [
  'All',
  'AI & GIS Web',
  'Full-Stack & APIs',
  'Embedded & IoT Drafts',
];

interface ProjectsSectionProps {
  onExploreProject: (project: FeaturedProject) => void;
}

/**
 * Section 4 — Featured Projects (verified GitHub deployments) &
 * Section 5 — Other Engineering Projects (transparent Embedded & IoT drafts awaiting confirmation).
 */
export function ProjectsSection({ onExploreProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const showFeatured =
    activeFilter === 'All' ||
    activeFilter === 'AI & GIS Web' ||
    activeFilter === 'Full-Stack & APIs';

  const filteredFeatured = PORTFOLIO_DATA.featuredProjects.filter(
    (p) => activeFilter === 'All' || p.category === activeFilter
  );

  const showDrafts =
    activeFilter === 'All' || activeFilter === 'Embedded & IoT Drafts';

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
      {/* Header + Filter Controls */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#155EEF] dark:text-[#38BDF8]">
            04 // Engineering Portfolio
          </span>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#071426] dark:text-white sm:text-3xl">
            Featured &amp; Engineering Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Deployed public repositories inspected directly from source code and live demos,
            alongside hardware &amp; IoT drafts awaiting full documentation.
          </p>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_FILTERS.map((category) => {
            const active = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(category)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                  active
                    ? 'bg-[#155EEF] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-[#155EEF] dark:border-[#1D3557] dark:bg-[#0B1B33] dark:text-slate-300 dark:hover:border-[#38BDF8]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 4: FEATURED PROJECTS */}
      {showFeatured && filteredFeatured.length > 0 && (
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {filteredFeatured.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-sm transition-all hover:border-[#155EEF]/60 dark:border-[#1D3557] dark:bg-[#0B1B33]/90 dark:hover:border-[#38BDF8]/60"
            >
              {/* Primary Screenshot Banner */}
              <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-200 bg-[#071426] dark:border-[#1D3557]">
                <img
                  src={project.screenshots[0].src}
                  alt={project.screenshots[0].alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071426]/85 via-transparent to-transparent" />
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-[#38BDF8]/40 bg-[#071426]/85 px-3 py-1 font-mono text-[10px] font-semibold text-[#38BDF8] backdrop-blur-sm">
                    {project.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
                    <CheckCircle2 className="h-3 w-3" />
                    Live &amp; Verified
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
                  <span className="font-mono text-[11px]">{project.screenshots.length} Live Captures</span>
                  <span className="rounded bg-[#071426]/80 px-2 py-0.5 font-mono text-[10px] text-[#38BDF8]">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#071426] dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#155EEF] dark:text-[#38BDF8]">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.shortDescription}
                </p>

                {/* Verified Capabilities */}
                <div className="mt-5">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Verified Capabilities
                  </div>
                  <ul className="mt-2 space-y-1.5">
                    {project.verifiedFeatures.slice(0, 4).map((feat) => {
                      const [lead] = feat.split(':');
                      return (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200"
                        >
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#155EEF] dark:text-[#38BDF8]" />
                          <span>
                            <strong className="font-semibold">{lead}:</strong>
                            {feat.slice(lead.length + 1)}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Static vs Backend Clarification Pill */}
                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-[#1D3557] dark:bg-[#071426]/80">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#071426] dark:text-[#38BDF8]">
                    <Server className="h-3.5 w-3.5" />
                    <span>Static Demo vs. Backend Scope</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    <strong className="text-emerald-700 dark:text-emerald-400">Works Live:</strong>{' '}
                    {project.liveStaticCapabilities[0]}; {project.liveStaticCapabilities[1]}.
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    <strong className="text-[#EF4444] dark:text-rose-400">Requires Backend:</strong>{' '}
                    {project.backendRequiredCapabilities[0]}.
                  </p>
                </div>

                {/* Tech Chips */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 dark:border-[#1D3557] dark:bg-[#071426] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 6 && (
                    <span className="rounded-md px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      +{project.technologies.length - 6} more
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-200 pt-5 dark:border-[#1D3557]">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#155EEF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1249C4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#155EEF] hover:text-[#155EEF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] dark:border-[#24426B] dark:bg-[#071426] dark:text-slate-200 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" />
                    <span>View Source Code</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onExploreProject(project)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#155EEF]/30 bg-[#155EEF]/10 px-4 py-2 text-xs font-semibold text-[#155EEF] transition-colors hover:bg-[#155EEF] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8] dark:hover:bg-[#38BDF8] dark:hover:text-[#071426] sm:ml-auto sm:w-auto"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Explore Project</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* SECTION 5: OTHER ENGINEERING PROJECTS (DRAFT / VERIFICATION NEEDED) */}
      {showDrafts && (
        <section id="other-projects" className="mt-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-12 dark:border-[#1D3557]">
            <div>
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-[#155EEF] dark:text-[#38BDF8]" />
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#155EEF] dark:text-[#38BDF8]">
                  05 // Embedded &amp; IoT Concepts
                </span>
              </div>
              <h3 className="font-display mt-1.5 text-xl font-bold text-[#071426] dark:text-white sm:text-2xl">
                Other Engineering Projects (Drafts Awaiting Verification)
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Candidate electronics and IoT projects listed transparently as drafts until hardware specs,
                source code, and photos are confirmed.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-medium text-amber-700 dark:text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5" />
              3 Editable Draft Entries
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {PORTFOLIO_DATA.otherEngineeringDrafts.map((draft, idx) => (
              <motion.div
                key={draft.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="flex flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50/75 p-5 dark:border-[#2A4A77] dark:bg-[#0B1B33]/55"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                      {draft.status}
                    </span>
                    <Layers className="h-4 w-4 text-slate-400" />
                  </div>

                  <h4 className="font-display mt-3 text-lg font-bold text-[#071426] dark:text-white">
                    {draft.title}
                  </h4>

                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {draft.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {draft.plannedFocus.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-[#1D3557] dark:bg-[#071426] dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-200/80 pt-3.5 dark:border-[#1D3557]">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                    Details Needed to Publish
                  </div>
                  <ul className="mt-1.5 space-y-1">
                    {draft.confirmationNeeded.map((item) => (
                      <li key={item} className="text-[11px] text-slate-600 dark:text-slate-300">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
