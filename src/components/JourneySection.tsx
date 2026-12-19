import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

/**
 * Section 9 — My Journey visual timeline highlighting engineering growth.
 */
export function JourneySection() {
  return (
    <section id="journey" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
      <div className="mb-10 max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#155EEF] dark:text-[#38BDF8]">
          08 // Engineering Roadmap
        </span>
        <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#071426] dark:text-white sm:text-3xl">
          My Journey
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          From learning foundational C programming and exploring ECE hardware to deploying
          full-stack web and AI applications.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PORTFOLIO_DATA.journey.map((step, index) => (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-sm transition-colors hover:border-[#155EEF]/50 dark:border-[#1D3557] dark:bg-[#0B1B33]/85 dark:hover:border-[#38BDF8]/50"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[#155EEF] dark:text-[#38BDF8]">
                  {step.phase}
                </span>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-[#071426] dark:text-slate-300">
                  {step.timeframe}
                </span>
              </div>

              <h3 className="font-display mt-3 text-lg font-bold text-[#071426] dark:text-white">
                {step.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {step.description}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-slate-200 pt-4 dark:border-[#1D3557]">
              <Compass className="mr-1 h-3.5 w-3.5 text-[#155EEF] dark:text-[#38BDF8]" />
              {step.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-[#1D3557] dark:bg-[#071426] dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
