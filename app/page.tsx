import Link from "next/link";
import type { Metadata } from "next";

import { Avatar } from "@/components/avatar";
import { IntroCopy } from "@/components/intro-copy";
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
        <header className="grid grid-cols-1 gap-y-8 md:grid-cols-12">
          <h1 className="page-title md:col-span-11">
            <span className="block text-(--color-ink-soft)">
              hey, i&apos;m{" "}
              <span className="inline-flex items-center gap-[0.2em] whitespace-nowrap align-baseline text-(--color-ink)">
                <Avatar size={44} className="-rotate-6" />
                solomon.
              </span>
            </span>
            <span className="mt-2 block">
              <span className="em-ink">software engineer</span>{" "}
              <span className="text-(--color-ink-soft)">building</span>{" "}
              <span>local-first apps,</span> <span>dev tools,</span>{" "}
              <span className="text-(--color-ink-soft)">and</span>{" "}
              <span>systems.</span>
            </span>
          </h1>

          <div className="md:col-span-8 md:col-start-5">
            <IntroCopy />
          </div>
        </header>

        <Section
          label="selected work"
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
                <ProjectCard project={p} />
              </li>
            ))}
          </ol>
        </Section>

        <Section label="elsewhere">
          <SocialLinks />
        </Section>
      </div>
    </SiteShell>
  );
}
