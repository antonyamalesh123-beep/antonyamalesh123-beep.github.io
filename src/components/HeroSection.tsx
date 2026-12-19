import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Mail,
  Radio,
  Terminal,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
  onDownloadPortfolioPdf: () => void;
  isGeneratingPdf: boolean;
}

type NodeKey = 'mcu' | 'sensors' | 'firmware' | 'software';

const HARDWARE_NODES: Record<
  NodeKey,
  { title: string; protocol: string; summary: string; tags: string[] }
> = {
  mcu: {
    title: 'ESP32 / Arduino Core',
    protocol: 'GPIO • PWM • ADC',
    summary: 'Microcontroller processing layer bridging physical sensors with serial and wireless interfaces.',
    tags: ['ESP32', 'Arduino', 'Embedded Systems'],
  },
  sensors: {
    title: 'Hardware & PCB Interface',
    protocol: 'I2C • SPI • UART',
    summary: 'Schematic design, signal conditioning, and modular sensor integration for practical prototypes.',
    tags: ['PCB Design', 'IoT Nodes', 'Circuit Logic'],
  },
  firmware: {
    title: 'Embedded Logic & Analysis',
    protocol: 'C • MATLAB',
    summary: 'Low-level C programming paired with MATLAB array modeling and engineering visualization.',
    tags: ['C Programming', 'MATLAB Onramp 100%'],
  },
  software: {
    title: 'Full-Stack & AI Interfaces',
    protocol: 'REST • Web • SQLite',
    summary: 'Web dashboards, GIS mapping, and client-side AI deployed across live GitHub Pages apps.',
    tags: ['Node.js', 'Leaflet GIS', 'TensorFlow.js'],
  },
};

/**
 * Section 1 — Hero / Home with headline, actions, social links,
 * and an interactive electronics + software system architecture visual.
 */
export function HeroSection({
  onOpenResume,
  onDownloadPortfolioPdf,
  isGeneratingPdf,
}: HeroSectionProps) {
  const [selectedNode, setSelectedNode] = useState<NodeKey>('mcu');
  const github = PORTFOLIO_DATA.socials.find((s) => s.id === 'github');
  const linkedin = PORTFOLIO_DATA.socials.find((s) => s.id === 'linkedin');
  const activeDetail = HARDWARE_NODES[selectedNode];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 py-14 dark:border-[#1D3557]/70 sm:py-20 lg:py-24"
    >
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#155EEF]/15 blur-3xl dark:bg-[#155EEF]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[#38BDF8]/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left column — Identity & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#155EEF]/30 bg-[#155EEF]/10 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-[#155EEF] dark:border-[#38BDF8]/30 dark:bg-[#0D213F]/80 dark:text-[#38BDF8]">
            <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
            <span>{PORTFOLIO_DATA.profile.eyebrow}</span>
          </div>

          <h1 className="font-display mt-5 text-3xl font-bold tracking-tight text-[#071426] dark:text-white sm:text-5xl">
            {PORTFOLIO_DATA.profile.fullName.toUpperCase()}
          </h1>

          <p className="font-display mt-3 text-xl font-semibold leading-snug text-[#155EEF] dark:text-[#38BDF8] sm:text-2xl">
            &ldquo;{PORTFOLIO_DATA.profile.heroHeadline}&rdquo;
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-[#E5E7EB]/90 sm:text-lg">
            {PORTFOLIO_DATA.profile.heroIntro}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[#155EEF] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1249C4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <span>View My Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onDownloadPortfolioPdf}
              disabled={isGeneratingPdf}
              aria-busy={isGeneratingPdf}
              className="inline-flex items-center gap-2 rounded-xl border border-[#155EEF]/40 bg-[#155EEF]/10 px-5 py-3 text-sm font-semibold text-[#155EEF] transition-all hover:bg-[#155EEF] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] disabled:cursor-wait disabled:opacity-70 dark:border-[#38BDF8]/40 dark:bg-[#38BDF8]/15 dark:text-[#38BDF8] dark:hover:bg-[#38BDF8] dark:hover:text-[#071426]"
            >
              {isGeneratingPdf ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Preparing your portfolio PDF...</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>DOWNLOAD PORTFOLIO PDF</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#071426] transition-all hover:border-[#155EEF] hover:text-[#155EEF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] dark:border-[#24426B] dark:bg-[#0B1E38] dark:text-white dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
            >
              <FileText className="h-4 w-4" />
              <span>Download Resume</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-transparent px-5 py-3 text-sm font-semibold text-slate-700 transition-all hover:border-[#155EEF] hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] dark:border-[#24426B] dark:text-slate-200 dark:hover:border-[#38BDF8] dark:hover:bg-[#0B1E38]"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Profile Links */}
          <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
            {github?.href && (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-[#155EEF] hover:text-[#155EEF] dark:border-[#1D3557] dark:bg-[#0B1E38]/80 dark:text-slate-200 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub: antonyamalesh123-beep</span>
                <ExternalLink className="h-3 w-3 opacity-65" />
              </a>
            )}
            {linkedin?.href && (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-[#155EEF] hover:text-[#155EEF] dark:border-[#1D3557] dark:bg-[#0B1E38]/80 dark:text-slate-200 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn Profile</span>
                <ExternalLink className="h-3 w-3 opacity-65" />
              </a>
            )}
          </div>
        </motion.div>

        {/* Right column — Interactive Electronics & Software Architecture Visual */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-xl backdrop-blur-md dark:border-[#1E3B63] dark:bg-[#0B1B33]/85">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 dark:border-[#1D3557]">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-[#155EEF] dark:text-[#38BDF8]" />
                <span className="font-mono text-xs font-semibold tracking-wide text-[#071426] dark:text-white">
                  SYSTEM ARCHITECTURE // ECE LAB
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#155EEF]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#155EEF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
                <Radio className="h-3 w-3" />
                INTERACTIVE
              </span>
            </div>

            {/* Animated PCB Schematic SVG */}
            <div className="relative my-4 rounded-xl border border-slate-200/80 bg-[#071426] p-4">
              <svg
                viewBox="0 0 400 225"
                className="w-full"
                role="img"
                aria-label="Interactive microcontroller circuit diagram linking hardware sensors, C firmware, and web software"
              >
                <defs>
                  <pattern id="pcbDots" width="18" height="18" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="0.9" fill="#38BDF8" fillOpacity="0.16" />
                  </pattern>
                </defs>
                <rect width="400" height="225" rx="8" fill="#071426" />
                <rect width="400" height="225" rx="8" fill="url(#pcbDots)" />

                {/* PCB Signal Traces */}
                <path
                  d="M110 68 H160 V95 H174"
                  fill="none"
                  stroke="#155EEF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M110 156 H160 V130 H174"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M226 112 H288"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M200 76 V42 H290"
                  fill="none"
                  stroke="#155EEF"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                {/* Animated Signal Pulses along Traces */}
                <motion.circle
                  r="3.2"
                  fill="#38BDF8"
                  animate={{ cx: [110, 160, 160, 174], cy: [68, 68, 95, 95] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
                />
                <motion.circle
                  r="3.2"
                  fill="#38BDF8"
                  animate={{ cx: [110, 160, 160, 174], cy: [156, 156, 130, 130] }}
                  transition={{ duration: 2.2, delay: 0.6, repeat: Infinity, ease: 'linear' }}
                />
                <motion.circle
                  r="3.5"
                  fill="#FFFFFF"
                  animate={{ cx: [226, 288], cy: [112, 112] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* Center MCU Die */}
                <g
                  onClick={() => setSelectedNode('mcu')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedNode('mcu');
                  }}
                >
                  <rect
                    x="174"
                    y="76"
                    width="52"
                    height="72"
                    rx="7"
                    fill={selectedNode === 'mcu' ? '#155EEF' : '#0E2444'}
                    stroke="#38BDF8"
                    strokeWidth="2"
                  />
                  {/* IC Pins */}
                  <path
                    d="M185 70V76M200 70V76M215 70V76M185 148V154M200 148V154M215 148V154"
                    stroke="#38BDF8"
                    strokeWidth="2"
                  />
                  <text
                    x="200"
                    y="107"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    ESP32
                  </text>
                  <text
                    x="200"
                    y="122"
                    textAnchor="middle"
                    fill="#38BDF8"
                    fontSize="8"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    MCU CORE
                  </text>
                </g>

                {/* Top-Left Hardware Node */}
                <g
                  onClick={() => setSelectedNode('sensors')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedNode('sensors');
                  }}
                >
                  <rect
                    x="16"
                    y="44"
                    width="94"
                    height="46"
                    rx="8"
                    fill={selectedNode === 'sensors' ? '#155EEF' : '#0B1D36'}
                    stroke={selectedNode === 'sensors' ? '#FFFFFF' : '#1D4ED8'}
                    strokeWidth="1.6"
                  />
                  <text
                    x="63"
                    y="64"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    PCB &amp; I/O
                  </text>
                  <text
                    x="63"
                    y="78"
                    textAnchor="middle"
                    fill="#93C5FD"
                    fontSize="8"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Sensors / GPIO
                  </text>
                </g>

                {/* Bottom-Left Firmware Node */}
                <g
                  onClick={() => setSelectedNode('firmware')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedNode('firmware');
                  }}
                >
                  <rect
                    x="16"
                    y="133"
                    width="94"
                    height="46"
                    rx="8"
                    fill={selectedNode === 'firmware' ? '#155EEF' : '#0B1D36'}
                    stroke={selectedNode === 'firmware' ? '#FFFFFF' : '#38BDF8'}
                    strokeWidth="1.6"
                  />
                  <text
                    x="63"
                    y="153"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    FIRMWARE
                  </text>
                  <text
                    x="63"
                    y="167"
                    textAnchor="middle"
                    fill="#38BDF8"
                    fontSize="8"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    C / MATLAB
                  </text>
                </g>

                {/* Right Software Node */}
                <g
                  onClick={() => setSelectedNode('software')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedNode('software');
                  }}
                >
                  <rect
                    x="288"
                    y="85"
                    width="96"
                    height="56"
                    rx="8"
                    fill={selectedNode === 'software' ? '#155EEF' : '#0B1D36'}
                    stroke={selectedNode === 'software' ? '#FFFFFF' : '#38BDF8'}
                    strokeWidth="1.6"
                  />
                  <text
                    x="336"
                    y="109"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    WEB &amp; AI
                  </text>
                  <text
                    x="336"
                    y="124"
                    textAnchor="middle"
                    fill="#38BDF8"
                    fontSize="8"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Node / GIS / JS
                  </text>
                </g>

                {/* Status LED indicator */}
                <circle cx="370" cy="24" r="4" fill="#EF4444" />
                <text
                  x="358"
                  y="27"
                  textAnchor="end"
                  fill="#94A3B8"
                  fontSize="8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  PWR_OK
                </text>
                <text
                  x="290"
                  y="36"
                  fill="#38BDF8"
                  fontSize="7.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  SIGNAL_BUS
                </text>
              </svg>
            </div>

            {/* Interactive Node Selector Tabs */}
            <div className="grid grid-cols-4 gap-1.5">
              {(Object.keys(HARDWARE_NODES) as NodeKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedNode(key)}
                  className={`rounded-lg px-2 py-1.5 font-mono text-[11px] font-medium uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                    selectedNode === key
                      ? 'bg-[#155EEF] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#071426] dark:text-slate-300 dark:hover:bg-[#13294B]'
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>

            {/* Selected Node Readout */}
            <div className="mt-3 rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-[#1D3557] dark:bg-[#071426]/80">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-[#155EEF] dark:text-[#38BDF8]" />
                  <span className="font-display text-sm font-semibold text-[#071426] dark:text-white">
                    {activeDetail.title}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[#155EEF] dark:text-[#38BDF8]">
                  {activeDetail.protocol}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {activeDetail.summary}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {activeDetail.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-[#1D3557] dark:bg-[#0D213F] dark:text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
