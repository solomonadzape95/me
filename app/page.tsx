import Link from "next/link";
import type { Metadata } from "next";

import { HomeHero } from "@/components/home-hero";
import {
  INLINE_MARK_LINK_CLASS,
  INLINE_MARK_TEXT_BASE,
  INLINE_MARK_TEXT_HOVER,
} from "@/components/inline-mark";
import { ProjectCard } from "@/components/project-card";
import { Section, SiteShell } from "@/components/site-shell";
import { SocialLinks } from "@/components/social-links";
import { getAllProjects } from "@/lib/projects";

const SELECTED_SLUGS = ["pond", "workbench", "kai"];

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const projects = await getAllProjects();
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  const selected = SELECTED_SLUGS.map((s) => bySlug.get(s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );

  return (
    <SiteShell>
      <div className="flex flex-col gap-20 lg:gap-24">
        <HomeHero />

        <Section
          label="side projects"
          action={
            <Link
              href="/projects"
              className="label-mono link-underline normal-case tracking-[0.06em]"
            >
              all projects ↗
            </Link>
          }
        >
          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
            {selected.map((p) => (
              <li key={p.slug}>
                <ProjectCard
                  project={{
                    ...p,
                    thumb: p.thumbnail ?? p.images[0],
                  }}
                />
              </li>
            ))}
          </ol>
        </Section>

        <Section label="elsewhere">
          <SocialLinks />
        </Section>

        <Section label="inspo">
          <div className="prose-lead max-w-[64ch]">
            <p>
              this site borrows ideas and inspiration from{" "}
              <a
                href="https://ajanwachuku.work"
                target="_blank"
                rel="noreferrer"
                className={INLINE_MARK_LINK_CLASS}
              >
                <span
                  className={
                    INLINE_MARK_TEXT_BASE + " " + INLINE_MARK_TEXT_HOVER
                  }
                >
                  ajanwachuku.work
                </span>
              </a>
              ,{" "}
              <a
                href="https://iamrob.in"
                target="_blank"
                rel="noreferrer"
                className={INLINE_MARK_LINK_CLASS}
              >
                <span
                  className={
                    INLINE_MARK_TEXT_BASE + " " + INLINE_MARK_TEXT_HOVER
                  }
                >
                  iamrob.in
                </span>
              </a>
              , and{" "}
              <a
                href="https://nexxel.dev"
                target="_blank"
                rel="noreferrer"
                className={INLINE_MARK_LINK_CLASS}
              >
                <span
                  className={
                    INLINE_MARK_TEXT_BASE + " " + INLINE_MARK_TEXT_HOVER
                  }
                >
                  nexxel.dev
                </span>
              </a>
              .
            </p>
          </div>
        </Section>
      </div>
    </SiteShell>
  );
}
