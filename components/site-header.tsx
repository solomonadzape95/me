"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Avatar } from "./avatar";
import { CommandHint } from "./command-hint";
import { FooterSocialIcons } from "./site-footer";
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

/**
 * Stylized all-caps MENU / CLOSE wordmark trigger:
 * - Closed: M [≡] N U  (bigger 3-bar hamburger icon replacing the E)
 * - Open:   C L [×] S E (X icon replacing the O)
 */
const MenuWordmark = ({ open }: { open: boolean }) =>
  open ? (
    <span className="inline-flex items-center font-mono text-[0.82rem] font-semibold uppercase tracking-[0.08em]">
      <span>CL</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className="mx-[0.06em] inline-block h-[1.02em] w-[1.02em] shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      >
        <path d="M1.4 1.4L10.6 10.6M10.6 1.4L1.4 10.6" />
      </svg>
      <span>SE</span>
    </span>
  ) : (
    <span className="inline-flex items-center font-mono text-[0.82rem] font-semibold uppercase tracking-[0.08em]">
      <span>M</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className="mx-[0.08em] inline-block h-[1.02em] w-[1.02em] shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <path d="M1 2H11M1 6H11M1 10H11" />
      </svg>
      <span>NU</span>
    </span>
  );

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

  const brandMark = (
    <Link
      href="/"
      onClick={() => setMenuOpen(false)}
      className="group inline-flex items-center gap-2.5 text-(--color-ink) transition-colors hover:text-(--color-accent)"
    >
      <Avatar size={30} />
      <span className="font-brand text-[1.9rem] leading-none tracking-[0.02em]">
        solenoid
      </span>
    </Link>
  );

  const mobileTrigger = (open: boolean) => (
    <button
      type="button"
      aria-label={open ? "close menu" : "open menu"}
      aria-expanded={open}
      onClick={() => setMenuOpen((v) => !v)}
      className="inline-flex min-w-[4.5rem] cursor-pointer items-center justify-end py-1 text-(--color-ink) transition-colors hover:text-(--color-accent) md:hidden"
    >
      <MenuWordmark open={open} />
    </button>
  );

  return (
    <>
      <header className="relative z-30 mx-auto w-full max-w-[68rem] px-6 pt-6 md:px-10 md:pt-8">
        <div className="flex items-center justify-between gap-4">
          {brandMark}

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
            {mobileTrigger(false)}
          </div>
        </div>
      </header>

      {/* Full-page fading mobile menu overlay with an identical pinned top bar
          so the underlying page never shifts and M≡NU / CL×SE stay at the exact
          same coordinates. */}
      <div
        aria-hidden={!menuOpen}
        className={
          "fixed inset-0 z-50 flex flex-col justify-between bg-(--color-paper) transition-opacity duration-200 ease-out md:hidden " +
          (menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0")
        }
      >
        <div className="mx-auto w-full max-w-[68rem] px-6 pt-6">
          <div className="flex items-center justify-between gap-4">
            {brandMark}
            <div className="flex items-center gap-2 sm:gap-3">
              <ThemeToggle />
              {mobileTrigger(true)}
            </div>
          </div>
        </div>

        <nav
          aria-label="mobile primary"
          className="my-auto flex flex-col gap-4 px-6"
        >
          {NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={menuOpen ? 0 : -1}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={
                  "font-display text-[clamp(2rem,9vw,3rem)] font-semibold lowercase leading-[1.15] tracking-[-0.025em] transition-colors duration-150 " +
                  (active
                    ? "text-(--color-accent)"
                    : "text-(--color-ink-soft) hover:text-(--color-ink)")
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mx-auto w-full max-w-[68rem] px-6 pb-8">
          <div className="flex flex-col gap-4 border-t border-dotted border-(--color-rule) pt-6 text-[0.78rem] text-(--color-ink-soft)">
            <FooterSocialIcons />
            <p>© {new Date().getFullYear()} solomon adzape</p>
          </div>
        </div>
      </div>
    </>
  );
};
