"use client";

import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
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

export type NeighborProject = {
  slug: string;
  name: string;
  logo?: string;
};

type Props = {
  project: CaseStudyProject;
  heroImage?: string;
  sections: CaseStudySection[];
  shots: string[];
  prevProject?: NeighborProject;
  nextProject?: NeighborProject;
};

type ShotBlock = {
  kind: "full" | "pair";
  images: string[];
};

type RadiusMode = "soft" | "none";
type LayoutMode = "reference" | "reimagined";
type StackMode = "star" | "hash";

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
  radiusClass,
  pair = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  radiusClass: string;
  pair?: boolean;
}) => (
  <figure
    className={
      "overflow-hidden bg-(--color-surface) " +
      radiusClass +
      (pair ? " aspect-[16/10]" : "")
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

const LeadQa = ({
  section,
  variant,
}: {
  section: CaseStudySection;
  variant: LayoutMode;
}) => (
  <section
    className={
      "grid gap-5 border-b border-(--color-rule) pb-8 " +
      (variant === "reference"
        ? "md:grid-cols-2 md:gap-10"
        : "md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12")
    }
  >
    <h2 className="text-balance font-display text-[clamp(1.5rem,2.7vw,2.35rem)] font-semibold leading-[1.14] tracking-[-0.025em] text-(--color-ink)">
      {section.heading}
    </h2>
    <div className="md:pt-1">
      <ProjectProse markdown={section.body} />
    </div>
  </section>
);

const QaBlock = ({
  heading,
  body,
  open,
  onToggle,
  number,
  card = false,
}: {
  heading: string;
  body: string;
  open: boolean;
  onToggle: () => void;
  number?: string;
  card?: boolean;
}) => (
  <section
    className={
      "transition-colors " +
      (card
        ? "rounded-[10px] border border-(--color-rule) bg-(--color-surface)/60"
        : "border-b border-(--color-rule) last:border-b-0")
    }
  >
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className={
        "group flex w-full items-start justify-between gap-4 text-left " +
        (card ? "px-4 py-4 sm:px-5" : "py-4")
      }
    >
      <span className="flex min-w-0 items-start gap-3">
        {number ? (
          <span className="label-mono shrink-0 pt-1 text-[0.68rem] tabular-nums">
            {number}
          </span>
        ) : null}
        <span className="font-display text-[1.02rem] font-semibold leading-snug tracking-[-0.01em] text-(--color-ink) transition-colors group-hover:text-(--color-accent)">
          {heading}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-(--color-rule) font-mono text-[0.78rem] leading-none text-(--color-ink-soft) transition-colors group-hover:border-(--color-accent) group-hover:text-(--color-accent)"
      >
        {open ? "−" : "+"}
      </span>
    </button>
    <div
      className={
        "grid transition-[grid-template-rows] duration-300 ease-out " +
        (open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")
      }
    >
      <div className="overflow-hidden">
        <div className={card ? "px-4 pb-4 sm:px-5" : "pb-4"}>
          <ProjectProse markdown={body} />
        </div>
      </div>
    </div>
  </section>
);

const QaToolbar = ({
  allOpen,
  allClosed,
  onExpandAll,
  onCollapseAll,
}: {
  allOpen: boolean;
  allClosed: boolean;
  onExpandAll: () => void;
  onCollapseAll: () => void;
}) => (
  <div className="flex items-center justify-between gap-4">
    <span className="label-mono text-[0.68rem]">q&amp;a</span>
    <div className="flex items-center gap-2 font-mono text-[0.72rem] text-(--color-ink-soft)">
      <button
        type="button"
        onClick={onExpandAll}
        disabled={allOpen}
        className="link-underline transition-colors hover:text-(--color-accent) disabled:opacity-35"
      >
        expand all
      </button>
      <span className="opacity-40">/</span>
      <button
        type="button"
        onClick={onCollapseAll}
        disabled={allClosed}
        className="link-underline transition-colors hover:text-(--color-accent) disabled:opacity-35"
      >
        collapse all
      </button>
    </div>
  </div>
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

const StackDisplay = ({
  stack,
  mode,
  onToggle,
  compact = false,
}: {
  stack: string[];
  mode: StackMode;
  onToggle: () => void;
  compact?: boolean;
}) => {
  const text =
    mode === "star"
      ? stack.join(" * ")
      : stack.map((tag) => `#${tag}`).join(" ");
  return (
    <div
      className={
        compact
          ? "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1"
          : "space-y-1.5"
      }
    >
      <div className="flex shrink-0 items-center gap-2">
        <span className="label-mono text-[0.66rem]">stack</span>
        <button
          type="button"
          onClick={onToggle}
          aria-label={`stack format: ${
            mode === "star" ? "asterisk separated" : "hash prefixed"
          }; click to switch`}
          className="inline-flex items-center gap-0.5 font-mono text-[0.72rem] leading-none text-(--color-ink-soft) transition-colors hover:text-(--color-ink)"
        >
          <span className={mode === "star" ? "text-(--color-ink)" : "opacity-40"}>
            *
          </span>
          <span className="opacity-25">/</span>
          <span className={mode === "hash" ? "text-(--color-ink)" : "opacity-40"}>
            #
          </span>
        </button>
      </div>
      <p
        title={text}
        className={
          "font-mono leading-relaxed text-(--color-ink-soft) " +
          (compact ? "max-w-[26rem] truncate text-[0.72rem]" : "text-[0.78rem]")
        }
      >
        {text}
      </p>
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

const Segmented = <T extends string,>({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (next: T) => void;
}) => (
  <div className="flex items-center gap-2">
    <span id={id} className="label-mono text-[0.66rem]">
      {label}
    </span>
    <div
      role="group"
      aria-labelledby={id}
      className="inline-flex items-center rounded-full border border-(--color-rule) p-0.5 font-mono text-[0.7rem] leading-none"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={
            "rounded-full px-2.5 py-1 transition-colors " +
            (value === option.value
              ? "bg-(--color-ink) text-(--color-paper)"
              : "text-(--color-ink-soft) hover:text-(--color-ink)")
          }
        >
          {option.label}
        </button>
      ))}
    </div>
  </div>
);

const Toggles = ({
  tldr,
  setTldr,
  radius,
  setRadius,
  layout,
  setLayout,
  compact = false,
}: {
  tldr: boolean;
  setTldr: (next: boolean) => void;
  radius: RadiusMode;
  setRadius: (next: RadiusMode) => void;
  layout: LayoutMode;
  setLayout: (next: LayoutMode) => void;
  compact?: boolean;
}) => (
  <div
    className={
      compact ? "flex flex-wrap items-center gap-x-4 gap-y-2" : "space-y-3"
    }
  >
    <Switch id="tldr-switch" label="tldr" checked={tldr} onChange={setTldr} />
    <Segmented
      id="radius-toggle"
      label="radius"
      value={radius}
      onChange={setRadius}
      options={[
        { value: "soft", label: "soft" },
        { value: "none", label: "none" },
      ]}
    />
    <Segmented
      id="layout-toggle"
      label="layout"
      value={layout}
      onChange={setLayout}
      options={[
        { value: "reference", label: "reference" },
        { value: "reimagined", label: "reimagined" },
      ]}
    />
  </div>
);

const MediaBlock = ({
  block,
  altBase,
  shots,
  radiusClass,
  stacked = false,
  sizesFull,
  sizesPair,
}: {
  block: ShotBlock;
  altBase: string;
  shots: string[];
  radiusClass: string;
  stacked?: boolean;
  sizesFull: string;
  sizesPair: string;
}) => {
  if (block.kind === "pair") {
    return (
      <div
        className={
          stacked ? "grid grid-cols-1 gap-3" : "grid grid-cols-2 gap-3 sm:gap-4"
        }
      >
        {block.images.map((src) => (
          <ShotFigure
            key={src}
            src={src}
            alt={`${altBase} screenshot ${shots.indexOf(src) + 1}`}
            sizes={sizesPair}
            radiusClass={radiusClass}
            pair
          />
        ))}
      </div>
    );
  }
  return (
    <ShotFigure
      src={block.images[0]}
      alt={`${altBase} screenshot ${shots.indexOf(block.images[0]) + 1}`}
      sizes={sizesFull}
      radiusClass={radiusClass}
    />
  );
};

const Gallery = ({
  blocks,
  name,
  shots,
  radiusClass,
}: {
  blocks: ShotBlock[];
  name: string;
  shots: string[];
  radiusClass: string;
}) => (
  <div className="space-y-5">
    {blocks.map((block) =>
      block.kind === "pair" ? (
        <div
          key={`gallery-${block.images[0]}`}
          className="grid gap-4 sm:grid-cols-2 sm:gap-5"
        >
          {block.images.map((src) => (
            <ShotFigure
              key={src}
              src={src}
              alt={`${name} screenshot ${shots.indexOf(src) + 1}`}
              sizes="(min-width: 1024px) 28rem, 50vw"
              radiusClass={radiusClass}
              pair
            />
          ))}
        </div>
      ) : (
        <ShotFigure
          key={`gallery-${block.images[0]}`}
          src={block.images[0]}
          alt={`${name} screenshot ${shots.indexOf(block.images[0]) + 1}`}
          sizes="(min-width: 1024px) 60rem, calc(100vw - 3rem)"
          radiusClass={radiusClass}
        />
      ),
    )}
  </div>
);

export const ProjectCaseStudy = ({
  project,
  heroImage,
  sections,
  shots,
  prevProject,
  nextProject,
}: Props) => {
  const [tldr, setTldr] = useState(false);
  const [radius, setRadius] = useState<RadiusMode>("soft");
  const [layout, setLayout] = useState<LayoutMode>("reference");
  const [stackMode, setStackMode] = useState<StackMode>("star");
  const [collapsed, setCollapsed] = useState<Record<number, boolean>>({});

  const radiusClass = radius === "soft" ? "rounded-[6px]" : "rounded-none";
  const shotBlocks = groupShots(shots);
  const lead = sections[0];
  const storySections = sections.slice(1);

  const isOpen = (index: number) => !collapsed[index];
  const toggleSection = (index: number) =>
    setCollapsed((prev) => ({ ...prev, [index]: !prev[index] }));
  const allOpen = storySections.every((_, index) => !collapsed[index]);
  const allClosed =
    storySections.length > 0 &&
    storySections.every((_, index) => Boolean(collapsed[index]));
  const expandAll = () => setCollapsed({});
  const collapseAll = () =>
    setCollapsed(
      storySections.reduce<Record<number, boolean>>((acc, _, index) => {
        acc[index] = true;
        return acc;
      }, {}),
    );

  const flowCount = Math.max(shotBlocks.length, storySections.length);
  const flow: Array<
    | { kind: "shots"; block: ShotBlock }
    | { kind: "section"; section: CaseStudySection; index: number }
  > = [];
  for (let i = 0; i < flowCount; i += 1) {
    if (i < shotBlocks.length) {
      flow.push({ kind: "shots", block: shotBlocks[i] });
    }
    if (i < storySections.length) {
      flow.push({ kind: "section", section: storySections[i], index: i });
    }
  }

  const rowCount = Math.max(shotBlocks.length, storySections.length);
  const mediaByRow = new Map<number, ShotBlock>();
  if (shotBlocks.length > 0 && rowCount > 0) {
    if (shotBlocks.length >= rowCount) {
      shotBlocks.forEach((block, index) => mediaByRow.set(index, block));
    } else {
      shotBlocks.forEach((block, index) => {
        const position =
          shotBlocks.length === 1
            ? 0
            : Math.round(
                (index * (rowCount - 1)) / (shotBlocks.length - 1),
              );
        mediaByRow.set(position, block);
      });
    }
  }

  const toggleStackMode = () =>
    setStackMode((value) => (value === "star" ? "hash" : "star"));

  const togglesNode = (
    <Toggles
      tldr={tldr}
      setTldr={setTldr}
      radius={radius}
      setRadius={setRadius}
      layout={layout}
      setLayout={setLayout}
    />
  );

  return (
    <article className="w-full space-y-8">
      {heroImage ? (
        <div
          className={
            "relative h-[45vh] max-h-[540px] min-h-[280px] w-full overflow-hidden bg-(--color-surface) " +
            radiusClass
          }
        >
          <Image
            src={heroImage}
            alt={`${project.name} project preview`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ) : null}

      {layout === "reference" ? (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[16.5rem_minmax(0,1fr)] lg:gap-12">
          <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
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

            <dl className="space-y-2 border-t border-(--color-rule) pt-4 text-[0.82rem]">
              {project.year ? (
                <div className="grid grid-cols-[3.75rem_minmax(0,1fr)] items-baseline gap-3">
                  <dt className="label-mono text-[0.68rem]">year</dt>
                  <dd className="font-mono text-(--color-ink)">
                    {project.year}
                  </dd>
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
            </dl>

            <ProjectLinks project={project} />

            {project.stack.length > 0 ? (
              <StackDisplay
                stack={project.stack}
                mode={stackMode}
                onToggle={toggleStackMode}
              />
            ) : null}

            <div className="space-y-3 border-t border-(--color-rule) pt-5">
              {togglesNode}
            </div>
          </aside>

          <div className="min-w-0 space-y-10">
            {lead ? (
              <LeadQa section={lead} variant="reference" />
            ) : (
              <p className="max-w-[34ch] font-display text-[clamp(1.3rem,2vw,1.75rem)] font-semibold leading-[1.22] tracking-[-0.02em] text-(--color-ink)">
                {project.description}
              </p>
            )}

            {!tldr && storySections.length > 0 ? (
              <QaToolbar
                allOpen={allOpen}
                allClosed={allClosed}
                onExpandAll={expandAll}
                onCollapseAll={collapseAll}
              />
            ) : null}

            {tldr ? (
              <Gallery
                blocks={shotBlocks}
                name={project.name}
                shots={shots}
                radiusClass={radiusClass}
              />
            ) : (
              flow.map((item) => {
                if (item.kind === "section") {
                  return (
                    <QaBlock
                      key={`section-${item.index}`}
                      heading={item.section.heading}
                      body={item.section.body}
                      open={isOpen(item.index)}
                      onToggle={() => toggleSection(item.index)}
                    />
                  );
                }
                return (
                  <MediaBlock
                    key={`shots-${item.block.images[0]}`}
                    block={item.block}
                    altBase={project.name}
                    shots={shots}
                    radiusClass={radiusClass}
                    sizesFull="(min-width: 1024px) 46rem, calc(100vw - 3rem)"
                    sizesPair="(min-width: 1024px) 22rem, 50vw"
                  />
                );
              })
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="sticky top-0 z-30 -mx-4 border-b border-(--color-rule) bg-(--color-paper) px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
            <div className="flex flex-col gap-3 py-3 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
                <div className="flex items-center gap-2.5">
                  <ProjectMark
                    name={project.name}
                    slug={project.slug}
                    logo={project.logo}
                    size={28}
                    colorful
                    className={markClassFor(project.slug)}
                  />
                  <h1 className="font-display text-[1.25rem] font-semibold leading-none tracking-[-0.02em] text-(--color-ink)">
                    {project.name}
                  </h1>
                </div>
                <span className="label-mono text-[0.68rem]">
                  {project.year}
                  {project.status
                    ? ` · ${project.status.replace("-", " ")}`
                    : ""}
                </span>
                {project.stack.length > 0 ? (
                  <div className="min-w-0">
                    <StackDisplay
                      stack={project.stack}
                      mode={stackMode}
                      onToggle={toggleStackMode}
                      compact
                    />
                  </div>
                ) : null}
                <ProjectLinks project={project} />
              </div>
              <div className="shrink-0">
                <Toggles
                  tldr={tldr}
                  setTldr={setTldr}
                  radius={radius}
                  setRadius={setRadius}
                  layout={layout}
                  setLayout={setLayout}
                  compact
                />
              </div>
            </div>
          </div>

          <div className="space-y-10 pt-2">
            {lead ? (
              <LeadQa section={lead} variant="reimagined" />
            ) : (
              <p className="max-w-[34ch] font-display text-[clamp(1.3rem,2vw,1.75rem)] font-semibold leading-[1.22] tracking-[-0.02em] text-(--color-ink)">
                {project.description}
              </p>
            )}

            {!tldr && storySections.length > 0 ? (
              <QaToolbar
                allOpen={allOpen}
                allClosed={allClosed}
                onExpandAll={expandAll}
                onCollapseAll={collapseAll}
              />
            ) : null}

            {tldr ? (
              <Gallery
                blocks={shotBlocks}
                name={project.name}
                shots={shots}
                radiusClass={radiusClass}
              />
            ) : (
              <div className="space-y-10 lg:space-y-14">
                {Array.from({ length: rowCount }, (_, index) => {
                  const section = storySections[index];
                  const media = mediaByRow.get(index);
                  const mediaFirst = index % 2 === 0;
                  const number = String(index + 1).padStart(2, "0");

                  const mediaNode = media ? (
                    <MediaBlock
                      block={media}
                      altBase={project.name}
                      shots={shots}
                      radiusClass={radiusClass}
                      stacked
                      sizesFull="(min-width: 1024px) 34rem, calc(100vw - 3rem)"
                      sizesPair="(min-width: 1024px) 34rem, calc(100vw - 3rem)"
                    />
                  ) : null;
                  const qaNode = section ? (
                    <QaBlock
                      heading={section.heading}
                      body={section.body}
                      open={isOpen(index)}
                      onToggle={() => toggleSection(index)}
                      number={number}
                      card
                    />
                  ) : null;

                  return (
                    <div
                      key={`row-${index}`}
                      className="grid items-start gap-5 lg:grid-cols-12 lg:gap-8"
                    >
                      {mediaNode && qaNode ? (
                        mediaFirst ? (
                          <>
                            <div className="lg:col-span-5">{mediaNode}</div>
                            <div className="lg:col-span-7">{qaNode}</div>
                          </>
                        ) : (
                          <>
                            <div className="lg:col-span-7">{qaNode}</div>
                            <div className="lg:col-span-5">{mediaNode}</div>
                          </>
                        )
                      ) : (
                        <div
                          className={
                            mediaNode
                              ? mediaFirst
                                ? "lg:col-span-5"
                                : "lg:col-span-7"
                              : mediaFirst
                                ? "lg:col-span-7"
                                : "lg:col-span-7 lg:col-start-6"
                          }
                        >
                          {mediaNode ?? qaNode}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}

      {prevProject || nextProject ? (
        <nav
          aria-label="project navigation"
          className="grid gap-8 border-t border-(--color-rule) pt-8 sm:grid-cols-2 sm:gap-10"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex min-w-0 flex-col gap-2"
            >
              <span className="label-mono text-[0.68rem]">← prev</span>
              <span className="flex min-w-0 items-center gap-3">
                <ProjectMark
                  name={prevProject.name}
                  slug={prevProject.slug}
                  logo={prevProject.logo}
                  size={52}
                  colorful
                  className={
                    markClassFor(prevProject.slug) +
                    " transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110"
                  }
                />
                <span
                  className="min-w-0 font-display font-semibold leading-[1.02] tracking-[-0.03em] text-(--color-ink) transition-colors group-hover:text-(--color-accent)"
                  style={{ fontSize: "clamp(1.6rem, 3.2vw, 2.75rem)" }}
                >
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
              className="group flex min-w-0 flex-col gap-2 sm:items-end"
            >
              <span className="label-mono text-[0.68rem]">next →</span>
              <span className="flex min-w-0 items-center gap-3">
                <span
                  className="min-w-0 font-display font-semibold leading-[1.02] tracking-[-0.03em] text-(--color-ink) transition-colors group-hover:text-(--color-accent)"
                  style={{ fontSize: "clamp(1.6rem, 3.2vw, 2.75rem)" }}
                >
                  {nextProject.name}
                </span>
                <ProjectMark
                  name={nextProject.name}
                  slug={nextProject.slug}
                  logo={nextProject.logo}
                  size={52}
                  colorful
                  className={
                    markClassFor(nextProject.slug) +
                    " transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110"
                  }
                />
              </span>
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}
        </nav>
      ) : null}
    </article>
  );
};
