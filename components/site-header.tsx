"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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

export const SiteHeader = () => {
  const pathname = usePathname();

  return (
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
          <FontToggle />
          <ThemeToggle />
          <span className="hidden md:inline-flex">
            <CommandHint />
          </span>
        </div>
      </div>
    </header>
  );
};
