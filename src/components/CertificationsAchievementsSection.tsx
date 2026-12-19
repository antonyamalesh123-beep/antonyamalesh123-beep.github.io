import { motion } from 'framer-motion';
import {
  Award,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Eye,
  FilePlus2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA, type CertificationItem } from '../data/portfolioData';

interface CertificationsAchievementsSectionProps {
  onViewCertificate: (cert: CertificationItem) => void;
}

/**
 * Section 6 — Certifications Gallery & Section 7 — Verified Achievements Timeline.
 */
export function CertificationsAchievementsSection({
  onViewCertificate,
}: CertificationsAchievementsSectionProps) {
  return (
    <div className="border-y border-slate-200/80 bg-slate-100/60 py-16 dark:border-[#1D3557]/70 dark:bg-[#050F1E]/75 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* SECTION 6: CERTIFICATIONS */}
        <section id="certifications" className="mb-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#155EEF] dark:text-[#38BDF8]">
                06 // Verified Credentials
              </span>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#071426] dark:text-white sm:text-3xl">
                Certifications
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                Only verified training completions are displayed. Additional certificate scans and
                PDFs can be added directly to the gallery when supplied.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {PORTFOLIO_DATA.certifications.map((cert) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-[#1D3557] dark:bg-[#0B1B33]"
              >
                {/* Certificate Visual Preview (Honest Verified Record SVG) */}
                <div className="relative border-b border-slate-200 bg-[#071426] p-5 dark:border-[#1D3557]">
                  <div className="flex flex-col justify-between rounded-xl border border-[#155EEF]/40 bg-gradient-to-br from-[#0B1E38] via-[#071426] to-[#0E294D] p-5 text-white">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#38BDF8]">
                        {cert.issuer}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                        <ShieldCheck className="h-3 w-3" />
                        {cert.completion} Completed
                      </span>
                    </div>

                    <div className="my-5">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Verified Course Record
                      </div>
                      <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-white">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-300">
                        Awarded to <strong className="text-white">{PORTFOLIO_DATA.profile.fullName}</strong>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[11px] text-slate-300">
                      <span>Completed: {cert.date}</span>
                      <span className="text-[#38BDF8]">PDF / Image Scan Ready</span>
                    </div>
                  </div>
                </div>

                {/* Card Metadata & Action */}
                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-display text-lg font-bold text-[#071426] dark:text-white">
                        {cert.title}
                      </h4>
                      <p className="text-xs font-medium text-[#155EEF] dark:text-[#38BDF8]">
                        {cert.issuer}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-[#155EEF] dark:text-[#38BDF8]" />
                      <span>{cert.date}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cert.skillsCovered.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[10px] text-slate-700 dark:border-[#1D3557] dark:bg-[#071426] dark:text-slate-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-[#1D3557]">
                    <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      Completion: {cert.completion}
                    </span>
                    <button
                      type="button"
                      onClick={() => onViewCertificate(cert)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#155EEF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1249C4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View Certificate</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}

            {/* Future Certificate Drop-In Slot */}
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/50 p-8 text-center dark:border-[#24426B] dark:bg-[#0B1B33]/40">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#155EEF]/10 text-[#155EEF] dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                <FilePlus2 className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-4 text-lg font-bold text-[#071426] dark:text-white">
                Additional Certificates Ready to Add
              </h3>
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                No fabricated IDs or placeholder dates are generated. Additional workshop, NPTEL,
                Embedded/IoT, or MathWorks certificates can be added into{' '}
                <code className="rounded bg-slate-200/80 px-1.5 py-0.5 dark:bg-[#071426]">
                  src/data/portfolioData.ts
                </code>{' '}
                with matching PDF/PNG files.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 7: ACHIEVEMENTS */}
        <section id="achievements">
          <div className="mb-8">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#155EEF] dark:text-[#38BDF8]">
              07 // Verified Milestones
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#071426] dark:text-white sm:text-3xl">
              Achievements &amp; Technical Milestones
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              Documented certifications and deployed engineering builds, without inventing awards or
              treating routine repository setup as an honor.
            </p>
          </div>

          <div className="relative space-y-6 before:absolute before:bottom-2 before:left-5 before:top-2 before:w-0.5 before:bg-slate-200 dark:before:bg-[#1D3557] sm:before:left-6">
            {PORTFOLIO_DATA.achievements.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="relative pl-14 sm:pl-16"
              >
                <span
                  className={`absolute left-2.5 top-5 flex h-6 w-6 items-center justify-center rounded-full border-2 sm:left-3.5 ${
                    item.verified
                      ? 'border-[#155EEF] bg-white text-[#155EEF] dark:border-[#38BDF8] dark:bg-[#071426] dark:text-[#38BDF8]'
                      : 'border-amber-500 bg-white text-amber-600 dark:bg-[#071426] dark:text-amber-300'
                  }`}
                >
                  {item.verified ? (
                    item.type === 'Certification' ? (
                      <Award className="h-3.5 w-3.5" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5" />
                    )
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                </span>

                <div
                  className={`rounded-2xl border p-5 shadow-sm transition-colors ${
                    item.verified
                      ? 'border-slate-200 bg-white dark:border-[#1D3557] dark:bg-[#0B1B33]/90'
                      : 'border-dashed border-amber-500/40 bg-amber-500/5'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                          item.verified
                            ? 'bg-[#155EEF]/10 text-[#155EEF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]'
                            : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {item.type}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {item.date}
                      </span>
                    </div>

                    {item.referenceUrl ? (
                      <a
                        href={item.referenceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#155EEF] hover:underline dark:text-[#38BDF8]"
                      >
                        <span>{item.referenceLabel}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      item.referenceLabel && (
                        <button
                          type="button"
                          onClick={() => onViewCertificate(PORTFOLIO_DATA.certifications[0])}
                          className="font-mono text-xs font-semibold text-[#155EEF] hover:underline dark:text-[#38BDF8]"
                        >
                          {item.referenceLabel}
                        </button>
                      )
                    )}
                  </div>

                  <h3 className="font-display mt-2 text-base font-bold text-[#071426] dark:text-white sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.summary}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
