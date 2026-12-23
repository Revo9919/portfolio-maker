import { notFound } from "next/navigation";
import { cache } from "react";
import { getResumeFromDb } from "@/actions/resume";
import PersonalDetails from "@/components/preview/personal-details";
import Summary from "@/components/preview/summary";
import Experience from "@/components/preview/experience";
import Education from "@/components/preview/education";
import Skills from "@/components/preview/skills";
import ProjectExperience from "@/components/preview/project-experience";
import LeadershipExperience from "@/components/preview/leadership-experience";
import ResumePDFExport from "@/components/resume/pdf-button";

const getResume = cache((id) => getResumeFromDb(id).catch(() => null));

export async function generateMetadata({ params }) {
  const resume = await getResume(params._id);
  return { title: resume ? `${resume.name} - Resume` : "Resume" };
}

export default async function ResumePage({ params }) {
  const resume = await getResume(params._id);
  if (!resume) notFound();

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-gray-900 shadow-lg p-8 my-8">
      <div className="mb-8 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Resume Preview</h1>
        <ResumePDFExport resume={resume} />
      </div>

      <div className="p-8 font-serif border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <PersonalDetails resume={resume} />
        <Summary resume={resume} />
        <Experience resume={resume} />
        {resume?.projectExperience?.length > 0 && <ProjectExperience resume={resume} />}
        {resume?.leadershipExperience?.length > 0 && <LeadershipExperience resume={resume} />}
        <Education resume={resume} />
        <Skills resume={resume} />
      </div>
    </div>
  );
}
