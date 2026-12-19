import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  Box,
  Brain,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Map as MapIcon,
  Microchip,
  Server,
  Terminal,
  Wifi,
  Zap,
} from 'lucide-react';
import { PORTFOLIO_DATA, type SkillItem } from '../data/portfolioData';

type SkillFilter = 'All' | SkillItem['category'];

const SKILL_CATEGORIES: SkillFilter[] = [
  'All',
  'Programming',
  'Electronics & Embedded',
  'Tools & Technologies',
];

function getSkillIcon(key: string) {
  switch (key) {
    case 'terminal':
      return Terminal;
    case 'code':
      return Code2;
    case 'activity':
      return Activity;
    case 'database':
      return Database;
    case 'cpu':
      return Cpu;
    case 'circuit':
      return Zap;
    case 'microchip':
      return Microchip;
    case 'wifi':
      return Wifi;
    case 'layers':
      return Layers;
    case 'layout':
      return Layout;
    case 'server':
      return Server;
    case 'map':
      return MapIcon;
    case 'brain':
      return Brain;
    case 'chart':
      return BarChart3;
    case 'globe':
      return Globe;
    case 'git':
      return GitBranch;
    case 'box':
      return Box;
    default:
      return Code2;
  }
}

function sourceBadgeStyle(source: SkillItem['verificationSource']) {
  switch (source) {
    case 'GitHub Repo':
      return 'bg-[#155EEF]/10 text-[#155EEF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8] border-[#155EEF]/25 dark:border-[#38BDF8]/25';
    case 'Certification':
      return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25';
    default:
      return 'bg-slate-200/70 text-slate-700 dark:bg-[#13294B] dark:text-slate-200 border-slate-300/70 dark:border-[#24426B]';
  }
}

/**
 * Section 3 — Technical Skills grouped by Programming, Electronics & Embedded,
 * and Tools & Technologies without fabricated proficiency percentages.
 */
export function SkillsSection() {
  const [filter, setFilter] = useState<SkillFilter>('All');

  const visibleCategories: SkillItem['category'][] =
    filter === 'All'
      ? ['Programming', 'Electronics & Embedded', 'Tools & Technologies']
      : [filter];

  return (
    <section
      id="skills"
      className="border-y border-slate-200/80 bg-slate-100/60 py-16 dark:border-[#1D3557]/70 dark:bg-[#050F1E]/75 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#155EEF] dark:text-[#38BDF8]">
              03 // Capabilities &amp; Stack
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#071426] dark:text-white sm:text-3xl">
              Technical Skills
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              Technologies demonstrated across public GitHub repositories, MathWorks coursework,
              and core Electronics &amp; Communication Engineering focus areas—without inflated percentages.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter technical skills by category"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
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

        <div className="mt-10 space-y-10">
          {visibleCategories.map((category) => {
            const items = PORTFOLIO_DATA.skills.filter((s) => s.category === category);
            return (
              <div key={category}>
                <div className="mb-4 flex items-center gap-3">
                  <h3 className="font-display text-lg font-bold text-[#071426] dark:text-white">
                    {category}
                  </h3>
                  <span className="rounded-md bg-slate-200/80 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-[#0D213F] dark:text-[#38BDF8]">
                    {items.length}
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {items.map((skill, idx) => {
                    const Icon = getSkillIcon(skill.iconKey);
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.3, delay: idx * 0.03 }}
                        className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white/95 p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#155EEF]/60 dark:border-[#1D3557] dark:bg-[#0B1B33]/90 dark:hover:border-[#38BDF8]/60"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#155EEF]/20 bg-[#155EEF]/10 text-[#155EEF] transition-colors group-hover:bg-[#155EEF] group-hover:text-white dark:border-[#38BDF8]/25 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8] dark:group-hover:bg-[#38BDF8] dark:group-hover:text-[#071426]">
                              <Icon className="h-4.5 w-4.5" />
                            </span>
                            <span
                              className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${sourceBadgeStyle(
                                skill.verificationSource
                              )}`}
                            >
                              {skill.verificationSource}
                            </span>
                          </div>
                          <h4 className="font-display mt-3 text-base font-bold text-[#071426] dark:text-white">
                            {skill.name}
                          </h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {skill.verificationNote}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
