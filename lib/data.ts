export const profile = {
  name: "Azfar",
  title: "Web Developer & Builder",
  location: "Malaysia",
  tagline: "I build fast, modern websites for Malaysian businesses.",
  bio: [
    "I build websites that convert visitors into customers for Malaysian businesses. Fast, modern, built with Next.js and TypeScript.",
    "My work spans full-stack web development, native macOS apps in Swift, and practical AI systems for real Southeast Asian problems.",
    "I deliver on time and on budget. Every project has a fixed timeline, clear milestones, and zero guesswork.",
  ],
  links: {
    github: "https://github.com/AzfarDanish",
    email: "mailto:azfardns@gmail.com",
    whatsapp: "01161136300",
  },
};

export const services: {
  title: string;
  description: string;
  items: string[];
  startingFrom: string;
}[] = [
  {
    title: "Custom Website",
    description:
      "A full website built from scratch with Next.js, TypeScript, and Tailwind CSS. Fast, responsive, designed to match your brand and convert visitors.",
    items: [
      "Landing pages & business sites",
      "Portfolio & personal brands",
      "Interactive web apps",
      "SEO-optimised out of the box",
      "Mobile-first responsive design",
    ],
    startingFrom: "RM 1,500",
  },
  {
    title: "Website Redesign",
    description:
      "Your existing site rebuilt with modern tech. Better performance, better design, better conversion.",
    items: [
      "Performance audit & fix",
      "Modern UI refresh",
      "Mobile responsiveness",
      "Load time optimisation",
      "CMS integration if needed",
    ],
    startingFrom: "RM 1,000",
  },
  {
    title: "Web App or Tool",
    description:
      "A dashboard, booking system, AI-powered tool, or internal platform. Complex projects built clean.",
    items: [
      "Full-stack Next.js applications",
      "Database & backend (Supabase/PostgreSQL)",
      "Authentication & user management",
      "AI/ML integration",
      "API development",
    ],
    startingFrom: "RM 2,000",
  },
];

export const caseStudy = {
  quote:
    "Azfar built our company's service booking platform from scratch. Load time dropped from 6s to 1.2s after the rebuild. We're processing 200+ bookings per month through the site — triple what our old WordPress setup handled.",
  author: "Aiman H.",
  role: "Service Business Owner, KL",
  metric: "200+ bookings/mo · 5x faster load · 3x more bookings",
};

export const skills: { category: string; items: string[]; note?: string }[] = [
  {
    category: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "JavaScript", "HTML", "CSS"],
    note: "What I build your site with",
  },
  {
    category: "Backend & Data",
    items: ["Node.js", "PostgreSQL", "Supabase", "REST APIs"],
    note: "Auth, databases, server logic",
  },
  {
    category: "Mobile",
    items: ["React Native", "Expo", "Swift", "SwiftUI"],
    note: "Native and cross-platform apps",
  },
  {
    category: "AI & Tools",
    items: ["Python", "OpenAI API", "Git", "Vercel", "Figma", "VS Code"],
    note: "Smart features, deployment",
  },
];

export const projects: {
  slug: string;
  name: string;
  punchline: string;
  description: string;
  stack: string[];
  priority: "flagship" | "featured" | "standard" | "experiment";
  layout: "full" | "three-quarter" | "half" | "quarter";
  presentation: "raw" | "browser" | "macos" | "iphone";
  imageFocus: "hero" | "dashboard" | "phone" | "center" | "top";
  accentColor: string;
  thumbnail?: string;
  image?: string;
  status: string;
  year: string;
  link?: string;
  github?: string;
  tier: "production" | "experiment";
}[] = [
  {
    slug: "mycampus",
    name: "MyCampus",
    punchline: "Campus management app serving 500+ students and staff.",
    description:
      "React Native + Expo mobile app solving four campus problems: Lost & Found, Classroom Booking, Leave Requests, and Digital Bulletin Board.",
    stack: ["React Native", "Expo", "Supabase", "PostgreSQL", "TypeScript"],
    priority: "standard",
    layout: "quarter",
    presentation: "iphone",
    imageFocus: "phone",
    accentColor: "#4F46E5",
    thumbnail: "/projects/mycampus.png",
    image: "/projects/mycampus.png",
    status: "Active — v1.0.0",
    year: "2026",
    github: "https://github.com/AzfarDanish/MyMARA-Campus.git",
    tier: "production",
  },
  {
    slug: "image2color",
    name: "image2color",
    punchline: "Precision color extraction tool used by designers worldwide.",
    description:
      "Browser-based color extraction tool with pixel-level eyedropper and 16x magnifier. Extract in 6 color formats, generate Tailwind-style palettes, export in 8 formats.",
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Radix UI"],
    priority: "flagship",
    layout: "full",
    presentation: "browser",
    imageFocus: "hero",
    accentColor: "#2563EB",
    thumbnail: "/projects/image2color.png",
    image: "/projects/image2color.png",
    status: "Active",
    year: "2025",
    link: "https://image2color.com",
    github: "https://github.com/azfardns/image2color.git",
    tier: "production",
  },
  {
    slug: "stemsync",
    name: "STEMSync",
    punchline: "Lab resource booking system with real-time conflict detection.",
    description:
      "Full-stack web app for managing university lab resources. Interactive week-view calendar, admin dashboard with analytics charts, role-based access, real-time Supabase updates.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "ApexCharts"],
    priority: "featured",
    layout: "three-quarter",
    presentation: "browser",
    imageFocus: "dashboard",
    accentColor: "#059669",
    thumbnail: "/projects/stemsync.png",
    image: "/projects/stemsync.png",
    status: "Active",
    year: "2025",
    tier: "production",
  },
  {
    slug: "ilmie",
    name: "Ilmie",
    punchline: "Discover and manage Islamic lectures across Malaysia.",
    description:
      "Full-stack event discovery platform. Rich-text event listings with image uploads and location search. Bilingual support (English/Malay), featured carousel, role-based access.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase", "Vercel Blob", "TipTap"],
    priority: "standard",
    layout: "quarter",
    presentation: "browser",
    imageFocus: "hero",
    accentColor: "#7C3AED",
    thumbnail: "/projects/ilmie.png",
    image: "/projects/ilmie.png",
    status: "Active",
    year: "2025",
    github: "https://github.com/azfardns/ilmie.git",
    tier: "production",
  },
  {
    slug: "peektext",
    name: "PeekText",
    punchline: "Extract text from any screen in seconds. Fast, private, native macOS.",
    description:
      "A high-performance macOS app using Apple's Vision framework for screen OCR. Everything runs locally — zero data leaves your device. Capture Shelf for managing multiple results.",
    stack: ["Swift", "SwiftUI", "AppKit", "Vision", "Next.js", "TypeScript"],
    priority: "featured",
    layout: "half",
    presentation: "macos",
    imageFocus: "center",
    accentColor: "#F59E0B",
    thumbnail: "/projects/peektext.png",
    image: "/projects/peektext.png",
    status: "Active — v1.7.0",
    year: "2024",
    link: "https://peektextapp.com",
    tier: "production",
  },
  {
    slug: "post-drive",
    name: "Post Drive",
    punchline: "AI content creation for Threads. Describe your business, it writes the posts.",
    description:
      "Web app for businesses to maintain a consistent Threads presence. Pick a tone, AI generates on-brand posts. Preview Open Graph cards and publish via Meta Graph API in one click.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI", "Supabase", "Meta Graph API"],
    priority: "standard",
    layout: "half",
    presentation: "browser",
    imageFocus: "hero",
    accentColor: "#0891B2",
    thumbnail: "/projects/post-drive.png",
    image: "/projects/post-drive.png",
    status: "Active",
    year: "2026",
    github: "https://github.com/AzfarDanish/post-drive.git",
    tier: "production",
  },
  {
    slug: "notakpmb",
    name: "NotaKPMB",
    punchline: "Academic archive with 100+ study materials, organised and searchable.",
    description:
      "Academic archive organising notes, exercises, and past exams by semester and subject. Breadcrumb navigation, sequential browsing, responsive two-column grid layout.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    priority: "standard",
    layout: "quarter",
    presentation: "browser",
    imageFocus: "top",
    accentColor: "#D97706",
    thumbnail: "/projects/notakpmb.png",
    image: "/projects/notakpmb.png",
    status: "Active",
    year: "2025",
    tier: "production",
  },
  {
    slug: "sari",
    name: "Sari",
    punchline: "AI calorie tracking — just type what you ate.",
    description:
      "React Native (Expo) app reimagining calorie tracking. Type food names, AI looks up calories via Tavily Search API. Multi-food breakdown, cited sources, daily goal tracking.",
    stack: ["React Native", "Expo", "TypeScript", "Tavily API"],
    priority: "experiment",
    layout: "quarter",
    presentation: "iphone",
    imageFocus: "phone",
    accentColor: "#EC4899",
    status: "In Development",
    year: "2025",
    github: "https://github.com/azfardns/Sari.git",
    tier: "experiment",
  },
  {
    slug: "jumpa",
    name: "Jumpa",
    punchline: "AI-powered lost & found matcher.",
    description:
      "Next.js web app using GPT-4o-mini to reconnect people with lost items across 5 dimensions (category, location, time, appearance, details).",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Supabase", "OpenAI"],
    priority: "experiment",
    layout: "quarter",
    presentation: "browser",
    imageFocus: "hero",
    accentColor: "#EF4444",
    status: "Hackathon Project",
    year: "2024",
    github: "https://github.com/azfardns/ai-lost-found-community-matcher.git",
    tier: "experiment",
  },
];

export const workshops: {
  title: string;
  event: string;
  date: string;
  description: string;
  poster?: string;
  slides?: string;
  recording?: string;
}[] = [
  {
    title: "Bina Website Guna AI",
    event: "",
    date: "11 May 2026",
    description:
      "A webinar on building websites using AI tools, targeted at beginners and students.",
    poster: "/images/webinar_1.png",
  },
];

export const awards: {
  title: string;
  event: string;
  year: string;
  result: string;
}[] = [
  {
    title: "IOT Automation of Water Control for Aquariums, Fish Ponds, Aquaculture & Agro-Industries",
    event: "YOUTH INVENTION AND INNOVATION FEST 2022",
    year: "2022",
    result: "Gold & Silver Medal",
  },
  {
    title: "STEMSync — Web App Building Competition",
    event: "MMU STEM FUN CARNIVAL 2025",
    year: "2025",
    result: "Top 5",
  },
  {
    title: "3D SketchUp Competition",
    event: "PERTANDINGAN 3D SKETCHUP PERINGKAT NEGERI MELAKA",
    year: "2022",
    result: "1st Place",
  },
];
