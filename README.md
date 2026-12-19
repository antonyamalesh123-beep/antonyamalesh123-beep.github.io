# Antony Amalesh J — Engineering & Technology Portfolio

A responsive, modern engineering portfolio website built for **Antony Amalesh J** (Electronics and Communication Engineering student, Embedded Systems & IoT enthusiast, and software developer).

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** (dark/light engineering theme with `#071426` Deep Navy, `#155EEF` Royal Blue, `#38BDF8` Electric Blue, and `#EF4444` Alert Accent)
- **Framer Motion** (subtle animations with automatic `prefers-reduced-motion` support)
- **Lucide React** icons
- **jsPDF** + **html2canvas-pro** (on-demand multi-page A4 `DOWNLOAD PORTFOLIO PDF` export)

## Key Features & Sections

1. **Home / Hero**: Identity, headline, action buttons (`View My Projects`, `Download Resume`, `Contact Me`), GitHub & LinkedIn links, and an interactive ESP32/Embedded-to-Web architecture visual.
2. **About Me & Education**: Verified ECE focus and engineering pillars, with clearly marked editable fields for unverified institution/academic years.
3. **Technical Skills**: Categorized cards (`Programming`, `Electronics & Embedded`, `Tools & Technologies`) with verification tags and zero fabricated percentages.
4. **Featured Projects**:
   - **FORESTGUARD AI** (`https://antonyamalesh123-beep.github.io/Forest-Guard-AI/`)
   - **Smart Library Management System** (`https://antonyamalesh123-beep.github.io/Library-management-system/`)
   - Includes real captured screenshots, interactive category filtering, detailed case study modal, and explicit separation between **Live Static GitHub Pages capabilities** and **Node.js backend-dependent features**.
5. **Other Engineering Projects**: Transparent `Draft — Awaiting Verification` entries for candidate embedded/IoT hardware projects (`ESP32-Based Automatic Shopping Trolley`, `Smart Student Attendance System`, `Face Recognition & IoT-Based Attendance Integration`).
6. **Certifications & Achievements**: Verified **MATLAB Onramp** (MathWorks Training Services, `100%`, `11 October 2026`) with interactive certificate viewer modal and verified project milestones timeline.
7. **My Journey & Contact**: Developmental engineering roadmap, social channels, printable Resume Preview (`Print / Save as PDF`), and a static-safe Inquiry Composer that never fakes email delivery.
8. **Complete Portfolio PDF Export (`DOWNLOAD PORTFOLIO PDF`)**: Code-split multi-page A4 PDF generator (`Antony_Amalesh_J_Portfolio.pdf`) compiling all portfolio sections, project case studies, screenshots, clickable hyperlinks, footers, and page numbers (`Page X of Y`).

---

## Local Setup & Commands

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Typecheck & build production bundle into ./dist
npm run build

# Preview production build locally
npm run preview
```

---

## Updating Your Editable Fields

All portfolio content lives in a single typed file: [`src/data/portfolioData.ts`](src/data/portfolioData.ts).

1. **Institution & Academic Period**: Update `education[0].institution`, `education[0].degree`, and `education[0].academicPeriod`.
2. **Email Address & Contact Endpoint**: Update `socials` (`id: 'email'`) with `mailto:you@example.com` and optionally connect a Formspree/backend endpoint in `ContactSection.tsx`.
3. **Resume PDF**: Drop your compiled PDF into `public/resume.pdf` or use the built-in **Print / Save as PDF** resume modal.
4. **Certificates**: Add official PDF/PNG scans into `public/certificates/` and update `certifications` in `src/data/portfolioData.ts` (`imageStatus: 'uploaded-asset'`).
5. **Embedded / IoT Projects**: Once hardware details and photos are ready, convert entries from `otherEngineeringDrafts` into verified project cards.

---

## Deploying to GitHub Pages

This project uses `base: './'` in `vite.config.ts` and includes a ready-to-use GitHub Actions workflow at [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).

1. Create a GitHub repository (for example, `antonyamalesh123-beep.github.io` or `portfolio`).
2. Push this project to the `main` branch:
   ```bash
   git init
   git add -A
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/antonyamalesh123-beep/<repo-name>.git
   git push -u origin main
   ```
3. In your GitHub repository settings, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. GitHub Actions will automatically build `dist/` and publish the live portfolio.
