import { motion } from 'framer-motion';
import { AlertCircle, BookOpen, CheckCircle2, Compass, Cpu, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

/**
 * Section 2 — About Me & Section 8 — Education
 * Clearly separates verified engineering background from pending confirmation fields.
 */
export function AboutEducationSection() {
  const { about, education } = PORTFOLIO_DATA;

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* SECTION 2: ABOUT ME */}
      <section id="about" className="mb-20">
        <div className="mb-10 max-w-3xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#155EEF] dark:text-[#38BDF8]">
            01 // About Me
          </span>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#071426] dark:text-white sm:text-3xl">
            Bridging Electronics Hardware &amp; Practical Software
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur-md dark:border-[#1D3557] dark:bg-[#0B1B33]/80 sm:p-8 lg:col-span-7"
          >
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#155EEF] dark:text-[#38BDF8]">
              <Compass className="h-4 w-4" />
              <span>Engineering Perspective</span>
            </div>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-[#E5E7EB]/90 sm:text-base">
              {about.summaryParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-[#1D3557] dark:bg-[#071426]/80">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Verified GitHub Bio
              </div>
              <p className="mt-1 font-mono text-xs text-[#071426] dark:text-[#38BDF8]">
                {PORTFOLIO_DATA.profile.githubBio}
              </p>
            </div>
          </motion.div>

          {/* Structured Engineering Pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {about.pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="rounded-xl border border-slate-200 bg-white/90 p-5 shadow-sm transition-colors hover:border-[#155EEF]/50 dark:border-[#1D3557] dark:bg-[#0B1B33]/80 dark:hover:border-[#38BDF8]/50"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#155EEF]/10 font-mono text-xs font-bold text-[#155EEF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#071426] dark:text-white sm:text-base">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: EDUCATION */}
      <section id="education">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#155EEF] dark:text-[#38BDF8]">
              02 // Academic Background
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#071426] dark:text-white sm:text-3xl">
              Education
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-medium text-amber-700 dark:text-amber-300">
            <AlertCircle className="h-3.5 w-3.5" />
            Editable Fields Marked Until Institution Verified
          </span>
        </div>

        <div className="grid gap-6">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur-md dark:border-[#1D3557] dark:bg-[#0B1B33]/85 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#155EEF]/30 bg-[#155EEF]/10 text-[#155EEF] dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" />
                        Verified Field of Study: ECE
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-700 dark:text-amber-300">
                        Institution &amp; Years: Editable
                      </span>
                    </div>
                    <h3 className="font-display mt-2 text-lg font-bold text-[#071426] dark:text-white sm:text-xl">
                      {edu.department}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{edu.degree}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-4 border-t border-slate-200 pt-5 dark:border-[#1D3557] sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-[#071426]">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Department</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#071426] dark:text-white">
                    {edu.department}
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-[#071426]">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                    <Cpu className="h-3.5 w-3.5" />
                    <span>Degree</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#071426] dark:text-white">
                    Undergraduate ECE (Editable)
                  </div>
                </div>

                <div className="rounded-xl border border-dashed border-amber-500/40 bg-amber-500/5 p-3.5">
                  <div className="font-mono text-[11px] uppercase text-amber-700 dark:text-amber-300">
                    Institution
                  </div>
                  <div className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">
                    {edu.institution}
                  </div>
                </div>

                <div className="rounded-xl border border-dashed border-amber-500/40 bg-amber-500/5 p-3.5">
                  <div className="font-mono text-[11px] uppercase text-amber-700 dark:text-amber-300">
                    Academic Period
                  </div>
                  <div className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">
                    {edu.academicPeriod}
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {edu.notes}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
