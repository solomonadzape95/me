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

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    projects.length > 1
      ? projects[
          (currentIndex - 1 + projects.length) % projects.length
        ]
      : undefined;
  const nextProject =
    projects.length > 1
      ? projects[(currentIndex + 1) % projects.length]
      : undefined;

  return (
    <SiteShell fullWidth>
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
        heroImage={heroImage}
        sections={sections}
        shots={shots}
        prevProject={
          prevProject
            ? {
                slug: prevProject.slug,
                name: prevProject.name,
                logo: prevProject.logo,
              }
            : undefined
        }
        nextProject={
          nextProject
            ? {
                slug: nextProject.slug,
                name: nextProject.name,
                logo: nextProject.logo,
              }
            : undefined
        }
      />
    </SiteShell>
  );
}
