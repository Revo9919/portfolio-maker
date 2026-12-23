import React from "react";

export default function Education({ resume }) {
  return (
    <div className="my-6 text-gray-900 dark:text-gray-100">
      <h2
        className="font-bold text-sm mb-2 uppercase"
        style={{ color: resume?.themeColor }}
      >
        Education
      </h2>
      <hr style={{ borderColor: resume?.themeColor }} />

      <div className="mt-4">        {resume?.education.map((edu, index) => {
          return (
            <div key={index} className="mb-1">
              <div className="flex justify-between">
                <span className="font-medium text-sm text-gray-900 dark:text-gray-100">{edu?.name}</span>
                <span className="text-sm text-gray-700 dark:text-gray-300">{edu?.address}</span>
              </div>
              <div className="flex justify-between">
                <span className="italic text-sm text-gray-800 dark:text-gray-200">{edu?.qualification}</span>
                <span className="text-sm text-gray-700 dark:text-gray-300">Graduation Date: {edu?.year}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
