"use client";

import { useEffect, useState } from "react";

type Font = "maple" | "menlo";

const readFont = (): Font => {
  if (typeof document === "undefined") return "maple";
  return document.documentElement.getAttribute("data-font") === "menlo"
    ? "menlo"
    : "maple";
};

const applyFont = (next: Font) => {
  document.documentElement.setAttribute("data-font", next);
  try {
    localStorage.setItem("font", next);
  } catch {
    /* ignore */
  }
};

export const FontToggle = () => {
  const [font, setFont] = useState<Font>("maple");

  useEffect(() => {
    setFont(readFont());
    const observer = new MutationObserver(() => setFont(readFont()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-font"],
    });
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const next: Font = font === "maple" ? "menlo" : "maple";
    applyFont(next);
    setFont(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch font to ${font === "maple" ? "menlo" : "maple monospace"}`}
      title={`Current font: ${font === "maple" ? "Maple Mono" : "Menlo"}`}
      className="px-1.5 py-1 text-[0.72rem] uppercase tracking-[0.055em] text-(--color-ink-soft) transition-colors hover:text-(--color-accent)"
    >
      {font}
    </button>
  );
};
