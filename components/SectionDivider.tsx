interface Props {
  prevBg: string;
  nextBg: string;
  type?: "wave" | "angle" | "curve" | "arrow" | "mountains" | "bubble" | "steps" | "skew" | "organic-wave" | "organic-wave-up" | "organic-angle" | "organic-layered" | "organic-layered-invert" | "organic-arch";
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
        <div style={{ overflow: "hidden", lineHeight: 0 }}>
          <svg {...svgProps}>
            <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
            <path d={`M0,${height} C360,0 1080,${height * 2} 1440,0 L1440,${height} Z`} fill={prevBg} />
          </svg>
        </div>
      );

    case "angle":
      return (
        <div style={{ overflow: "hidden", lineHeight: 0 }}>
          <svg {...svgProps}>
            <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
            <polygon points={`0,${height} 1440,0 1440,${height}`} fill={prevBg} />
          </svg>
        </div>
      );

    case "curve":
      return (
        <div style={{ overflow: "hidden", lineHeight: 0 }}>
          <svg {...svgProps}>
            <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
            <path d={`M0,${height} Q360,0 720,${height * 0.4} Q1080,${height} 1440,0 L1440,${height} Z`} fill={prevBg} />
          </svg>
        </div>
      );

    case "arrow":
      return (
        <div style={{ overflow: "hidden", lineHeight: 0 }}>
          <svg {...svgProps}>
            <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
            <polygon points={`0,${height} 720,0 1440,${height}`} fill={prevBg} />
          </svg>
        </div>
      );

    case "mountains":
      return (
        <div style={{ overflow: "hidden", lineHeight: 0 }}>
          <svg {...svgProps}>
            <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
            <polygon points={`0,${height} 120,${height * 0.4} 240,${height * 0.7} 360,${height * 0.2} 480,${height * 0.6} 600,${height * 0.1} 720,${height * 0.5} 840,${height * 0.15} 960,${height * 0.55} 1080,${height * 0.2} 1200,${height * 0.6} 1320,${height * 0.3} 1440,${height * 0.5} L1440,${height} Z`} fill={prevBg} />
          </svg>
        </div>
      );

    case "bubble":
      return (
        <div style={{ overflow: "hidden", lineHeight: 0 }}>
          <svg {...svgProps}>
            <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
            <path d={`M${1440 * 0.5},${height * 0.3} C${1440 * 0.2},${height * 0.3} 0,${height * 0.1} 0,${height} L1440,${height} L1440,${height * 0.1} C${1440 * 0.8},${height * 0.1} ${1440 * 0.65},${height * 0.3} ${1440 * 0.5},${height * 0.3} Z`} fill={prevBg} />
          </svg>
        </div>
      );

    case "steps":
      return (
        <div style={{ overflow: "hidden", lineHeight: 0 }}>
          <svg {...svgProps}>
            <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
            <polygon points={`0,${height} 0,${height * 0.5} 180,${height * 0.5} 180,${height * 0.3} 360,${height * 0.3} 360,${height * 0.5} 540,${height * 0.5} 540,${height * 0.2} 720,${height * 0.2} 720,${height * 0.5} 900,${height * 0.5} 900,${height * 0.3} 1080,${height * 0.3} 1080,${height * 0.5} 1260,${height * 0.5} 1260,${height * 0.1} 1440,${height * 0.1} L1440,${height} Z`} fill={prevBg} />
          </svg>
        </div>
      );

    case "skew":
      return (
        <div style={{ overflow: "hidden", lineHeight: 0 }}>
          <svg {...svgProps}>
            <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
            <polygon points={`0,0 1440,${height * 0.5} 1440,${height} 0,${height}`} fill={prevBg} />
          </svg>
        </div>
      );

    case "organic-wave":
      return (
        <div className="relative" style={{ height: 119, background: prevBg }}>
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: "100%",
              overflow: "hidden",
              lineHeight: 0,
              transform: "rotate(180deg)",
            }}
          >
            <svg
              data-name="Layer 1"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              style={{
                position: "relative",
                display: "block",
                width: "calc(118% + 1.3px)",
                height: 119,
              }}
            >
              <path
                d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
                fill={nextBg}
              />
            </svg>
          </div>
        </div>
      );

    case "organic-wave-up":
      return (
        <div className="relative" style={{ height: 82, background: nextBg }}>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              overflow: "hidden",
              lineHeight: 0,
            }}
          >
            <svg
              data-name="Layer 1"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              style={{
                position: "relative",
                display: "block",
                width: "calc(118% + 1.3px)",
                height: 82,
              }}
            >
              <path
                d="M0,0V6c0,21.6,291,111.46,741,110.26,445.39,3.6,459-88.3,459-110.26V0Z"
                fill={prevBg}
              />
            </svg>
          </div>
        </div>
      );

    case "organic-angle":
      return (
        <div className="relative" style={{ height: 82, background: nextBg }}>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              overflow: "hidden",
              lineHeight: 0,
            }}
          >
            <svg
              data-name="Layer 1"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              style={{
                position: "relative",
                display: "block",
                width: "calc(118% + 1.3px)",
                height: 82,
              }}
            >
              <path
                d="M1200 0L0 0 892.25 114.72 1200 0z"
                fill={prevBg}
              />
            </svg>
          </div>
        </div>
      );

    case "organic-layered":
      return (
        <div className="relative" style={{ height: 125, background: prevBg }}>
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: "100%",
              overflow: "hidden",
              lineHeight: 0,
              transform: "rotate(180deg)",
            }}
          >
            <svg
              data-name="Layer 1"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              style={{
                position: "relative",
                display: "block",
                width: "calc(100% + 1.3px)",
                height: 125,
                transform: "rotateY(180deg)",
              }}
            >
              <path
                d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
                fill="#ffffff"
                opacity="0.25"
              />
              <path
                d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
                fill="#ffffff"
                opacity="0.5"
              />
              <path
                d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
                fill="#ffffff"
              />
            </svg>
          </div>
        </div>
      );

    case "organic-layered-invert":
      return (
        <div className="relative" style={{ height: 125, background: nextBg }}>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              overflow: "hidden",
              lineHeight: 0,
            }}
          >
            <svg
              data-name="Layer 1"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              style={{
                position: "relative",
                display: "block",
                width: "calc(100% + 1.3px)",
                height: 125,
                transform: "rotateY(180deg)",
              }}
            >
              <path
                d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
                fill="#ffffff"
                opacity="0.25"
              />
              <path
                d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
                fill="#ffffff"
                opacity="0.5"
              />
              <path
                d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
                fill="#ffffff"
              />
            </svg>
          </div>
        </div>
      );

    case "organic-arch":
      return (
        <div className="relative" style={{ height: 60, background: nextBg }}>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              overflow: "hidden",
              lineHeight: 0,
            }}
          >
            <svg
              data-name="Layer 1"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              style={{
                position: "relative",
                display: "block",
                width: "calc(145% + 1.3px)",
                height: 60,
              }}
            >
              <path
                d="M1200,0H0V120H281.94C572.9,116.24,602.45,3.86,602.45,3.86h0S632,116.24,923,120h277Z"
                fill={prevBg}
              />
            </svg>
          </div>
        </div>
      );

    default:
      return (
        <div style={{ overflow: "hidden", lineHeight: 0 }}>
          <svg {...svgProps}>
            <rect x="0" y="0" width="1440" height={height} fill={nextBg} />
            <path d={`M0,${height} C360,0 1080,${height * 2} 1440,0 L1440,${height} Z`} fill={prevBg} />
          </svg>
        </div>
      );
  }
}
