"use client";

import { List } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Avatar } from "./avatar";
import { CommandHint } from "./command-hint";
import { FontToggle } from "./font-toggle";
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
 * Compact nav for viewports below `md`. A single floating menu button opens
 * a slide-in drawer with the route list and appearance controls.
 */
export const MobileNav = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Auto-close the drawer whenever the route changes so a nav tap doesn't
  // leave the overlay covering the new page.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Esc dismisses the open drawer.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Lock scroll while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    const bodyPaddingRight =
      Number.parseFloat(
        window.getComputedStyle(document.body).paddingRight,
      ) || 0;

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${bodyPaddingRight + scrollbarWidth}px`;
    }
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "close menu" : "open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="fixed right-4 z-40 grid h-12 w-12 place-items-center border border-(--color-rule) bg-(--color-paper) text-(--color-ink) shadow-[0_2px_12px_rgba(0,0,0,0.08)] transition-colors duration-150 hover:border-(--color-accent) hover:text-(--color-accent)"
        style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 1rem)" }}
      >
        <List size={20} weight="bold" aria-hidden="true" />
      </button>

      {open && (
        <button
          type="button"
          aria-label="close"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 animate-[fade-in_180ms_ease-out_both] bg-(--color-ink)/30 backdrop-blur-[2px]"
        />
      )}

      <aside
        aria-hidden={!open}
        aria-label="site menu"
        className={
          "fixed inset-y-0 left-0 z-50 w-[min(20rem,86vw)] overflow-y-auto border-r border-(--color-rule) bg-(--color-paper) " +
          "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] " +
          (open ? "translate-x-0" : "-translate-x-full")
        }
      >
        <div className="space-y-10 px-6 pb-12 pt-8 font-mono text-[0.86rem] leading-relaxed">
          <div className="flex items-center gap-3 border-b border-(--color-rule) pb-6">
            <Avatar size={40} />
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="font-brand block lowercase text-[2.5rem] leading-none tracking-[0.025em] text-(--color-ink) transition-colors duration-150 hover:text-(--color-accent)"
            >
              solenoid
            </Link>
          </div>

          <nav
            aria-label="primary"
            className="space-y-1.5 border-b border-(--color-rule) pb-6 text-[0.94rem]"
          >
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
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

          <div className="label-mono flex flex-col items-start gap-2 border-t border-(--color-rule) pt-4">
            <FontToggle />
            <ThemeToggle />
            <CommandHint />
            <div className="pt-1 text-[0.7rem] leading-relaxed text-(--color-ink-soft)">
              © {new Date().getFullYear()} SOLOMON ADZAPE
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
