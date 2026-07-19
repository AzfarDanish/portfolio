"use client";

import { useState, useEffect, type ReactNode } from "react";
import TerminalBoot from "./TerminalBoot";
import CommandPalette from "./CommandPalette";

export default function SiteShell({ children }: { children: ReactNode }) {
  const [booted, setBooted] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const hasBooted = sessionStorage.getItem("shipyard-booted");
    if (hasBooted) {
      setBooted(true);
    }
    setChecked(true);
  }, []);

  function handleBootComplete() {
    sessionStorage.setItem("shipyard-booted", "true");
    setBooted(true);
  }

  // While checking sessionStorage, show nothing to avoid flash
  if (!checked) return null;

  return (
    <>
      {!booted && <TerminalBoot onComplete={handleBootComplete} />}
      <div style={{ opacity: booted ? 1 : 0, transition: "opacity 0.4s ease" }}>
        {children}
      </div>
      <CommandPalette />
    </>
  );
}
