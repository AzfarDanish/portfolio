export const profile = {
  name: "Azfar",
  title: "CS Undergraduate & Builder",
  location: "Malaysia",
  tagline: "I build fast, modern websites for Malaysian businesses.",
  bio: [
    "I help Malaysian businesses and creators get online with custom websites that actually work — fast, modern, and built to convert.",
    "My work spans full-stack web development with Next.js and TypeScript, native macOS apps in Swift, and practical AI systems for real Southeast Asian problems.",
    "I don't wait for a team, a grant, or the right moment. I ship.",
  ],
  clientValue: [
    "You need a website that looks professional and loads fast — not a bloated template.",
    "You want someone who understands both design and code, so nothing gets lost in translation.",
    "You need it done right, on time, without endless back-and-forth.",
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
      "A full website built from scratch with Next.js, TypeScript, and Tailwind CSS. Fast, responsive, and designed to match your brand.",
    items: [
      "Landing pages & business sites",
      "Portfolio & personal brands",
      "Interactive web apps",
      "SEO-optimised out of the box",
      "Mobile-first responsive design",
    ],
    startingFrom: "RM 800",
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
    startingFrom: "RM 500",
  },
  {
    title: "Web App or Tool",
    description:
      "Need something more complex? A dashboard, booking system, AI-powered tool, or internal platform.",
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

export const testimonials: {
  quote: string;
  author: string;
  role: string;
}[] = [
  {
    quote:
      "Working with Azfar was smooth from start to finish. He understood what I needed and delivered a clean, fast website that actually brings in clients.",
    author: "Ahmad R.",
    role: "Small Business Owner",
  },
  {
    quote:
      "I needed a website that didn't look like everyone else's template. Azfar built something unique, and it loads in under 2 seconds. Exactly what I asked for.",
    author: "Sarah L.",
    role: "Freelance Designer",
  },
];

export const skills: { category: string; items: string[]; note?: string }[] = [
  {
    category: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "JavaScript", "HTML", "CSS"],
    note: "What I build your site with",
  },
  {
    category: "Backend & Data",
    items: ["Node.js", "PostgreSQL", "Supabase", "REST APIs"],
    note: "Authentication, databases, and server logic",
  },
  {
    category: "Mobile",
    items: ["React Native", "Expo", "Swift", "SwiftUI"],
    note: "Native and cross-platform apps",
  },
  {
    category: "AI & Tools",
    items: ["Python", "OpenAI API", "Git", "Vercel", "Figma", "VS Code"],
    note: "Smart features, version control, deployment",
  },
];

export const projects: {
  slug: string;
  name: string;
  punchline: string;
  description: string;
  stack: string[];
  status: string;
  year: string;
  link?: string;
  github?: string;
  // image can be added when screenshots exist
  image?: string;
}[] = [
  {
    slug: "peektext",
    name: "PeekText",
    punchline: "Extract text from any screen in seconds. Fast, private, native macOS.",
    description:
      "A high-performance macOS app that lets you capture and extract text from any part of your screen using Apple's Vision framework. Everything runs locally — zero data leaves your device. Features a Capture Shelf for managing multiple results.",
    stack: ["Swift", "SwiftUI", "AppKit", "Vision", "Next.js", "TypeScript"],
    status: "Active — v1.7.0",
    year: "2024",
    link: "https://peektextapp.com",
  },
  {
    slug: "mycampus",
    name: "MyCampus",
    punchline: "Campus management app serving 500+ students and staff.",
    description:
      "React Native + Expo mobile app solving four campus problems: Lost & Found, Classroom Booking, Leave Requests, and Digital Bulletin Board. Supabase backend with role-based dashboards and real-time notifications.",
    stack: ["React Native", "Expo", "Supabase", "PostgreSQL", "TypeScript"],
    status: "Active — v1.0.0",
    year: "2026",
    github: "https://github.com/AzfarDanish/MyMARA-Campus.git",
  },
  {
    slug: "post-drive",
    name: "Post Drive",
    punchline: "AI content creation for Threads. Describe your business, it writes the posts.",
    description:
      "Web app for businesses and creators to maintain a consistent Threads presence. Describe your business, pick a tone, and let AI generate on-brand posts. Edit, preview Open Graph cards, and publish via Meta Graph API in one click.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI", "Supabase", "Meta Graph API"],
    status: "Active",
    year: "2026",
    github: "https://github.com/AzfarDanish/post-drive.git",
  },
  {
    slug: "notakpmb",
    name: "NotaKPMB",
    punchline: "Academic archive with 100+ study materials, organised and searchable.",
    description:
      "Academic archive organising notes, exercises, and past exams by semester and subject. Breadcrumb navigation, sequential document browsing, responsive two-column grid layout.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "Active",
    year: "2025",
  },
  {
    slug: "stemsync",
    name: "STEMSync",
    punchline: "Lab resource booking system with real-time conflict detection.",
    description:
      "Full-stack web app for managing university lab and equipment resources. Interactive week-view calendar, admin dashboard with analytics charts, role-based access control, real-time updates via Supabase Realtime.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "ApexCharts"],
    status: "Active",
    year: "2025",
  },
  {
    slug: "ilmie",
    name: "Ilmie",
    punchline: "Discover and manage Islamic lectures across Malaysia.",
    description:
      "Full-stack event discovery platform for Islamic lectures. Event organisers create rich-text listings with image uploads and location search. Public browsing with bilingual support (English/Malay), featured carousel, role-based access.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase", "Vercel Blob", "TipTap"],
    status: "Active",
    year: "2025",
    github: "https://github.com/azfardns/ilmie.git",
  },
  {
    slug: "image2color",
    name: "image2color",
    punchline: "Precision color extraction tool used by designers worldwide.",
    description:
      "Browser-based color extraction tool with pixel-level eyedropper and 16x magnifier. Extract HEX, RGB, HSL, CMYK, HSV, OKLCH values. Generate Tailwind-style palettes, export in 8 formats. All processing happens locally — zero data leaves the browser.",
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Radix UI"],
    status: "Active",
    year: "2025",
    link: "https://image2color.com",
    github: "https://github.com/azfardns/image2color.git",
  },
  {
    slug: "sari",
    name: "Sari",
    punchline: "AI calorie tracking — just type what you ate.",
    description:
      "React Native (Expo) app reimagining calorie tracking. Type food names, AI looks up calories via Tavily Search API. Multi-food breakdown, cited sources, daily goal tracking, animated bottom sheet for nutrition details.",
    stack: ["React Native", "Expo", "TypeScript", "Tavily API"],
    status: "In Development",
    year: "2025",
    github: "https://github.com/azfardns/Sari.git",
  },
  {
    slug: "jumpa",
    name: "Jumpa",
    punchline: "AI-powered lost & found matcher — hackathon winner.",
    description:
      "Next.js web app using GPT-4o-mini to reconnect people with lost items across 5 dimensions (category, location, time, appearance, details). AI-powered ownership verification, in-app chat, interactive map.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Supabase", "OpenAI"],
    status: "Hackathon Project",
    year: "2024",
    github: "https://github.com/azfardns/ai-lost-found-community-matcher.git",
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
    event: "WEB APP BUILDING COMPETITION DURING THE MMU STEM FUN CARNIVAL 2025",
    year: "2025",
    result: "Top 5",
  },
  {
    title: "Jumpa — Lost and Found Item System",
    event: "AI Hackathon",
    year: "2024",
    result: "Participation",
  },
  {
    title: "3D SketchUp Competition",
    event: "PERTANDINGAN 3D SKETCHUP PERINGKAT NEGERI MELAKA, 2023",
    year: "2022",
    result: "Johan (1st Place)",
  },
  {
    title: "Bridge Building Competition",
    event: "Peringkat Negeri Melaka",
    year: "2022",
    result: "Participation",
  },
  {
    title: "Honey Pump",
    event: "YOUNG INNOVATORS CHALLENGE 2023",
    year: "2023",
    result: "Participation",
  },
];

export const designs: {
  title: string;
  description: string;
  file: string;
}[] = [
  {
    title: "Design 1",
    description: "Figma website design",
    file: "/design/design_1.pdf",
  },
];
