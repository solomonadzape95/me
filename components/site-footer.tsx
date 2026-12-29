const LINKS: { label: string; href: string; newTab?: boolean }[] = [
  { label: "github", href: "https://github.com/solomonadzape95", newTab: true },
  { label: "x", href: "https://x.com/0xsolenoid", newTab: true },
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
  { label: "email", href: "mailto:adzapesolomon@gmail.com" },
  {
    label: "resume.pdf ↗",
    href: "/content/resume/resume.pdf",
    newTab: true,
  },
];

export const SiteFooter = () => (
  <footer className="mx-auto w-full max-w-[68rem] px-6 md:px-10">
    <div className="flex flex-col gap-4 border-t border-dotted border-(--color-rule) py-10 text-[0.78rem] text-(--color-ink-soft) sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} solomon adzape</p>
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {LINKS.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.newTab ? "_blank" : undefined}
              rel={link.newTab ? "noreferrer" : undefined}
              className="transition-colors hover:text-(--color-accent)"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);
