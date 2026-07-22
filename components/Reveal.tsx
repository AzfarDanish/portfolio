"use client";

import { useEffect, useRef, useCallback, type ReactNode } from "react";

// Single shared IntersectionObserver across all Reveal instances
const observerMap = new Map<Element, () => void>();
let sharedObserver: IntersectionObserver | null = null;

function getObserver() {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const cb = observerMap.get(entry.target);
          if (entry.isIntersecting && cb) {
            cb();
            sharedObserver?.unobserve(entry.target);
            observerMap.delete(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -50px 0px", threshold: 0 }
    );
  }
  return sharedObserver;
}

interface Props {
  children: ReactNode;
  className?: string;
  variant?: "up" | "left" | "right" | "scale" | "stagger";
  delay?: number;
}

export default function Reveal({ children, className = "", variant = "up", delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const onIntersect = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (delay) {
      setTimeout(() => el.classList.add("visible"), delay);
    } else {
      el.classList.add("visible");
    }
  }, [delay]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = getObserver();
    observerMap.set(el, onIntersect);
    observer.observe(el);

    return () => {
      observer.unobserve(el);
      observerMap.delete(el);
    };
  }, [onIntersect]);

  const variantClass =
    variant === "left" ? "reveal-left" :
    variant === "right" ? "reveal-right" :
    variant === "scale" ? "reveal-scale" :
    variant === "stagger" ? "stagger" :
    "reveal";

  return (
    <div ref={ref} className={`${variantClass} ${className}`}>
      {children}
    </div>
  );
}
