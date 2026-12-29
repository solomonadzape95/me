type SocialLink = {
  label: string;
  href: string;
  newTab?: true;
};

const SOCIALS: SocialLink[] = [
  {
    label: "github",
    href: "https://github.com/solomonadzape95",
    newTab: true,
  },
  {
    label: "x",
    href: "https://x.com/0xsolenoid",
    newTab: true,
  },
  {
    label: "discord",
    href: "https://discord.com/users/1146837971375505428",
    newTab: true,
  },
  {
    label: "linkedin",
    href: "https://www.linkedin.com/in/solomon-adzape/",
    newTab: true,
  },
  {
    label: "email",
    href: "mailto:adzapesolomon@gmail.com",
  },
  {
    label: "resume",
    href: "/content/resume/resume.pdf",
    newTab: true,
  },
];

export const SocialLinks = () => (
  <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3">
    {SOCIALS.map(({ label, href, newTab }) => (
      <li key={label}>
        <a
          href={href}
          target={newTab ? "_blank" : undefined}
          rel={newTab ? "noreferrer" : undefined}
          className="group flex items-center justify-between border-b border-dotted border-(--color-rule) py-2.5 text-[0.95rem] text-(--color-ink) transition-colors hover:text-(--color-accent)"
        >
          <span>{label}</span>
          <span
            aria-hidden="true"
            className="text-(--color-ink-soft) transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-(--color-accent)"
          >
            {newTab ? "↗" : "→"}
          </span>
        </a>
      </li>
    ))}
  </ul>
);
