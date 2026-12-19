import { Download, Printer } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ModalFrame } from './ModalFrame';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Functional Resume Preview & Print-to-PDF modal generated strictly from verified data
 * (with clearly marked editable placeholders until official PDF/institution details are supplied).
 */
export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { profile, featuredProjects, certifications, education, skills } = PORTFOLIO_DATA;

  const handleDownloadSummary = () => {
    const lines = [
      `${profile.fullName.toUpperCase()}`,
      profile.identityLine,
      `GitHub: https://github.com/antonyamalesh123-beep`,
      `LinkedIn: https://www.linkedin.com/in/antony-amalesh-975347431`,
      `Email: [Pending Confirmation]`,
      '',
      'SUMMARY',
      profile.heroIntro,
      '',
      'EDUCATION',
      `${education[0].department} | Institution: [Pending Confirmation] | Period: [Pending Confirmation]`,
      '',
      'FEATURED VERIFIED PROJECTS',
      ...featuredProjects.map(
        (p) => `- ${p.title}: ${p.shortDescription}\n  Live: ${p.liveUrl}\n  Repo: ${p.githubUrl}`
      ),
      '',
      'CERTIFICATIONS',
      ...certifications.map((c) => `- ${c.title} | ${c.issuer} | ${c.completion} | ${c.date}`),
      '',
      'TECHNICAL SKILLS',
      `- Programming: ${skills.filter((s) => s.category === 'Programming').map((s) => s.name).join(', ')}`,
      `- Electronics & Embedded: ${skills.filter((s) => s.category === 'Electronics & Embedded').map((s) => s.name).join(', ')}`,
      `- Tools & Technologies: ${skills.filter((s) => s.category === 'Tools & Technologies').map((s) => s.name).join(', ')}`,
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Antony_Amalesh_J_Resume_Summary.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ModalFrame
      open={open}
      onClose={onClose}
      title="Resume Preview & Export"
      subtitle="Strictly compiled from verified profile data (Print / Save as PDF)"
      maxWidthClass="max-w-4xl"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-[#1D3557] dark:bg-[#071426]">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Use <strong>Print / Save as PDF</strong> for a clean PDF copy, or attach a custom PDF in{' '}
            <code className="rounded bg-slate-200 px-1 py-0.5 dark:bg-[#0B1B33]">
              public/resume.pdf
            </code>
            .
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#155EEF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1249C4]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadSummary}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-[#155EEF] dark:border-[#24426B] dark:bg-[#0B1B33] dark:text-slate-200"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download .TXT</span>
            </button>
          </div>
        </div>

        {/* Printable Document Surface */}
        <div
          id="printable-resume"
          className="rounded-xl border border-slate-300 bg-white p-6 text-[#071426] shadow-sm sm:p-8"
        >
          <header className="border-b-2 border-[#155EEF] pb-4">
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#071426]">
              {profile.fullName.toUpperCase()}
            </h1>
            <p className="mt-1 text-xs font-semibold text-[#155EEF]">{profile.identityLine}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-slate-600">
              <span>GitHub: github.com/antonyamalesh123-beep</span>
              <span>LinkedIn: linkedin.com/in/antony-amalesh-975347431</span>
              <span>Email: [Pending Confirmation]</span>
            </div>
          </header>

          <div className="mt-5 space-y-5 text-xs leading-relaxed text-slate-700">
            <section>
              <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#155EEF]">
                Profile Summary
              </h2>
              <p className="mt-1.5">{profile.heroIntro}</p>
            </section>

            <section>
              <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#155EEF]">
                Education
              </h2>
              <div className="mt-1.5">
                <p className="font-semibold text-[#071426]">{education[0].department}</p>
                <p className="text-slate-600">
                  Institution: [Pending Confirmation] • Academic Period: [Pending Confirmation]
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#155EEF]">
                Verified Technical Projects
              </h2>
              <div className="mt-2 space-y-3">
                {featuredProjects.map((project) => (
                  <div key={project.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <strong className="text-sm text-[#071426]">{project.title}</strong>
                      <span className="font-mono text-[10px] text-slate-500">
                        {project.liveUrl}
                      </span>
                    </div>
                    <p className="mt-0.5">{project.shortDescription}</p>
                    <p className="mt-0.5 font-mono text-[10px] text-slate-600">
                      Stack: {project.technologies.join(' • ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#155EEF]">
                Technical Skills
              </h2>
              <div className="mt-1.5 space-y-1">
                <p>
                  <strong>Programming:</strong>{' '}
                  {skills
                    .filter((s) => s.category === 'Programming')
                    .map((s) => s.name)
                    .join(', ')}
                </p>
                <p>
                  <strong>Electronics &amp; Embedded:</strong>{' '}
                  {skills
                    .filter((s) => s.category === 'Electronics & Embedded')
                    .map((s) => s.name)
                    .join(', ')}
                </p>
                <p>
                  <strong>Tools &amp; Web Technologies:</strong>{' '}
                  {skills
                    .filter((s) => s.category === 'Tools & Technologies')
                    .map((s) => s.name)
                    .join(', ')}
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#155EEF]">
                Certifications
              </h2>
              {certifications.map((cert) => (
                <p key={cert.id} className="mt-1.5">
                  <strong>{cert.title}</strong> — {cert.issuer} ({cert.completion} completion,{' '}
                  {cert.date})
                </p>
              ))}
            </section>
          </div>
        </div>
      </div>
    </ModalFrame>
  );
}
