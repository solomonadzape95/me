"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Avatar } from "./avatar";
import { CommandHint } from "./command-hint";
import { ThemeToggle } from "./theme-toggle";

const NAV: { label: string; href: string }[] = [
  { label: "home", href: "/" },
  { label: "about", href: "/about" },
  { label: "projects", href: "/projects" },
  { label: "videos", href: "/videos" },
  { label: "blog", href: "/blog" },
];

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

export const SiteHeader = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      <header className="mx-auto w-full max-w-[68rem] px-6 pt-6 md:px-10 md:pt-8">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 text-(--color-ink) transition-colors hover:text-(--color-accent)"
          >
            <Avatar size={30} />
            <span className="font-brand text-[1.9rem] leading-none tracking-[0.02em]">
              solenoid
            </span>
          </Link>

          <nav
            aria-label="primary"
            className="hidden items-center gap-6 font-mono text-[0.82rem] md:flex"
          >
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={
                    "nav-link transition-colors duration-150 " +
                    (active ? "text-(--color-accent)" : "text-(--color-ink)")
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <span className="hidden md:inline-flex">
              <CommandHint />
            </span>
            <button
              type="button"
              aria-label={menuOpen ? "close menu" : "open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="cursor-pointer px-1.5 py-1 font-mono text-[0.82rem] lowercase text-(--color-ink) transition-colors hover:text-(--color-accent) md:hidden"
            >
              {menuOpen ? "close" : "menu"}
            </button>
          </div>
        </div>
      </header>

      <div className="md:hidden">
        {menuOpen && (
          <button
            type="button"
            aria-label="close menu backdrop"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 animate-[fade-in_180ms_ease-out_both] bg-(--color-ink)/30 backdrop-blur-[2px]"
          />
        )}

        <aside
          aria-hidden={!menuOpen}
          aria-label="site menu"
          className={
            "fixed inset-y-0 right-0 z-50 w-[min(19rem,84vw)] overflow-y-auto border-l border-(--color-rule) bg-(--color-paper) " +
            "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] " +
            (menuOpen ? "translate-x-0" : "translate-x-full")
          }
        >
          <div className="space-y-8 px-6 pb-12 pt-6 font-mono text-[0.86rem] leading-relaxed">
            <div className="flex items-center justify-between border-b border-(--color-rule) pb-5">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2.5 text-(--color-ink)"
              >
                <Avatar size={30} />
                <span className="font-brand text-[1.9rem] leading-none tracking-[0.02em]">
                  solenoid
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="cursor-pointer px-1.5 py-1 font-mono text-[0.82rem] lowercase text-(--color-ink-soft) transition-colors hover:text-(--color-accent)"
              >
                close
              </button>
            </div>

            <nav
              aria-label="mobile primary"
              className="space-y-2 border-b border-(--color-rule) pb-6 text-[0.98rem]"
            >
              {NAV.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={
                      "nav-link block py-0.5 transition-colors duration-150 " +
                      (active
                        ? "text-(--color-accent) link-underline"
                        : "text-(--color-ink)")
                    }
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center justify-between pt-1">
              <ThemeToggle />
              <CommandHint />
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};
