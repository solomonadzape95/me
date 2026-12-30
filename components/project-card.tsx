"use client";

/* eslint-disable @next/next/no-img-element */

import { GithubLogo, GlobeSimple } from "@phosphor-icons/react";
import Link from "next/link";
import type { CSSProperties } from "react";

import { ProjectMark } from "./project-mark";

export type ProjectCardData = {
  slug: string;
  name: string;
  description: string;
  year: string;
  status?: string;
  logo?: string;
  thumb?: string;
  stack: string[];
  github?: string;
  website?: string;
};

const PROJECT_COLORS: Record<string, string> = {
  aria: "#575d32",
  blockhive: "#253b59",
  "call-bs": "#84bd22",
  crypt: "#24384f",
  decode: "#c84f32",
  echo: "#6a4038",
  envelope: "#71462f",
  flipit: "#68412f",
  gauntlet: "#443766",
  "gauntlet-base": "#343941",
  gdg: "#343941",
  jotter: "#32465a",
  kai: "#7c6bb8",
  lexis: "#684536",
  lisk: "#4b374f",
  nebula: "#52374f",
  offhrs: "#17364a",
  pond: "#2f6f80",
  practice: "#4e5832",
  rizzlr: "#28545a",
  tiles: "#26282a",
  workbench: "#d9822b",
  wwz: "#5b46b8",
};

const FALLBACK_COLORS = [
  "#4357ad",
  "#206a5d",
  "#8a4f7d",
  "#9a5a3a",
  "#385f71",
  "#6b5b95",
];

const colorForSlug = (slug: string) => {
  if (PROJECT_COLORS[slug]) return PROJECT_COLORS[slug];
  const index = [...slug].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return FALLBACK_COLORS[index % FALLBACK_COLORS.length];
};

const logoClassForSlug = (slug: string) => {
  if (slug === "pond") return "pond-card-logo rounded-[7px] object-contain";
  if (slug === "decode") {
    return "rounded-[7px] object-contain ring-1 ring-white/15";
  }
  return "rounded-[7px] object-contain";
};

export const ProjectCard = ({ project }: { project: ProjectCardData }) => {
  const color = colorForSlug(project.slug);

  return (
    <article
      style={{ "--project-color": color } as CSSProperties}
      className="project-card group relative flex h-full min-h-[22rem] overflow-hidden rounded-[22px] p-5 transition-transform duration-200 hover:-translate-y-1 sm:p-6"
    >
      {project.thumb ? (
        <img
          src={project.thumb}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-[1.03] object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : null}
      <span
        aria-hidden="true"
        style={{ backgroundColor: color }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-within:opacity-100"
      />

      <div className="project-card-inner relative z-10 flex h-full w-full flex-col justify-between rounded-[14px] p-5 transition-colors duration-200">
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`View ${project.name}`}
          className="absolute inset-0 z-10 rounded-[14px]"
        />

        <div className="flex items-start justify-between gap-3">
          {project.logo ? (
            <img
              src={project.logo}
              alt=""
              width={38}
              height={38}
              className={
                "h-[38px] w-[38px] shrink-0 " + logoClassForSlug(project.slug)
              }
            />
          ) : (
            <ProjectMark
              name={project.name}
              slug={project.slug}
              logo={project.logo}
              size={38}
              colorful
            />
          )}
          <span className="project-card-desc pt-0.5 text-[0.72rem] font-semibold uppercase tracking-[0.05em]">
            {project.status
              ? `${project.status.replace("-", " ")} · ${project.year}`
              : project.year}
          </span>
        </div>

        <div className="pt-8">
          <h3 className="project-card-title text-[1.15rem] font-semibold leading-snug tracking-[-0.015em]">
            {project.name}
          </h3>
          <p className="project-card-desc mt-2 text-[0.88rem] leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 pt-6">
          <span className="project-card-desc text-[0.78rem] font-medium opacity-60 transition-all duration-200 group-hover:text-(--color-accent) group-hover:opacity-100 group-focus-within:text-(--color-accent) group-focus-within:opacity-100">
            open project ↗
          </span>
          <div className="relative z-20 flex items-center gap-1">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.name} on GitHub`}
                title="GitHub"
                className="project-card-desc grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-(--color-accent-soft) hover:text-(--color-accent) focus-visible:bg-(--color-accent-soft) focus-visible:text-(--color-accent)"
              >
                <GithubLogo size={17} weight="fill" />
              </a>
            )}
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.name} live site`}
                title="Live site"
                className="project-card-desc grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-(--color-accent-soft) hover:text-(--color-accent) focus-visible:bg-(--color-accent-soft) focus-visible:text-(--color-accent)"
              >
                <GlobeSimple size={17} weight="bold" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
