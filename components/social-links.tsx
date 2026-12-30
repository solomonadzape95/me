"use client";

import {
  DiscordLogo,
  EnvelopeSimple,
  FilePdf,
  GithubLogo,
  LinkedinLogo,
  XLogo,
} from "@phosphor-icons/react";
import type { CSSProperties, ComponentType, ReactNode } from "react";
import { useEffect, useState } from "react";

import {
  INLINE_MARK_ICON_BASE,
  INLINE_MARK_ICON_HOVER,
  INLINE_MARK_LINK_CLASS,
  INLINE_MARK_TEXT_BASE,
  INLINE_MARK_TEXT_HOVER,
} from "./inline-mark";

type IconComponent = ComponentType<{
  size?: number;
  className?: string;
  "aria-hidden"?: boolean | "true";
}>;

type SocialLink = {
  id: string;
  label: string;
  href: string;
  newTab?: true;
  brand: string;
  brandSoft: string;
  icon: IconComponent;
};

type ContactStyle = "icons" | "prose";

const STORAGE_KEY = "contact-style";

const SOCIALS: SocialLink[] = [
  {
    id: "github",
    label: "github",
    href: "https://github.com/solomonadzape95",
    newTab: true,
    brand: "var(--social-github)",
    brandSoft: "color-mix(in srgb, var(--social-github) 14%, transparent)",
    icon: GithubLogo,
  },
  {
    id: "x",
    label: "x",
    href: "https://x.com/0xsolenoid",
    newTab: true,
    brand: "var(--social-x)",
    brandSoft: "color-mix(in srgb, var(--social-x) 14%, transparent)",
    icon: XLogo,
  },
  {
    id: "discord",
    label: "discord",
    href: "https://discord.com/users/1146837971375505428",
    newTab: true,
    brand: "#5865f2",
    brandSoft: "color-mix(in srgb, #5865f2 16%, transparent)",
    icon: DiscordLogo,
  },
  {
    id: "linkedin",
    label: "linkedin",
    href: "https://www.linkedin.com/in/solomon-adzape/",
    newTab: true,
    brand: "#0a66c2",
    brandSoft: "color-mix(in srgb, #0a66c2 16%, transparent)",
    icon: LinkedinLogo,
  },
  {
    id: "email",
    label: "email",
    href: "mailto:adzapesolomon@gmail.com",
    brand: "#c84f32",
    brandSoft: "color-mix(in srgb, #c84f32 16%, transparent)",
    icon: EnvelopeSimple,
  },
  {
    id: "resume",
    label: "resume",
    href: "/content/resume/resume.pdf",
    newTab: true,
    brand: "#2d8a68",
    brandSoft: "color-mix(in srgb, #2d8a68 16%, transparent)",
    icon: FilePdf,
  },
];

const isContactStyle = (value: string | null): value is ContactStyle =>
  value === "icons" || value === "prose";

const ProseSocialLink = ({
  item,
  children,
}: {
  item: SocialLink;
  children: ReactNode;
}) => {
  const Icon = item.icon;
  return (
    <a
      href={item.href}
      target={item.newTab ? "_blank" : undefined}
      rel={item.newTab ? "noreferrer" : undefined}
      className={INLINE_MARK_LINK_CLASS + " text-(--color-ink)"}
    >
      <Icon
        size={24}
        aria-hidden="true"
        className={
          INLINE_MARK_ICON_BASE +
          " text-(--color-ink) group-hover:text-(--color-accent) group-focus-visible:text-(--color-accent) " +
          INLINE_MARK_ICON_HOVER
        }
      />
      <span
        className={INLINE_MARK_TEXT_BASE + " " + INLINE_MARK_TEXT_HOVER}
      >
        {children}
      </span>
    </a>
  );
};

export const SocialLinks = () => {
  const [style, setStyle] = useState<ContactStyle>("icons");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (isContactStyle(stored)) setStyle(stored);
    } catch {
      /* ignore */
    }
  }, []);

  const chooseStyle = (next: ContactStyle) => {
    setStyle(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  };

  const byId = (id: string) => SOCIALS.find((item) => item.id === id)!;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-end gap-2">
        <span className="label-mono text-[0.68rem] normal-case tracking-[0.04em]">
          contact style
        </span>
        <div
          role="group"
          aria-label="contact style"
          className="inline-flex rounded-full border border-(--color-rule) p-0.5"
        >
          {(["icons", "prose"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => chooseStyle(option)}
              aria-pressed={style === option}
              className={
                "rounded-full px-2.5 py-1 text-[0.72rem] transition-colors " +
                (style === option
                  ? "bg-(--color-accent-soft) text-(--color-accent)"
                  : "text-(--color-ink-soft) hover:text-(--color-ink)")
              }
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {style === "icons" ? (
        <ul className="flex flex-wrap items-center gap-4 pb-7 sm:gap-6">
          {SOCIALS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  target={item.newTab ? "_blank" : undefined}
                  rel={item.newTab ? "noreferrer" : undefined}
                  aria-label={item.label}
                  title={item.label}
                  style={
                    {
                      "--social-brand": item.brand,
                      "--social-brand-soft": item.brandSoft,
                    } as CSSProperties
                  }
                  className="group relative grid h-14 w-14 place-items-center rounded-[18px] text-(--color-ink) transition-colors duration-200"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 scale-90 rounded-[18px] bg-(--social-brand-soft) opacity-0 transition-all duration-200 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                  />
                  <Icon
                    size={26}
                    aria-hidden="true"
                    className="relative z-10 transition-colors duration-200 group-hover:text-(--social-brand) group-focus-visible:text-(--social-brand)"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-full z-10 -translate-x-1/2 translate-y-1 whitespace-nowrap pt-1 text-[0.72rem] text-(--color-ink-soft) opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="prose-lead max-w-[64ch]">
          <p>
            find my code on{" "}
            <ProseSocialLink item={byId("github")}>github</ProseSocialLink>,
            updates on <ProseSocialLink item={byId("x")}>x</ProseSocialLink>,
            or reach me on{" "}
            <ProseSocialLink item={byId("discord")}>discord</ProseSocialLink>{" "}
            and{" "}
            <ProseSocialLink item={byId("linkedin")}>linkedin</ProseSocialLink>.
            you can also{" "}
            <ProseSocialLink item={byId("email")}>email me</ProseSocialLink> or
            grab my{" "}
            <ProseSocialLink item={byId("resume")}>resume</ProseSocialLink>.
          </p>
        </div>
      )}
    </div>
  );
};
