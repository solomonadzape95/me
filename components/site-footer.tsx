import {
  DiscordLogo,
  EnvelopeSimple,
  FilePdf,
  GithubLogo,
  LinkedinLogo,
  XLogo,
} from "@phosphor-icons/react/dist/ssr";
import type { ComponentType, CSSProperties } from "react";

import { ThemeToggle } from "./theme-toggle";

type IconComponent = ComponentType<{
  size?: number;
  weight?: "thin" | "light" | "regular" | "bold" | "fill" | "duotone";
  className?: string;
  "aria-hidden"?: boolean | "true";
}>;

type FooterLink = {
  id: string;
  label: string;
  href: string;
  newTab?: boolean;
  icon: IconComponent;
  brand: string;
  brandSoft: string;
};

const LINKS: FooterLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/solomonadzape95",
    newTab: true,
    icon: GithubLogo,
    brand: "var(--social-github)",
    brandSoft: "var(--social-github-soft)",
  },
  {
    id: "x",
    label: "X",
    href: "https://x.com/0xsolenoid",
    newTab: true,
    icon: XLogo,
    brand: "var(--social-x)",
    brandSoft: "var(--social-x-soft)",
  },
  {
    id: "discord",
    label: "Discord",
    href: "https://discord.com/users/1146837971375505428",
    newTab: true,
    icon: DiscordLogo,
    brand: "#5865f2",
    brandSoft: "rgb(88 101 242 / 0.2)",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/solomon-adzape/",
    newTab: true,
    icon: LinkedinLogo,
    brand: "#0a66c2",
    brandSoft: "rgb(10 102 194 / 0.18)",
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:adzapesolomon@gmail.com",
    icon: EnvelopeSimple,
    brand: "var(--color-accent)",
    brandSoft: "var(--color-accent-soft)",
  },
  {
    id: "resume",
    label: "Resume",
    href: "/content/resume/resume.pdf",
    newTab: true,
    icon: FilePdf,
    brand: "var(--color-accent)",
    brandSoft: "var(--color-accent-soft)",
  },
];

export const FooterSocialIcons = ({ className = "" }: { className?: string }) => (
  <ul className={"flex items-center gap-0.5 sm:gap-1 " + className}>
    {LINKS.map((item) => {
      const Icon = item.icon;
      return (
        <li key={item.id} className="group relative">
          <a
            href={item.href}
            target={item.newTab ? "_blank" : undefined}
            rel={item.newTab ? "noreferrer" : undefined}
            aria-label={item.label}
            data-contact-channel={item.id}
            data-contact-source="footer"
            style={
              {
                "--social-brand": item.brand,
                "--social-brand-soft": item.brandSoft,
              } as CSSProperties
            }
            className="footer-social-icon relative flex h-11 w-11 items-center justify-center rounded-[14px] transition-colors duration-200"
          >
            <span
              aria-hidden="true"
              style={{ backgroundColor: item.brandSoft }}
              className="absolute inset-[7px] scale-75 rounded-[11px] opacity-0 transition-all duration-200 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100"
            />
            <Icon
              size={21}
              weight="fill"
              aria-hidden="true"
              className="relative z-10 transition-transform duration-200 group-hover:scale-105"
            />
            <span className="pointer-events-none absolute left-1/2 top-[calc(100%+0.1rem)] z-20 -translate-x-1/2 -translate-y-1 whitespace-nowrap rounded-md border border-(--color-rule) bg-(--color-surface) px-1.5 py-0.5 font-mono text-[0.64rem] uppercase tracking-[0.07em] text-(--color-ink-soft) opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
              {item.label}
            </span>
          </a>
        </li>
      );
    })}
  </ul>
);

export const SiteFooter = () => (
  <footer className="mx-auto w-full max-w-[68rem] px-6 md:px-10">
    <div className="flex flex-col gap-4 border-t border-dotted border-(--color-rule) py-10 text-[0.78rem] text-(--color-ink-soft) sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <p>© {new Date().getFullYear()} solomon adzape</p>
        <ThemeToggle />
      </div>
      <FooterSocialIcons />
    </div>
  </footer>
);
