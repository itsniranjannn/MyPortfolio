export type ProjectZone =
  | "live-flagship"
  | "mobile"
  | "extensions"
  | "problem-solving"
  | "academic";

export interface ZoneMeta {
  id: ProjectZone;
  code: string;
  label: string;
  shortLabel: string;
  thesis: string;
}

export interface ProjectIssue {
  slug: string;
  issue: string;
  title: string;
  zone: ProjectZone;
  zones?: ProjectZone[];
  categoryLabel: string;
  year: string;
  status: "LIVE" | "DAILY USE" | "SYSTEM" | "ACADEMIC";
  coverSummary: string;
  problem: string;
  role: string;
  build: string;
  outcome: string;
  stack: string[];
  liveUrl?: string;
  githubUrl: string;
  previewImage?: string;
  gallery?: { src: string; caption: string }[];
}

export const SITE = {
  name: "NIRANJAN KATWAL",
  shortName: "Niranjan Katwal",
  email: "katwalniranjan7@gmail.com",
  gmailUrl:
    "https://mail.google.com/mail/?view=cm&fs=1&to=katwalniranjan7@gmail.com",
  github: "https://github.com/itsniranjannn",
  resumeUrl: "/Niranjan_Katwal_CV.pdf",
  copyrightYear: "2026",
  nepaliGreeting: "Built with intent · Kathmandu, Nepal",
};

export const LOADER_GREETINGS = [
  { text: "Hello", lang: "en" },
  { text: "नमस्ते", lang: "ne" },
  { text: "Hola", lang: "es" },
  { text: "こんにちは", lang: "ja" },
  { text: "Bonjour", lang: "fr" },
  { text: "Hallo", lang: "de" },
];

export const HERO_ROLES = {
  left: {
    title: "Developer",
    description:
      "I build live web platforms, 3 mobile apps, and browser extensions I use every day.",
  },
  right: {
    title: "Systems builder",
    description:
      "I engineer Nepal-focused civic tools, custom algorithms, and full-stack software that works.",
  },
};

export const ABOUT_STATEMENT =
  "I build live web platforms, mobile apps, and browser extensions from Kathmandu—tested daily, focused on real problems, and shipped clean.";

export const PROJECT_ZONES: ZoneMeta[] = [
  {
    id: "live-flagship",
    code: "01",
    label: "Live & Flagship",
    shortLabel: "Live & Flagship",
    thesis:
      "Production-deployed web platforms running live on Vercel—built around custom algorithms, 3D graphics, and real-time interactivity.",
  },
  {
    id: "mobile",
    code: "02",
    label: "Mobile Applications",
    shortLabel: "Mobile Apps",
    thesis:
      "Three native and cross-platform mobile apps (Flutter, Kotlin, Java) engineered for daily personal use with zero trackers.",
  },
  {
    id: "extensions",
    code: "03",
    label: "Web Extensions",
    shortLabel: "Extensions",
    thesis:
      "Lightweight Manifest V3 browser extensions built for Chromium (Chrome, Edge, Brave) to block ads, customize tabs, and download locally.",
  },
  {
    id: "problem-solving",
    code: "04",
    label: "Problem-Solving Systems",
    shortLabel: "Problem Solving",
    thesis:
      "Non-live engineering systems tackling river flood early-warning, university grading & GPA forecasting, and ML expense clustering.",
  },
  {
    id: "academic",
    code: "05",
    label: "Academic Projects",
    shortLabel: "Academic",
    thesis:
      "Semester capstone and core software engineering builds spanning task management, full-stack commerce, booking, and library systems.",
  },
];

export const PROJECTS: ProjectIssue[] = [
  // 01. LIVE & FLAGSHIP (Room Designer Studio on top)
  {
    slug: "room-designer",
    issue: "#01",
    title: "ROOM DESIGNER STUDIO",
    zone: "live-flagship",
    categoryLabel: "Flagship 3D PWA",
    year: "2026",
    status: "LIVE",
    coverSummary:
      "Offline-capable 2D floor plan and real-time 3D walkthrough studio with 147 furniture pieces and Photo-to-3D.",
    problem:
      "Interior planning tools are either locked behind heavy desktop CAD licenses or cloud subscriptions.",
    role: "Creator & Frontend Engineer — built the 2D clearance planner, Three.js 3D walkthrough, and local PWA persistence.",
    build:
      "Built with React 19, Vite 6, and Three.js (React Three Fiber) running 100% locally in the browser as an offline PWA.",
    outcome:
      "Live in production—lets users plan rooms or entire flats in 2D, inspect clearances, and walk through in real-time 3D.",
    stack: ["React 19", "Vite 6", "Three.js", "R3F", "PWA"],
    liveUrl: "https://roomdesignerstudio.vercel.app/",
    githubUrl: "https://github.com/itsniranjannn/RoomDesigner",
    previewImage: "/projects/room-designer-hero.jpg",
    gallery: [
      {
        src: "/projects/room-designer-hero.jpg",
        caption: "Room Designer Studio 2D drafting workspace",
      },
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/RoomDesigner/main/docs/assets/images/room-3d.jpg",
        caption: "Real-time 3D room render",
      },
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/RoomDesigner/main/docs/assets/images/flat-3d.jpg",
        caption: "Full flat 3D walkthrough",
      },
    ],
  },
  {
    slug: "ghumfir",
    issue: "#02",
    title: "GHUMFIR",
    zone: "live-flagship",
    categoryLabel: "Flagship Web App",
    year: "2026",
    status: "LIVE",
    coverSummary:
      "Full-stack Nepal trip planner built around real road transit times, costs in NPR, and 7 custom algorithms.",
    problem:
      "Generic travel planners ignore Nepal's actual mountain road transit times, seasonal constraints, and realistic rupee budgets.",
    role: "Creator & Full-Stack Engineer — built the itinerary engine, 7 custom planning algorithms, and React + MySQL platform.",
    build:
      "Implemented TSP, Knapsack, BM25 search, and a hybrid recommender from scratch in Node.js/Express and MySQL 8, paired with an interactive React 18 planner.",
    outcome:
      "Live in production, generating transparent day-by-day Nepal itineraries with cost breakdowns in Nepalese Rupees and clear decision explanations.",
    stack: ["React 18", "Node.js", "Express", "MySQL 8", "TSP & Knapsack"],
    liveUrl: "https://ghumfirr.vercel.app/",
    githubUrl: "https://github.com/itsniranjannn/Ghumfir",
    previewImage:
      "https://raw.githubusercontent.com/itsniranjannn/Ghumfir/main/docs/screenshots/live-preview.png",
    gallery: [
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/Ghumfir/main/docs/screenshots/live-preview.png",
        caption: "Live itinerary & Nepal budget planner interface",
      },
    ],
  },
  {
    slug: "prachin-sampada",
    issue: "#03",
    title: "HAMRO PRACHIN SAMPADA",
    zone: "live-flagship",
    categoryLabel: "Flagship 3D Web App",
    year: "2026",
    status: "LIVE",
    coverSummary:
      "Interactive Nepal cultural heritage explorer featuring 116 heritage sites, 3D models, story maps, and live multiplayer hunts.",
    problem:
      "Nepal's architectural and cultural heritage lacks an engaging, interactive digital archive combining spatial context, 3D exploration, and guided discovery.",
    role: "Creator & Full-Stack Developer — designed the 3D site explorer, yatra planner, and real-time multiplayer backend.",
    build:
      "Built with React + Vite, Socket.io for live multiplayer monument hunts, adaptive quizzes, a heritage passport, and MySQL 8.",
    outcome:
      "Live in production with 116 documented Nepalese heritage sites, interactive story maps, and 3D models per site.",
    stack: ["React", "Vite", "Socket.io", "MySQL 8", "3D Models"],
    liveUrl: "https://hamroprachinsampada.vercel.app/",
    githubUrl: "https://github.com/itsniranjannn/Prachin-Sampada",
    previewImage:
      "https://raw.githubusercontent.com/itsniranjannn/Prachin-Sampada/main/docs/screenshots/live-preview.png",
    gallery: [
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/Prachin-Sampada/main/docs/screenshots/live-preview.png",
        caption: "Interactive 3D heritage explorer & story map",
      },
    ],
  },
  {
    slug: "gotype",
    issue: "#04",
    title: "GOTYPE",
    zone: "live-flagship",
    categoryLabel: "Live Web App",
    year: "2026",
    status: "LIVE",
    coverSummary:
      "Typing speed and accuracy platform with Classic Core, Daily Challenge Arena, badge progression, and live WPM tracking.",
    problem:
      "Wanted a fast, distraction-free typing arena with structured daily challenges and live accuracy telemetry.",
    role: "Creator & Frontend Developer — built the typing engine, Arena mode, and Vitest test suite.",
    build:
      "Built with React 18, Vite, Tailwind CSS, Framer Motion, and tested with Vitest.",
    outcome:
      "Live in production on Vercel with real-time WPM, accuracy charts, and badge progression.",
    stack: ["React 18", "Vite", "Tailwind CSS", "Framer Motion", "Vitest"],
    liveUrl: "https://gotype.vercel.app/",
    githubUrl: "https://github.com/itsniranjannn/typingmaster",
    previewImage:
      "https://raw.githubusercontent.com/itsniranjannn/typingmaster/main/screenshots/typing-test.png",
    gallery: [
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/typingmaster/main/screenshots/typing-test.png",
        caption: "Live typing test with real-time WPM",
      },
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/typingmaster/main/screenshots/challenge-arena.png",
        caption: "Daily Challenge Arena mode",
      },
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/typingmaster/main/screenshots/leaderboard.png",
        caption: "Global leaderboard & badge progression",
      },
    ],
  },
  {
    slug: "flexstream",
    issue: "#05",
    title: "FLEXSTREAM",
    zone: "live-flagship",
    categoryLabel: "Live Streaming App",
    year: "2026",
    status: "LIVE",
    coverSummary:
      "Self-hosted universal video streaming platform supporting HLS, DASH, MP4, and WebM streams from any URL.",
    problem:
      "Testing and watching different adaptive stream formats (HLS/DASH) usually requires separate players.",
    role: "Creator & Full-Stack Developer — built the unified player and streaming interface.",
    build:
      "Engineered in JavaScript and Node.js to play HLS, DASH, MP4, and WebM streams cleanly in one interface.",
    outcome:
      "Live in production on Vercel for instant URL-based video streaming.",
    stack: ["JavaScript", "Node.js", "HLS / DASH", "HTML5 Video"],
    liveUrl: "https://flex-stream.vercel.app/",
    githubUrl: "https://github.com/itsniranjannn/flexstream",
    previewImage: "/projects/flexstream.jpg",
    gallery: [
      {
        src: "/projects/flexstream.jpg",
        caption: "FlexStream universal video player interface",
      },
    ],
  },
  {
    slug: "nexus-store",
    issue: "#06",
    title: "NEXUS STORE",
    zone: "live-flagship",
    categoryLabel: "Live Commerce (6th Sem)",
    year: "2026",
    status: "LIVE",
    coverSummary:
      "Full-stack e-commerce platform with Stripe, Khalti & eSewa payments, AI recommendations, and modular admin suite.",
    problem:
      "Academic e-commerce projects often stop at basic CRUD without real Nepali payment gateways, transactional emails, or recommendations.",
    role: "Lead Developer — built the storefront, multi-gateway checkout, recommendation engine, and modular admin dashboard.",
    build:
      "Developed with React, Node.js/Express, MySQL, Tailwind CSS, Stripe, Khalti, eSewa, and 10 transactional email templates.",
    outcome:
      "Live in production—complete full-stack commerce flow from discovery to payment and order emails.",
    stack: ["React", "Node.js", "Express", "MySQL", "Stripe / Khalti / eSewa"],
    liveUrl: "https://nexusstoree.vercel.app/",
    githubUrl: "https://github.com/itsniranjannn/6thsemProject",
    previewImage: "/projects/nexus-store.jpg",
    gallery: [
      {
        src: "/projects/nexus-store.jpg",
        caption: "Nexus Digital Storefront & AI recommendations",
      },
    ],
  },

  // 02. MOBILE APPLICATIONS (3)
  {
    slug: "mediahub",
    issue: "#07",
    title: "MEDIAHUB",
    zone: "mobile",
    categoryLabel: "Flutter Mobile App",
    year: "2026",
    status: "DAILY USE",
    coverSummary:
      "Private all-in-one Flutter media app for local music, PiP video, ad-free background YouTube, and offline downloads.",
    problem:
      "Everyday mobile media playback is split across ad-heavy apps that require accounts, track usage, and lock background playback.",
    role: "Creator & Mobile Engineer — architected the Sindur design system, offline storage, and media playback engine.",
    build:
      "Engineered in Flutter 3.47 and Dart 3.13 with Riverpod 3 state management, Drift local database, and 1080p / MP3 320kbps offline saving.",
    outcome:
      "Tested and used daily on-device with 1,690+ passing tests, zero accounts, zero analytics, and zero cloud dependencies.",
    stack: ["Flutter 3.47", "Dart 3.13", "Riverpod 3", "Drift", "Android / iOS"],
    githubUrl: "https://github.com/itsniranjannn/mediahub",
    previewImage:
      "https://raw.githubusercontent.com/itsniranjannn/mediahub/main/docs/readme/screens-dark.png",
    gallery: [
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/mediahub/main/docs/readme/screens-dark.png",
        caption: "MediaHub dark mode (Sindur design system)",
      },
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/mediahub/main/docs/readme/player.png",
        caption: "Audio & video player with PiP and volume boost",
      },
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/mediahub/main/docs/readme/settings.png",
        caption: "Offline quality & privacy settings",
      },
    ],
  },
  {
    slug: "aurora-live-paper",
    issue: "#08",
    title: "AURORA LIVE PAPER",
    zone: "mobile",
    categoryLabel: "Kotlin Android App",
    year: "2026",
    status: "DAILY USE",
    coverSummary:
      "Android live wallpaper app supporting ultra-smooth video, GIF, and image wallpapers with power-aware lifecycle management.",
    problem:
      "Many live wallpaper apps drain battery by continuing to render when the screen is off or locked.",
    role: "Android Engineer — designed the Jetpack Compose UI, media validator, and power-aware wallpaper service.",
    build:
      "Built in Kotlin 2.0 and Jetpack Compose for Android 8.0+ (API 26+) with configurable playback and automatic off-screen pause.",
    outcome:
      "Tested and used daily on Android—delivers smooth home and lock screen wallpapers without unnecessary battery drain.",
    stack: ["Kotlin 2.0", "Jetpack Compose", "Android SDK", "MIT"],
    githubUrl: "https://github.com/itsniranjannn/Auroralivepaper",
    previewImage:
      "https://raw.githubusercontent.com/itsniranjannn/Auroralivepaper/master/docs/assets/aurora_home.png",
    gallery: [
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/Auroralivepaper/master/docs/assets/aurora_home.png",
        caption: "Aurora Live Paper home & wallpaper selector",
      },
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/Auroralivepaper/master/docs/assets/aurora_splash.png",
        caption: "Welcome & onboarding experience",
      },
    ],
  },
  {
    slug: "hush-adskipper",
    issue: "#09",
    title: "HUSH (YT ADSKIPPER)",
    zone: "mobile",
    categoryLabel: "Java Android Utility",
    year: "2026",
    status: "DAILY USE",
    coverSummary:
      "Minimalist Android Accessibility utility that detects YouTube ads, mutes promotional audio, and auto-taps skip.",
    problem:
      "Interruptive video ads break focus when listening or watching on mobile without wanting modified or untrusted APKs.",
    role: "Android Developer — implemented the on-device Accessibility detector, mute controller, and blackout shield.",
    build:
      "Written in Java using official Android Accessibility APIs (minSdk 24, targetSdk 36) with zero network tracking or account logins.",
    outcome:
      "Tested and used daily on Android—silences promotions and skips ads the millisecond the skip button appears.",
    stack: ["Java", "Android Accessibility API", "Android SDK"],
    githubUrl: "https://github.com/itsniranjannn/YtAdskipper",
    previewImage: "/projects/hush.jpg",
    gallery: [
      {
        src: "/projects/hush.jpg",
        caption: "Hush active protection & skip/mute controls",
      },
    ],
  },

  // 03. WEB EXTENSIONS
  {
    slug: "liteblock",
    issue: "#10",
    title: "LITEBLOCK",
    zone: "extensions",
    categoryLabel: "Manifest V3 Extension",
    year: "2026",
    status: "DAILY USE",
    coverSummary:
      "Lightweight Manifest V3 ad, tracker, popup, and popunder blocker for Chrome, Edge, and Brave with near-zero idle CPU.",
    problem:
      "Heavy script-based blockers consume unnecessary memory and CPU on every tab while still letting tracking parameters slip through.",
    role: "Creator & Extension Developer — wrote the declarative rulesets, Element Zapper, and site-broken diagnostics.",
    build:
      "Offloads ~102k ad and tracker domains (EasyList, EasyPrivacy, Peter Lowe) to Chromium's native declarativeNetRequest engine.",
    outcome:
      "Tested and used daily across Chromium browsers—strips utm/fbclid/gclid parameters natively with near-zero idle overhead.",
    stack: ["Manifest V3", "JavaScript", "declarativeNetRequest", "CSS"],
    githubUrl: "https://github.com/itsniranjannn/Adblocker",
    previewImage:
      "https://raw.githubusercontent.com/itsniranjannn/Adblocker/main/icons/icon128.png",
  },
  {
    slug: "wallface",
    issue: "#11",
    title: "AURORA NEW TAB",
    zone: "extensions",
    categoryLabel: "Manifest V3 Extension",
    year: "2026",
    status: "DAILY USE",
    coverSummary:
      "Privacy-first Manifest V3 new-tab extension with custom photo/GIF/video backdrops, live weather, and quick links.",
    problem:
      "Default new-tab pages and cloud dashboards are cluttered with news feeds, trackers, and slow remote assets.",
    role: "Creator — built the local IndexedDB media store, glassmorphism clock/greeting UI, and Open-Meteo weather integration.",
    build:
      "Built with Manifest V3, vanilla JavaScript, CSS3, IndexedDB for local media storage, and Open-Meteo for lightweight weather.",
    outcome:
      "Runs 100% locally in Chrome and Brave with zero accounts and zero trackers.",
    stack: ["Manifest V3", "JavaScript", "IndexedDB", "Open-Meteo", "CSS3"],
    githubUrl: "https://github.com/itsniranjannn/Wallface",
    previewImage:
      "https://raw.githubusercontent.com/itsniranjannn/Wallface/main/wallface.png",
    gallery: [
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/Wallface/main/wallface.png",
        caption: "Custom new-tab backdrop with glassmorphism HUD",
      },
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/Wallface/main/image.png",
        caption: "Live clock, weather, and quick links view",
      },
    ],
  },
  {
    slug: "yt-downloader",
    issue: "#12",
    title: "NJK YT DOWNLOADER",
    zone: "extensions",
    categoryLabel: "Extension + Local Server",
    year: "2026",
    status: "DAILY USE",
    coverSummary:
      "Manifest V3 Chromium extension that adds a native Download button on YouTube backed by a local yt-dlp server.",
    problem:
      "Online video downloader sites are full of popups, redirects, and third-party server limits.",
    role: "Creator — built the YouTube DOM button injector and local yt-dlp server bridge.",
    build:
      "Combines a lightweight Manifest V3 content script with a local Node/yt-dlp server running strictly on localhost.",
    outcome:
      "One-click downloads straight from YouTube to your own machine with no third-party servers.",
    stack: ["Manifest V3", "JavaScript", "yt-dlp", "Localhost API"],
    githubUrl: "https://github.com/itsniranjannn/yt-downloader",
    previewImage: "/projects/yt-downloader.png",
    gallery: [
      {
        src: "/projects/yt-downloader.png",
        caption: "NJK YT-Downloader queue, format & quality UI",
      },
    ],
  },

  // 04. PROBLEM-SOLVING SYSTEMS (NON-LIVE)
  {
    slug: "himdhara",
    issue: "#13",
    title: "HIMDHARA",
    zone: "problem-solving",
    categoryLabel: "River Early-Warning System",
    year: "2026",
    status: "SYSTEM",
    coverSummary:
      "Autonomous multi-basin river surveillance and downstream flood hazard dispatch platform for Nepal's major river basins.",
    problem:
      "Downstream communities along the Trishuli, Bagmati, Koshi, Gandaki, and Karnali basins need fast, clear early-warning telemetry and flood ETA routing.",
    role: "Systems & Full-Stack Engineer — built the MQTT telemetry ingestion, Dijkstra flood ETA router, and bilingual alert dashboard.",
    build:
      "Combined FastAPI and MQTT v5 real-time hydrology telemetry with a React 18 + Leaflet mapping interface and MySQL storage.",
    outcome:
      "Delivers live multi-basin river monitoring and bilingual Nepali & English hazard dispatch.",
    stack: ["FastAPI", "Python", "MQTT v5", "React 18", "Leaflet", "MySQL"],
    githubUrl: "https://github.com/itsniranjannn/Himdhara",
    previewImage:
      "https://raw.githubusercontent.com/itsniranjannn/Himdhara/main/docs/screenshots/landing-hero-dark.png",
    gallery: [
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/Himdhara/main/docs/screenshots/landing-hero-dark.png",
        caption: "Himdhara public river surveillance portal",
      },
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/Himdhara/main/docs/screenshots/alerts-active-latest.png",
        caption: "Active flood alerts & basin telemetry",
      },
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/Himdhara/main/docs/screenshots/bulletin-alert-dark.png",
        caption: "Bilingual Nepali & English hazard bulletin",
      },
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/Himdhara/main/docs/screenshots/incidents-dark.png",
        caption: "Incident tracking & downstream ETA dispatch",
      },
    ],
  },
  {
    slug: "anka-stures",
    issue: "#14",
    title: "ANKA (STURESSYSTEM)",
    zone: "problem-solving",
    categoryLabel: "Result & GPA Engine",
    year: "2026",
    status: "SYSTEM",
    coverSummary:
      "Role-based student result analysis, ranking, QR-verified marksheets, and early-warning GPA forecasting platform (TU CACS452).",
    problem:
      "Schools and colleges lack unified tools for TU grading rules, tamper-verifiable marksheets, and early academic risk alerts.",
    role: "Full-Stack Engineer — built the TU grading engine, QR verification, and role-based analytics.",
    build:
      "Built with React 18, Node.js/Express, MySQL 8.4, Three.js, and Framer Motion as an unbranded institutional platform.",
    outcome:
      "Delivers automated class ranking, GPA forecasting, and QR-verified marksheets for universities and colleges.",
    stack: ["React 18", "Node.js", "Express", "MySQL 8.4", "Three.js"],
    githubUrl: "https://github.com/itsniranjannn/StuResSystem",
    previewImage: "/projects/anka-ui.jpg",
    gallery: [
      {
        src: "/projects/anka-ui.jpg",
        caption: "Anka Result System landing & 3D merit visualization",
      },
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/StuResSystem/main/Documentation/figures/architecture.png",
        caption: "Anka system architecture",
      },
      {
        src: "https://raw.githubusercontent.com/itsniranjannn/StuResSystem/main/Documentation/figures/er.png",
        caption: "Relational database ER diagram",
      },
    ],
  },
  {
    slug: "expense-tracker",
    issue: "#15",
    title: "SMART BUDGET ANALYZER",
    zone: "problem-solving",
    categoryLabel: "ML Expense System",
    year: "2026",
    status: "SYSTEM",
    coverSummary:
      "ML-powered expense tracker (BudgetPro) using K-Means clustering on spending patterns with a 30-day savings action plan.",
    problem:
      "Standard expense trackers only list transactions without identifying behavioral spending clusters or actionable savings targets.",
    role: "Full-Stack & ML Developer — built the K-Means clustering pipeline, receipt uploads, and React dashboard.",
    build:
      "Built with React, Vite, Tailwind CSS, Node.js/Express, and MySQL with interactive spending cluster visualizations.",
    outcome:
      "Turns raw expense logs into clustered spending insights and concrete 30-day budget recommendations.",
    stack: ["React", "Node.js", "Express", "MySQL", "K-Means ML"],
    githubUrl: "https://github.com/itsniranjannn/expense-tracker",
    previewImage: "/projects/budget-analyzer.jpg",
    gallery: [
      {
        src: "/projects/budget-analyzer.jpg",
        caption: "BudgetPro financial dashboard & category distribution",
      },
    ],
  },

  // 05. ACADEMIC PROJECTS (Movie Ticket Booking on top + Task Management + Library + Bellavita)
  {
    slug: "movie-ticket-booking",
    issue: "#16",
    title: "MOVIE TICKET BOOKING",
    zone: "academic",
    categoryLabel: "PHP / MySQL System",
    year: "2025",
    status: "ACADEMIC",
    coverSummary:
      "Cinema seat selection, showtime scheduling, and ticket reservation system built with PHP and MySQL.",
    problem:
      "Needed a structured multi-showtime booking workflow preventing double-booked seats.",
    role: "Developer — designed the seat-lock database schema and booking flow.",
    build:
      "Implemented server-rendered PHP views backed by relational MySQL tables for shows, halls, and reservations.",
    outcome:
      "Complete end-to-end cinema booking flow built as part of core web engineering coursework.",
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    githubUrl:
      "https://github.com/itsniranjannn/Movie-ticket-booking-system",
    previewImage: "/projects/movie-booking.jpg",
    gallery: [
      {
        src: "/projects/movie-booking.jpg",
        caption: "MK Theater & Movies booking storefront",
      },
    ],
  },
  {
    slug: "task-management",
    issue: "#17",
    title: "TASK MANAGEMENT SYSTEM",
    zone: "academic",
    categoryLabel: "PHP / MySQL System",
    year: "2025",
    status: "ACADEMIC",
    coverSummary:
      "Role-based task assignment, deadline tracking, and team workflow management system built with PHP and MySQL.",
    problem:
      "Academic teams needed a simple, structured tracker for assigning tasks, monitoring progress, and logging completion.",
    role: "Developer — designed the relational task schema, status transitions, and dashboard views.",
    build: "Built with PHP, MySQL, HTML, CSS, and JavaScript.",
    outcome: "Clean academic workflow manager for tracking tasks end-to-end.",
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/itsniranjannn/taskmanagementsystem",
    previewImage: "/projects/task-management.png",
    gallery: [
      {
        src: "/projects/task-management.png",
        caption: "Task Tracker available & assigned tasks dashboard",
      },
    ],
  },
  {
    slug: "library-management",
    issue: "#18",
    title: "LIBRARY MANAGEMENT",
    zone: "academic",
    categoryLabel: "PHP / MySQL System",
    year: "2025",
    status: "ACADEMIC",
    coverSummary:
      "Digital library catalog, genre filtering, member borrow requests, and inventory management system.",
    problem:
      "Manual book lending logs make overdue tracking and catalog lookup slow.",
    role: "Developer — built the catalog CRUD, borrow/return state, and admin panel.",
    build: "Built with PHP, MySQL, and clean server-side form handling.",
    outcome: "Streamlined book issue, return, and catalog search.",
    stack: ["PHP", "MySQL", "HTML", "CSS"],
    githubUrl: "https://github.com/itsniranjannn/librarymaagementsystem",
    previewImage: "/projects/library.jpg",
    gallery: [
      {
        src: "/projects/library.jpg",
        caption: "Digital Library catalog & borrow interface",
      },
    ],
  },
  {
    slug: "bellavita-girls-closet",
    issue: "#19",
    title: "BELLAVITA / GIRLS CLOSET",
    zone: "academic",
    categoryLabel: "PHP + Stripe Store",
    year: "2025",
    status: "ACADEMIC",
    coverSummary:
      "Fashion e-commerce storefront built with PHP, Bootstrap, JavaScript, and Stripe payment integration.",
    problem:
      "Practiced integrating real card checkout (Stripe) into a server-rendered PHP storefront.",
    role: "Developer — built the product catalog, cart session, and Stripe checkout.",
    build: "Built with PHP, Bootstrap, JavaScript, and Stripe API.",
    outcome: "Working cart-to-payment e-commerce prototype.",
    stack: ["PHP", "Bootstrap", "JavaScript", "Stripe"],
    githubUrl: "https://github.com/itsniranjannn/girlsclosetEcom",
    previewImage: "/projects/girls-closet.jpg",
    gallery: [
      {
        src: "/projects/girls-closet.jpg",
        caption: "Storefront hero & featured product grid",
      },
    ],
  },
];

export const ARSENAL_ROWS = [
  {
    area: "Frontend",
    items: "React · Next.js · TypeScript · Tailwind · Three.js · Vite",
  },
  {
    area: "Mobile",
    items: "Flutter · Dart · Kotlin · Jetpack Compose · Java · Android",
  },
  {
    area: "Backend & Data",
    items: "Node.js · Express · FastAPI · Python · PHP · MySQL · SQLite",
  },
  {
    area: "Extensions & Tools",
    items: "Manifest V3 · MQTT · Socket.io · Git · Vercel · Linux",
  },
];

export const ABOUT_TIMELINE = [
  {
    year: "2026",
    title: "Flagship Web, Mobile & Civic Systems",
    detail:
      "Shipped Ghumfir, Hamro Prachin Sampada, Himdhara, Room Designer Studio, and MediaHub (Flutter) alongside daily-use Android & Chromium tools.",
  },
  {
    year: "2025",
    title: "Full-Stack Academic & Browser Tooling",
    detail:
      "Built Nexus Store (Stripe, Khalti, eSewa), Anka (TU result & ranking system), LiteBlock, and Aurora New Tab.",
  },
  {
    year: "2024",
    title: "Foundations in Web & Backend Engineering",
    detail:
      "Developed PHP/MySQL management systems, REST APIs, and interactive JavaScript applications.",
  },
];
