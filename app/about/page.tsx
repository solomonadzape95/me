import Image from "next/image";
import type { Metadata } from "next";

import accavePng from "@/assets/accave.png";
import { InlineMark } from "@/components/inline-mark";
import { Section, SiteShell } from "@/components/site-shell";
import { SolenoidName } from "@/components/solenoid-name";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Solomon Adzape: software engineer building local-first apps, developer tools, and systems with TypeScript, Rust, and Go.",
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
            i&apos;m <SolenoidName />, a software engineer from nigeria. i
            graduated with a{" "}
            <strong>B.Sc. in Computer Science</strong> from the University of
            Nigeria, Nsukka in <strong>November 2026</strong> —{" "}
            <strong>4.73 / 5.00</strong>, First Class Honours.
          </p>
          <p>
            these days i build{" "}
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
            </InlineMark>{" "}
            — plus open-source tooling in <strong>TypeScript</strong>,{" "}
            <strong>Rust</strong>, and <strong>Go</strong>. i&apos;m slowly
            moving closer to hardware.
          </p>
          <p>
            i started out animating educational videos at{" "}
            <InlineMark src={accavePng} href="https://accave.com" alt="accave">
              accave
            </InlineMark>{" "}
            before moving into software engineering. that background still
            shapes how i think about pacing, clarity, and motion in interfaces.
          </p>
        </div>
      </Section>

      <Section label="currently">
        <dl className="space-y-5">
          <div className="grid gap-2 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6">
            <dt className="label-mono normal-case tracking-[0.04em] text-(--color-ink-soft)">
              building
            </dt>
            <dd>pond browser extensions and small local-first tools</dd>
          </div>
          <div className="grid gap-2 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6">
            <dt className="label-mono normal-case tracking-[0.04em] text-(--color-ink-soft)">
              contributing
            </dt>
            <dd>open-source developer tools</dd>
          </div>
          <div className="grid gap-2 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6">
            <dt className="label-mono normal-case tracking-[0.04em] text-(--color-ink-soft)">
              learning
            </dt>
            <dd>embedded systems and hardware</dd>
          </div>
        </dl>
      </Section>

      <Section label="experience">
        <article className="rounded-xl border border-(--color-rule) bg-(--color-surface) p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1.5">
              <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-(--color-ink)">
                <a
                  href="https://accave.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-(--color-accent)"
                >
                  Accave ↗
                </a>
              </h3>
              <p className="text-[0.9rem] text-(--color-ink-soft)">
                Animator &amp; Motion Designer
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Image
                src={accavePng}
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 rounded-md object-contain"
              />
              <span className="label-mono whitespace-nowrap">
                Jun 2022 — Jul 2024
              </span>
            </div>
          </div>
          <p className="mt-4 max-w-[64ch] text-[0.98rem] leading-relaxed text-(--color-ink-soft)">
            produced educational videos and motion graphics that made complex
            technical subjects easier to follow — the start of a path that led
            into software engineering.
          </p>
        </article>
      </Section>
    </SiteShell>
  );
}
