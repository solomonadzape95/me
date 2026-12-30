"use client";

import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { CardDoodlePattern } from "./card-doodle-pattern";
import { colorForSlug } from "./project-card";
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

export type NeighborProject = {
  slug: string;
  name: string;
  logo?: string;
};

type Props = {
  project: CaseStudyProject;
  sections: CaseStudySection[];
  shots: string[];
  prevProject?: NeighborProject;
  nextProject?: NeighborProject;
};

type ShotBlock = {
  kind: "full" | "pair";
  images: string[];
};

type LightboxImage = {
  src: string;
  alt: string;
};

type FlowItem =
  | { kind: "block"; block: ShotBlock }
  | { kind: "section"; section: CaseStudySection; id: string };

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

const slugifyHeading = (heading: string) =>
  heading
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const markClassFor = (slug: string) =>
  slug === "pond" ? "pond-card-logo rounded-[8px]" : "rounded-[8px]";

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
            className="text-[1.02rem] leading-relaxed text-(--color-ink-soft) [&_a]:text-(--color-ink) [&_strong]:font-semibold [&_strong]:text-(--color-ink)"
          />
        ),
        ul: (props) => <ul {...props} className="list-none space-y-2 pl-0" />,
        ol: (props) => (
          <ol {...props} className="list-decimal space-y-2 pl-5" />
        ),
        li: (props) => (
          <li
            {...props}
            className="relative pl-4 text-[1.02rem] leading-relaxed text-(--color-ink-soft) before:absolute before:left-0 before:content-['·'] before:text-(--color-ink-soft) [&_a]:text-(--color-ink) [&_strong]:font-semibold [&_strong]:text-(--color-ink)"
          />
        ),
        a: (props) => (
          <a
            {...props}
            target="_blank"
            rel="noreferrer"
            className="inline rounded-[4px] px-0.5 -mx-0.5 font-medium text-(--color-ink) underline decoration-(--color-accent) decoration-[1.5px] underline-offset-[3px] transition-colors hover:bg-(--color-accent-soft) hover:text-(--color-accent) after:ml-0.5 after:inline-block after:text-[0.78em] after:text-(--color-accent) after:content-['↗']"
          />
        ),
        code: (props) => (
          <code
            {...props}
            className="rounded-[4px] border border-(--color-rule) bg-(--color-surface) px-1.5 py-0.5 font-mono text-[0.84em] text-(--color-ink)"
          />
        ),
        strong: (props) => (
          <strong {...props} className="font-semibold text-(--color-ink)" />
        ),
        blockquote: (props) => (
          <blockquote
            {...props}
            className="border-l-2 border-(--color-rule) pl-4 text-[1.02rem] italic text-(--color-ink-soft)"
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
  onOpen,
}: {
  src: string;
  alt: string;
  sizes: string;
  pair?: boolean;
  onOpen: (image: LightboxImage) => void;
}) => (
  <figure
    className={
      "overflow-hidden rounded-[6px] border-0 bg-(--color-surface) outline-none ring-0 " +
      (pair ? "aspect-[16/10]" : "")
    }
  >
    <button
      type="button"
      onClick={() => onOpen({ src, alt })}
      aria-label={`enlarge screenshot: ${alt}`}
      className={
        "block w-full cursor-zoom-in border-0 p-0 text-left outline-none ring-0 focus-visible:outline-none " +
        (pair ? "h-full" : "")
      }
    >
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={1000}
        sizes={sizes}
        className={
          "border-0 outline-none ring-0 " +
          (pair
            ? "block h-full w-full object-cover"
            : "block h-auto w-full")
        }
      />
    </button>
  </figure>
);

const ProjectLinks = ({ project }: { project: CaseStudyProject }) => {
  if (!project.website && !project.github) return null;
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {project.website ? (
        <a
          href={project.website}
          target="_blank"
          rel="noreferrer"
          aria-label={`open ${project.name} live site`}
          className="inline-flex items-center gap-1.5 text-[0.92rem] font-medium text-(--color-ink) transition-colors hover:text-(--color-accent)"
        >
          <ArrowUpRight size={20} weight="bold" aria-hidden="true" />
          <span className="link-underline">live</span>
        </a>
      ) : null}
      {project.github ? (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`view ${project.name} source on github`}
          className="inline-flex items-center gap-1.5 text-[0.92rem] font-medium text-(--color-ink) transition-colors hover:text-(--color-accent)"
        >
          <GithubLogo size={20} weight="fill" aria-hidden="true" />
          <span className="link-underline">source</span>
        </a>
      ) : null}
    </div>
  );
};

const Switch = ({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) => (
  <div className="flex items-center gap-2">
    <span
      id={id}
      className="font-mono text-[0.78rem] font-medium text-(--color-ink)"
    >
      {label}
    </span>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={id}
      onClick={() => onChange(!checked)}
      className={
        "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors duration-200 " +
        (checked
          ? "border-(--color-ink) bg-(--color-ink)"
          : "border-(--color-rule) bg-(--color-inset)")
      }
    >
      <span
        aria-hidden="true"
        className={
          "inline-block h-3.5 w-3.5 rounded-full bg-(--color-paper) shadow-sm transition-transform duration-200 " +
          (checked ? "translate-x-[1.125rem]" : "translate-x-[0.15rem]")
        }
      />
    </button>
  </div>
);

const EditorialSection = ({
  section,
  id,
}: {
  section: CaseStudySection;
  id: string;
}) => (
  <section
    id={id}
    className="scroll-mt-8 border-t border-(--color-rule) pt-8"
  >
    <h2 className="font-display text-[1.15rem] font-semibold lowercase leading-snug tracking-[-0.02em] text-(--color-ink) sm:text-[1.25rem]">
      {section.heading}
    </h2>
    <div className="mt-3.5">
      <ProjectProse markdown={section.body} />
    </div>
  </section>
);

const Gallery = ({
  blocks,
  name,
  shots,
  onOpen,
}: {
  blocks: ShotBlock[];
  name: string;
  shots: string[];
  onOpen: (image: LightboxImage) => void;
}) => (
  <div className="space-y-5">
    {blocks.map((block) =>
      block.kind === "pair" ? (
        <div
          key={`gallery-${block.images[0]}`}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5"
        >
          {block.images.map((src) => (
            <ShotFigure
              key={src}
              src={src}
              alt={`${name} screenshot ${shots.indexOf(src) + 1}`}
              sizes="(min-width: 768px) 50vw, calc(100vw - 3rem)"
              pair
              onOpen={onOpen}
            />
          ))}
        </div>
      ) : (
        <ShotFigure
          key={`gallery-${block.images[0]}`}
          src={block.images[0]}
          alt={`${name} screenshot ${shots.indexOf(block.images[0]) + 1}`}
          sizes="(min-width: 1024px) 60rem, calc(100vw - 3rem)"
          onOpen={onOpen}
        />
      ),
    )}
  </div>
);

const NeighborMark = ({ project }: { project: NeighborProject }) => (
  <>
    <span className="inline-flex shrink-0 sm:hidden">
      <ProjectMark
        name={project.name}
        slug={project.slug}
        logo={project.logo}
        size={32}
        colorful
        className={
          markClassFor(project.slug) +
          " transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110"
        }
      />
    </span>
    <span className="hidden shrink-0 sm:inline-flex">
      <ProjectMark
        name={project.name}
        slug={project.slug}
        logo={project.logo}
        size={48}
        colorful
        className={
          markClassFor(project.slug) +
          " transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110"
        }
      />
    </span>
  </>
);

export const ProjectCaseStudy = ({
  project,
  sections,
  shots,
  prevProject,
  nextProject,
}: Props) => {
  const [tldr, setTldr] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);
  const [activeSection, setActiveSection] = useState("section-overview");

  const problemSection =
    sections.find((s) => s.heading.trim().toLowerCase() === "problem") ??
    sections[0];
  const solutionSection =
    sections.find((s) => s.heading.trim().toLowerCase() === "solution") ??
    sections.find((s) => s !== problemSection);
  const storySections = sections.filter(
    (s) => s !== problemSection && s !== solutionSection,
  );

  const storySectionIds = storySections.map(
    (section, index) =>
      `section-${slugifyHeading(section.heading) || String(index + 1)}`,
  );
  const storyIdsKey = storySectionIds.join(",");

  const shotBlocks = groupShots(shots);

  const navItems = [
    { id: "section-overview", label: "problem & solution" },
    ...storySections.map((section, index) => ({
      id: storySectionIds[index],
      label: section.heading.toLowerCase(),
    })),
  ];

  useEffect(() => {
    if (tldr) return;
    const ids = ["section-overview", ...storyIdsKey.split(",").filter(Boolean)];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        if (visible.size > 0) {
          const firstVisible = ids.find((id) => visible.has(id));
          if (firstVisible) setActiveSection(firstVisible);
        }
      },
      { rootMargin: "-15% 0px -60% 0px", threshold: 0 },
    );
    elements.forEach((element) => observer.observe(element));

    const onScroll = () => {
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
        setActiveSection(ids[ids.length - 1]);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [tldr, storyIdsKey]);

  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightbox]);

  const flow: FlowItem[] = [];
  {
    let sectionCursor = 0;
    shotBlocks.forEach((block, index) => {
      flow.push({ kind: "block", block });
      if (sectionCursor >= storySections.length) return;
      const isPair = block.kind === "pair";
      const isLastBlock = index === shotBlocks.length - 1;
      const remainingPairsAfter = shotBlocks
        .slice(index + 1)
        .filter((b) => b.kind === "pair").length;
      const remainingSections = storySections.length - sectionCursor;
      if (isPair || remainingSections >= remainingPairsAfter || isLastBlock) {
        flow.push({
          kind: "section",
          section: storySections[sectionCursor],
          id: storySectionIds[sectionCursor],
        });
        sectionCursor += 1;
      }
    });
    while (sectionCursor < storySections.length) {
      flow.push({
        kind: "section",
        section: storySections[sectionCursor],
        id: storySectionIds[sectionCursor],
      });
      sectionCursor += 1;
    }
  }

  const flowNodes: ReactNode[] = [];
  for (let i = 0; i < flow.length; i += 1) {
    const item = flow[i];
    if (item.kind === "block") {
      const next = flow[i + 1];
      if (item.block.kind === "pair" && next?.kind === "section") {
        const [first, second] = item.block.images;
        flowNodes.push(
          <div
            key={`pair-section-${first}`}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-x-4 md:gap-y-10"
          >
            <div className="order-1 min-w-0 md:order-1">
              <ShotFigure
                src={first}
                alt={`${project.name} screenshot ${shots.indexOf(first) + 1}`}
                sizes="(min-width: 1024px) 23rem, (min-width: 768px) 50vw, calc(100vw - 3rem)"
                pair
                onOpen={setLightbox}
              />
            </div>
            <div className="order-3 min-w-0 md:order-2">
              <ShotFigure
                src={second}
                alt={`${project.name} screenshot ${shots.indexOf(second) + 1}`}
                sizes="(min-width: 1024px) 23rem, (min-width: 768px) 50vw, calc(100vw - 3rem)"
                pair
                onOpen={setLightbox}
              />
            </div>
            <div className="order-2 min-w-0 md:order-3 md:col-span-2">
              <EditorialSection section={next.section} id={next.id} />
            </div>
          </div>,
        );
        i += 1;
        continue;
      }

      if (item.block.kind === "pair") {
        flowNodes.push(
          <div
            key={`shots-${item.block.images[0]}`}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5"
          >
            {item.block.images.map((src) => (
              <ShotFigure
                key={src}
                src={src}
                alt={`${project.name} screenshot ${shots.indexOf(src) + 1}`}
                sizes="(min-width: 1024px) 23rem, (min-width: 768px) 50vw, calc(100vw - 3rem)"
                pair
                onOpen={setLightbox}
              />
            ))}
          </div>,
        );
        continue;
      }

      const src = item.block.images[0];
      flowNodes.push(
        <ShotFigure
          key={`shots-${src}`}
          src={src}
          alt={`${project.name} screenshot ${shots.indexOf(src) + 1}`}
          sizes="(min-width: 1024px) 46rem, calc(100vw - 3rem)"
          onOpen={setLightbox}
        />,
      );
      continue;
    }

    flowNodes.push(
      <EditorialSection
        key={`section-${item.id}`}
        section={item.section}
        id={item.id}
      />,
    );
  }

  return (
    <article className="w-full space-y-8">
      <div
        style={{ "--project-color": colorForSlug(project.slug) } as CSSProperties}
        className="relative grid aspect-[21/8] w-full place-items-center overflow-hidden rounded-[6px] p-4 sm:p-8 lg:aspect-auto lg:h-[45vh] lg:min-h-[300px] lg:max-h-[520px]"
      >
        <CardDoodlePattern
          slug={project.slug}
          name={project.name}
          logo={project.logo}
          wide
        />
        <div className="project-card-inner relative z-10 flex w-full max-w-[34rem] flex-col items-center gap-3 rounded-[6px] px-6 py-5 text-center sm:px-10 sm:py-7 lg:max-w-[48rem] lg:gap-4 lg:px-16 lg:py-12 xl:max-w-[54rem]">
          <div className="flex items-center justify-center gap-3 sm:gap-4 lg:gap-5">
            <span className="inline-flex shrink-0 lg:hidden">
              <ProjectMark
                name={project.name}
                slug={project.slug}
                logo={project.logo}
                size={40}
                colorful
                className={markClassFor(project.slug)}
              />
            </span>
            <span className="hidden shrink-0 lg:inline-flex">
              <ProjectMark
                name={project.name}
                slug={project.slug}
                logo={project.logo}
                size={56}
                colorful
                className={markClassFor(project.slug)}
              />
            </span>
            <span className="project-card-title font-display text-[clamp(1.5rem,3.5vw,3.25rem)] font-semibold leading-none tracking-[-0.025em]">
              {project.name}
            </span>
          </div>
          <p className="project-card-desc max-w-[48ch] text-[0.84rem] leading-relaxed sm:text-[0.98rem] lg:text-[1.12rem]">
            {project.description}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[16.5rem_minmax(0,1fr)] lg:gap-12">
        <aside className="space-y-6 lg:sticky lg:top-20 lg:self-start">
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

          <dl className="space-y-2.5 border-t border-(--color-rule) pt-5 text-[0.82rem]">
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
                <dt className="label-mono pt-0.5 text-[0.68rem]">stack</dt>
                <dd className="min-w-0 break-words font-mono text-[0.78rem] leading-relaxed text-(--color-ink)">
                  {project.stack.map((tag, index) => (
                    <span key={tag}>
                      {tag}
                      {index < project.stack.length - 1 ? (
                        <>
                          {" "}
                          <span className="font-normal text-(--color-ink-soft) opacity-55">
                            *
                          </span>{" "}
                        </>
                      ) : null}
                    </span>
                  ))}
                </dd>
              </div>
            ) : null}
          </dl>

          <ProjectLinks project={project} />

          {!tldr ? (
            <nav
              aria-label="article sections"
              className="border-t border-(--color-rule) pt-5"
            >
              <p className="label-mono text-[0.66rem]">index</p>
              <ul className="mt-3 space-y-1">
                {navItems.map((item) => {
                  const active = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        aria-current={active ? "location" : undefined}
                        onClick={(event) => {
                          event.preventDefault();
                          document
                            .getElementById(item.id)
                            ?.scrollIntoView({
                              behavior: "smooth",
                              block: "start",
                            });
                          setActiveSection(item.id);
                          window.history.replaceState(
                            null,
                            "",
                            `#${item.id}`,
                          );
                        }}
                        className={
                          "relative flex items-center py-0.5 pl-3 font-mono text-[0.78rem] leading-snug transition-colors " +
                          (active
                            ? "text-(--color-accent)"
                            : "text-(--color-ink-soft) hover:text-(--color-ink)")
                        }
                      >
                        <span
                          aria-hidden="true"
                          className={
                            "absolute left-0 top-0 h-full w-[2px] rounded-full transition-colors " +
                            (active
                              ? "bg-(--color-accent)"
                              : "bg-transparent")
                          }
                        />
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ) : null}

          <div className="border-t border-(--color-rule) pt-5">
            <Switch
              id="tldr-switch"
              label="tldr"
              checked={tldr}
              onChange={setTldr}
            />
          </div>
        </aside>

        <div className="min-w-0 space-y-10 lg:space-y-12">
          {problemSection || solutionSection ? (
            <section id="section-overview" className="scroll-mt-8">
              <div className="grid gap-8 md:grid-cols-2">
                {problemSection ? (
                  <div className="space-y-3">
                    <h2 className="font-display text-[1.15rem] font-semibold lowercase leading-snug tracking-[-0.02em] text-(--color-ink) sm:text-[1.25rem]">
                      problem
                    </h2>
                    <ProjectProse markdown={problemSection.body} />
                  </div>
                ) : null}
                {solutionSection ? (
                  <div className="space-y-3">
                    <h2 className="font-display text-[1.15rem] font-semibold lowercase leading-snug tracking-[-0.02em] text-(--color-ink) sm:text-[1.25rem]">
                      solution
                    </h2>
                    <ProjectProse markdown={solutionSection.body} />
                  </div>
                ) : null}
              </div>
            </section>
          ) : (
            <p className="max-w-[34ch] font-display text-[clamp(1.3rem,2vw,1.75rem)] font-semibold leading-[1.22] tracking-[-0.02em] text-(--color-ink)">
              {project.description}
            </p>
          )}

          {tldr ? (
            <Gallery
              blocks={shotBlocks}
              name={project.name}
              shots={shots}
              onOpen={setLightbox}
            />
          ) : (
            flowNodes
          )}
        </div>
      </div>

      {prevProject || nextProject ? (
        <nav
          aria-label="project navigation"
          className="grid grid-cols-2 items-center gap-3 border-t border-(--color-rule) pt-8 sm:gap-8"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex min-w-0 flex-col justify-start gap-2 text-left"
            >
              <span className="label-mono text-[0.68rem]">← prev</span>
              <span className="flex min-w-0 items-center gap-2 sm:gap-3">
                <NeighborMark project={prevProject} />
                <span className="min-w-0 truncate font-display text-[1.1rem] font-semibold leading-[1.05] tracking-[-0.03em] text-(--color-ink) transition-colors group-hover:text-(--color-accent) sm:text-[clamp(1.6rem,3vw,2.6rem)]">
                  {prevProject.name}
                </span>
              </span>
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}
          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex min-w-0 flex-col justify-end gap-2 text-right"
            >
              <span className="label-mono text-[0.68rem]">next →</span>
              <span className="flex min-w-0 items-center justify-end gap-2 sm:gap-3">
                <span className="min-w-0 truncate font-display text-[1.1rem] font-semibold leading-[1.05] tracking-[-0.03em] text-(--color-ink) transition-colors group-hover:text-(--color-accent) sm:text-[clamp(1.6rem,3vw,2.6rem)]">
                  {nextProject.name}
                </span>
                <NeighborMark project={nextProject} />
              </span>
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}
        </nav>
      ) : null}

      {lightbox ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.alt} enlarged`}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-8"
        >
          <div className="pointer-events-none relative h-[88vh] w-[92vw]">
            <Image
              src={lightbox.src}
              alt={lightbox.alt}
              fill
              sizes="92vw"
              className="border-0 object-contain outline-none ring-0"
            />
          </div>
        </div>
      ) : null}
    </article>
  );
};
