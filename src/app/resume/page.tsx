import type { Metadata } from "next";
import { Download } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderNote } from "@/components/ui/PlaceholderNote";
import { getSiteContent } from "@/lib/content";
import {
  Achievements,
  LeadershipActivities,
  TechnicalExperience,
} from "@/sections/ExperienceSections";
import {
  ResumeEducation,
  ResumeIntroduction,
  ResumePreview,
  ResumeProjects,
  ResumeSkills,
  resumePdfAvailable,
} from "@/sections/ResumeSections";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Talha Rusman: education, technical skills, projects, experience, leadership and achievements.",
};

export default async function ResumePage() {
  const { resume, experience } = await getSiteContent();
  const available = resumePdfAvailable(resume.file.publicPath);

  return (
    <>
      <PageHeader
        statement
        title="My professional journey, at a glance."
        lead="Education, skills, projects and experience from my resume, with the PDF to download."
      />

      <Container className="pb-12">
        {available ? (
          <ButtonLink
            href={resume.file.publicPath}
            download={resume.file.downloadName}
          >
            <Download aria-hidden className="size-4" />
            Download Resume
          </ButtonLink>
        ) : (
          <PlaceholderNote className="max-w-measure">
            The resume PDF has not been added yet. The download button appears when
            the file is at public/resume/resume.pdf.
          </PlaceholderNote>
        )}
      </Container>

      <ResumeIntroduction resume={resume} />
      <ResumeEducation resume={resume} />
      <ResumeSkills resume={resume} />
      <ResumeProjects resume={resume} />
      <TechnicalExperience technicalExperience={experience.technicalExperience} />
      <LeadershipActivities leadership={experience.leadership} />
      <Achievements achievements={experience.achievements} />
      <ResumePreview available={available} resume={resume} />
    </>
  );
}
