"use client";

import { useState, useEffect, useCallback } from "react";

const bootSteps = [
  { msg: "Loading kernel modules...", pct: 15 },
  { msg: "Initializing portfolio...", pct: 35 },
  { msg: "Mounting ~/projects...", pct: 55 },
  { msg: "Loading achievements...", pct: 70 },
  { msg: "Configuring terminal...", pct: 85 },
  { msg: "Starting shell...", pct: 100 },
];

export default function TerminalBoot({ onComplete }: { onComplete: () => void }) {
  const [visible, setVisible] = useState(true);
  const [step, setStep] = useState(0);
  const [pct, setPct] = useState(0);

  const finish = useCallback(() => {
    setVisible(false);
    setTimeout(onComplete, 400);
  }, [onComplete]);

  useEffect(() => {
    if (step >= bootSteps.length) {
      const t = setTimeout(finish, 500);
      return () => clearTimeout(t);
    }
    const target = bootSteps[step].pct;
    const duration = step === 0 ? 600 : 300;
    const increment = 2;
    const interval = duration / ((target - (step > 0 ? bootSteps[step - 1].pct : 0)) / increment);

    const t1 = setInterval(() => {
      setPct((prev) => {
        const next = Math.min(prev + increment, target);
        if (next >= target) {
          clearInterval(t1);
          setTimeout(() => setStep((s) => s + 1), 200);
        }
        return next;
      });
    }, interval);

    return () => clearInterval(t1);
  }, [step, finish]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "Escape" || e.key === " ") {
        finish();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [finish]);

  if (!visible) return null;

  const barLen = 24;
  const filled = Math.round((pct / 100) * barLen);
  const empty = barLen - filled;

  return (
    <div className="fixed inset-0 z-[100] bg-paper flex items-center justify-center cursor-pointer" onClick={finish}>
      <div className="max-w-sm w-full px-6 select-none">
        {/* ASCII box top */}
        <pre className="font-mono text-[0.625rem] text-muted leading-tight mb-6 hidden sm:block">
{`╔══════════════════════════════════════╗
║      Azfar's Shipyard v1.0          ║
║  ─────────────────────────────────  ║`}
        </pre>

        {/* Title (mobile) */}
        <div className="font-mono text-xs text-muted mb-4 sm:hidden">
          Azfar&apos;s Shipyard v1.0
        </div>

        {/* Progress bar */}
        <div className="font-mono text-xs text-ink mb-6">
          <span className="text-muted">[</span>
          <span className="text-accent">{"█".repeat(filled)}</span>
          <span className="text-muted/30">{"░".repeat(empty)}</span>
          <span className="text-muted">]</span>
          <span className="text-muted ml-2">{pct}%</span>
        </div>

        {/* Steps */}
        <div className="space-y-1.5 mb-8">
          {bootSteps.map((s, i) => (
            <div
              key={s.msg}
              className={`font-mono text-xs transition-opacity duration-300 ${
                i <= step ? "text-ink" : "text-muted/20"
              }`}
            >
              <span className="text-muted">
                {i < step ? "✓" : i === step ? "→" : " "}
              </span>{" "}
              {s.msg}
            </div>
          ))}
        </div>

        {/* Hint */}
        <div className="font-mono text-[0.625rem] text-muted/50 animate-pulse-slow">
          Press any key to skip
        </div>

        {/* ASCII box bottom */}
        <pre className="font-mono text-[0.625rem] text-muted leading-tight mt-6 hidden sm:block">
{`╚══════════════════════════════════════╝`}
        </pre>
      </div>
    </div>
  );
}
