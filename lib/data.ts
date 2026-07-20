export const profile = {
  name: "Azfar",
  title: "CS Undergraduate & Builder",
  location: "Malaysia",
  tagline: "Building production-quality software and AI systems.",
  bio: [
    "I'm a solo Computer Science undergraduate based in Malaysia, focused on building real, production-grade software — not just academic prototypes.",
    "My work spans native macOS development in Swift, full-stack web engineering with Next.js and TypeScript, and applied AI/ML systems targeting real-world Southeast Asian problems.",
    "I don't wait for a team, a grant, or the right moment. I ship.",
  ],
  links: {
    github: "https://github.com/AzfarDanish",
    email: "mailto:azfardns@gmail.com",
    whatsapp: "01161136300",
  },
};

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Languages",
    items: ["TypeScript", "Swift", "Python", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    category: "Frontend",
    items: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    category: "Mobile",
    items: ["React Native", "Expo"],
  },
  {
    category: "Backend",
    items: ["Node.js", "PostgreSQL", "Supabase"],
  },
  {
    category: "Tools",
    items: ["Xcode", "Git", "Figma", "VS Code", "Vercel"],
  },
  {
    category: "3D Modelling",
    items: ["SketchUp", "Blender", "Fusion 360", "Tinkercad", "Sharp3D"],
  },
  {
    category: "Productivity",
    items: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint", "Notion"],
  },
  {
    category: "Hardware",
    items: ["Arduino", "3D Printing", "Ultimaker Cura"],
  },
];

export const projects: {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  stack: string[];
  status: string;
  year: string;
  link?: string;
  github?: string;
}[] = [
  {
    slug: "peektext",
    name: "PeekText",
    description: "Instantly extract text from anywhere on your screen. Fast, private, and native to macOS.",
    longDescription:
      "PeekText is a high-performance macOS app that lets you capture and extract text from any part of your screen in seconds. Built with Apple's Vision framework, it delivers fast and accurate OCR across multiple languages, even on rotated or complex layouts. Everything runs locally, ensuring complete privacy with zero data leaving your device. The Capture Shelf lets you collect and manage multiple results in one place, designed to fit seamlessly into your workflow. Backed by a dedicated Next.js marketing site and continuous iteration.",
    stack: ["Swift", "SwiftUI", "AppKit", "Vision", "Next.js", "TypeScript"],
    status: "Active — v1.7.0",
    year: "2024",
  },
  {
    slug: "mycampus",
    name: "MyCampus",
    description: "Integrated mobile platform for MARA campus communities.",
    longDescription:
      "MyCampus is a React Native + Expo mobile app that solves four common campus problems: Lost & Found item management, Classroom Booking, Leave Request submission, and a Digital Bulletin Board for announcements. Built with Supabase (PostgreSQL) as the backend, it serves MARA students, lecturers, and administrators with role-based dashboards and real-time notifications.",
    stack: ["React Native", "Expo", "Supabase", "PostgreSQL", "TypeScript"],
    status: "Active — v1.0.0",
    year: "2026",
    github: "https://github.com/AzfarDanish/MyMARA-Campus.git",
  },
  {
    slug: "post-drive",
    name: "Post Drive",
    description: "AI-powered content creation for Threads.",
    longDescription:
      "Post Drive is a web app for businesses and creators who want a consistent, authentic presence on Threads without spending hours writing. Describe your business, pick a tone, and let AI generate on-brand posts. Edit the output, attach images or video, preview Open Graph link cards, and publish directly to Threads via the Meta Graph API — all in one click. Built with Next.js, Supabase Auth, and OpenAI GPT-4o-mini.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI", "Supabase", "Meta Graph API"],
    status: "Active",
    year: "2026",
    github: "https://github.com/AzfarDanish/post-drive.git",
  },
  {
    slug: "notakpmb",
    name: "NotaKPMB",
    description: "Academic archive for browsing and reading study materials.",
    longDescription:
      "NotaKPMB is an academic archive that organizes study materials — notes, exercises, and past exams — by semester and subject. Features include breadcrumb navigation, sequential document browsing within subjects, and a responsive two-column grid layout. Built with Next.js 16, TypeScript, and Tailwind CSS.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "Active",
    year: "2025",
  },
  {
    slug: "stemsync",
    name: "STEMSync",
    description: "Streamlining STEM event and resource management for universities.",
    longDescription:
      "STEMSync is a full-stack web application for managing university laboratory and equipment resources. Students can browse a catalog of labs and equipment, book available time slots via an interactive week-view calendar with conflict detection, and manage their reservations. Administrators have a dedicated dashboard for managing resources, viewing analytics with interactive charts, and overseeing all bookings. Features role-based access control and real-time updates via Supabase Realtime.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "ApexCharts"],
    status: "Active",
    year: "2025",
    github: "https://github.com/azfardns/STEMSync.git",
  },
  {
    slug: "ilmie",
    name: "Ilmie",
    description: "Discover and manage Islamic lectures and events across Malaysia.",
    longDescription:
      "Ilmie (from ilmu, 'knowledge' in Malay) is a full-stack web application for discovering and managing Islamic lectures and events across Malaysia. Event organisers can create events with rich-text descriptions via TipTap, image uploads to Vercel Blob, and location search via Nominatim geocoding. The public can browse, search by keyword or location, and register for events. Features include bilingual support (English/Bahasa Malaysia), a featured event carousel, and role-based access for users, organisers, and admins.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase", "Vercel Blob", "TipTap"],
    status: "Active",
    year: "2025",
    github: "https://github.com/azfardns/ilmie.git",
  },
  {
    slug: "image2color",
    name: "image2color",
    description: "Precision color extraction tool for designers and developers.",
    longDescription:
      "image2color.com is a browser-based color extraction tool that extracts precise color values (HEX, RGB, HSL, CMYK, HSV, OKLCH) from images using a pixel-level eyedropper with 16x magnifier. Generate 11-step lighting variations (Tailwind-style 50–950), export palettes in 8 formats (Tailwind CSS v4, v3 JSON, CSS custom properties, SCSS, Figma tokens, JSON, list, CSV), and input images via upload, URL, clipboard paste, or screen capture. All processing happens locally in the browser — zero data leaves your device.",
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Radix UI"],
    status: "Active",
    year: "2025",
    link: "https://image2color.com",
    github: "https://github.com/azfardns/image2color.git",
  },
  {
    slug: "sari",
    name: "Sari",
    description: "AI-powered calorie tracking by just typing what you ate.",
    longDescription:
      "Sari is a React Native (Expo) mobile app that reimagines calorie tracking. Instead of searching databases or scanning barcodes, simply type the name of a food and Sari uses AI to automatically look up calorie counts via the Tavily Search API. Features include multi-food breakdown, cited sources for every number, daily goal tracking, real-time calculation animations, and an animated bottom sheet for detailed nutritional information.",
    stack: ["React Native", "Expo", "TypeScript", "Tavily API"],
    status: "In Development",
    year: "2025",
    github: "https://github.com/azfardns/Sari.git",
  },
  {
    slug: "jumpa",
    name: "Jumpa",
    description: "AI-powered lost and found community matcher.",
    longDescription:
      "Jumpa (from the Malay word meaning 'to meet/find') is a Next.js web application that uses AI to reconnect people with their lost items. Report what you've lost using a 6-step guided wizard or log found items with photos, and let GPT-4o-mini intelligently match them across 5 dimensions (category, location, time, appearance, unique details). Features AI-powered ownership verification with security questions, in-app chat, and an interactive map for location selection.",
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
