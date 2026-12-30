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
 * - Closed: M [≡] N U  (3-bar hamburger stands in for the E)
 * - Open:   C L [×] S E (X icon stands in for the O)
 */
const MenuWordmark = ({ open }: { open: boolean }) =>
  open ? (
    <span className="inline-flex items-center font-mono text-[0.82rem] font-semibold uppercase tracking-[0.09em]">
      <span>CL</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className="mx-[0.08em] inline-block h-[0.76em] w-[0.76em] shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      >
        <path d="M2 2L10 10M10 2L2 10" />
      </svg>
      <span>SE</span>
    </span>
  ) : (
    <span className="inline-flex items-center font-mono text-[0.82rem] font-semibold uppercase tracking-[0.09em]">
      <span>M</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className="mx-[0.09em] inline-block h-[0.76em] w-[0.76em] shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <path d="M1.5 2.4H10.5M1.5 6H10.5M1.5 9.6H10.5" />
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

  return (
    <>
      <header
        className={
          "z-50 mx-auto w-full max-w-[68rem] px-6 pt-6 md:px-10 md:pt-8 " +
          (menuOpen ? "fixed inset-x-0 top-0" : "relative")
        }
      >
        <div className="flex items-center justify-between gap-4">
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
              className="inline-flex cursor-pointer items-center px-1.5 py-1 text-(--color-ink) transition-colors hover:text-(--color-accent) md:hidden"
            >
              <MenuWordmark open={menuOpen} />
            </button>
          </div>
        </div>
      </header>

      <div
        aria-hidden={!menuOpen}
        className={
          "fixed inset-0 z-40 flex flex-col justify-between bg-(--color-paper) px-6 pb-8 pt-28 transition-opacity duration-250 ease-out md:hidden " +
          (menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0")
        }
      >
        <nav
          aria-label="mobile primary"
          className="my-auto flex flex-col gap-4"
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

        <div className="flex flex-col gap-4 border-t border-dotted border-(--color-rule) pt-6 text-[0.78rem] text-(--color-ink-soft)">
          <FooterSocialIcons />
          <p>© {new Date().getFullYear()} solomon adzape</p>
        </div>
      </div>
    </>
  );
};
