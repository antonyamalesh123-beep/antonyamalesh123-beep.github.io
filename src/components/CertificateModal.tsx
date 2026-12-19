import { useState } from 'react';
import { Award, Calendar, CheckCircle2, Maximize2, Minimize2, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DATA, type CertificationItem } from '../data/portfolioData';
import { ModalFrame } from './ModalFrame';

interface CertificateModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

/**
 * Interactive Certificate Viewer Modal displaying verified credential details
 * and supporting uploaded PDF/image assets without fabricating credential IDs.
 */
export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const [expanded, setExpanded] = useState(false);

  if (!certificate) return null;

  return (
    <ModalFrame
      open={Boolean(certificate)}
      onClose={onClose}
      title={certificate.title}
      subtitle={`${certificate.issuer} • ${certificate.completion} Completion`}
      maxWidthClass={expanded ? 'max-w-5xl' : 'max-w-3xl'}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Verified Completion: {certificate.completion}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 font-mono text-xs text-slate-700 dark:bg-[#071426] dark:text-slate-300">
              <Calendar className="h-3.5 w-3.5 text-[#155EEF] dark:text-[#38BDF8]" />
              {certificate.date}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#155EEF] dark:border-[#1D3557] dark:text-slate-200"
          >
            {expanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            <span>{expanded ? 'Standard View' : 'Expand Viewer'}</span>
          </button>
        </div>

        {/* Certificate Render Surface */}
        {certificate.imageStatus === 'uploaded-asset' && certificate.imageUrl ? (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#071426] dark:border-[#1D3557]">
            <img
              src={certificate.imageUrl}
              alt={`${certificate.title} certificate`}
              className="w-full object-contain"
            />
          </div>
        ) : (
          <div className="rounded-2xl border-2 border-[#155EEF]/40 bg-gradient-to-br from-[#071426] via-[#0B1E38] to-[#0E2B50] p-6 text-white shadow-lg sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#155EEF]/25 text-[#38BDF8] ring-1 ring-[#38BDF8]/40">
                  <Award className="h-6 w-6" />
                </span>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-[#38BDF8]">
                    {certificate.issuer}
                  </div>
                  <div className="text-xs text-slate-300">Official Completion Record</div>
                </div>
              </div>
              <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-slate-200">
                Credential Scan: Pending File Upload
              </span>
            </div>

            <div className="my-8 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                Certificate of Completion Record
              </p>
              <h4 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {certificate.title}
              </h4>
              <p className="mt-4 text-sm text-slate-300">
                Issued to <strong className="text-white">{PORTFOLIO_DATA.profile.fullName}</strong>
              </p>
              <p className="mt-2 font-mono text-xs text-[#38BDF8]">
                Completion: {certificate.completion} • Date: {certificate.date}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-slate-300">
              <span>Status: Verified by User Input (No Fake ID Generated)</span>
              <span className="font-mono text-[11px] text-[#38BDF8]">
                Add PDF/PNG in public/certificates/
              </span>
            </div>
          </div>
        )}

        {/* Skills & Notes */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-[#1D3557] dark:bg-[#071426]">
          <h5 className="font-display text-sm font-bold text-[#071426] dark:text-white">
            Core Competencies Covered
          </h5>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {certificate.skillsCovered.map((skill) => (
              <div
                key={skill}
                className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#155EEF] dark:text-[#38BDF8]" />
                <span>{skill}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-500 dark:border-[#1D3557] dark:text-slate-400">
            {certificate.notes}
          </p>
        </div>
      </div>
    </ModalFrame>
  );
}
