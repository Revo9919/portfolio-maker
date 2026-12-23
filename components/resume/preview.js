"use client";

import Education from "@/components/preview/education";
import Experience from "@/components/preview/experience";
import LeadershipExperience from "@/components/preview/leadership-experience";
import PersonalDetails from "@/components/preview/personal-details";
import ProjectExperience from "@/components/preview/project-experience";
import Skills from "@/components/preview/skills";
import Summary from "@/components/preview/summary";

export default function ResumePreview({ resume }) {
    if (!resume) return null;

    return (
        <div className="p-8 font-serif max-w-4xl mx-auto bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <PersonalDetails resume={resume} />
            <Summary resume={resume} />
            <Experience resume={resume} />
            {resume?.projectExperience?.length > 0 && <ProjectExperience resume={resume} />}
            {resume?.leadershipExperience?.length > 0 && <LeadershipExperience resume={resume} />}            <Education resume={resume} />
            <Skills resume={resume} />
        </div>
    );
}
