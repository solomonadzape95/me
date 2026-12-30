"use client";

import { Moon, Sun } from "@phosphor-icons/react";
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
 * Zero-flash icon theme toggle: CSS `.theme-icon-moon` / `.theme-icon-sun`
 * rules choose the visible icon immediately from `[data-theme]` and
 * `prefers-color-scheme` so SSR never flashes the wrong icon before hydration.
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
      className="grid h-8 w-8 cursor-pointer place-items-center rounded-md text-(--color-ink-soft) transition-colors hover:bg-(--color-accent-soft) hover:text-(--color-accent)"
    >
      <Moon
        size={17}
        weight="bold"
        aria-hidden="true"
        className="theme-icon-moon"
      />
      <Sun
        size={17}
        weight="bold"
        aria-hidden="true"
        className="theme-icon-sun"
      />
    </button>
  );
};
