import { htmlToLines } from "@/lib/html-text.mjs";

export default function ProjectExperience({ resume }) {
    if (!resume?.projectExperience || resume.projectExperience.length === 0) {
        return null;
    }

    return (
        <div className="my-6 text-gray-900 dark:text-gray-100">
            <h2 className="font-bold text-sm mb-2 uppercase" style={{ color: resume?.themeColor }}>
                Project Experience
            </h2>
            <hr style={{ borderColor: resume?.themeColor }} />

            <div className="mt-4">
                {resume?.projectExperience.map((project, index) => {
                    const bulletPoints = htmlToLines(project?.description);
                    return (
                        <div key={index} className="mb-1">
                            <div className="flex justify-between">
                                <span className="font-medium text-sm text-gray-900 dark:text-gray-100">{project?.organization}</span>
                                <span className="text-sm text-gray-700 dark:text-gray-300">{project?.location}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="italic text-sm text-gray-800 dark:text-gray-200">{project?.title}</span>
                                <span className="text-sm text-gray-700 dark:text-gray-300">
                                    {project?.startDate} - {project?.endDate}
                                </span>
                            </div>                            <ul className="list-disc ml-6 mt-0.5 space-y-0.5">
                                {bulletPoints.map((point, i) => (
                                    <li key={i} className="text-sm text-gray-800 dark:text-gray-200">{point}</li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
