"use client";

import {
  ArrowUpRight,
  GithubLogo,
  GlobeSimple,
} from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { ProjectMark } from "./project-mark";

export type CaseStudySection = {
  heading: string;
  body: string;
};

export type CaseStudyProject = {
  slug: string;
  name: string;
  description: string;
  year: string;
  status?: string;
  logo?: string;
  stack: string[];
  website?: string;
  github?: string;
};

type NextProject = {
  slug: string;
  name: string;
  description: string;
  logo?: string;
};

type Props = {
  project: CaseStudyProject;
  problemBody?: string;
  storySections: CaseStudySection[];
  shots: string[];
  nextProject?: NextProject;
};

type ShotBlock = {
  kind: "full" | "pair";
  images: string[];
};

/**
 * Pairs screenshots into alternating full-width frames and 2-column pairs.
 * A lone extra shot always renders full-width the same way.
 */
const groupShots = (shots: string[]): ShotBlock[] => {
  if (shots.length === 0) return [];
  if (shots.length === 1) return [{ kind: "full", images: shots }];
  if (shots.length === 2) return [{ kind: "pair", images: shots }];

  const blocks: ShotBlock[] = [{ kind: "full", images: [shots[0]] }];
  let index = 1;
  let preferFull = false;
  while (index < shots.length) {
    const remaining = shots.length - index;
    if (remaining === 1) {
      blocks.push({ kind: "full", images: [shots[index]] });
      index += 1;
    } else if (!preferFull || remaining < 3) {
      blocks.push({ kind: "pair", images: shots.slice(index, index + 2) });
      index += 2;
      preferFull = true;
    } else {
      blocks.push({ kind: "full", images: [shots[index]] });
      index += 1;
      preferFull = false;
    }
  }
  return blocks;
};

const ProjectProse = ({
  markdown,
  className = "",
}: {
  markdown: string;
  className?: string;
}) => (
  <div className={"space-y-3 " + className}>
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h2: (props) => (
          <h2
            {...props}
            className="label-mono pt-2 text-[0.78rem] text-(--color-ink)"
          />
        ),
        h3: (props) => (
          <h3
            {...props}
            className="pt-1 font-display text-xl leading-snug text-(--color-ink)"
          />
        ),
        p: (props) => (
          <p
            {...props}
            className="text-[0.98rem] leading-relaxed text-(--color-ink-soft) [&_a]:text-(--color-ink) [&_strong]:font-semibold [&_strong]:text-(--color-ink)"
          />
        ),
        ul: (props) => <ul {...props} className="list-none space-y-2 pl-0" />,
        ol: (props) => (
          <ol {...props} className="list-decimal space-y-2 pl-5" />
        ),
        li: (props) => (
          <li
            {...props}
            className="grid grid-cols-[1ch_minmax(0,1fr)] gap-2 text-[0.98rem] leading-relaxed text-(--color-ink-soft) before:content-['·'] before:text-(--color-ink-soft) [&_a]:text-(--color-ink) [&_strong]:font-semibold [&_strong]:text-(--color-ink)"
          />
        ),
        a: (props) => (
          <a
            {...props}
            target="_blank"
            rel="noreferrer"
            className="link-underline text-(--color-ink)"
          />
        ),
        code: (props) => (
          <code
            {...props}
            className="rounded-[4px] bg-(--color-accent-soft) px-1 py-0.5 font-mono text-[0.86em] text-(--color-ink)"
          />
        ),
        strong: (props) => (
          <strong {...props} className="font-semibold text-(--color-ink)" />
        ),
        blockquote: (props) => (
          <blockquote
            {...props}
            className="border-l-2 border-(--color-rule) pl-4 text-[0.98rem] italic text-(--color-ink-soft)"
          />
        ),
      }}
    >
      {markdown}
    </ReactMarkdown>
  </div>
);

const ShotFigure = ({
  src,
  alt,
  sizes,
  pair = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  pair?: boolean;
}) => (
  <figure
    className={
      "overflow-hidden rounded-2xl border border-(--color-rule) bg-(--color-surface) " +
      (pair ? "aspect-[16/10]" : "")
    }
  >
    <Image
      src={src}
      alt={alt}
      width={1600}
      height={1000}
      sizes={sizes}
      className={
        pair
          ? "block h-full w-full object-cover"
          : "block h-auto w-full"
      }
    />
  </figure>
);

const markClassFor = (slug: string) =>
  slug === "pond" ? "pond-card-logo rounded-[8px]" : "rounded-[8px]";

export const ProjectCaseStudy = ({
  project,
  problemBody,
  storySections,
  shots,
  nextProject,
}: Props) => {
  const [fullStory, setFullStory] = useState(true);
  const shotBlocks = groupShots(shots);

  const flowCount = Math.max(shotBlocks.length, storySections.length);
  const flow: Array<
    | { kind: "shots"; block: ShotBlock }
    | { kind: "section"; section: CaseStudySection }
  > = [];
  for (let i = 0; i < flowCount; i += 1) {
    if (i < shotBlocks.length) {
      flow.push({ kind: "shots", block: shotBlocks[i] });
    }
    if (i < storySections.length) {
      flow.push({ kind: "section", section: storySections[i] });
    }
  }

  return (
    <div className="space-y-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:gap-12">
        <aside className="space-y-6 lg:sticky lg:top-20 lg:self-start">
          <Link
            href="/projects"
            className="label-mono link-underline inline-block normal-case tracking-[0.04em]"
          >
            ← all projects
          </Link>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <ProjectMark
                name={project.name}
                slug={project.slug}
                logo={project.logo}
                size={40}
                colorful
                className={markClassFor(project.slug)}
              />
              <h1 className="font-display text-[1.55rem] font-semibold leading-tight tracking-[-0.02em] text-(--color-ink)">
                {project.name}
              </h1>
            </div>
            <p className="text-[0.88rem] leading-relaxed text-(--color-ink-soft)">
              {project.description}
            </p>
          </div>

          <dl className="space-y-3 border-t border-(--color-rule) pt-5 text-[0.82rem]">
            {project.year ? (
              <div className="grid grid-cols-[3.75rem_minmax(0,1fr)] items-baseline gap-3">
                <dt className="label-mono text-[0.68rem]">year</dt>
                <dd className="font-mono text-(--color-ink)">{project.year}</dd>
              </div>
            ) : null}
            {project.status ? (
              <div className="grid grid-cols-[3.75rem_minmax(0,1fr)] items-baseline gap-3">
                <dt className="label-mono text-[0.68rem]">status</dt>
                <dd className="font-mono text-(--color-ink)">
                  {project.status.replace("-", " ")}
                </dd>
              </div>
            ) : null}
            {project.stack.length > 0 ? (
              <div className="grid grid-cols-[3.75rem_minmax(0,1fr)] items-start gap-3">
                <dt className="label-mono pt-1 text-[0.68rem]">stack</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {project.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-(--color-rule) bg-(--color-surface) px-2 py-0.5 font-mono text-[0.7rem] leading-snug text-(--color-ink-soft)"
                    >
                      {tag}
                    </span>
                  ))}
                </dd>
              </div>
            ) : null}
          </dl>

          {(project.website || project.github) && (
            <div className="flex flex-wrap items-center gap-2">
              {project.website ? (
                <a
                  href={project.website}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`open ${project.name} live site`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-(--color-rule) px-3 py-1.5 text-[0.78rem] font-medium text-(--color-ink) transition-colors duration-150 hover:border-(--color-accent) hover:text-(--color-accent)"
                >
                  <GlobeSimple size={15} weight="bold" aria-hidden="true" />
                  Live
                  <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
                </a>
              ) : null}
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`view ${project.name} source on github`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-(--color-rule) px-3 py-1.5 text-[0.78rem] font-medium text-(--color-ink) transition-colors duration-150 hover:border-(--color-accent) hover:text-(--color-accent)"
                >
                  <GithubLogo size={15} weight="fill" aria-hidden="true" />
                  Source
                  <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          )}

          <div className="flex items-center justify-between gap-4 border-t border-(--color-rule) pt-5">
            <span
              id="full-story-label"
              className="text-[0.82rem] font-medium text-(--color-ink)"
            >
              Full Story
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={fullStory}
              aria-labelledby="full-story-label"
              onClick={() => setFullStory((value) => !value)}
              className={
                "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-200 " +
                (fullStory
                  ? "border-(--color-ink) bg-(--color-ink)"
                  : "border-(--color-rule) bg-(--color-inset)")
              }
            >
              <span
                aria-hidden="true"
                className={
                  "inline-block h-4 w-4 rounded-full bg-(--color-paper) shadow-sm transition-transform duration-200 " +
                  (fullStory
                    ? "translate-x-[1.4rem]"
                    : "translate-x-[0.22rem]")
                }
              />
            </button>
          </div>
        </aside>

        <div className="min-w-0 space-y-12">
          {fullStory ? (
            problemBody ? (
              <div className="grid gap-6 md:grid-cols-2">
                <p className="font-display text-[clamp(1.3rem,2vw,1.75rem)] font-semibold leading-[1.22] tracking-[-0.02em] text-(--color-ink)">
                  {project.description}
                </p>
                <ProjectProse markdown={problemBody} />
              </div>
            ) : (
              <p className="max-w-[34ch] font-display text-[clamp(1.3rem,2vw,1.75rem)] font-semibold leading-[1.22] tracking-[-0.02em] text-(--color-ink)">
                {project.description}
              </p>
            )
          ) : null}

          {flow.map((item, i) => {
            if (item.kind === "section") {
              if (!fullStory) return null;
              return (
                <section
                  key={`section-${item.section.heading}-${i}`}
                  className="grid gap-3 md:grid-cols-[7.5rem_minmax(0,1fr)] md:gap-8"
                >
                  <h2 className="label-mono pt-1 text-[0.72rem]">
                    {item.section.heading}
                  </h2>
                  <ProjectProse
                    markdown={item.section.body}
                    className="max-w-[66ch]"
                  />
                </section>
              );
            }

            const block = item.block;
            if (block.kind === "pair") {
              return (
                <div
                  key={`shots-${block.images[0]}`}
                  className="grid gap-4 sm:grid-cols-2 sm:gap-5"
                >
                  {block.images.map((src) => (
                    <ShotFigure
                      key={src}
                      src={src}
                      alt={`${project.name} screenshot ${shots.indexOf(src) + 1}`}
                      sizes="(min-width: 1024px) 22rem, 50vw"
                      pair
                    />
                  ))}
                </div>
              );
            }

            return (
              <ShotFigure
                key={`shot-${block.images[0]}`}
                src={block.images[0]}
                alt={`${project.name} screenshot ${shots.indexOf(block.images[0]) + 1}`}
                sizes="(min-width: 1024px) 46rem, calc(100vw - 3rem)"
              />
            );
          })}
        </div>
      </div>

      {nextProject ? (
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group flex flex-col gap-5 border-t border-(--color-rule) pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex min-w-0 items-start gap-4">
            <ProjectMark
              name={nextProject.name}
              slug={nextProject.slug}
              logo={nextProject.logo}
              size={44}
              colorful
              className={
                markClassFor(nextProject.slug) +
                " transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110"
              }
            />
            <div className="min-w-0">
              <span className="label-mono text-[0.68rem]">next project</span>
              <h2 className="font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.02em] text-(--color-ink) transition-colors group-hover:text-(--color-accent)">
                {nextProject.name}
              </h2>
              <p className="mt-1 max-w-[58ch] text-[0.88rem] leading-relaxed text-(--color-ink-soft)">
                {nextProject.description}
              </p>
            </div>
          </div>
          <span className="label-mono inline-flex shrink-0 items-center gap-1.5 normal-case tracking-[0.03em] text-(--color-ink) transition-colors group-hover:text-(--color-accent)">
            view project <ArrowUpRight size={15} weight="bold" />
          </span>
        </Link>
      ) : null}
    </div>
  );
};
