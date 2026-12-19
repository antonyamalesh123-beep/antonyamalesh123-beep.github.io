export type ThemeMode = 'dark' | 'light';

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  href: string | null;
  displayValue: string;
  verified: boolean;
}

export interface SkillItem {
  name: string;
  category: 'Programming' | 'Electronics & Embedded' | 'Tools & Technologies';
  verificationNote: string;
  verificationSource: 'GitHub Repo' | 'Certification' | 'Core ECE Focus';
  iconKey: string;
}

export interface ProjectScreenshot {
  src: string;
  caption: string;
  alt: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI & GIS Web' | 'Full-Stack & APIs';
  badge: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  objectives: string[];
  technologies: string[];
  verifiedFeatures: string[];
  implementationDetails: string[];
  liveStaticCapabilities: string[];
  backendRequiredCapabilities: string[];
  challenges: string[];
  futureImprovements: string[];
  screenshots: ProjectScreenshot[];
  liveUrl: string;
  githubUrl: string;
  testSummary: string;
}

export interface DraftProject {
  id: string;
  title: string;
  category: 'Embedded & IoT';
  status: 'Draft — Awaiting Verification';
  summary: string;
  plannedFocus: string[];
  confirmationNeeded: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  completion: string;
  date: string;
  verified: boolean;
  imageStatus: 'verified-record-card' | 'uploaded-asset';
  imageUrl?: string;
  notes: string;
  skillsCovered: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  type: 'Certification' | 'Engineering Milestone' | 'Pending Confirmation';
  date: string;
  summary: string;
  verified: boolean;
  referenceLabel?: string;
  referenceUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  department: string;
  institution: string;
  academicPeriod: string;
  status: 'Verified Field' | 'Pending Confirmation';
  institutionVerified: boolean;
  periodVerified: boolean;
  notes: string;
}

export interface JourneyStep {
  id: string;
  phase: string;
  title: string;
  timeframe: string;
  description: string;
  tags: string[];
  verified: boolean;
}

export const PORTFOLIO_DATA = {
  profile: {
    fullName: 'Antony Amalesh J',
    monogram: 'AAJ',
    eyebrow: 'ECE STUDENT | EMBEDDED SYSTEMS | IoT | DEVELOPER',
    identityLine:
      'Electronics and Communication Engineering (ECE) Student | Embedded Systems & IoT Enthusiast | Aspiring Engineer and Developer',
    heroHeadline: 'Building Intelligent Solutions Through Electronics, Innovation & Technology.',
    heroIntro:
      'I am an Electronics and Communication Engineering student passionate about technology, embedded systems, IoT, programming and innovative software solutions. I enjoy exploring new technologies and transforming ideas into practical projects.',
    githubBio:
      'ECE Student | Embedded Systems & IoT Enthusiast | C Programming | Arduino | ESP32 | PCB Design | Future Engineer',
    resumePdfUrl: null as string | null, // Drop a compiled PDF in public/resume.pdf and update this path when ready.
    contactEndpointUrl: null as string | null, // Configure Formspree / backend endpoint when ready.
    contactBannerMessage:
      "Have an idea, project or opportunity? Let's connect and build something meaningful.",
    verificationNotice:
      'All public projects, repositories, and MATLAB Onramp credentials are strictly verified. Institution details, email, and hardware project drafts marked as Pending Confirmation are kept editable so nothing is fabricated.',
  },

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/antonyamalesh123-beep',
      displayValue: 'github.com/antonyamalesh123-beep',
      verified: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/antony-amalesh-975347431',
      displayValue: 'linkedin.com/in/antony-amalesh-975347431',
      verified: true,
    },
    {
      id: 'email',
      label: 'Email',
      href: null,
      displayValue: 'Pending Confirmation (Editable)',
      verified: false,
    },
  ] as SocialLink[],

  about: {
    summaryParagraphs: [
      'I am an Electronics and Communication Engineering (ECE) undergraduate exploring how physical hardware and modern software work together to solve practical, real-world problems.',
      'My technical interests span C programming, microcontrollers such as Arduino and ESP32, embedded systems, IoT architectures, and PCB design, complemented by hands-on full-stack web engineering using JavaScript, Node.js, SQLite, GIS mapping, and browser-based machine learning.',
      'Through building and deploying public web systems like FORESTGUARD AI and the Smart Library Management System—and completing foundational engineering coursework such as MathWorks MATLAB Onramp—I focus on creating clean, transparent, and testable solutions rather than superficial prototypes.',
    ],
    pillars: [
      {
        title: 'Electronics & Embedded Foundation',
        detail:
          'Focused on ECE fundamentals, microcontroller prototyping with ESP32 and Arduino, IoT sensor integration, and PCB design.',
      },
      {
        title: 'Practical Software Engineering',
        detail:
          'Demonstrated through multi-module web applications combining Node.js backends, SQLite persistence, REST APIs, and automated testing.',
      },
      {
        title: 'Transparent & Honest Architecture',
        detail:
          'Every project clearly distinguishes client-side live features from backend-dependent workflows and simulated telemetry.',
      },
      {
        title: 'Long-Term Ambition',
        detail:
          'Bridging embedded hardware nodes and intelligent software platforms for environmental monitoring, automation, and connected systems.',
      },
    ],
  },

  skills: [
    // Programming
    {
      name: 'C Programming',
      category: 'Programming',
      verificationNote: 'Core embedded & systems programming foundation listed on GitHub profile.',
      verificationSource: 'Core ECE Focus',
      iconKey: 'terminal',
    },
    {
      name: 'JavaScript (ES6+)',
      category: 'Programming',
      verificationNote: 'Verified across FORESTGUARD AI & Smart Library modular JS + Node.js codebases.',
      verificationSource: 'GitHub Repo',
      iconKey: 'code',
    },
    {
      name: 'MATLAB',
      category: 'Programming',
      verificationNote: '100% completion of MathWorks MATLAB Onramp (11 October 2026).',
      verificationSource: 'Certification',
      iconKey: 'activity',
    },
    {
      name: 'SQL (SQLite)',
      category: 'Programming',
      verificationNote: 'Relational schema, indexing & circulation queries in Smart Library (node:sqlite).',
      verificationSource: 'GitHub Repo',
      iconKey: 'database',
    },

    // Electronics & Embedded
    {
      name: 'ESP32',
      category: 'Electronics & Embedded',
      verificationNote: 'Wi-Fi / BLE microcontroller exploration and IoT system concepts.',
      verificationSource: 'Core ECE Focus',
      iconKey: 'cpu',
    },
    {
      name: 'Arduino',
      category: 'Electronics & Embedded',
      verificationNote: 'Rapid prototyping with sensors, actuators, and serial interfacing.',
      verificationSource: 'Core ECE Focus',
      iconKey: 'circuit',
    },
    {
      name: 'Embedded Systems',
      category: 'Electronics & Embedded',
      verificationNote: 'Core ECE specialization connecting firmware, timing, and hardware I/O.',
      verificationSource: 'Core ECE Focus',
      iconKey: 'microchip',
    },
    {
      name: 'Internet of Things (IoT)',
      category: 'Electronics & Embedded',
      verificationNote: 'Designing sensor-to-cloud monitoring and connected automation concepts.',
      verificationSource: 'Core ECE Focus',
      iconKey: 'wifi',
    },
    {
      name: 'PCB Design',
      category: 'Electronics & Embedded',
      verificationNote: 'Schematic capture & board layout interest documented on GitHub profile.',
      verificationSource: 'Core ECE Focus',
      iconKey: 'layers',
    },

    // Tools & Technologies
    {
      name: 'HTML5 & CSS3',
      category: 'Tools & Technologies',
      verificationNote: 'Responsive multi-view UIs built without bloat across both public deployments.',
      verificationSource: 'GitHub Repo',
      iconKey: 'layout',
    },
    {
      name: 'Node.js',
      category: 'Tools & Technologies',
      verificationNote: 'Zero-dependency HTTP servers, REST APIs, and node:test suites in both repositories.',
      verificationSource: 'GitHub Repo',
      iconKey: 'server',
    },
    {
      name: 'Leaflet & OpenStreetMap',
      category: 'Tools & Technologies',
      verificationNote: 'Interactive GIS layers, reserve polygons, markers, and GPS in FORESTGUARD AI.',
      verificationSource: 'GitHub Repo',
      iconKey: 'map',
    },
    {
      name: 'TensorFlow.js (COCO-SSD)',
      category: 'Tools & Technologies',
      verificationNote: 'Client-side neural object detection for media & webcam feeds in FORESTGUARD AI.',
      verificationSource: 'GitHub Repo',
      iconKey: 'brain',
    },
    {
      name: 'Chart.js',
      category: 'Tools & Technologies',
      verificationNote: 'Multi-chart analytical visualizations & CSV export in FORESTGUARD AI.',
      verificationSource: 'GitHub Repo',
      iconKey: 'chart',
    },
    {
      name: 'REST APIs',
      category: 'Tools & Technologies',
      verificationNote: 'Integrated Open-Meteo weather, Google Books & Open Library APIs with fallbacks.',
      verificationSource: 'GitHub Repo',
      iconKey: 'globe',
    },
    {
      name: 'GitHub, Actions & Pages',
      category: 'Tools & Technologies',
      verificationNote: 'Automated test-build-deploy CI/CD pipelines configured in both repositories.',
      verificationSource: 'GitHub Repo',
      iconKey: 'git',
    },
    {
      name: 'Docker',
      category: 'Tools & Technologies',
      verificationNote: 'Containerization definitions (Dockerfile & render.yaml) included in both repos.',
      verificationSource: 'GitHub Repo',
      iconKey: 'box',
    },
  ] as SkillItem[],

  featuredProjects: [
    {
      id: 'forest-guard-ai',
      title: 'FORESTGUARD AI',
      subtitle: 'Forest Management, Surveillance & Conservation Platform',
      category: 'AI & GIS Web',
      badge: 'AI • GIS • Conservation Tech',
      shortDescription:
        'An AI-powered forest monitoring and intelligence platform designed for forest protection, wildfire early warning, wildlife monitoring, emergency response and resilient communication.',
      overview:
        'FORESTGUARD AI is a 10-module forest command and conservation intelligence web platform. It unifies an interactive reserve control centre, role-based officer portals, live Leaflet GIS mapping, client-side TensorFlow.js surveillance, wildlife biodiversity logs, 7-category emergency SOS coordination, Chart.js analytics, and multilingual community safety alerts.',
      problemStatement:
        'Forest conservation teams and rural edge communities face fragmented workflows across wildfire alerts, patrol tracking, wildlife conflict logs, and local advisories—while prototype monitoring tools often blur simulated telemetry with real sensor data.',
      objectives: [
        'Combine 10 operational forest protection modules into one cohesive, low-latency browser interface.',
        'Provide real browser-side capabilities (GIS mapping, TensorFlow.js object detection, live weather) without requiring expensive cloud GPUs.',
        'Enforce strict transparency by explicitly badging simulated demo feeds vs. real user/API inputs.',
        'Support multilingual community alerts across English, Tamil, Hindi, Malayalam, Kannada, and Telugu.',
      ],
      technologies: [
        'JavaScript (ES6+)',
        'HTML5 & CSS3',
        'Node.js HTTP Server',
        'Leaflet + OpenStreetMap / Esri Satellite',
        'TensorFlow.js + COCO-SSD',
        'Chart.js',
        'Open-Meteo Weather API',
        'GitHub Actions & Pages',
        'Docker',
      ],
      verifiedFeatures: [
        '10 Interactive Views: Overview & Lab, Forest Officer Dashboard, Subordinate Portal, AI Surveillance, Live Forest Map, Wildlife Protection, Emergency Response, Analytics, Comms Hub, and Admin & Site Builder.',
        'AI Surveillance: Client-side TensorFlow.js COCO-SSD neural object detection on uploaded photos/videos and live webcam feeds, paired with local pixel-spectrum heuristics and clearly badged simulated camera/drone demo scenarios.',
        'Interactive GIS Maps: Leaflet multi-layer map (OpenStreetMap, Topographic, Esri Satellite) with 5 forest zones, 50 sensor station markers, patrol tracks, sensitive species location masking, and browser Geolocation GPS.',
        'Emergency Response & SOS: 7 emergency categories (Forest Fire, Illegal Logging, Poaching, Wildlife Emergency, Missing Patrol Officer, Unauthorized Entry, Natural Disasters) with status lifecycle and closure audit reports.',
        'Live Weather & Microclimate: Direct real-time Open-Meteo weather fetch for reserve coordinates alongside an interactive microclimate risk estimator.',
        'Multilingual Community Alerts: Accessible safety notice previews in English, Tamil (தமிழ்), Hindi, Malayalam, Kannada, and Telugu.',
        'Forest Analytics: 10 interactive Chart.js visualizations combining live session records with an illustrative 12-month historical baseline, plus CSV report export.',
      ],
      implementationDetails: [
        'Modular front-end architecture in public/js/ (store.js, officer-dashboard.js, subordinate-dashboard.js, ai-surveillance.js, live-map.js, wildlife-module.js, emergency-system.js, analytics.js, comms.js, admin-portal.js, legacy-lab.js).',
        'Custom Node.js backend (server.js + src/db.js + src/seed.js) providing REST endpoints (/api/health, /api/state, /api/auth/login, /api/patrols, /api/weather/live, etc.) and JSON file persistence.',
        'Automated static bundler (scripts/build-pages.js) that strips officer PIN credentials from seed data, injects window.__FG_STATIC_MODE__ = true, and validates all vendor assets before deploying to GitHub Pages.',
      ],
      liveStaticCapabilities: [
        'All 10 interactive dashboard views and role-preview switching',
        'Live Leaflet + OpenStreetMap / Topographic / Satellite map rendering and Geolocation GPS',
        'Client-side TensorFlow.js COCO-SSD object detection on local uploads or webcam',
        'Direct live weather fetch from Open-Meteo API',
        'Multilingual alert preview (6 languages), Chart.js analytics, and CSV/JSON export',
        'Browser-local persistence via localStorage',
      ],
      backendRequiredCapabilities: [
        'Multi-user, cross-device shared operational database persistence (data/forestguard-db.json)',
        'Server-enforced officer badge ID & PIN authentication (/api/auth/login)',
        'Live physical hardware sensor telemetry & real SMS community dispatch (requires external hardware/SMS gateways)',
      ],
      challenges: [
        'Running object detection and interactive GIS maps reliably on static GitHub Pages without external server GPUs or leaking officer demo credentials.',
        'Maintaining strict honesty between real browser inference/APIs and simulated 50-station reserve data so reviewers are never misled.',
      ],
      futureImprovements: [
        'Connect physical ESP32 / LoRaWAN field sensor nodes (temperature, smoke/MQ-2, GPS) to stream live telemetry into the /api endpoints.',
        'Integrate custom wildfire & smoke detection weights served via the built-in Custom Vision Endpoint hook.',
        'Add WebSocket push notifications for real-time SOS synchronization across field patrol devices.',
      ],
      screenshots: [
        {
          src: './projects/forest-guard-overview.png',
          caption: 'Overview & Control Centre — 5-Zone Digital Twin, Health Index & Live Weather',
          alt: 'FORESTGUARD AI overview dashboard showing forest health index, five monitoring zones, and network stats',
        },
        {
          src: './projects/forest-guard-map.png',
          caption: 'Live Forest Monitoring Map — Leaflet + OpenStreetMap GIS Layers & Sensor Stations',
          alt: 'FORESTGUARD AI live Leaflet OpenStreetMap GIS view with zone polygons, stations, and patrol routes',
        },
        {
          src: './projects/forest-guard-analytics.png',
          caption: 'Forest Intelligence & Analytics — Interactive Chart.js Dashboards & CSV Export',
          alt: 'FORESTGUARD AI analytics view displaying multiple Chart.js charts and incident resolution KPIs',
        },
      ],
      liveUrl: 'https://antonyamalesh123-beep.github.io/Forest-Guard-AI/',
      githubUrl: 'https://github.com/antonyamalesh123-beep/Forest-Guard-AI',
      testSummary: 'Verified locally with node --test test/server.test.js (1/1 passing suite) and automated GitHub Pages build.',
    },
    {
      id: 'smart-library-management-system',
      title: 'SMART LIBRARY MANAGEMENT SYSTEM',
      subtitle: 'Global Book Discovery & Physical Inventory Platform',
      category: 'Full-Stack & APIs',
      badge: 'Node.js • SQLite • External APIs',
      shortDescription:
        'A modern library management and book discovery platform combining global book search with physical library inventory management.',
      overview:
        'Smart Library Management System pairs real-time bibliographic discovery across Google Books and Open Library with an institutional physical copy inventory. Visitors can look up books worldwide by title, author, language, year, or ISBN and immediately verify whether physical copies exist on library shelves—complete with shelf, rack, and accession tracking.',
      problemStatement:
        'Traditional college or community library portals isolate local inventory from global bibliographic catalogues, forcing students to manually verify ISBNs, editions, and book availability across separate tools.',
      objectives: [
        'Deliver a dual-source Global Book Finder querying Google Books first with resilient Open Library fallback.',
        'Validate and convert ISBN-10 / ISBN-13 identifiers cleanly across editions and works.',
        'Cross-reference global search results in real time against verified physical library holdings.',
        'Provide a zero-dependency Node.js + SQLite server alongside an offline-safe static GitHub Pages snapshot mode.',
      ],
      technologies: [
        'JavaScript (ES6+)',
        'HTML5 & CSS3',
        'Node.js 22.5+',
        'SQLite (node:sqlite DatabaseSync)',
        'Google Books API',
        'Open Library API',
        'GitHub Actions & Pages',
        'Docker',
      ],
      verifiedFeatures: [
        'Global Book Discovery: Live search combining Google Books (primary) and Open Library (supplementary/automatic fallback on rate limits).',
        'ISBN Lookup & Checksum Validation: Full ISBN-10 and ISBN-13 verification and automatic cross-format variant matching.',
        'Rich Filtering: Publication year presets and custom ranges, 39-language filter (including English, Tamil, Hindi, Malayalam, Telugu, Kannada, Sanskrit), live suggestions, and pagination.',
        'Physical Library Inventory: Tracks editions, accession numbers, shelf locations, rack numbers, and departments.',
        'Real-Time Availability Matching: Displays clear status badges (Available in Our Library, All Copies Currently Issued, Not Available in Our Library, Availability needs verification).',
        'Responsive Hash-Routed SPA: Clean mobile and desktop navigation across #/discover, #/catalogue, and edition detail views.',
      ],
      implementationDetails: [
        'Zero external runtime dependencies in Node.js (server.js), leveraging built-in node:sqlite (DatabaseSync), crypto password hashing, rate-limiting buckets, and persistent API response caching.',
        'Normalized work/edition deduplication in src/library/catalogue.js and src/catalog/discovery.js linking ISBNs, Google Volume IDs, and Open Library Work/Edition keys.',
        'Static hosting adapter (public/static-adapter.js) and snapshot exporter (scripts/export-inventory.js & scripts/build-pages.js) that export sanitized public inventory (inventory-snapshot.json) with zero user/credential leaks.',
      ],
      liveStaticCapabilities: [
        'Live browser-side searches against Open Library & Google Books APIs (with automatic rate-limit fallback banner)',
        'Direct ISBN-10 / ISBN-13 lookup, 39-language filtering, and publication year range filters',
        'Browsing physical library editions and copy-level shelf/rack/accession details from sanitized data/inventory.json',
        'Client-side availability matching between global search results and physical holdings',
      ],
      backendRequiredCapabilities: [
        'Librarian Login & Student Sign-In / Registration (/api/auth/*)',
        'Importing global editions into the physical SQLite database and adding/editing physical copies',
        'Issue, Return, Renew circulation workflows, Reservation waiting queues, and Student Management',
        'Submitting shared Book Acquisition Requests to the librarian review queue',
      ],
      challenges: [
        'Handling Google Books API rate limits (HTTP 429) gracefully without breaking user search workflows.',
        'Matching different editions of the same work across Google Books and Open Library without duplicating physical holdings or producing false availability claims.',
      ],
      futureImprovements: [
        'Integrate barcode / RFID hardware scanning (ESP32 + RC522 / barcode reader) for rapid physical check-in and check-out.',
        'Add CSV bulk inventory import and automated overdue notification hooks when hosted with a full backend.',
      ],
      screenshots: [
        {
          src: './projects/smart-library-discover.png',
          caption: 'Global Book Finder — Live Discovery, Filters & Rate-Limit Fallback Handling',
          alt: 'Smart Library Global Book Finder search results for Embedded Systems with language and year filters',
        },
        {
          src: './projects/smart-library-inventory.png',
          caption: 'Physical Library Inventory — Real Holdings, Shelf & Copy Availability',
          alt: 'Smart Library physical inventory view showing catalogued books and copy availability counts',
        },
      ],
      liveUrl: 'https://antonyamalesh123-beep.github.io/Library-management-system/',
      githubUrl: 'https://github.com/antonyamalesh123-beep/Library-management-system',
      testSummary: 'Verified locally with node --test test/library.test.js (6/6 passing tests across 3 suites) + GitHub Actions CI.',
    },
  ] as FeaturedProject[],

  otherEngineeringDrafts: [
    {
      id: 'esp32-shopping-trolley',
      title: 'ESP32-Based Automatic Shopping Trolley',
      category: 'Embedded & IoT',
      status: 'Draft — Awaiting Verification',
      summary:
        'Hardware and IoT concept exploring automated retail trolley billing/tracking using an ESP32 microcontroller. Full implementation details, sensor list, and circuit schematics are pending confirmation before full case-study publication.',
      plannedFocus: ['ESP32 Wi-Fi / BLE MCU', 'RFID / Barcode Module (To Confirm)', 'Embedded C / Arduino Firmware'],
      confirmationNeeded: [
        'Confirm exact sensors used (e.g., RFID RC522, ultrasonic, load cell, OLED/LCD)',
        'Provide hardware prototype photos, wiring diagram, or GitHub repository link',
        'Confirm project completion date and team/individual role',
      ],
    },
    {
      id: 'smart-student-attendance',
      title: 'Smart Student Attendance System',
      category: 'Embedded & IoT',
      status: 'Draft — Awaiting Verification',
      summary:
        'Automated classroom attendance logging concept aimed at replacing manual roll calls with reliable digital verification and structured record storage. Technical specifications await confirmation.',
      plannedFocus: ['Embedded / Software Attendance Capture', 'Database Logging', 'Automation Workflow'],
      confirmationNeeded: [
        'Confirm identification method (RFID, biometric, QR, or web portal)',
        'Confirm microcontroller/tech stack and whether source code is hosted publicly',
        'Confirm validation results or workshop/course context',
      ],
    },
    {
      id: 'face-recognition-iot-attendance',
      title: 'Face Recognition & IoT-Based Attendance Integration',
      category: 'Embedded & IoT',
      status: 'Draft — Awaiting Verification',
      summary:
        'Integrated computer-vision and IoT attendance workflow combining facial recognition verification with connected microcontroller or cloud logging. Reserved as a verified draft until architecture and media are confirmed.',
      plannedFocus: ['Camera / Vision Processing', 'IoT Node Integration', 'Real-Time Attendance Sync'],
      confirmationNeeded: [
        'Confirm vision stack (e.g., OpenCV, ESP32-CAM, Python/Edge module)',
        'Confirm hardware components, accuracy notes, and repository/demo links',
        'Confirm academic semester or event date',
      ],
    },
  ] as DraftProject[],

  certifications: [
    {
      id: 'matlab-onramp',
      title: 'MATLAB Onramp',
      issuer: 'MathWorks Training Services',
      completion: '100%',
      date: '11 October 2026',
      verified: true,
      imageStatus: 'verified-record-card',
      notes:
        'Verified 100% course completion provided by user. Official certificate PDF or image scan can be dropped into public/certificates/ and linked here without altering the verified metadata.',
      skillsCovered: [
        'MATLAB Fundamentals & Syntax',
        'Vectors, Matrices & Array Indexing',
        'Data Visualization & Plotting',
        'Control Flow & Technical Scripting',
      ],
    },
  ] as CertificationItem[],

  achievements: [
    {
      id: 'ach-matlab',
      title: 'Completed MATLAB Onramp (100%)',
      type: 'Certification',
      date: '11 October 2026',
      summary:
        'Completed all interactive modules of the official MathWorks Training Services MATLAB Onramp curriculum with 100% completion.',
      verified: true,
      referenceLabel: 'View Certificate Record',
    },
    {
      id: 'ach-forestguard',
      title: 'FORESTGUARD AI v2.0 — Client-Side AI & GIS Web Deployment',
      type: 'Engineering Milestone',
      date: 'December 2026',
      summary:
        'Engineered and deployed a 10-module forest monitoring suite integrating Leaflet GIS layers, TensorFlow.js COCO-SSD local inference, Open-Meteo live weather feeds, 6-language alerts, and automated GitHub Actions testing & deployment.',
      verified: true,
      referenceLabel: 'Inspect Repository',
      referenceUrl: 'https://github.com/antonyamalesh123-beep/Forest-Guard-AI',
    },
    {
      id: 'ach-library',
      title: 'Smart Library Management System v2.0 — Dual-Catalogue Architecture',
      type: 'Engineering Milestone',
      date: 'December 2026',
      summary:
        'Built a zero-dependency Node.js + node:sqlite library platform combining Google Books & Open Library discovery, ISBN-10/13 validation, 39-language search filtering, 6 automated tests, and static GitHub Pages snapshot deployment.',
      verified: true,
      referenceLabel: 'Inspect Repository',
      referenceUrl: 'https://github.com/antonyamalesh123-beep/Library-management-system',
    },
    {
      id: 'ach-pending-linkedin',
      title: 'Workshops, Technical Competitions & Academic Recognitions',
      type: 'Pending Confirmation',
      date: 'Editable Slot',
      summary:
        'LinkedIn profile details were gated behind sign-in during automated research. Verified workshop certificates, hackathon entries, and college recognitions can be added here once confirmed.',
      verified: false,
    },
  ] as AchievementItem[],

  education: [
    {
      id: 'ece-undergrad',
      degree: 'Undergraduate Degree in Electronics and Communication Engineering (Confirm B.E. / B.Tech)',
      department: 'Electronics and Communication Engineering (ECE)',
      institution: 'Pending Confirmation — Edit in src/data/portfolioData.ts',
      academicPeriod: 'Pending Confirmation (e.g., 2024 – 2028)',
      status: 'Pending Confirmation',
      institutionVerified: false,
      periodVerified: false,
      notes:
        'ECE discipline is verified from profile information. Exact institution name, degree title, and academic years were not publicly accessible without LinkedIn authentication and are kept editable to ensure zero fabricated credentials.',
    },
  ] as EducationItem[],

  journey: [
    {
      id: 'j-1',
      phase: '01 / Foundation',
      title: 'Programming & Core Engineering Curiosity',
      timeframe: 'Early Foundation',
      description:
        'Started building core problem-solving skills in C Programming while exploring how logic, memory, and hardware interfaces operate in Electronics and Communication Engineering.',
      tags: ['C Programming', 'ECE Fundamentals'],
      verified: true,
    },
    {
      id: 'j-2',
      phase: '02 / Hardware & IoT',
      title: 'Exploring Embedded Systems, Microcontrollers & PCB Design',
      timeframe: 'Hardware Prototyping Focus',
      description:
        'Expanded into Arduino, ESP32, IoT architectures, and PCB design concepts—investigating smart automation prototypes like automated shopping trolleys and connected attendance systems.',
      tags: ['ESP32', 'Arduino', 'Embedded Systems', 'PCB Design'],
      verified: true,
    },
    {
      id: 'j-3',
      phase: '03 / Computing Certification',
      title: 'MathWorks MATLAB Onramp Completion',
      timeframe: '11 October 2026',
      description:
        'Achieved 100% completion in MATLAB Onramp through MathWorks Training Services, strengthening technical computing, matrix analysis, and engineering visualization skills.',
      tags: ['MATLAB', 'MathWorks Training Services'],
      verified: true,
    },
    {
      id: 'j-4',
      phase: '04 / Full-Stack Systems',
      title: 'Smart Library Management System v2.0',
      timeframe: 'December 2026',
      description:
        'Designed and deployed a dual-catalogue book discovery and SQLite inventory management platform integrating Google Books, Open Library, ISBN conversion, and automated Node.js tests.',
      tags: ['Node.js', 'SQLite', 'REST APIs', 'GitHub Pages'],
      verified: true,
    },
    {
      id: 'j-5',
      phase: '05 / AI & GIS Engineering',
      title: 'FORESTGUARD AI v2.0 Deployment',
      timeframe: 'December 2026',
      description:
        'Built and shipped a 10-view forest protection and wildfire intelligence platform powered by Leaflet GIS maps, TensorFlow.js COCO-SSD object detection, Open-Meteo live weather, and multilingual safety alerts.',
      tags: ['TensorFlow.js', 'Leaflet GIS', 'Chart.js', 'CI/CD'],
      verified: true,
    },
    {
      id: 'j-6',
      phase: '06 / Future Direction',
      title: 'Converging Embedded Hardware & Intelligent Software',
      timeframe: 'Ongoing & Next Chapter',
      description:
        'Focused on connecting physical ESP32/IoT sensor hardware directly with real-time web dashboards, edge AI inference, and reliable engineering workflows.',
      tags: ['Hardware + Software', 'Edge IoT', 'Open to Opportunities'],
      verified: true,
    },
  ] as JourneyStep[],
};
