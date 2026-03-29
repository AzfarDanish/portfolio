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
    github: "https://github.com/azfardns",
    email: "mailto:azfardns@gmail.com",
  },
};

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Languages",
    items: ["TypeScript", "Swift", "Python", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    category: "Frontend",
    items: ["Next.js", "React", "React Native", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "PostgreSQL", "Supabase", "Vercel"],
  },
  {
    category: "Tools",
    items: ["Xcode", "Git", "Figma", "VS Code"],
  },
  {
    category: "3D Modelling",
    items: ["SketchUp", "Blender", "Fusion 360", "Tinkercad", "Sharp3D"],
  },
  {
    category: "Productivity",
    items: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint", "Notion"]
  },
  {
    category: "Others",
    items: ["Arduino", "3D Printing", "Ultimaker Cura"]
  }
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
    slug: "guardiantrace",
    name: "GuardianTrace",
    description:
      "An AI-powered missing persons detection system designed for Malaysia's public transit network.",
    longDescription:
      "GuardianTrace proposes an end-to-end AI detection pipeline anchored at KL Sentral and Rapid KL, leveraging computer vision and face recognition to assist in locating missing persons. The system is designed with Malaysian PDPA 2010 compliance and Southeast Asian deployment constraints in mind, targeting real operational integration rather than a demo prototype.",
    stack: ["Python", "Computer Vision", "Face Recognition", "Node.js", "PostgreSQL"],
    status: "Proposal / Research",
    year: "2025",
  },
];

export const awards: {
  title: string;
  event: string;
  year: string;
  result: string;
  tags: string[];
}[] = [
  {
    title: "IOT Automation of Water Control for Aquariums, Fish Ponds, Aquaculture & Agro-Industries",
    event: "Youth Invention and Innovation Fest 2022",
    year: "2022",
    result: "Gold & Silver Medal",
    tags: ["IoT", "Hardware", "Innovation"],
  },
  {
    title: "STEMSync — Web App Building Competition",
    event: "MMU STEM FUN CARNIVAL 2025",
    year: "2025",
    result: "Top 5",
    tags: ["Web", "Competition"],
  },
  {
    title: "Jumpa — Lost and Found Item System",
    event: "AI Hackathon",
    year: "2024",
    result: "Participation",
    tags: ["AI", "Hackathon"],
  },
  {
    title: "3D SketchUp Competition",
    event: "Pertandingan 3D SKETCHUP Peringkat Negeri Melaka",
    year: "2022",
    result: "Johan (1st Place)",
    tags: ["Design", "3D"],
  },
  {
    title: "Bridge Building Competition",
    event: "Peringkat Negeri Melaka",
    year: "2022",
    result: "Participation",
    tags: ["Engineering"],
  },
  {
    title: "Honey Pump",
    event: "Young Innovations Challenge 2023",
    year: "2023",
    result: "Participation",
    tags: ["Innovation", "Hardware"],
  },
];
