"use client";

import { htmlToLines } from "@/lib/html-text.mjs";

export default function Experience({ resume }) {
  return (
    <div className="my-6 text-gray-900 dark:text-gray-100">
      <h2
        className="font-bold text-sm mb-2 uppercase"
        style={{ color: resume?.themeColor }}
      >
        Work Experience
      </h2>
      <hr style={{ borderColor: resume?.themeColor }} />

      <div className="mt-4">        {resume?.experience.map((exp, index) => {
        const bulletPoints = htmlToLines(exp?.summary);
        return (
          <div key={index} className="mb-1">
            <div className="flex justify-between">
              <span className="font-medium text-sm text-gray-900 dark:text-gray-100">{exp?.company}</span>
              <span className="text-sm text-gray-700 dark:text-gray-300">{exp?.address}</span>
            </div>
            <div className="flex justify-between">
              <span className="italic text-sm text-gray-800 dark:text-gray-200">{exp?.title}</span>
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {exp?.startDate} - {exp?.endDate}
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
