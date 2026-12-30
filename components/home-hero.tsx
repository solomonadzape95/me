"use client";

import { useEffect, useState } from "react";

import { Avatar } from "./avatar";
import { IntroCopy } from "./intro-copy";

type HeroLayout = "offset" | "stacked" | "split";

const LAYOUTS: HeroLayout[] = ["offset", "stacked", "split"];
const STORAGE_KEY = "hero-layout";

const isHeroLayout = (value: string | null): value is HeroLayout =>
  value === "offset" || value === "stacked" || value === "split";

export const HomeHero = () => {
  const [layout, setLayout] = useState<HeroLayout>("offset");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (isHeroLayout(stored)) setLayout(stored);
    } catch {
      /* ignore */
    }
  }, []);

  const chooseLayout = (next: HeroLayout) => {
    setLayout(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  };

  const headerClass =
    layout === "stacked"
      ? "flex flex-col gap-7"
      : layout === "split"
        ? "grid grid-cols-1 gap-y-8 md:grid-cols-12 md:items-end md:gap-x-8"
        : "grid grid-cols-1 gap-y-8 md:grid-cols-12";

  const titleClass =
    layout === "offset"
      ? "page-title md:col-span-11"
      : layout === "split"
        ? "page-title md:col-span-7"
        : "page-title";

  const introClass =
    layout === "offset"
      ? "md:col-span-8 md:col-start-5"
      : layout === "split"
        ? "md:col-span-5"
        : "max-w-[62ch]";

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-end gap-2">
        <span className="label-mono text-[0.68rem] normal-case tracking-[0.04em]">
          hero layout
        </span>
        <div
          role="group"
          aria-label="hero layout"
          className="inline-flex rounded-full border border-(--color-rule) p-0.5"
        >
          {LAYOUTS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => chooseLayout(option)}
              aria-pressed={layout === option}
              className={
                "rounded-full px-2.5 py-1 text-[0.72rem] transition-colors " +
                (layout === option
                  ? "bg-(--color-accent-soft) text-(--color-accent)"
                  : "text-(--color-ink-soft) hover:text-(--color-ink)")
              }
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <header className={headerClass}>
        <h1 className={titleClass}>
          <span className="block text-(--color-ink-soft)">
            hey, i&apos;m{" "}
            <span className="inline-flex items-center gap-[0.2em] whitespace-nowrap align-baseline text-(--color-ink)">
              <Avatar size={44} className="-rotate-6" />
              solomon.
            </span>
          </span>
          <span className="mt-2 block text-(--color-ink-soft)">
            i&apos;m an <span className="text-(--color-ink)">engineer</span> —
            i build stuff.
          </span>
          <span className="block text-(--color-ink-soft)">
            <span className="text-(--color-ink)">software</span> for now,{" "}
            <span className="text-(--color-ink)">hardware</span> soon.
          </span>
        </h1>

        <div className={introClass}>
          <IntroCopy />
        </div>
      </header>
    </div>
  );
};
