"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { projects } from "@/lib/data";

interface Entry {
  label: string;
  href: string;
  type: "nav" | "project";
}

const navEntries: Entry[] = [
  { label: "About", href: "#about", type: "nav" },
  { label: "Skills", href: "#skills", type: "nav" },
  { label: "Projects", href: "#projects", type: "nav" },
  { label: "Awards", href: "#awards", type: "nav" },
  { label: "Contact", href: "#contact", type: "nav" },
];

const projectEntries: Entry[] = projects.map((p) => ({
  label: p.name,
  href: "#projects",
  type: "project" as const,
}));

const allEntries = [...navEntries, ...projectEntries];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = query.trim()
    ? allEntries.filter((e) =>
        e.label.toLowerCase().includes(query.toLowerCase())
      )
    : allEntries;

  // Reset selection when results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleClose = useCallback(() => {
    setOpen(false);
    setQuery("");
  }, []);

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleClose]);

  // Arrow key navigation + enter
  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const selected = filtered[selectedIndex];
      if (selected) {
        navigate(selected.href);
      }
    }
  };

  function navigate(href: string) {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    handleClose();
  }

  // Focus input when opened
  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center pt-[15vh]">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/10 backdrop-blur-sm" onClick={handleClose} />

      {/* Palette */}
      <div className="relative w-full max-w-lg mx-4 bg-paper border border-[#e2e2e2] shadow-2xl overflow-hidden">
        {/* Input row */}
        <div className="flex items-center border-b border-[#e2e2e2]">
          <span className="font-mono text-xs text-muted px-4 shrink-0">$</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Type a command or search..."
            className="w-full bg-transparent px-3 py-4 font-mono text-sm text-ink placeholder:text-[#c0c0c0] outline-none"
          />
          <span className="w-2 h-4 bg-accent/70 animate-blink mr-4" />
        </div>

        {/* Results */}
        {filtered.length > 0 ? (
          <div className="max-h-64 overflow-y-auto">
            {filtered.map((entry, i) => (
              <button
                key={`${entry.type}-${entry.label}`}
                onClick={() => navigate(entry.href)}
                onMouseEnter={() => setSelectedIndex(i)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                  i === selectedIndex
                    ? "bg-[#e8e7e2]"
                    : "hover:bg-[#efefeb]"
                }`}
              >
                <span
                  className={`font-mono text-[0.625rem] uppercase tracking-wider shrink-0 ${
                    entry.type === "nav" ? "text-accent" : "text-muted"
                  }`}
                >
                  [{entry.type === "nav" ? "nav" : "proj"}]
                </span>
                <span className="font-mono text-sm text-ink">{entry.label}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="px-4 py-6 text-center">
            <p className="font-mono text-xs text-muted">
              No results for &quot;{query}&quot;
            </p>
          </div>
        )}

        {/* Footer hint */}
        <div className="border-t border-[#e2e2e2] px-4 py-2 flex items-center gap-4">
          <span className="font-mono text-[0.625rem] text-muted">↑↓ navigate</span>
          <span className="font-mono text-[0.625rem] text-muted">↵ open</span>
          <span className="font-mono text-[0.625rem] text-muted">esc close</span>
        </div>
      </div>
    </div>
  );
}
