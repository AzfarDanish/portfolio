interface MarqueeProps {
  items: string[];
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
  separator?: string;
  speed?: "normal" | "slow";
}

export default function Marquee({
  items,
  reverse = false,
  className = "",
  itemClassName = "",
  separator = "/",
  speed = "normal",
}: MarqueeProps) {
  // Duplicate for seamless loop
  const doubled = [...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      <div className={reverse ? "marquee-track-reverse" : speed === "slow" ? "marquee-track-slow" : "marquee-track"}>
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className={`inline-flex items-center whitespace-nowrap ${itemClassName}`}
          >
            <span>{item}</span>
            <span className="mx-[0.6em] opacity-50">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
