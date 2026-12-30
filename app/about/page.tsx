import Image from "next/image";
import type { Metadata } from "next";

import accavePng from "@/assets/accave.png";
import listaccPng from "@/assets/listacc.png";
import { InlineMark } from "@/components/inline-mark";
import { Section, SiteShell } from "@/components/site-shell";
import { SolenoidName } from "@/components/solenoid-name";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Solomon Adzape: engineer building local-first apps, developer tools, and systems with TypeScript, Rust, and Go.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

const EXPERIENCE = [
  {
    company: "Listacc",
    href: "https://listacc.com",
    logo: listaccPng,
    role: "Software Engineering Intern",
    period: "Jun 2025 — Jan 2026",
  },
  {
    company: "Accave",
    href: "https://accave.com",
    logo: accavePng,
    role: "Animator & Motion Designer",
    period: "Jun 2022 — Jul 2024",
  },
] as const;

export default function AboutPage() {
  return (
    <SiteShell>
      <header className="space-y-5">
        <h1 className="page-title">a little about me.</h1>
      </header>

      <Section label="bio">
        <div className="prose-lead max-w-[66ch] space-y-5">
          <p>
            i&apos;m <SolenoidName />, a <strong>cs grad</strong> from nigeria.
            i like <strong>solving problems</strong> and{" "}
            <strong>good design</strong>.
          </p>
          <p>
            lately i&apos;ve been building{" "}
            <InlineMark
              src="/content/projects/pond/logo.svg"
              href="/projects/pond"
              alt="pond"
              darkBackdrop
            >
              pond
            </InlineMark>
            ,{" "}
            <InlineMark
              src="/content/projects/workbench/logo.svg"
              href="/projects/workbench"
              alt="workbench"
            >
              workbench
            </InlineMark>
            ,{" "}
            <InlineMark
              src="/content/projects/kai/logo.png"
              href="/projects/kai"
              alt="kai"
            >
              kai
            </InlineMark>
            , and{" "}
            <InlineMark
              src="/content/projects/wwz/logo.png"
              href="/projects/wwz"
              alt="word war z"
            >
              word war z
            </InlineMark>
            . i also build <strong>hardware</strong> products and contribute to{" "}
            <strong>foss</strong>.
          </p>
          <p>
            previously i animated lessons at{" "}
            <InlineMark src={accavePng} href="https://accave.com" alt="accave">
              accave
            </InlineMark>{" "}
            and built software at its parent company{" "}
            <InlineMark
              src={listaccPng}
              href="https://listacc.com"
              alt="listacc"
            >
              listacc
            </InlineMark>
            . when i&apos;m not building, i&apos;m into{" "}
            <span className="whitespace-nowrap">
              ⚽ <strong>football</strong>
            </span>
            ,{" "}
            <span className="whitespace-nowrap">
              🧠 <strong>learning random stuff</strong>
            </span>
            ,{" "}
            <span className="whitespace-nowrap">
              🎵 <strong>music</strong>
            </span>
            , and{" "}
            <span className="whitespace-nowrap">
              ♟️ <strong>chess</strong>
            </span>
            .
          </p>
        </div>
      </Section>

      <Section label="experience">
        <div className="space-y-4">
          {EXPERIENCE.map((item) => (
            <a
              key={item.company}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <Image
                  src={item.logo}
                  alt={item.company}
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 rounded-lg object-contain transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110 group-focus-visible:-rotate-6 group-focus-visible:scale-110"
                />
                <div>
                  <span className="inline-block rounded-[6px] px-1 -mx-1 font-display text-[1.15rem] font-semibold leading-tight text-(--color-ink) transition-all duration-200 group-hover:bg-(--color-accent-soft) group-hover:text-(--color-accent) group-hover:underline underline-offset-[3px] group-focus-visible:bg-(--color-accent-soft) group-focus-visible:text-(--color-accent) group-focus-visible:underline">
                    {item.company}
                  </span>
                  <span className="block text-[0.9rem] text-(--color-ink-soft)">
                    {item.role}
                  </span>
                </div>
              </div>
              <span className="label-mono whitespace-nowrap">
                {item.period}
              </span>
            </a>
          ))}
        </div>
      </Section>
    </SiteShell>
  );
}
