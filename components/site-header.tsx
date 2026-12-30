"use client";

import Image from "next/image";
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

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Half-pyramid of large squares peaking on the right side (4x4 grid) with
 * intentionally missing tiles. Filled tiles show the site's accent-colored
 * `/patterns/pattern.svg` doodle pattern, and one featured tile displays the
 * site avatar/logo.
 */
type PyramidCell = { row: number; col: number; logo?: true };

const PYRAMID_CELLS: Array<PyramidCell | null> = [
  // row 0 (peak on right)
  null, null, null, { row: 0, col: 3 },
  // row 1
  null, null, { row: 1, col: 2 }, { row: 1, col: 3 },
  // row 2 (col 2 missing; site logo in col 3)
  null, { row: 2, col: 1 }, null, { row: 2, col: 3, logo: true },
  // row 3 (base, col 1 missing)
  { row: 3, col: 0 }, null, { row: 3, col: 2 }, { row: 3, col: 3 },
];

const TILE_SIZE =
  "h-12 w-12 min-[420px]:h-14 min-[420px]:w-14 sm:h-[4.25rem] sm:w-[4.25rem]";

const MenuPyramidPattern = ({ open }: { open: boolean }) => (
  <div
    aria-hidden="true"
    className="pointer-events-none grid grid-cols-4 gap-2 select-none"
  >
    {PYRAMID_CELLS.map((cell, index) => {
      if (!cell) {
        return <span key={`empty-${index}`} className={TILE_SIZE} />;
      }
      const delay = open
        ? `${90 + (cell.row * 3 + (3 - cell.col)) * 28}ms`
        : "0ms";
      const posX = `${cell.col * 30}%`;
      const posY = `${cell.row * 30}%`;
      return (
        <span
          key={`tile-${cell.row}-${cell.col}`}
          style={{
            transitionTimingFunction: EASE,
            transitionDelay: delay,
            backgroundColor: cell.logo
              ? "var(--color-accent)"
              : "color-mix(in srgb, var(--color-accent) 20%, var(--color-paper))",
          }}
          className={
            "relative block overflow-hidden rounded-[8px] transition-[opacity,transform] duration-350 " +
            TILE_SIZE +
            " " +
            (open ? "scale-100 opacity-100" : "scale-75 opacity-0")
          }
        >
          {cell.logo ? (
            <Image
              src="/avatar.jpeg"
              alt=""
              fill
              sizes="72px"
              className="object-cover"
            />
          ) : (
            <span
              style={{
                backgroundColor: "var(--color-accent)",
                maskImage: 'url("/patterns/pattern.svg")',
                WebkitMaskImage: 'url("/patterns/pattern.svg")',
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
                maskSize: "280px auto",
                WebkitMaskSize: "280px auto",
                maskPosition: `${posX} ${posY}`,
                WebkitMaskPosition: `${posX} ${posY}`,
              }}
              className="absolute inset-0"
            />
          )}
        </span>
      );
    })}
  </div>
);

/**
 * Kinetic all-caps MENU <-> CLOSE trigger:
 * - Left slot rolls `M` <-> `CL`
 * - Center SVG morphs the 3 hamburger bars (`≡`) directly into `×`
 * - Right slot counter-rolls `NU` <-> `SE`
 */
const MenuWordmark = ({ open }: { open: boolean }) => (
  <span className="inline-flex items-center font-mono text-[0.82rem] font-semibold uppercase leading-none tracking-[0.08em]">
    {/* Left rolling slot: M <-> CL (right-aligned so text hugs the morphing icon) */}
    <span className="relative inline-grid h-[1.15em] overflow-hidden text-right">
      <span
        aria-hidden={open}
        style={{ transitionTimingFunction: EASE }}
        className={
          "col-start-1 row-start-1 inline-flex items-center justify-end transition-all duration-300 " +
          (open
            ? "-translate-y-full opacity-0 blur-[1px]"
            : "translate-y-0 opacity-100 blur-0")
        }
      >
        M
      </span>
      <span
        aria-hidden={!open}
        style={{ transitionTimingFunction: EASE }}
        className={
          "col-start-1 row-start-1 inline-flex items-center justify-end transition-all duration-300 " +
          (open
            ? "translate-y-0 opacity-100 blur-0"
            : "translate-y-full opacity-0 blur-[1px]")
        }
      >
        CL
      </span>
    </span>

    {/* Center morphing glyph: 3-bar hamburger (≡) <-> cross (×) */}
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className="mx-[0.08em] inline-block h-[1.02em] w-[1.02em] shrink-0 overflow-visible"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <line
        x1="1"
        y1="6"
        x2="11"
        y2="6"
        style={{
          transformOrigin: "6px 6px",
          transitionTimingFunction: EASE,
          transform: open ? "rotate(45deg)" : "translateY(-3.8px)",
        }}
        className="transition-transform duration-300"
      />
      <line
        x1="1"
        y1="6"
        x2="11"
        y2="6"
        style={{
          transformOrigin: "6px 6px",
          transitionTimingFunction: EASE,
          transform: open ? "scaleX(0)" : "scaleX(1)",
          opacity: open ? 0 : 1,
        }}
        className="transition-[transform,opacity] duration-250"
      />
      <line
        x1="1"
        y1="6"
        x2="11"
        y2="6"
        style={{
          transformOrigin: "6px 6px",
          transitionTimingFunction: EASE,
          transform: open ? "rotate(-45deg)" : "translateY(3.8px)",
        }}
        className="transition-transform duration-300"
      />
    </svg>

    {/* Right counter-rolling slot: NU <-> SE */}
    <span className="relative inline-grid h-[1.15em] overflow-hidden text-left">
      <span
        aria-hidden={open}
        style={{ transitionTimingFunction: EASE }}
        className={
          "col-start-1 row-start-1 inline-flex items-center justify-start transition-all duration-300 " +
          (open
            ? "translate-y-full opacity-0 blur-[1px]"
            : "translate-y-0 opacity-100 blur-0")
        }
      >
        NU
      </span>
      <span
        aria-hidden={!open}
        style={{ transitionTimingFunction: EASE }}
        className={
          "col-start-1 row-start-1 inline-flex items-center justify-start transition-all duration-300 " +
          (open
            ? "translate-y-0 opacity-100 blur-0"
            : "-translate-y-full opacity-0 blur-[1px]")
        }
      >
        SE
      </span>
    </span>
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
      <header className="relative z-50 mx-auto w-full max-w-[68rem] px-6 pt-6 md:px-10 md:pt-8">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="group inline-flex items-center gap-2.5 text-(--color-ink) hover:text-(--color-accent)"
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
              className="inline-flex min-w-[4.5rem] cursor-pointer items-center justify-end py-1 text-(--color-ink) transition-colors hover:text-(--color-accent) md:hidden"
            >
              <MenuWordmark open={menuOpen} />
            </button>
          </div>
        </div>
      </header>

      <div
        aria-hidden={!menuOpen}
        style={{ transitionTimingFunction: EASE }}
        className={
          "fixed inset-0 z-40 flex flex-col justify-between bg-(--color-paper) px-6 pb-8 pt-28 transition-opacity duration-350 md:hidden " +
          (menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0")
        }
      >
        <div className="relative my-auto flex items-center justify-between gap-4">
          <nav
            aria-label="mobile primary"
            className="relative z-10 flex flex-col gap-4"
          >
            {NAV.map((item, index) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    transitionTimingFunction: EASE,
                    transitionDelay: menuOpen ? `${index * 45 + 60}ms` : "0ms",
                  }}
                  className={
                    "font-display text-[clamp(2rem,8.5vw,3rem)] font-semibold lowercase leading-[1.15] tracking-[-0.025em] transition-[opacity,transform,color] duration-350 " +
                    (menuOpen
                      ? "translate-y-0 opacity-100 "
                      : "translate-y-3 opacity-0 ") +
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

          <div className="shrink-0 self-center">
            <MenuPyramidPattern open={menuOpen} />
          </div>
        </div>

        <div
          style={{
            transitionTimingFunction: EASE,
            transitionDelay: menuOpen ? "240ms" : "0ms",
          }}
          className={
            "flex flex-col gap-4 border-t border-dotted border-(--color-rule) pt-6 text-[0.78rem] text-(--color-ink-soft) transition-[opacity,transform] duration-350 " +
            (menuOpen
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-0")
          }
        >
          <FooterSocialIcons />
          <p>© {new Date().getFullYear()} solomon adzape</p>
        </div>
      </div>
    </>
  );
};
