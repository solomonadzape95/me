import {
  DiscordLogo,
  EnvelopeSimple,
  FilePdf,
  GithubLogo,
  LinkedinLogo,
  XLogo,
} from "@phosphor-icons/react/dist/ssr";
import type { ComponentType, ReactNode } from "react";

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
  icon: IconComponent;
};

const SOCIALS: SocialLink[] = [
  {
    id: "github",
    label: "github",
    href: "https://github.com/solomonadzape95",
    newTab: true,
    icon: GithubLogo,
  },
  {
    id: "x",
    label: "x",
    href: "https://x.com/0xsolenoid",
    newTab: true,
    icon: XLogo,
  },
  {
    id: "discord",
    label: "discord",
    href: "https://discord.com/users/1146837971375505428",
    newTab: true,
    icon: DiscordLogo,
  },
  {
    id: "linkedin",
    label: "linkedin",
    href: "https://www.linkedin.com/in/solomon-adzape/",
    newTab: true,
    icon: LinkedinLogo,
  },
  {
    id: "email",
    label: "email",
    href: "mailto:adzapesolomon@gmail.com",
    icon: EnvelopeSimple,
  },
  {
    id: "resume",
    label: "resume",
    href: "/content/resume/resume.pdf",
    newTab: true,
    icon: FilePdf,
  },
];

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
      data-contact-channel={item.id}
      data-contact-source="social_links"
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
  const byId = (id: string) => SOCIALS.find((item) => item.id === id)!;

  return (
    <div className="prose-lead max-w-[64ch]">
      <p>
        find my code on{" "}
        <ProseSocialLink item={byId("github")}>github</ProseSocialLink>,
        updates on <ProseSocialLink item={byId("x")}>x</ProseSocialLink>, or
        reach me on{" "}
        <ProseSocialLink item={byId("discord")}>discord</ProseSocialLink> and{" "}
        <ProseSocialLink item={byId("linkedin")}>linkedin</ProseSocialLink>.
        you can also{" "}
        <ProseSocialLink item={byId("email")}>email me</ProseSocialLink> or
        grab my <ProseSocialLink item={byId("resume")}>resume</ProseSocialLink>
        .
      </p>
    </div>
  );
};
