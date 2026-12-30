import Image from "next/image";
import type { Metadata } from "next";

import accavePng from "@/assets/accave.png";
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

export default function AboutPage() {
  return (
    <SiteShell>
      <header className="space-y-5">
        <h1 className="page-title">a little about me.</h1>
      </header>

      <Section label="bio">
        <div className="prose-lead max-w-[66ch] space-y-5">
          <p>
            i&apos;m <SolenoidName />, an <strong>engineer</strong> from
            nigeria who studied computer science. i like{" "}
            <strong>solving problems</strong> and{" "}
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
            , and contributing to open source. mostly typescript, rust, and go
            for now — hardware next.
          </p>
          <p>
            before writing code i animated lessons at{" "}
            <InlineMark src={accavePng} href="https://accave.com" alt="accave">
              accave
            </InlineMark>
            . when i&apos;m not building, i&apos;m into{" "}
            <strong>football</strong>, <strong>learning random stuff</strong>,{" "}
            <strong>music</strong>, and <strong>chess</strong>.
          </p>
        </div>
      </Section>

      <Section label="experience">
        <a
          href="https://accave.com"
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col gap-3 py-2 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-4">
            <Image
              src={accavePng}
              alt="Accave"
              width={44}
              height={44}
              className="h-11 w-11 shrink-0 rounded-lg object-contain transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110 group-focus-visible:-rotate-6 group-focus-visible:scale-110"
            />
            <div>
              <span className="inline-block rounded-[6px] px-1 -mx-1 font-display text-[1.15rem] font-semibold leading-tight text-(--color-ink) transition-all duration-200 group-hover:bg-(--color-accent-soft) group-hover:text-(--color-accent) group-hover:underline underline-offset-[3px]">
                Accave
              </span>
              <span className="block text-[0.9rem] text-(--color-ink-soft)">
                Animator &amp; Motion Designer
              </span>
            </div>
          </div>
          <span className="label-mono whitespace-nowrap">
            Jun 2022 — Jul 2024
          </span>
        </a>
      </Section>
    </SiteShell>
  );
}
