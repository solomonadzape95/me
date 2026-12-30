import Image from "next/image";
import { notFound } from "next/navigation";

import { ProjectCaseStudy } from "@/components/project-case-study";
import { SiteShell } from "@/components/site-shell";
import {
  getAllProjects,
  getProject,
  splitProjectSections,
} from "@/lib/projects";

type Params = { slug: string };

export const generateStaticParams = async () => {
  const projects = await getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
};

export const generateMetadata = async ({
  params,
}: {
  params: Promise<Params>;
}) => {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Not found" };
  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} — Solomon Adzape`,
      description: project.description,
      url: `/projects/${project.slug}`,
      type: "article" as const,
    },
  };
};

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const [project, projects] = await Promise.all([
    getProject(slug),
    getAllProjects(),
  ]);
  if (!project) notFound();

  const heroImage = project.thumbnail ?? project.images[0];
  const shots = heroImage
    ? project.images.filter((src) => src !== heroImage)
    : project.images;

  const sections = splitProjectSections(project.body);
  const problemSection = sections.find((section) => section.heading === "problem");
  const storySections = sections.filter(
    (section) => section.heading !== "problem",
  );

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    projects.length > 1
      ? projects[(currentIndex + 1) % projects.length]
      : undefined;

  return (
    <SiteShell>
      <article className="space-y-10">
        {heroImage ? (
          <div className="overflow-hidden rounded-2xl border border-(--color-rule) bg-(--color-surface)">
            <Image
              src={heroImage}
              alt={`${project.name} project preview`}
              width={1600}
              height={1000}
              priority
              sizes="(min-width: 68rem) 63rem, calc(100vw - 3rem)"
              className="block h-auto w-full"
            />
          </div>
        ) : null}

        <ProjectCaseStudy
          project={{
            slug: project.slug,
            name: project.name,
            description: project.description,
            year: project.year,
            status: project.status,
            logo: project.logo,
            stack: project.stack,
            website: project.website,
            github: project.github,
          }}
          problemBody={problemSection?.body}
          storySections={storySections}
          shots={shots}
          nextProject={
            nextProject
              ? {
                  slug: nextProject.slug,
                  name: nextProject.name,
                  description: nextProject.description,
                  logo: nextProject.logo,
                }
              : undefined
          }
        />
      </article>
    </SiteShell>
  );
}
