import { CaseStudyShell } from "@/components/CaseStudyShell";
import { getProjectBySlug, projects } from "@/data/projects";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return { title: "Work | Aayush Verma" };
  }
  return {
    title: `${project.name} | Aayush Verma`,
    description: project.tagline,
  };
}

export default function CaseStudyPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    notFound();
  }
  return <CaseStudyShell project={project} />;
}
