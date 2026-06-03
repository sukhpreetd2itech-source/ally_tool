"use client";

import { useEffect, useState } from "react";

export function AccessibilityBar() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("reduce-motion") === "true";
    setReduceMotion(saved);
    document.documentElement.classList.toggle("reduce-motion", saved);
  }, []);

  const toggleMotion = () => {
    const next = !reduceMotion;
    setReduceMotion(next);
    localStorage.setItem("reduce-motion", String(next));
    document.documentElement.classList.toggle("reduce-motion", next);
  };

  return (
    <div className="border-b border-border bg-surface text-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 lg:px-8">
        <a
          href="#main-content"
          className="font-medium text-primary underline-offset-2 hover:underline focus:outline-none focus:ring-2 focus:ring-primary"
        >
          Skip to main content
        </a>
        <button
          type="button"
          onClick={toggleMotion}
          className="rounded-md px-3 py-1 text-xs font-medium text-muted transition hover:bg-white hover:text-primary"
          aria-pressed={reduceMotion}
        >
          {reduceMotion ? "Enable Animation" : "Disable Animation"}
        </button>
      </div>
    </div>
  );
}
