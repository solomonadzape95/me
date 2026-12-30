"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const readTheme = (): Theme => {
  if (typeof document === "undefined") return "light";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "dark" || attr === "light") return attr;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const syncThemeColor = (next: Theme) => {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", next === "dark" ? "#111110" : "#eae8e3");
  }
};

const applyTheme = (next: Theme) => {
  document.documentElement.setAttribute("data-theme", next);
  syncThemeColor(next);
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* ignore */
  }
};

/**
 * Zero-flash text theme toggle ("LIGHT" / "DARK"). CSS switches the visible
 * label immediately from `[data-theme]` and `prefers-color-scheme` so SSR
 * never flashes the wrong word before hydration.
 */
export const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const sync = () => setTheme(readTheme());
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const onStorage = (event: StorageEvent) => {
      if (
        event.key === "theme" &&
        (event.newValue === "light" || event.newValue === "dark")
      ) {
        document.documentElement.setAttribute("data-theme", event.newValue);
        syncThemeColor(event.newValue);
        setTheme(event.newValue);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      observer.disconnect();
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const toggle = () => {
    const next: Theme = readTheme() === "light" ? "dark" : "light";
    applyTheme(next);
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-(--color-rule) bg-(--color-surface) px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-[0.07em] text-(--color-ink-soft) transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-current opacity-70"
      />
      <span className="theme-label-dark">dark</span>
      <span className="theme-label-light">light</span>
    </button>
  );
};
