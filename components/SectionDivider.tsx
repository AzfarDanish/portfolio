interface Props {
  prevBg: string;
  nextBg: string;
  type?: "wave" | "angle" | "curve" | "arrow" | "mountains" | "bubble" | "steps" | "skew";
  height?: number;
}

export default function SectionDivider({ prevBg, nextBg, type = "wave", height = 100 }: Props) {
  const w = "100%";

  const svgProps = {
    viewBox: `0 0 1440 ${height}`,
    width: w,
    height,
    preserveAspectRatio: "none" as const,
    style: { display: "block", width: "100%", height },
  };

  switch (type) {
    case "wave":
      return (
        <svg {...svgProps}>
          <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
          <path d={`M0,${height} C360,0 1080,${height * 2} 1440,0 L1440,${height} Z`} fill={prevBg} />
        </svg>
      );

    case "angle":
      return (
        <svg {...svgProps}>
          <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
          <polygon points={`0,${height} 1440,0 1440,${height}`} fill={prevBg} />
        </svg>
      );

    case "curve":
      return (
        <svg {...svgProps}>
          <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
          <path d={`M0,${height} Q360,0 720,${height * 0.4} Q1080,${height} 1440,0 L1440,${height} Z`} fill={prevBg} />
        </svg>
      );

    case "arrow":
      return (
        <svg {...svgProps}>
          <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
          <polygon points={`0,${height} 720,0 1440,${height}`} fill={prevBg} />
        </svg>
      );

    case "mountains":
      return (
        <svg {...svgProps}>
          <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
          <polygon points={`0,${height} 120,${height * 0.4} 240,${height * 0.7} 360,${height * 0.2} 480,${height * 0.6} 600,${height * 0.1} 720,${height * 0.5} 840,${height * 0.15} 960,${height * 0.55} 1080,${height * 0.2} 1200,${height * 0.6} 1320,${height * 0.3} 1440,${height * 0.5} L1440,${height} Z`} fill={prevBg} />
        </svg>
      );

    case "bubble":
      return (
        <svg {...svgProps}>
          <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
          <path d={`M${1440 * 0.5},${height * 0.3} C${1440 * 0.2},${height * 0.3} 0,${height * 0.1} 0,${height} L1440,${height} L1440,${height * 0.1} C${1440 * 0.8},${height * 0.1} ${1440 * 0.65},${height * 0.3} ${1440 * 0.5},${height * 0.3} Z`} fill={prevBg} />
        </svg>
      );

    case "steps":
      return (
        <svg {...svgProps}>
          <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
          <polygon points={`0,${height} 0,${height * 0.5} 180,${height * 0.5} 180,${height * 0.3} 360,${height * 0.3} 360,${height * 0.5} 540,${height * 0.5} 540,${height * 0.2} 720,${height * 0.2} 720,${height * 0.5} 900,${height * 0.5} 900,${height * 0.3} 1080,${height * 0.3} 1080,${height * 0.5} 1260,${height * 0.5} 1260,${height * 0.1} 1440,${height * 0.1} L1440,${height} Z`} fill={prevBg} />
        </svg>
      );

    case "skew":
      return (
        <svg {...svgProps}>
          <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
          <polygon points={`0,0 1440,${height * 0.5} 1440,${height} 0,${height}`} fill={prevBg} />
        </svg>
      );

    default:
      return (
        <svg {...svgProps}>
          <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
          <path d={`M0,${height} C360,0 1080,${height * 2} 1440,0 L1440,${height} Z`} fill={prevBg} />
        </svg>
      );
  }
}
