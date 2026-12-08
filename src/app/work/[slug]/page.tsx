
import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { ProjectCaseStudy } from "@/components/sections/project-case-study";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found | SahilDoesCode",
    };
  }

  return {
    title: `${project.title} | SahilDoesCode`,
    description: project.shortDescription,

    alternates: {
      canonical: `/work/${project.slug}`,
    },

    openGraph: {
      title: `${project.title} | SahilDoesCode`,
      description: project.shortDescription,
      url: `/work/${project.slug}`,
      type: "article",
    },
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-sm text-white/50">Loading project...</p>
        </div>
      }
    >
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectCaseStudy project={project} />;
}
