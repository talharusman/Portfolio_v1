import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { adjacentProjects, findProject, getSiteContent } from "@/lib/content";
import { CaseStudyArchitecture } from "@/sections/case-study/CaseStudyArchitecture";
import { CaseStudyChallenges } from "@/sections/case-study/CaseStudyChallenges";
import { CaseStudyGallery } from "@/sections/case-study/CaseStudyGallery";
import { CaseStudyImplementation } from "@/sections/case-study/CaseStudyImplementation";
import { CaseStudyIntro } from "@/sections/case-study/CaseStudyIntro";
import { CaseStudyNav } from "@/sections/case-study/CaseStudyNav";
import { CaseStudyProblem } from "@/sections/case-study/CaseStudyProblem";
import { CaseStudyResults } from "@/sections/case-study/CaseStudyResults";
import { CaseStudySolution } from "@/sections/case-study/CaseStudySolution";

export async function generateStaticParams() {
  const { projects } = await getSiteContent();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = findProject(await getSiteContent(), slug);
  return project ? { title: project.title, description: project.summary } : {};
}

/**
 * Projects added in the admin after the build have no prerendered page, so the
 * URL-dependent part sits behind Suspense and renders on the first request.
 */
export default function ProjectPage(props: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
      <ProjectCaseStudy params={props.params} />
    </Suspense>
  );
}

async function ProjectCaseStudy({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const content = await getSiteContent();
  const project = findProject(content, slug);
  if (!project) notFound();
  const { previous, next } = adjacentProjects(content, slug);

  return (
    <>
      <CaseStudyIntro project={project} />
      <CaseStudyProblem project={project} />
      <CaseStudySolution project={project} />
      <CaseStudyArchitecture project={project} />
      <CaseStudyImplementation project={project} />
      <CaseStudyChallenges project={project} />
      <CaseStudyResults project={project} />
      <CaseStudyGallery project={project} />
      <CaseStudyNav previous={previous} next={next} />
    </>
  );
}
