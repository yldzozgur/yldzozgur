// One place for everything the pages say about me. Keep it in step with the resume.
export const profile = {
  name: 'Ozgur Yildiz',
  title: 'Full-Stack Software Engineer',
  location: 'Austin, Texas',
  email: 'ozgur@yldzozgur.com',
  github: 'https://github.com/yldzozgur',
  linkedin: 'https://linkedin.com/in/yldzozgur',
  resume: '/Ozgur-Yildiz-Resume.pdf',
  booking: 'https://calendar.app.google/v2vpsiPHGjs5vFVeA',
  catchafire: 'https://yldzozgur.com/catchafire',
};

export interface Project {
  id: string;
  name: string;
  short: string;
  // Homepage: what it is, what I did, a few tools and the recording beside it.
  what?: string;
  did?: string;
  tools?: string[];
  close?: { video?: string; image?: string; alt: string; note?: string };
  summary: string;
  stack: string[];
  image?: string;
  imageAlt?: string;
  imageSize?: [number, number];
  links: { label: string; href: string }[];
  caseStudy?: string;
  clip?: { name: string; label: string; caption: string };
}

export const featured: Project[] = [
  {
    id: 'wavedrone',
    name: 'WaveDrone Control',
    short: 'Web and iPhone apps for an autonomous survey boat.',
    what: 'Survey boat control.',
    did: 'I built the web app, iPhone app and Python gateway.',
    tools: ['React', 'SwiftUI', 'Python', 'MAVLink'],
    close: { video: 'close-wavedrone', alt: 'The boat’s survey track filling in on a map of a lake', note: 'A recorded survey, replayed in the Moontower dashboard.' },
    summary:
      'An operator plans a mission on a live map, watches the camera feeds, takes over with a joystick and edits vehicle parameters, from a browser or an iPhone. I built the React web app, the native SwiftUI app and the Python gateway that connects them to the boat, and tested it all with ArduPilot SITL.',
    stack: ['React', 'Vite', 'Mantine', 'Mapbox GL', 'SwiftUI', 'Python', 'FastAPI', 'MAVLink'],
    image: '/projects/wavedrone.webp',
    imageAlt: 'The orange WaveDrone survey boat on a lake, with its operator on the shore',
    imageSize: [1087, 830],
    links: [{ label: 'Try the live demo', href: '/demo/wavedrone/' }],
    caseStudy: '/work/wavedrone-control',
  },
  {
    id: 'harmonylens',
    name: 'HarmonyLens',
    short: 'A device and iOS app for relationship coaching.',
    what: 'Relationship coaching for couples.',
    did: 'I built the device that sits in the room, the server behind it and the iPhone app.',
    tools: ['React Native', 'Node.js', 'Raspberry Pi', 'Claude API'],
    close: { video: 'close-harmonylens', alt: 'The app writing down a conversation as two people talk', note: 'The live transcript during a session.' },
    summary:
      'Relationship coaching for couples, with a hardware device and an iOS app in TestFlight beta. I built the Raspberry Pi unit with its camera, microphone and speaker, the Node.js server that streams video and audio from it, and the React Native app that transcribes a conversation, tells the speakers apart and replies out loud.',
    stack: ['React Native', 'Expo', 'Node.js', 'WebSocket', 'RTSP', 'Raspberry Pi', 'Deepgram', 'Claude API', 'ElevenLabs'],
    image: '/projects/harmonylens.webp',
    imageAlt: 'HarmonyLens home page with the iPhone app',
    imageSize: [1440, 900],
    links: [{ label: 'harmonylens.app', href: 'https://harmonylens.app' }],
    caseStudy: '/work/harmonylens',
  },
  {
    id: 'ascendant',
    name: 'Ascendant AI',
    short: 'Drone manufacturer website with an AI assistant.',
    what: 'A drone manufacturer’s website.',
    did: 'I built the site, its AI assistant and its online orders.',
    tools: ['Next.js', 'TypeScript', 'Claude API', 'Stripe'],
    close: { image: '/projects/ascendant-close.webp', alt: 'Ascendant AI home page', note: 'The home page of ascndx.ai.' },
    summary:
      'The website of a drone engineering and manufacturing company. Visitors can ask the assistant, book a call, find locations on a map and pay for an order. Covered by Vitest and Playwright tests.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Claude API', 'Cal.com', 'Stripe', 'Leaflet'],
    image: '/projects/ascendant.webp',
    imageAlt: 'Ascendant AI home page',
    imageSize: [1440, 900],
    links: [{ label: 'ascndx.ai', href: 'https://ascndx.ai' }],
    caseStudy: '/work/ascendant-ai',
  },
  {
    id: 'moontower',
    name: 'Moontower',
    short: 'Product website for fleet telemetry.',
    what: 'Telemetry for machines in the field.',
    did: 'I built the product website and work on the interface of its dashboard.',
    tools: ['Next.js', 'TypeScript', 'Claude API', 'Stripe'],
    close: { video: 'close-moontower', alt: 'Moontower dashboard with speed, temperature and a survey track', note: 'The dashboard, with sample data.' },
    summary:
      'The product site for a fleet telemetry platform, with a Claude-powered assistant, demo booking, checkout and serverless contact forms. I also work on the interface of its dashboard.',
    stack: ['Next.js', 'TypeScript', 'Claude API', 'Cal.com', 'Stripe', 'Vercel'],
    image: '/projects/moontower.webp',
    imageAlt: 'Moontower home page',
    imageSize: [1440, 900],
    links: [
      { label: 'Try the live demo', href: 'https://demo.moontower.live' },
      { label: 'moontower.live', href: 'https://moontower.live' },
    ],
    caseStudy: '/work/moontower',
    clip: {
      name: 'dashboard',
      label: 'Recording of the Moontower dashboard: alerts, a survey track, battery and temperature charts',
      caption: 'The Moontower dashboard, open to try with sample data.',
    },
  },
];

export const volunteer: Project[] = [
  {
    id: 'akademiya',
    name: 'Akademiya Cizîrî',
    short: 'Website and admin panel for an online Kurdish academy.',
    summary:
      'I built the academy’s website and a panel of five WordPress plugins for attendance, teacher hours and course fees, with PHPUnit tests. I also teach its free Python course for students aged 12 to 16.',
    stack: ['WordPress', 'PHP', 'Docker', 'PHPUnit'],
    image: '/projects/akademiya-ciziri.webp',
    imageAlt: 'Akademiya Cizîrî home page',
    imageSize: [1440, 900],
    links: [{ label: 'akademiyaciziri.com', href: 'https://akademiyaciziri.com' }],
  },
  {
    id: 'kasa',
    name: 'Kurdish American Solidarity Association',
    short: 'Website for a Kurdish American nonprofit.',
    summary: 'The association’s website, with its programs, donations, blog and volunteer sign-up.',
    stack: ['WordPress', 'PHP'],
    image: '/projects/kasa.webp',
    imageAlt: 'Kurdish American Solidarity Association home page',
    imageSize: [1440, 900],
    links: [{ label: 'kasaus.org', href: 'https://kasaus.org' }],
  },
];

export const more: Project[] = [
  {
    id: 'telemetry',
    name: 'Sensor telemetry app',
    short: '',
    summary:
      'A desktop app that reads probe data from a serial port, charts it live and flags faulty sensors. A Python fault simulator lets the tests run without hardware.',
    stack: ['Electron', 'React', 'TypeScript', 'Python'],
    links: [],
  },
  {
    id: 'dashboards',
    name: 'No-code dashboard builder',
    short: '',
    summary: 'Place up to 32 chart widgets on a grid. It reads the live database schema instead of a hard-coded one.',
    stack: ['React', 'react-grid-layout', 'Recharts', 'Express', 'MongoDB'],
    links: [],
  },
  {
    id: 'aads',
    name: 'AADS SiteStation Pro',
    short: '',
    summary: 'A product website with paid reservations, validated forms and file storage, in private preview.',
    stack: ['Next.js', 'TypeScript', 'Stripe', 'Zod', 'Vercel Blob'],
    links: [],
  },
  {
    id: 'stock',
    name: 'Stock management app',
    short: '',
    summary: 'Inventory and sales with roles and permissions, email verification and documented endpoints.',
    stack: ['React', 'Redux Toolkit', 'Express', 'MongoDB'],
    links: [
      { label: 'Demo', href: 'https://ozguryildiz-stock.vercel.app' },
      { label: 'API', href: 'https://ozguryildiz-stock-api.vercel.app' },
      { label: 'Code', href: 'https://github.com/yldzozgur/stock-management-app' },
    ],
  },
  {
    id: 'rentacar',
    name: 'Rent-a-car API',
    short: '',
    summary: 'Detects overlapping dates to prevent double bookings and works out the rental amount.',
    stack: ['Express', 'MongoDB', 'JWT', 'Swagger'],
    links: [
      { label: 'Swagger', href: 'https://ozguryildiz-rentacar-api.vercel.app/document/swagger' },
      { label: 'Code', href: 'https://github.com/yldzozgur/rent-a-car-api' },
    ],
  },
  {
    id: 'pizza',
    name: 'Pizza API',
    short: '',
    summary: 'Image uploads, email verification and full OpenAPI documentation.',
    stack: ['Express', 'MongoDB', 'Multer', 'Swagger'],
    links: [
      { label: 'Swagger', href: 'https://ozguryildiz-pizza-api.vercel.app/documents/swagger' },
      { label: 'Code', href: 'https://github.com/yldzozgur/pizza-api' },
    ],
  },
];

export const jobs = [
  {
    company: 'Ascendant AI',
    role: 'Full-Stack Software Engineer',
    place: 'Austin, TX',
    years: '2025 – Present',
    dates: 'Feb 2025 – Present',
    result: 'Built the web app, iPhone app and gateway for an autonomous survey boat.',
    points: [
      'Built WaveDrone Control, the web app, iOS app and Python gateway for an autonomous survey boat.',
      'Developed HarmonyLens, a hardware device and React Native app in TestFlight beta.',
      'Launched ascndx.ai, moontower.live and the AADS SiteStation Pro website, all with Stripe payments.',
      'Built a desktop telemetry app and a no-code dashboard builder.',
    ],
  },
  {
    company: 'Ameza Solutions',
    role: 'Full-Stack Engineer',
    place: 'Austin, TX, remote',
    years: '2023 – 2025',
    dates: 'Nov 2023 – Feb 2025',
    result: 'Built the role APIs of a point-of-sale platform that runs in production.',
    points: [
      'Built role-catalog REST APIs in Node.js, Express and PostgreSQL for a multi-tenant point-of-sale platform in production.',
      'Delivered employee and store dashboards in React and TypeScript.',
    ],
  },
  {
    company: 'ebebek',
    role: 'SAP ABAP Developer',
    place: 'Istanbul, Turkey',
    years: '2022 – 2023',
    dates: '2022 – 2023',
    result: 'Built reports and integrations in SAP for a national retail chain.',
    points: ['Developed back-end ABAP reports, enhancements and integrations for a national retail chain.'],
  },
  {
    company: 'Lactalis',
    role: 'SAP BASIS Administrator',
    place: 'Istanbul, Turkey',
    years: '2021 – 2022',
    dates: '2021 – 2022',
    result: 'Moved SAP changes from development to test to production.',
    points: ['Moved transports between development, test and production, managed users and roles, and monitored system health.'],
  },
];

export const education = [
  { school: 'Marmara University', degree: 'Master of Business Administration', dates: '2023 – 2025' },
  { school: 'Sivas Cumhuriyet University', degree: 'B.S. in Computer Engineering', dates: '2019 – 2023' },
];

export const skills: Record<string, string> = {
  Languages: 'JavaScript, TypeScript, Python, Swift, PHP, SQL, ABAP',
  'Web, mobile and desktop': 'React, Next.js, React Native, SwiftUI, Electron, Redux Toolkit, Zustand, Tailwind CSS, Mantine, MUI',
  'Back end': 'Node.js, Express, FastAPI, REST APIs, WebSocket, JWT, Zod, OpenAPI, WordPress plugins',
  Databases: 'PostgreSQL, MongoDB, MariaDB, MySQL',
  'AI and speech': 'Claude API, Deepgram, AssemblyAI, Whisper, ElevenLabs, speaker diarization',
  'Vehicles and devices': 'MAVLink, ArduPilot SITL, Raspberry Pi, Mapbox, Leaflet',
  'Cloud and delivery': 'Vercel, Cloudflare, Docker, GitHub Actions, Linux',
  Testing: 'Vitest, Playwright, React Testing Library, XCTest, PHPUnit, Cypress',
  SAP: 'ABAP reports, ALV, function modules, BASIS transports, users and roles',
};
