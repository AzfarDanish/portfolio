"use client";

import { useEffect, useCallback } from "react";

interface Props {
  src: string;
  alt: string;
  onClose: () => void;
}

export default function ImageViewer({ src, alt, onClose }: Props) {
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [handleKey]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      style={{
        background: "rgba(15, 15, 15, 0.6)",
        backdropFilter: "blur(24px) saturate(1.4)",
        WebkitBackdropFilter: "blur(24px) saturate(1.4)",
      }}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-white/70 hover:text-white bg-white/10 hover:bg-white/20 transition-colors z-10"
        aria-label="Close viewer"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {/* Image */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-5xl w-full max-h-[85vh] flex items-center justify-center"
      >
        <img
          src={src}
          alt={alt}
          className="max-w-full max-h-[85vh] object-contain shadow-2xl"
          style={{
            filter: "drop-shadow(0 20px 60px rgba(0,0,0,0.3))",
          }}
        />
      </div>

      {/* Bottom bar */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
        <span className="text-xs text-white/50 bg-black/30 px-3 py-1.5">
          {alt} — Click anywhere or press ESC to close
        </span>
      </div>
    </div>
  );
}
