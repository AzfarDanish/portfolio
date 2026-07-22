// Project mockup placeholder — renders as a screenshot-like block
const MOCKUP_COLORS = [
  { bg: "#dbeafe", accent: "#2563eb" },
  { bg: "#d1fae5", accent: "#059669" },
  { bg: "#fef3c7", accent: "#d97706" },
  { bg: "#e0e7ff", accent: "#4f46e5" },
  { bg: "#fce7f3", accent: "#db2777" },
  { bg: "#ccfbf1", accent: "#0d9488" },
  { bg: "#ede9fe", accent: "#7c3aed" },
  { bg: "#ffe4e6", accent: "#e11d48" },
  { bg: "#e0f2fe", accent: "#0284c7" },
];

interface Props {
  name: string;
  stack: string[];
  colorIndex: number;
  featured?: boolean;
}

export default function ProjectMockup({ name, stack, colorIndex, featured }: Props) {
  const palette = MOCKUP_COLORS[colorIndex % MOCKUP_COLORS.length];

  return (
    <div
      className="w-full flex items-center justify-center overflow-hidden relative"
      style={{
        backgroundColor: palette.bg,
        height: featured ? 360 : 240,
      }}
    >
      {/* Browser frame dots */}
      <div className="absolute top-3 left-4 flex gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" />
      </div>

      {/* Content inside mockup */}
      <div className="text-center px-6 mt-4">
        <div
          className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 mb-3"
          style={{ backgroundColor: palette.accent, color: "#fff" }}
        >
          {name}
        </div>
        <div className="flex flex-wrap justify-center gap-1.5 max-w-xs mx-auto">
          {stack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="text-[0.625rem] px-2 py-0.5"
              style={{ backgroundColor: `${palette.accent}15`, color: palette.accent }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Screen glare */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
    </div>
  );
}
