import { htmlToLines } from "@/lib/html-text.mjs";

export default function LeadershipExperience({ resume }) {
    if (!resume?.leadershipExperience || resume.leadershipExperience.length === 0) {
        return null;
    }

    return (
        <div className="my-6 text-gray-900 dark:text-gray-100">
            <h2 className="font-bold text-sm mb-2 uppercase" style={{ color: resume?.themeColor }}>
                Leadership Experience
            </h2>
            <hr style={{ borderColor: resume?.themeColor }} />

            <div className="mt-4">
                {resume?.leadershipExperience.map((leadership, index) => {
                    const bulletPoints = htmlToLines(leadership?.description);
                    return (
                        <div key={index} className="mb-1">
                            <div className="flex justify-between">
                                <span className="font-medium text-sm text-gray-900 dark:text-gray-100">{leadership?.organization}</span>
                                <span className="text-sm text-gray-700 dark:text-gray-300">{leadership?.location}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="italic text-sm text-gray-800 dark:text-gray-200">{leadership?.title}</span>
                                <span className="text-sm text-gray-700 dark:text-gray-300">
                                    {leadership?.startDate} - {leadership?.endDate}
                                </span>
                            </div>
                            <ul className="list-disc ml-6 mt-0.5 space-y-0.5">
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
