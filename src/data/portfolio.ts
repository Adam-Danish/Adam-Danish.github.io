export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectScreenshot {
  src: string;
  caption: string;
  aspect?: 'wide' | 'portrait';
}

export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface FeaturedProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  context: string;
  summary: string;
  highlights: { title: string; subtitle: string }[];
  stack: string[];
  heroVisual:
    | {
        type: 'stallseeker-trio';
        screens: { src: string; alt: string }[];
      }
    | {
        type: 'image';
        src: string;
        alt: string;
        fit?: 'cover' | 'contain';
      };
  links: ProjectLink[];
  caseStudy: {
    headline: string;
    lead: string;
    metrics: ProjectMetric[];
    problem: string[];
    build: string[];
    hardPartTitle: string;
    hardPart: string;
    testingAndQuality: string[];
    screenshots: ProjectScreenshot[];
    outcome: string;
  };
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  org: string;
}

export interface ExtracurricularItem {
  title: string;
  detail: string;
  date: string;
}

export const PROFILE = {
  fullName: 'Adam Danish Bin Muhamad Azizi',
  displayName: 'Adam Danish',
  city: 'Johor Bahru, Johor / Kajang, Selangor',
  eyebrow: 'Malaysia / Software Engineering',
  heroSummary:
    'I build mobile apps, web platforms, and local AI tools from scratch. Finishing my studies at GMI and open for an internship from January to May 2027.',
  email: 'adamdanish.mdazizi@gmail.com',
  github: 'https://github.com/Adam-Danish',
  linkedin: 'https://www.linkedin.com/in/adamdanishmuhamadazizi',
  resumeUrl: './Adam_Danish_Resume.pdf',
  portraitUrl: './images/adam-portrait.jpg',
  aboutParagraphs: [
    'Most of what I know comes from building complete projects end to end, covering interface design, backend logic, databases, and automated tests.',
    'Outside of coding, I take part in hackathons, serve as Secretary of the GMI Backpackers Club, and represent GMI in inter-university track events.',
  ],
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'stallseeker',
    slug: 'stallseeker',
    title: 'StallSeeker',
    subtitle: 'Real-Time Android Food Stall Discovery Application',
    category: 'Mobile & Full-Stack',
    year: '2026',
    context: 'Final Year Project, Silver Award (CID FYP Exhibition, GMI)',
    summary:
      'Android-first Flutter app and web Admin Dashboard helping customers locate nearby food stalls in real time, check live menu availability, receive restock notifications, and place Stripe self-collect orders.',
    highlights: [
      { title: 'Silver Award', subtitle: 'CID FYP Exhibition, GMI' },
      { title: '20/20 Tests', subtitle: 'Flutter, Functions & Rules' },
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'Google Maps API', 'Stripe', 'TypeScript'],
    heroVisual: {
      type: 'stallseeker-trio',
      screens: [
        { src: './images/stallseeker/mobile-1.jpg', alt: 'StallSeeker customer map discovery screen' },
        { src: './images/stallseeker/mobile-2.jpg', alt: 'StallSeeker vendor dashboard screen' },
        { src: './images/stallseeker/mobile-3.jpg', alt: 'StallSeeker self-collect Stripe checkout screen' },
      ],
    },
    links: [
      { label: 'Live Demo', href: 'https://stallseeker.my', primary: true },
      { label: 'Mobile App (GitHub)', href: 'https://github.com/Adam-Danish/StallSeeker_Trial' },
      { label: 'Admin Web (GitHub)', href: 'https://github.com/Adam-Danish/StallSeeker-Admin' },
    ],
    caseStudy: {
      headline: 'StallSeeker: Real-Time Food Stall Discovery',
      lead: 'Mobile and roadside stalls often change spots, opening hours, and dish availability without notice. StallSeeker gives customers live map visibility and dish stock updates before they travel, while giving vendors a clear dashboard for live locations, menus, and self-collect bookings.',
      metrics: [
        { value: 'Silver Award', label: 'CID FYP Exhibition (Computer & Information Dept, GMI)' },
        { value: '15s', label: 'Live vendor GPS update interval' },
        { value: '20/20', label: 'Passing Flutter, Cloud Function, and Security Rule tests' },
      ],
      problem: [
        'Local roadside stalls and food trucks rarely maintain accurate listings on mainstream delivery platforms. Their locations shift, schedules vary, and popular items sell out quickly.',
        'Customers waste trips visiting closed stalls or unavailable dishes, while vendors need a lightweight way to broadcast live locations, stock levels, and pickup orders.',
      ],
      build: [
        'Customer Discovery: Live Google Maps view with marker clustering, 2-minute location freshness indicators, four location modes (GPS, Malaysian Places Autocomplete, custom pin, saved places), and filters by category, distance radius, RM price range, and future opening times.',
        'Vendor Dashboard: One-tap open/closed status, 15-second live GPS sharing that stops automatically on close, weekly schedules, 3-state dish stock (Available, Low Stock, Sold Out), and booking management.',
        'Push Notifications: Firebase Cloud Functions and Cloud Messaging notify followers when a followed stall opens or a sold-out dish is restocked, backed by an in-app alerts history screen.',
        'Reviews, Payments & Admin Panel: Verified 1-5 star photo reviews, Stripe self-collect payments with expiry handling and refunds, plus a web Admin Dashboard (admin.stallseeker.my) for platform analytics and vendor moderation.',
      ],
      hardPartTitle: 'Balancing live GPS freshness with battery life and data privacy',
      hardPart:
        'Keeping vendor coordinates fresh at 15-second intervals without draining mobile devices or exposing stale locations required automatic tracking shutoff upon stall closure, a 2-minute freshness badge, and strict Firestore and Storage ownership rules verified using the Firebase Local Emulator Suite.',
      testingAndQuality: [
        '7/7 automated Flutter unit and widget tests covering Malaysian +60 phone validation, GPS freshness math, and UTC+8 overnight schedule logic.',
        '8/8 Node.js Cloud Function tests covering notification deduplication and scheduled closures.',
        '5/5 Firebase Local Emulator security rule suites verifying strict role isolation and server-side booking price checks.',
        'Tested across Android 10+ devices, Android Emulator, Xiaomi Pad 7 hardware, and the live browser demo at stallseeker.my.',
      ],
      screenshots: [
        {
          src: './images/stallseeker/admin-dashboard.jpg',
          caption: 'StallSeeker Admin Dashboard showing active vendors, open/offline stalls, and category counts.',
          aspect: 'wide',
        },
        {
          src: './images/stallseeker/mobile-1.jpg',
          caption: 'Customer map discovery screen with live pins, dish search, and filters.',
          aspect: 'portrait',
        },
        {
          src: './images/stallseeker/mobile-2.jpg',
          caption: 'Vendor dashboard for stall status toggles, live GPS sharing, stock, and bookings.',
          aspect: 'portrait',
        },
        {
          src: './images/stallseeker/mobile-3.jpg',
          caption: 'Self-collect order screen with live stock checks and Stripe payment.',
          aspect: 'portrait',
        },
      ],
      outcome:
        'Won the Silver Award at the Computer & Information Department (CID) FYP Exhibition at GMI, and exhibited at GMI x Sequoia TechFest 2026. Delivered a signed Android release build, live web demo at stallseeker.my, and web Admin Dashboard.',
    },
  },
  {
    id: 'campusbite',
    slug: 'campusbite',
    title: 'CampusBite',
    subtitle: 'Campus Food Ordering Web Application',
    category: 'Full-Stack Web',
    year: '2026',
    context: 'Course Mini Project (Advanced Web Programming)',
    summary:
      'Full-stack campus food ordering platform built with Laravel, Livewire, and Tailwind CSS, featuring dedicated portals for students, vendors, and admins along with automated Pest PHP tests.',
    highlights: [
      { title: '3 Portals', subtitle: 'Student, Vendor & Admin' },
      { title: 'Pest PHP Suite', subtitle: 'Feature & unit coverage' },
    ],
    stack: ['Laravel 11', 'Livewire', 'Flux UI', 'Alpine.js', 'Tailwind CSS', 'MySQL', 'Pest PHP'],
    heroVisual: {
      type: 'image',
      src: './images/campusbite/food-menu.jpg',
      alt: 'CampusBite student food menu interface with search and category filtering',
      fit: 'contain',
    },
    links: [
      { label: 'Source Code (GitHub)', href: 'https://github.com/Adam-Danish/campusbite', primary: true },
    ],
    caseStudy: {
      headline: 'CampusBite: Campus Food Ordering Web Application',
      lead: 'CampusBite lets students browse campus stall menus, filter by category, and track pre-orders between classes, while giving vendors a portal for menu and order updates and admins a dashboard for system-wide oversight.',
      metrics: [
        { value: '3', label: 'Role portals (Student, Vendor, Admin)' },
        { value: 'MVC+', label: 'Form Requests, Action Classes, and Policies' },
        { value: 'Pest', label: 'Automated Feature and Unit test suite' },
      ],
      problem: [
        'Peak-hour cafeteria queues eat into short breaks between classes, while stall operators manage verbal orders manually without structured pickup slots or order tracking.',
      ],
      build: [
        'Student Portal: Reactive Livewire food menu with live search, category filters, pickup time slots, and real-time order status tracking.',
        'Vendor & Admin Portals: Flux UI and Alpine.js interfaces for menu CRUD, incoming order updates, user and stall administration, and platform summaries.',
        'Clean Architecture: Laravel Fortify authentication, explicit Policy classes ($this->authorize()), custom Form Requests, and dedicated Action classes separating business logic from UI components.',
      ],
      hardPartTitle: 'Enforcing role authorization across reactive Livewire actions',
      hardPart:
        'Because Livewire actions execute over client-triggered requests, every mutation was guarded by Laravel Policies, CSRF protection, XSS-safe rendering, and isolated Action classes tested independently with Pest PHP.',
      testingAndQuality: [
        'Pest PHP Feature tests verifying Fortify authentication, role boundaries, and Livewire component flows.',
        'Pest PHP Unit tests validating isolated Action classes and Policy authorization rules.',
        'Normalized MySQL migrations with foreign key onDelete rules and complete multi-role seeders.',
      ],
      screenshots: [
        {
          src: './images/campusbite/food-menu.jpg',
          caption: 'Student food menu view with live keyword search, category dropdown, and pricing.',
          aspect: 'wide',
        },
        {
          src: './images/campusbite/admin-dashboard.jpg',
          caption: 'Admin dashboard overview showing users, stalls, active orders, and statuses.',
          aspect: 'wide',
        },
        {
          src: './images/campusbite/my-orders.jpg',
          caption: 'Student order tracking view showing pickup times, itemized totals, and status.',
          aspect: 'wide',
        },
      ],
      outcome:
        'Shipped a structured, tested Laravel codebase passing its full Pest PHP test suite and individual security and architecture walkthrough.',
    },
  },
  {
    id: 'meetnote-ai',
    slug: 'meetnote-ai',
    title: 'MeetNote AI',
    subtitle: 'Offline AI Meeting Assistant',
    category: 'Desktop AI',
    year: '2026',
    context: 'Personal Windows AI Project',
    summary:
      'Windows desktop AI meeting assistant built with Python, Whisper, and local Ollama models to record or import audio, produce editable transcripts, draft structured meeting minutes and visual mind maps offline, and export to Word, TXT, and PNG.',
    highlights: [
      { title: '100% Offline', subtitle: 'Local Whisper & Ollama' },
      { title: '3 Exports', subtitle: 'Word, TXT & PNG mind maps' },
    ],
    stack: ['Python', 'Whisper', 'Ollama', 'Local LLMs', 'pytest'],
    heroVisual: {
      type: 'image',
      src: './images/meetnote/workspace.jpg',
      alt: 'MeetNote AI desktop workspace showing capture, transcript, and notes panes',
      fit: 'cover',
    },
    links: [
      { label: 'Source Code (GitHub)', href: 'https://github.com/Adam-Danish/MeetMind', primary: true },
    ],
    caseStudy: {
      headline: 'MeetNote AI: Offline AI Meeting Assistant',
      lead: 'MeetNote AI turns live or recorded meeting audio into editable transcripts, structured minutes, and visual mind maps completely offline on Windows, keeping meeting data private with no cloud dependency.',
      metrics: [
        { value: '100%', label: 'On-device processing with zero internet needed' },
        { value: '3', label: 'Export formats (Word DOCX, TXT, PNG)' },
        { value: '3-Pane', label: 'Capture, Transcript, and Notes workspace' },
      ],
      problem: [
        'Taking detailed meeting notes while participating is distracting, yet many teams do not want to upload private audio recordings to paid cloud transcription services.',
      ],
      build: [
        'Audio Capture & Import: Records live microphone input with selectable Windows audio devices or imports existing audio files directly into the workspace.',
        'Local Speech-to-Text: Runs OpenAI Whisper locally to generate editable transcripts with word count and language detection.',
        'Local Summaries & Mind Maps: Uses local Ollama models (such as qwen3:4b) to draft structured meeting overviews and render visual mind maps exportable as 1800x1800 PNG images.',
        'Document Exports: Saves finished meeting minutes directly to Microsoft Word (.docx), plain text (.txt), and PNG diagrams.',
      ],
      hardPartTitle: 'Keeping the desktop UI responsive during local Whisper and Ollama inference',
      hardPart:
        'Running speech transcription and local LLM summarization on consumer laptops requires cleanly separating recording, transcription, and note generation steps, with clear status indicators and automated pytest tests protecting transcript formatting and export logic.',
      testingAndQuality: [
        'Automated pytest suites verifying transcript processing, note formatting, and export outputs.',
        'Tested fully offline with both live microphone capture and longer imported speech recordings.',
      ],
      screenshots: [
        {
          src: './images/meetnote/workspace.jpg',
          caption: 'Three-pane MeetNote AI workspace: audio capture, editable Whisper transcript, and Ollama notes.',
          aspect: 'wide',
        },
        {
          src: './images/meetnote/mindmap.jpg',
          caption: 'Generated visual mind map modal with one-click 1800x1800 PNG export.',
          aspect: 'wide',
        },
      ],
      outcome:
        'Delivered a working offline Windows meeting assistant combining Whisper transcription, local Ollama notes, mind-map rendering, and Word/TXT/PNG exports.',
    },
  },
];

export interface EducationItem {
  institution: string;
  program: string;
  period: string;
  meta: string;
  coursework?: string[];
}

export const EDUCATION: EducationItem[] = [
  {
    institution: 'German-Malaysian Institute (GMI)',
    program: 'Diploma in Software Engineering',
    period: 'Jul 2024 - Jun 2027',
    meta: 'CGPA 3.82 / 4.00',
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Secured OOP',
      'Advanced Web Programming',
      'Android Programming',
      'AI in Modern Computing',
      'Test Automation & QA',
    ],
  },
  {
    institution: 'Sekolah Menengah Islam Hidayah',
    program: 'Sijil Pelajaran Malaysia (SPM), Science Stream',
    period: 'Jan 2019 - Mar 2024',
    meta: 'Johor Bahru, Johor',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'Dart', 'C', 'C#', 'PHP', 'SQL'],
  },
  {
    label: 'Web, Mobile & Backend',
    items: ['Flutter', 'Laravel', 'Livewire', 'React', 'HTML', 'CSS', 'Tailwind CSS', 'REST APIs'],
  },
  {
    label: 'Databases & QA',
    items: ['MySQL', 'Firebase', 'Pest PHP', 'Appium', 'pytest', 'Selenium', 'Testerum'],
  },
  {
    label: 'Design & Tools',
    items: ['UI/UX Design', 'Figma', 'Git', 'GitHub', 'Google Maps API', 'Gemini API', 'Whisper', 'Ollama', 'Cisco Packet Tracer'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Claude Code 101',
    org: 'Anthropic',
  },
  {
    title: 'AI Career Readiness Training (ASEAN Ahead)',
    org: 'ASEAN Foundation & LinkedIn',
  },
  {
    title: 'Introduction to IoT and Digital Transformation',
    org: 'Cisco Networking Academy, GMI',
  },
  {
    title: 'CCNA: Introduction to Networks',
    org: 'Cisco Networking Academy, GMI',
  },
  {
    title: 'IT Essentials: PC Hardware and Software',
    org: 'Cisco Networking Academy',
  },
];

export const TECH_EVENTS: ExtracurricularItem[] = [
  {
    title: 'CID Final Year Project Exhibition, GMI',
    detail: 'Silver Award for StallSeeker (Computer & Information Department)',
    date: '2026',
  },
  {
    title: 'GMI x Sequoia TechFest 2026',
    detail: 'Project Exhibitor for StallSeeker',
    date: 'Nov 2026',
  },
  {
    title: 'Hacktoberfest Hack Day Kuala Lumpur',
    detail: 'Hackathon, built an AI networking planner using Gemma 4',
    date: 'Oct 2026',
  },
  {
    title: 'ASEAN Data Science Explorers (ADSE) 2026',
    detail: 'SAP Analytics Cloud Training & Team Nexus storyboard',
    date: '2026',
  },
  {
    title: '21st Principals Meeting of ASEAN-PAC',
    detail: 'Student Delegate representing GMI',
    date: '2025',
  },
];

export const LEADERSHIP_ATHLETICS: ExtracurricularItem[] = [
  {
    title: 'SUKIPT 2026',
    detail: '5000m track event representing GMI',
    date: 'Aug - Sep 2026',
  },
  {
    title: 'Varsity Track & Field (VTF) 3',
    detail: '4x400m relay & 5000m track events representing GMI',
    date: '2025',
  },
  {
    title: 'Backpackers Club, GMI',
    detail: 'Secretary',
    date: '2024 - 2025',
  },
];

export const EMPLOYER_LOGISTICS = [
  { label: 'Internship Period', value: '11 Jan - 14 May 2027 (18 weeks)' },
  { label: 'Target Roles', value: 'Software Engineering, Mobile, Full-Stack Web, QA, or AI' },
  { label: 'Preferred Locations', value: 'Klang Valley, Selangor, Kuala Lumpur, or Johor Bahru' },
  { label: 'Work Arrangement', value: 'On-site, Hybrid, or Remote' },
  { label: 'Institution', value: 'German-Malaysian Institute (GMI), CGPA 3.82' },
];

export const EMPLOYER_PILLARS = [
  {
    num: '01',
    title: 'Mobile & Real-Time Apps',
    body: 'Building responsive Flutter screens, Firebase Auth and Firestore data flows, Cloud Functions, push notifications, live Google Maps tracking, and Stripe checkouts.',
    tools: 'Flutter · Dart · Firebase · Google Maps API · Stripe',
  },
  {
    num: '02',
    title: 'Full-Stack Web Systems',
    body: 'Developing multi-role web applications with clean routing, relational schemas, form validation, policy-based access control, and interactive dashboards.',
    tools: 'Laravel · Livewire · React · TypeScript · Tailwind CSS · MySQL',
  },
  {
    num: '03',
    title: 'QA Automation & Practical AI',
    body: 'Writing unit, feature, and security-rule test suites alongside UI automation, and integrating speech-to-text or LLM workflows via APIs and local models.',
    tools: 'Pest PHP · pytest · Appium · Selenium · Whisper · Ollama · Gemini API',
  },
];

export const EMPLOYER_EVIDENCE = [
  {
    slug: 'stallseeker',
    title: 'StallSeeker',
    badge: 'Silver Award · CID FYP Exhibition',
    proof:
      '15-second live vendor GPS tracking, 3-state dish stock alerts via FCM, Stripe self-collect payment and refund flow, and 20/20 passing Flutter, Cloud Function, and Emulator Security Rule tests.',
    externalLabel: 'Live Demo',
    externalHref: 'https://stallseeker.my',
  },
  {
    slug: 'campusbite',
    title: 'CampusBite',
    badge: 'Laravel 11 & Livewire',
    proof:
      '3 role portals (Student, Vendor, Admin), isolated Action classes and Laravel Policies protecting every mutation, normalized MySQL migrations, and automated Pest PHP feature and unit tests.',
    externalLabel: 'Source Code',
    externalHref: 'https://github.com/Adam-Danish/campusbite',
  },
  {
    slug: 'meetnote-ai',
    title: 'MeetNote AI',
    badge: 'Offline Python & Local LLM',
    proof:
      '100% on-device Whisper speech transcription and local Ollama note generation on Windows with Word (.docx), TXT, and 1800x1800 PNG mind-map exports, backed by pytest suites.',
    externalLabel: 'Source Code',
    externalHref: 'https://github.com/Adam-Danish/MeetMind',
  },
];

export const EMPLOYER_HABITS = [
  {
    title: 'End-to-end feature ownership',
    body: 'Comfortable taking a task from UI layout and state handling through backend validation, database rules, and error states.',
  },
  {
    title: 'Testing before shipping',
    body: 'Used to backing features with flutter test, Pest PHP, pytest, and the Firebase Local Emulator rather than relying only on manual clicks.',
  },
  {
    title: 'Readable handovers',
    body: 'Clean Git history, clear folder structure, environment setup guides, and architecture diagrams so teammates can pick up work easily.',
  },
  {
    title: 'Steady weekly execution',
    body: 'Balancing project deadlines with club responsibilities and 5000m track training taught me to communicate early and ship in steady increments.',
  },
];
