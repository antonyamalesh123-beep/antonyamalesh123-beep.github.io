import type { CSSProperties, ReactNode } from 'react';
import { PORTFOLIO_DATA, type FeaturedProject } from '../data/portfolioData';

export const PDF_PAGE_WIDTH = 794;
export const PDF_PAGE_HEIGHT = 1123;

const C = {
  navy: '#071426',
  card: '#0B1D36',
  cardAlt: '#09182E',
  border: '#1D3557',
  royal: '#155EEF',
  electric: '#38BDF8',
  red: '#EF4444',
  emerald: '#10B981',
  amber: '#F59E0B',
  white: '#FFFFFF',
  text: '#E5E7EB',
  muted: '#94A3B8',
};

const pageStyle: CSSProperties = {
  width: `${PDF_PAGE_WIDTH}px`,
  height: `${PDF_PAGE_HEIGHT}px`,
  boxSizing: 'border-box',
  padding: '32px 36px 56px 36px',
  backgroundColor: C.navy,
  backgroundImage:
    'linear-gradient(to right, rgba(56, 189, 248, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.04) 1px, transparent 1px)',
  backgroundSize: '42px 42px',
  color: C.text,
  fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
  position: 'relative',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
};

const cardStyle: CSSProperties = {
  backgroundColor: C.card,
  border: `1px solid ${C.border}`,
  borderRadius: '12px',
  padding: '14px 16px',
};

const pillStyle = (bg: string, color: string, borderColor: string): CSSProperties => ({
  display: 'inline-block',
  padding: '3px 8px',
  borderRadius: '6px',
  fontSize: '9.5px',
  fontWeight: 600,
  fontFamily: "'JetBrains Mono', monospace",
  backgroundColor: bg,
  color,
  border: `1px solid ${borderColor}`,
  lineHeight: 1.3,
});

function SectionHeading({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div style={{ borderBottom: `1px solid ${C.border}`, paddingBottom: '7px', marginBottom: '2px' }}>
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '9.5px',
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: C.electric,
        }}
      >
        {index}
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: '12px',
          marginTop: '2px',
        }}
      >
        <h2
          style={{
            margin: 0,
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '17px',
            fontWeight: 700,
            color: C.white,
            letterSpacing: '-0.01em',
          }}
        >
          {title}
        </h2>
        {subtitle && (
          <span style={{ fontSize: '10px', color: C.muted, fontFamily: "'JetBrains Mono', monospace" }}>
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}

function PageShell({ children, pageLabel }: { children: ReactNode; pageLabel: string }) {
  return (
    <div data-pdf-page={pageLabel} style={pageStyle}>
      {/* Subtle top engineering accent rule */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: `linear-gradient(90deg, ${C.royal} 0%, ${C.electric} 75%, ${C.red} 100%)`,
        }}
      />
      {children}
    </div>
  );
}

function ProjectCaseStudyPage({
  project,
  pageNumberLabel,
  sectionIndex,
}: {
  project: FeaturedProject;
  pageNumberLabel: string;
  sectionIndex: string;
}) {
  return (
    <PageShell pageLabel={pageNumberLabel}>
      <SectionHeading
        index={sectionIndex}
        title={project.title}
        subtitle={`${project.category} • Verified Repository & Live Deployment`}
      />

      {/* Project Header + Links */}
      <div
        style={{
          ...cardStyle,
          background: `linear-gradient(135deg, ${C.card} 0%, #0E2546 100%)`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          padding: '12px 16px',
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '5px' }}>
            <span style={pillStyle('rgba(56, 189, 248, 0.14)', C.electric, 'rgba(56, 189, 248, 0.35)')}>
              {project.badge}
            </span>
            <span style={pillStyle('rgba(16, 185, 129, 0.15)', '#6EE7B7', 'rgba(16, 185, 129, 0.35)')}>
              Live &amp; Verified
            </span>
          </div>
          <div style={{ fontSize: '12px', fontWeight: 600, color: C.white }}>{project.subtitle}</div>
          <p style={{ margin: '4px 0 0', fontSize: '10.5px', lineHeight: 1.45, color: C.text }}>
            {project.overview}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flexShrink: 0 }}>
          <a
            href={project.liveUrl}
            data-pdf-link={project.liveUrl}
            style={{
              display: 'inline-block',
              padding: '6px 11px',
              borderRadius: '7px',
              backgroundColor: C.royal,
              color: C.white,
              fontSize: '10px',
              fontWeight: 600,
              textDecoration: 'none',
              textAlign: 'center',
            }}
          >
            Live Website ↗
          </a>
          <a
            href={project.githubUrl}
            data-pdf-link={project.githubUrl}
            style={{
              display: 'inline-block',
              padding: '6px 11px',
              borderRadius: '7px',
              backgroundColor: C.cardAlt,
              border: `1px solid ${C.border}`,
              color: C.electric,
              fontSize: '10px',
              fontWeight: 600,
              textDecoration: 'none',
              textAlign: 'center',
            }}
          >
            GitHub Source ↗
          </a>
        </div>
      </div>

      {/* Screenshots Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${project.screenshots.length}, minmax(0, 1fr))`,
          gap: '10px',
        }}
      >
        {project.screenshots.map((shot) => (
          <div
            key={shot.src}
            style={{
              borderRadius: '9px',
              border: `1px solid ${C.border}`,
              backgroundColor: C.cardAlt,
              overflow: 'hidden',
            }}
          >
            <img
              src={shot.src}
              alt={shot.alt}
              style={{
                width: '100%',
                height: project.screenshots.length === 2 ? '136px' : '116px',
                objectFit: 'cover',
                objectPosition: 'top',
                display: 'block',
              }}
            />
            <div
              style={{
                padding: '5px 8px',
                fontSize: '8.5px',
                lineHeight: 1.3,
                color: C.text,
                borderTop: `1px solid ${C.border}`,
              }}
            >
              {shot.caption}
            </div>
          </div>
        ))}
      </div>

      {/* Problem & Objectives + Tech Stack */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <div style={cardStyle}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: C.white, fontFamily: "'Space Grotesk', sans-serif" }}>
            Problem Statement &amp; Objectives
          </div>
          <p style={{ margin: '5px 0 7px', fontSize: '9.5px', lineHeight: 1.4, color: C.text }}>
            {project.problemStatement}
          </p>
          <ul style={{ margin: 0, paddingLeft: '14px', fontSize: '9.2px', lineHeight: 1.4, color: C.muted }}>
            {project.objectives.slice(0, 3).map((obj) => (
              <li key={obj} style={{ marginBottom: '2px' }}>
                {obj}
              </li>
            ))}
          </ul>
        </div>

        <div style={cardStyle}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: C.white, fontFamily: "'Space Grotesk', sans-serif" }}>
            Verified Features &amp; Architecture
          </div>
          <ul style={{ margin: '6px 0 8px', paddingLeft: '14px', fontSize: '9.2px', lineHeight: 1.4, color: C.text }}>
            {project.verifiedFeatures.slice(0, 4).map((feat) => {
              const idx = feat.indexOf(':');
              const head = idx > -1 ? feat.slice(0, idx + 1) : '';
              const rest = idx > -1 ? feat.slice(idx + 1) : feat;
              return (
                <li key={feat} style={{ marginBottom: '2.5px' }}>
                  {head && <strong style={{ color: C.electric }}>{head}</strong>}
                  {rest}
                </li>
              );
            })}
          </ul>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
            {project.technologies.map((t) => (
              <span
                key={t}
                style={{
                  fontSize: '8.3px',
                  fontFamily: "'JetBrains Mono', monospace",
                  padding: '2px 5px',
                  borderRadius: '4px',
                  backgroundColor: C.navy,
                  border: `1px solid ${C.border}`,
                  color: C.text,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Live Static vs Backend + Challenges/Future */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <div style={{ ...cardStyle, borderColor: 'rgba(16, 185, 129, 0.35)', backgroundColor: '#081D2F' }}>
          <div style={{ fontSize: '10.5px', fontWeight: 700, color: '#6EE7B7', fontFamily: "'JetBrains Mono', monospace" }}>
            WORKS LIVE ON GITHUB PAGES (STATIC)
          </div>
          <ul style={{ margin: '5px 0 0', paddingLeft: '14px', fontSize: '9px', lineHeight: 1.42, color: C.text }}>
            {project.liveStaticCapabilities.slice(0, 4).map((c) => (
              <li key={c} style={{ marginBottom: '2px' }}>
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div style={{ ...cardStyle, borderColor: 'rgba(239, 68, 68, 0.35)', backgroundColor: '#15192F' }}>
          <div style={{ fontSize: '10.5px', fontWeight: 700, color: '#FCA5A5', fontFamily: "'JetBrains Mono', monospace" }}>
            REQUIRES NODE.JS BACKEND SERVER
          </div>
          <ul style={{ margin: '5px 0 0', paddingLeft: '14px', fontSize: '9px', lineHeight: 1.42, color: C.text }}>
            {project.backendRequiredCapabilities.map((c) => (
              <li key={c} style={{ marginBottom: '2px' }}>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{ ...cardStyle, padding: '10px 14px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <div>
            <div style={{ fontSize: '10px', fontWeight: 700, color: C.white }}>Engineering Challenges</div>
            <ul style={{ margin: '4px 0 0', paddingLeft: '14px', fontSize: '8.9px', lineHeight: 1.38, color: C.muted }}>
              {project.challenges.map((ch) => (
                <li key={ch}>{ch}</li>
              ))}
            </ul>
          </div>
          <div>
            <div style={{ fontSize: '10px', fontWeight: 700, color: C.white }}>Future Improvements &amp; Verification</div>
            <ul style={{ margin: '4px 0 0', paddingLeft: '14px', fontSize: '8.9px', lineHeight: 1.38, color: C.muted }}>
              {project.futureImprovements.slice(0, 2).map((imp) => (
                <li key={imp}>{imp}</li>
              ))}
              <li style={{ color: '#6EE7B7' }}>{project.testSummary}</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

/**
 * Dedicated multi-page A4 offscreen export view containing ALL sections of the portfolio
 * with consistent engineering styling, project screenshots, and clickable PDF link metadata.
 */
export function PdfExportDocument() {
  const { profile, socials, about, education, skills, featuredProjects, otherEngineeringDrafts, certifications, achievements, journey } =
    PORTFOLIO_DATA;

  const githubUrl = socials.find((s) => s.id === 'github')?.href ?? 'https://github.com/antonyamalesh123-beep';
  const linkedinUrl =
    socials.find((s) => s.id === 'linkedin')?.href ?? 'https://www.linkedin.com/in/antony-amalesh-975347431';
  const livePortfolioUrl = 'https://antonyamalesh123-beep.github.io/';

  const programmingSkills = skills.filter((s) => s.category === 'Programming');
  const embeddedSkills = skills.filter((s) => s.category === 'Electronics & Embedded');
  const toolsSkills = skills.filter((s) => s.category === 'Tools & Technologies');

  return (
    <div id="pdf-export-root" style={{ width: `${PDF_PAGE_WIDTH}px`, backgroundColor: C.navy }}>
      {/* =================================================================
          PAGE 1: HERO INTRODUCTION, SYSTEM DIAGRAM, ABOUT ME & EDUCATION
      ================================================================== */}
      <PageShell pageLabel="cover-about-education">
        {/* Hero Header Card */}
        <div
          style={{
            ...cardStyle,
            background: `linear-gradient(135deg, #091B36 0%, #0D264C 100%)`,
            border: `1px solid rgba(56, 189, 248, 0.35)`,
            padding: '18px 20px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <span style={pillStyle('rgba(21, 94, 239, 0.2)', C.electric, 'rgba(56, 189, 248, 0.35)')}>
                {profile.eyebrow}
              </span>
              <h1
                style={{
                  margin: '10px 0 4px',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '28px',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: C.white,
                }}
              >
                {profile.fullName.toUpperCase()}
              </h1>
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '14px',
                  fontWeight: 600,
                  color: C.electric,
                  lineHeight: 1.35,
                }}
              >
                &ldquo;{profile.heroHeadline}&rdquo;
              </div>
              <p style={{ margin: '9px 0 0', fontSize: '10.5px', lineHeight: 1.5, color: C.text }}>
                {profile.heroIntro}
              </p>
            </div>

            {/* Compact Circuit Visual */}
            <div
              style={{
                width: '212px',
                flexShrink: 0,
                backgroundColor: C.navy,
                border: `1px solid ${C.border}`,
                borderRadius: '10px',
                padding: '10px',
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '8.5px',
                  color: C.electric,
                  marginBottom: '6px',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <span>ECE LAB // ARCHITECTURE</span>
                <span style={{ color: C.red }}>● PWR</span>
              </div>
              <svg viewBox="0 0 210 118" width="190" height="106" style={{ display: 'block' }}>
                <rect width="210" height="118" rx="6" fill="#071426" />
                <path d="M58 34 H84 V52 H92" fill="none" stroke="#155EEF" strokeWidth="2" />
                <path d="M58 84 H84 V66 H92" fill="none" stroke="#38BDF8" strokeWidth="2" />
                <path d="M126 59 H150" fill="none" stroke="#38BDF8" strokeWidth="2" />
                <rect x="6" y="20" width="52" height="28" rx="5" fill="#0B1D36" stroke="#155EEF" strokeWidth="1.2" />
                <text x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  PCB/I/O
                </text>
                <rect x="6" y="70" width="52" height="28" rx="5" fill="#0B1D36" stroke="#38BDF8" strokeWidth="1.2" />
                <text x="32" y="87" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  C/MATLAB
                </text>
                <rect x="92" y="36" width="34" height="46" rx="5" fill="#155EEF" stroke="#38BDF8" strokeWidth="1.4" />
                <text x="109" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  ESP32
                </text>
                <text x="109" y="69" textAnchor="middle" fill="#E5E7EB" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
                  CORE
                </text>
                <rect x="150" y="40" width="54" height="38" rx="5" fill="#0B1D36" stroke="#38BDF8" strokeWidth="1.2" />
                <text x="177" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  WEB &amp; AI
                </text>
                <text x="177" y="69" textAnchor="middle" fill="#38BDF8" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
                  GIS/Node
                </text>
              </svg>
            </div>
          </div>

          {/* Clickable Links Strip */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              marginTop: '12px',
              paddingTop: '10px',
              borderTop: `1px solid ${C.border}`,
              fontSize: '9.5px',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            <a href={livePortfolioUrl} data-pdf-link={livePortfolioUrl} style={{ color: C.electric, textDecoration: 'none' }}>
              🌐 Portfolio: antonyamalesh123-beep.github.io ↗
            </a>
            <span style={{ color: C.muted }}>•</span>
            <a href={githubUrl} data-pdf-link={githubUrl} style={{ color: C.white, textDecoration: 'none' }}>
              GitHub: github.com/antonyamalesh123-beep ↗
            </a>
            <span style={{ color: C.muted }}>•</span>
            <a href={linkedinUrl} data-pdf-link={linkedinUrl} style={{ color: C.white, textDecoration: 'none' }}>
              LinkedIn: linkedin.com/in/antony-amalesh-975347431 ↗
            </a>
          </div>
        </div>

        {/* About Me */}
        <SectionHeading
          index="01 // ABOUT ME"
          title="Engineering Perspective & Core Focus"
          subtitle="Hardware + Software Synergy"
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: '12px' }}>
          <div style={cardStyle}>
            {about.summaryParagraphs.map((para, i) => (
              <p
                key={i}
                style={{
                  margin: i === 0 ? 0 : '7px 0 0',
                  fontSize: '9.8px',
                  lineHeight: 1.48,
                  color: C.text,
                }}
              >
                {para}
              </p>
            ))}
            <div
              style={{
                marginTop: '9px',
                padding: '7px 10px',
                borderRadius: '7px',
                backgroundColor: C.navy,
                border: `1px solid ${C.border}`,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '8.8px',
                color: C.electric,
              }}
            >
              GitHub Bio: {profile.githubBio}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '7px' }}>
            {about.pillars.map((pillar, idx) => (
              <div key={pillar.title} style={{ ...cardStyle, padding: '9px 12px' }}>
                <div style={{ fontSize: '10px', fontWeight: 700, color: C.white }}>
                  <span style={{ color: C.electric, fontFamily: "'JetBrains Mono', monospace", marginRight: '6px' }}>
                    0{idx + 1}
                  </span>
                  {pillar.title}
                </div>
                <p style={{ margin: '3px 0 0', fontSize: '8.9px', lineHeight: 1.38, color: C.muted }}>
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <SectionHeading
          index="02 // EDUCATION"
          title="Academic Background"
          subtitle="Verified Discipline • Editable Institutional Fields"
        />
        {education.map((edu) => (
          <div key={edu.id} style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: C.white }}>{edu.department}</div>
                <div style={{ fontSize: '10px', color: C.electric, marginTop: '2px' }}>{edu.degree}</div>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <span style={pillStyle('rgba(16, 185, 129, 0.14)', '#6EE7B7', 'rgba(16, 185, 129, 0.35)')}>
                  Verified Field: ECE
                </span>
                <span style={pillStyle('rgba(245, 158, 11, 0.14)', '#FCD34D', 'rgba(245, 158, 11, 0.35)')}>
                  Institution: Pending Confirmation
                </span>
              </div>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px',
                marginTop: '9px',
                paddingTop: '9px',
                borderTop: `1px solid ${C.border}`,
                fontSize: '9.5px',
              }}
            >
              <div>
                <span style={{ color: C.muted }}>Institution: </span>
                <strong style={{ color: '#FCD34D' }}>{edu.institution}</strong>
              </div>
              <div>
                <span style={{ color: C.muted }}>Academic Period: </span>
                <strong style={{ color: '#FCD34D' }}>{edu.academicPeriod}</strong>
              </div>
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '8.7px', lineHeight: 1.4, color: C.muted }}>{edu.notes}</p>
          </div>
        ))}
      </PageShell>

      {/* =================================================================
          PAGE 2: TECHNICAL SKILLS, PROGRAMMING LANGUAGES, CERTIFICATIONS & EXPERIENCE
      ================================================================== */}
      <PageShell pageLabel="skills-certifications-experience">
        <SectionHeading
          index="03 // TECHNICAL SKILLS & PROGRAMMING LANGUAGES"
          title="Verified Engineering Stack"
          subtitle="No Inflated Percentages"
        />

        {/* Programming & Embedded */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div style={cardStyle}>
            <div style={{ fontSize: '11.5px', fontWeight: 700, color: C.electric, marginBottom: '8px' }}>
              Programming Languages ({programmingSkills.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
              {programmingSkills.map((s) => (
                <div
                  key={s.name}
                  style={{
                    padding: '7px 9px',
                    borderRadius: '8px',
                    backgroundColor: C.navy,
                    border: `1px solid ${C.border}`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '10.2px', color: C.white }}>{s.name}</strong>
                    <span style={{ fontSize: '8.3px', color: C.electric, fontFamily: "'JetBrains Mono', monospace" }}>
                      {s.verificationSource}
                    </span>
                  </div>
                  <div style={{ fontSize: '8.7px', color: C.muted, marginTop: '2px', lineHeight: 1.35 }}>
                    {s.verificationNote}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={cardStyle}>
            <div style={{ fontSize: '11.5px', fontWeight: 700, color: C.electric, marginBottom: '8px' }}>
              Electronics &amp; Embedded Systems ({embeddedSkills.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {embeddedSkills.map((s) => (
                <div
                  key={s.name}
                  style={{
                    padding: '6px 9px',
                    borderRadius: '8px',
                    backgroundColor: C.navy,
                    border: `1px solid ${C.border}`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '10px', color: C.white }}>{s.name}</strong>
                    <span style={{ fontSize: '8.3px', color: C.muted, fontFamily: "'JetBrains Mono', monospace" }}>
                      {s.verificationSource}
                    </span>
                  </div>
                  <div style={{ fontSize: '8.5px', color: C.muted, marginTop: '2px', lineHeight: 1.32 }}>
                    {s.verificationNote}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tools & Web Technologies */}
        <div style={cardStyle}>
          <div style={{ fontSize: '11.5px', fontWeight: 700, color: C.electric, marginBottom: '8px' }}>
            Tools, Frameworks &amp; Web Technologies ({toolsSkills.length})
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '7px' }}>
            {toolsSkills.map((s) => (
              <div
                key={s.name}
                style={{
                  padding: '6px 9px',
                  borderRadius: '8px',
                  backgroundColor: C.navy,
                  border: `1px solid ${C.border}`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '9.8px', color: C.white }}>{s.name}</strong>
                  <span style={{ fontSize: '8px', color: C.electric, fontFamily: "'JetBrains Mono', monospace" }}>
                    {s.verificationSource}
                  </span>
                </div>
                <div style={{ fontSize: '8.4px', color: C.muted, marginTop: '2px', lineHeight: 1.32 }}>
                  {s.verificationNote}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <SectionHeading
          index="04 // CERTIFICATIONS"
          title="Verified Courses & Credentials"
          subtitle="Zero Fabricated IDs"
        />
        {certifications.map((cert) => (
          <div
            key={cert.id}
            style={{
              ...cardStyle,
              background: 'linear-gradient(135deg, #0B1D36 0%, #0E294D 100%)',
              borderColor: 'rgba(21, 94, 239, 0.45)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
              <div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9.5px', color: C.electric }}>
                  {cert.issuer}
                </div>
                <h3
                  style={{
                    margin: '3px 0 4px',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '15px',
                    fontWeight: 700,
                    color: C.white,
                  }}
                >
                  {cert.title}
                </h3>
                <div style={{ fontSize: '9.5px', color: C.text }}>
                  Completed: <strong>{cert.date}</strong> • Completion: <strong style={{ color: '#6EE7B7' }}>{cert.completion}</strong>
                </div>
              </div>
              <span style={pillStyle('rgba(16, 185, 129, 0.16)', '#6EE7B7', 'rgba(16, 185, 129, 0.35)')}>
                Verified Completion
              </span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '8px' }}>
              {cert.skillsCovered.map((sk) => (
                <span
                  key={sk}
                  style={{
                    fontSize: '8.5px',
                    fontFamily: "'JetBrains Mono', monospace",
                    padding: '2px 7px',
                    borderRadius: '5px',
                    backgroundColor: C.navy,
                    border: `1px solid ${C.border}`,
                    color: C.text,
                  }}
                >
                  {sk}
                </span>
              ))}
            </div>
          </div>
        ))}

        {/* Internships, Experience & Workshops Transparency */}
        <SectionHeading
          index="05 // EXPERIENCE & WORKSHOPS"
          title="Internships, Experience & Activities"
          subtitle="Verified Scope Notice"
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <div style={{ ...cardStyle, borderStyle: 'dashed', borderColor: '#2A4A77' }}>
            <div style={{ fontSize: '10.5px', fontWeight: 700, color: C.white }}>Internships &amp; Industry Experience</div>
            <p style={{ margin: '5px 0 0', fontSize: '9px', lineHeight: 1.42, color: C.muted }}>
              No formal internships or employment records are currently published. Per portfolio integrity
              standards, unverified experience is never fabricated; verified internships can be added directly
              in <code style={{ color: C.electric }}>src/data/portfolioData.ts</code>.
            </p>
          </div>
          <div style={{ ...cardStyle, borderStyle: 'dashed', borderColor: '#2A4A77' }}>
            <div style={{ fontSize: '10.5px', fontWeight: 700, color: C.white }}>Workshops &amp; Technical Activities</div>
            <p style={{ margin: '5px 0 0', fontSize: '9px', lineHeight: 1.42, color: C.muted }}>
              Active hands-on project development across embedded systems, IoT, and web platforms. Specific
              college workshops and event dates remain awaiting confirmation because LinkedIn profile data
              required authentication.
            </p>
          </div>
        </div>
      </PageShell>

      {/* =================================================================
          PAGE 3: FEATURED PROJECT 1 — FORESTGUARD AI
      ================================================================== */}
      <ProjectCaseStudyPage
        project={featuredProjects[0]}
        pageNumberLabel="project-forestguard-ai"
        sectionIndex="06 // FEATURED PROJECT 01"
      />

      {/* =================================================================
          PAGE 4: FEATURED PROJECT 2 — SMART LIBRARY MANAGEMENT SYSTEM
      ================================================================== */}
      <ProjectCaseStudyPage
        project={featuredProjects[1]}
        pageNumberLabel="project-smart-library"
        sectionIndex="07 // FEATURED PROJECT 02"
      />

      {/* =================================================================
          PAGE 5: OTHER ENGINEERING DRAFTS & ACHIEVEMENTS
      ================================================================== */}
      <PageShell pageLabel="drafts-and-achievements">
        <SectionHeading
          index="08 // OTHER ENGINEERING PROJECTS"
          title="Embedded & IoT Hardware Concepts (Drafts Awaiting Verification)"
          subtitle="Transparent Draft Status"
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px' }}>
          {otherEngineeringDrafts.map((draft) => (
            <div
              key={draft.id}
              style={{
                ...cardStyle,
                borderStyle: 'dashed',
                borderColor: 'rgba(245, 158, 11, 0.45)',
                backgroundColor: '#0A1A31',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <h3
                  style={{
                    margin: 0,
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '13px',
                    fontWeight: 700,
                    color: C.white,
                  }}
                >
                  {draft.title}
                </h3>
                <span style={pillStyle('rgba(245, 158, 11, 0.14)', '#FCD34D', 'rgba(245, 158, 11, 0.35)')}>
                  {draft.status}
                </span>
              </div>
              <p style={{ margin: '5px 0 7px', fontSize: '9.5px', lineHeight: 1.45, color: C.text }}>
                {draft.summary}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '6px' }}>
                {draft.plannedFocus.map((f) => (
                  <span
                    key={f}
                    style={{
                      fontSize: '8.5px',
                      fontFamily: "'JetBrains Mono', monospace",
                      padding: '2px 7px',
                      borderRadius: '5px',
                      backgroundColor: C.navy,
                      border: `1px solid ${C.border}`,
                      color: C.electric,
                    }}
                  >
                    {f}
                  </span>
                ))}
              </div>
              <div style={{ fontSize: '8.8px', color: C.muted }}>
                <strong style={{ color: '#FCD34D' }}>Confirmation Needed:</strong>{' '}
                {draft.confirmationNeeded.join(' • ')}
              </div>
            </div>
          ))}
        </div>

        <SectionHeading
          index="09 // ACHIEVEMENTS & TECHNICAL MILESTONES"
          title="Verified Accomplishments"
          subtitle="Project & Course Milestones"
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
          {achievements.map((ach) => (
            <div
              key={ach.id}
              style={{
                ...cardStyle,
                borderStyle: ach.verified ? 'solid' : 'dashed',
                borderColor: ach.verified ? C.border : 'rgba(245, 158, 11, 0.45)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={pillStyle(
                      ach.verified ? 'rgba(21, 94, 239, 0.18)' : 'rgba(245, 158, 11, 0.15)',
                      ach.verified ? C.electric : '#FCD34D',
                      ach.verified ? 'rgba(56, 189, 248, 0.35)' : 'rgba(245, 158, 11, 0.35)'
                    )}
                  >
                    {ach.type}
                  </span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', color: C.muted }}>
                    {ach.date}
                  </span>
                </div>
                {ach.referenceUrl && (
                  <a
                    href={ach.referenceUrl}
                    data-pdf-link={ach.referenceUrl}
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '9px',
                      color: C.electric,
                      textDecoration: 'none',
                    }}
                  >
                    {ach.referenceLabel} ↗
                  </a>
                )}
              </div>
              <div
                style={{
                  marginTop: '5px',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '12px',
                  fontWeight: 700,
                  color: C.white,
                }}
              >
                {ach.title}
              </div>
              <p style={{ margin: '3px 0 0', fontSize: '9.3px', lineHeight: 1.42, color: C.text }}>
                {ach.summary}
              </p>
            </div>
          ))}
        </div>
      </PageShell>

      {/* =================================================================
          PAGE 6: MY JOURNEY, CONTACT INFORMATION & LINKS
      ================================================================== */}
      <PageShell pageLabel="journey-and-contact">
        <SectionHeading
          index="10 // MY JOURNEY"
          title="Engineering Learning & Build Progression"
          subtitle="Chronological & Technical Path"
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {journey.map((step) => (
            <div key={step.id} style={cardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9.5px', fontWeight: 700, color: C.electric }}>
                  {step.phase}
                </span>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '8.5px',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    backgroundColor: C.navy,
                    color: C.muted,
                  }}
                >
                  {step.timeframe}
                </span>
              </div>
              <div
                style={{
                  marginTop: '5px',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '11.5px',
                  fontWeight: 700,
                  color: C.white,
                }}
              >
                {step.title}
              </div>
              <p style={{ margin: '4px 0 7px', fontSize: '9px', lineHeight: 1.4, color: C.text }}>
                {step.description}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                {step.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: '8px',
                      fontFamily: "'JetBrains Mono', monospace",
                      padding: '2px 6px',
                      borderRadius: '4px',
                      backgroundColor: C.navy,
                      border: `1px solid ${C.border}`,
                      color: C.electric,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <SectionHeading
          index="11 // CONTACT & PROFESSIONAL LINKS"
          title="Connect & Collaborate"
          subtitle="Verified Public Channels"
        />

        <div
          style={{
            ...cardStyle,
            background: 'linear-gradient(135deg, #091B36 0%, #0E294D 100%)',
            borderColor: 'rgba(56, 189, 248, 0.35)',
          }}
        >
          <p
            style={{
              margin: '0 0 12px',
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '14px',
              fontWeight: 600,
              color: C.white,
            }}
          >
            &ldquo;{profile.contactBannerMessage}&rdquo;
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div style={{ padding: '10px 12px', borderRadius: '9px', backgroundColor: C.navy, border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: '9px', color: C.muted, fontFamily: "'JetBrains Mono', monospace" }}>GITHUB PROFILE</div>
              <a
                href={githubUrl}
                data-pdf-link={githubUrl}
                style={{ display: 'inline-block', marginTop: '3px', fontSize: '10.5px', fontWeight: 600, color: C.electric, textDecoration: 'none' }}
              >
                github.com/antonyamalesh123-beep ↗
              </a>
            </div>

            <div style={{ padding: '10px 12px', borderRadius: '9px', backgroundColor: C.navy, border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: '9px', color: C.muted, fontFamily: "'JetBrains Mono', monospace" }}>LINKEDIN PROFILE</div>
              <a
                href={linkedinUrl}
                data-pdf-link={linkedinUrl}
                style={{ display: 'inline-block', marginTop: '3px', fontSize: '10.5px', fontWeight: 600, color: C.electric, textDecoration: 'none' }}
              >
                linkedin.com/in/antony-amalesh-975347431 ↗
              </a>
            </div>

            <div style={{ padding: '10px 12px', borderRadius: '9px', backgroundColor: C.navy, border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: '9px', color: C.muted, fontFamily: "'JetBrains Mono', monospace" }}>LIVE PORTFOLIO WEBSITE</div>
              <a
                href={livePortfolioUrl}
                data-pdf-link={livePortfolioUrl}
                style={{ display: 'inline-block', marginTop: '3px', fontSize: '10.5px', fontWeight: 600, color: C.electric, textDecoration: 'none' }}
              >
                https://antonyamalesh123-beep.github.io/ ↗
              </a>
            </div>

            <div style={{ padding: '10px 12px', borderRadius: '9px', backgroundColor: C.navy, border: `1px dashed rgba(245, 158, 11, 0.45)` }}>
              <div style={{ fontSize: '9px', color: '#FCD34D', fontFamily: "'JetBrains Mono', monospace" }}>EMAIL ADDRESS</div>
              <div style={{ marginTop: '3px', fontSize: '10px', color: C.text }}>
                Pending Confirmation (Editable in portfolioData.ts)
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: '12px',
              padding: '9px 11px',
              borderRadius: '8px',
              backgroundColor: 'rgba(7, 20, 38, 0.75)',
              border: `1px solid ${C.border}`,
              fontSize: '8.7px',
              lineHeight: 1.45,
              color: C.muted,
            }}
          >
            <strong style={{ color: C.white }}>Integrity &amp; Verification Notice:</strong> {profile.verificationNotice}
          </div>
        </div>
      </PageShell>
    </div>
  );
}
