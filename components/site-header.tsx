"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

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
 * Bold asymmetrical Bauhaus mosaic of large squares on the right side of the
 * mobile menu. Pattern tiles window into the site's accent-colored
 * `/patterns/pattern.svg`, and one featured square displays the site logo.
 */
type MosaicCell = { row: number; col: number; slot: number };

const MOSAIC_CELLS: Array<MosaicCell | null> = [
  // row 0
  null, { row: 0, col: 1, slot: 0 },
  // row 1
  { row: 1, col: 0, slot: 1 }, { row: 1, col: 1, slot: 2 },
  // row 2
  null, { row: 2, col: 1, slot: 3 },
  // row 3
  { row: 3, col: 0, slot: 4 }, null,
];

const MOSAIC_TILE_COUNT = 5;

const TILE_SIZE =
  "h-[4.75rem] w-[4.75rem] min-[420px]:h-24 min-[420px]:w-24 sm:h-28 sm:w-28";

const MenuMosaic = ({
  open,
  logoSlot,
}: {
  open: boolean;
  logoSlot: number;
}) => (
  <div
    aria-hidden="true"
    className="pointer-events-none grid grid-cols-2 gap-2.5 select-none"
  >
    {MOSAIC_CELLS.map((cell, index) => {
      if (!cell) {
        return <span key={`empty-${index}`} className={TILE_SIZE} />;
      }
      const isLogo = cell.slot === logoSlot;
      const delay = open ? `${80 + index * 32}ms` : "0ms";
      const posX = `${cell.col * 45 + 15}%`;
      const posY = `${cell.row * 28 + 5}%`;
      return (
        <span
          key={`tile-${cell.row}-${cell.col}`}
          style={{
            transitionTimingFunction: EASE,
            transitionDelay: delay,
            backgroundColor: isLogo
              ? "var(--color-accent)"
              : "color-mix(in srgb, var(--color-accent) 20%, var(--color-paper))",
          }}
          className={
            "relative block overflow-hidden rounded-[12px] transition-[opacity,transform] duration-350 " +
            TILE_SIZE +
            " " +
            (open ? "scale-100 opacity-100" : "scale-75 opacity-0")
          }
        >
          {isLogo ? (
            <Image
              src="/avatar.jpeg"
              alt=""
              fill
              sizes="112px"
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
                maskSize: "340px auto",
                WebkitMaskSize: "340px auto",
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
  <span className="inline-flex items-center font-mono text-[1rem] font-semibold uppercase leading-none tracking-[0.09em] sm:text-[1.06rem]">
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
      className="mx-[0.08em] inline-block h-[1.04em] w-[1.04em] shrink-0 overflow-visible"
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
  const [logoSlot, setLogoSlot] = useState(2);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);

  const toggleMenu = () => {
    setMenuOpen((currentlyOpen) => {
      if (!currentlyOpen) {
        setHeaderVisible(true);
        setLogoSlot((prev) => {
          const candidates = Array.from(
            { length: MOSAIC_TILE_COUNT },
            (_, i) => i,
          ).filter((i) => i !== prev);
          return candidates[Math.floor(Math.random() * candidates.length)];
        });
      }
      return !currentlyOpen;
    });
  };

  useEffect(() => {
    setMenuOpen(false);
    setHeaderVisible(true);
  }, [pathname]);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    setScrolled(window.scrollY > 16);

    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      setScrolled(y > 16);
      if (menuOpen) {
        setHeaderVisible(true);
        lastScrollY.current = y;
        return;
      }
      if (y < 24) {
        setHeaderVisible(true);
        lastScrollY.current = y;
        return;
      }
      const delta = y - lastScrollY.current;
      if (Math.abs(delta) < 6) return;
      if (delta > 0 && y > 56) {
        setHeaderVisible(false);
      } else if (delta < 0) {
        setHeaderVisible(true);
      }
      lastScrollY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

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

  const showHeader = headerVisible || menuOpen;

  return (
    <>
      <header
        style={{ transitionTimingFunction: EASE }}
        className={
          "sticky top-0 z-50 w-full transition-[transform,background-color,border-color] duration-300 " +
          (showHeader ? "translate-y-0 " : "-translate-y-full ") +
          (scrolled && !menuOpen
            ? "border-b border-dotted border-(--color-rule) bg-(--color-paper)/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent")
        }
      >
        <div className="mx-auto flex w-full max-w-[68rem] items-center justify-between gap-4 px-6 py-4 md:px-10 md:py-5">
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

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-3">
              <ThemeToggle />
              <CommandHint />
            </span>
            <button
              type="button"
              aria-label={menuOpen ? "close menu" : "open menu"}
              aria-expanded={menuOpen}
              onClick={toggleMenu}
              className="inline-flex min-w-[5.4rem] cursor-pointer items-center justify-end py-1 text-(--color-ink) transition-colors hover:text-(--color-accent) md:hidden"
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
            <MenuMosaic open={menuOpen} logoSlot={logoSlot} />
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
          <div className="flex items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} solomon adzape</p>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </>
  );
};
