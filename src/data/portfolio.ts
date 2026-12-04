// Everything visitors read lives here. Edit this file to make the site yours.

export type Project = {
  slug: string
  title: string
  pitch: string
  category: string
  year: string
  summary: string
  challenge: string
  approach: string
  outcome: string
  stack: string[]
  liveUrl?: string
  repoUrl?: string
}

export const profile = {
  name: 'Lester',
  role: 'Full-stack developer',
  location: 'Pampanga, Philippines · working worldwide',
  available: true,
  availability: 'Open for new projects',
  // TODO: replace with your real email address
  email: 'hello@lester.dev',
  heroVideo: `${import.meta.env.BASE_URL}media/hero.mp4`,
  socials: [
    { label: 'GitHub', href: 'https://github.com/uziresta' },
  ],
}

export const projects: Project[] = [
  {
    slug: 'villa-pos',
    title: 'Villa POS',
    pitch: 'Booking calendar and point of sale for a two-villa resort.',
    category: 'Full-stack web app',
    year: '2026',
    summary:
      'A reservation and point-of-sale platform built for daily resort operations—handling availability, guest check-ins, add-on charges, and closing totals from one screen.',
    challenge:
      'Bookings were tracked across spreadsheets and chat threads, leading to scheduling conflicts and slow end-of-day reconciliation.',
    approach:
      'Unified reservations and POS billing into a single PostgreSQL schema with strict booking conflict checks and a fast operator dashboard.',
    outcome: 'Streamlined two-villa booking and checkout into one reliable workflow.',
    stack: ['TypeScript', 'React', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    slug: 'aura',
    title: 'AURA',
    pitch: 'Real-time computer vision system powered by YOLOv8.',
    category: 'AI & computer vision thesis',
    year: '2025',
    summary:
      'Undergraduate thesis project applying YOLOv8 object detection to analyze live camera feeds and surface actionable detections in real time.',
    challenge:
      'Standard detection models struggled with lighting variation and frame-rate drops on modest hardware during live inference.',
    approach:
      'Curated and labeled a custom dataset, fine-tuned YOLOv8 weights, and built a lightweight inference pipeline tuned for real-time responsiveness.',
    outcome: 'Delivered a working real-time YOLOv8 detection prototype for thesis defense.',
    stack: ['Python', 'YOLOv8', 'OpenCV', 'PyTorch'],
  },
  {
    slug: 'survival-nexus',
    title: 'Survival Nexus',
    pitch: 'Interactive survival web experience with progression and state management.',
    category: 'Web application',
    year: '2025',
    summary:
      'A survival-themed interactive application focused on resource loops, clear HUD feedback, and responsive client-side state.',
    challenge:
      'Balancing real-time game/system state updates with a clean, readable interface that stays responsive across screen sizes.',
    approach:
      'Structured deterministic state transitions and modular UI components so status, inventory, and events stay synchronized without jank.',
    outcome: 'Playable end-to-end build with clean modular architecture.',
    stack: ['TypeScript', 'React', 'Tailwind CSS'],
    repoUrl: 'https://github.com/uziresta',
  },
]

export const capabilities = [
  {
    name: 'Full-stack web apps',
    detail:
      'Complete web software built for daily business operations. I handle the database tables, API endpoints, and front-desk or customer screens so the whole product works as one system.',
    deliverables: [
      'Booking calendars, point-of-sale flows, and operator dashboards',
      'Client portals, account auth, and role-based admin views',
      'End-to-end builds from initial schema to live deployment',
    ],
    tools: ['TypeScript', 'React', 'Next.js', 'Node.js'],
  },
  {
    name: 'Interfaces and motion',
    detail:
      'Responsive frontends designed to feel fast on both desktop and mobile. Every layout, transition, and interactive detail is tuned for readability, keyboard access, and smooth frame rates.',
    deliverables: [
      'Custom landing pages, portfolios, and product marketing sites',
      'Reusable component libraries with dark/light design tokens',
      'Interactive motion, scroll reels, and pre-rendered 3D media',
    ],
    tools: ['Tailwind CSS', 'Framer Motion', 'GSAP', 'Blender'],
  },
  {
    name: 'Data and backend',
    detail:
      'Structured backends built to keep records accurate under daily use. I design normalized schemas, date-conflict checks, and clean migrations so your team stops reconciling spreadsheets by hand.',
    deliverables: [
      'PostgreSQL schemas, Supabase setups, and row-level security',
      'REST APIs, payment/webhook handlers, and audit logs',
      'Automated backups, migrations, and query performance fixes',
    ],
    tools: ['PostgreSQL', 'Supabase', 'REST', 'Redis'],
  },
  {
    name: 'Computer vision and AI',
    detail:
      'Applied machine learning wired directly into working web and desktop tools. From custom YOLOv8 object detection models to LLM-powered search, I focus on models that run reliably on real hardware.',
    deliverables: [
      'Custom dataset prep, YOLOv8 fine-tuning, and live video inference',
      'AI document search, structured extraction, and assistant workflows',
      'Containerized deployments, CI checks, and speed optimization',
    ],
    tools: ['Python', 'YOLOv8', 'OpenCV', 'Docker', 'Vercel'],
  },
]

export const about = [
  'I’m a full-stack developer based in Pampanga, Philippines, focused on building fast web products, booking systems, and practical AI tools.',
  'I take projects from a rough idea to a shipped product, and I like working directly with the people who will use what I build.',
]
