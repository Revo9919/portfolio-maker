import React from "react";

export default function Skills({ resume }) {
  const themeColor = resume?.themeColor || "#333";

  return (
    <div className="my-6 text-gray-900 dark:text-gray-100">
      <h2 className="font-bold text-sm mb-2 uppercase" style={{ color: themeColor }}>
        Skills & Interests
      </h2>
      <hr style={{ borderColor: themeColor }} />      <div className="mt-4">
        <div className="mb-2">
          <span className="text-sm font-bold text-gray-900 dark:text-gray-100">Skills: </span>
          <span className="text-sm text-gray-800 dark:text-gray-200">
            {resume?.skills.map((skill, index) => (
              <span key={index}>
                {skill.name}{index < resume.skills.length - 1 ? ', ' : ''}
              </span>
            ))}
          </span>
        </div>

        {resume?.interests && resume.interests.length > 0 && (
          <div>
            <span className="text-sm font-bold text-gray-900 dark:text-gray-100">Interests: </span>
            <span className="text-sm text-gray-800 dark:text-gray-200">
              {resume?.interests?.map((interest, index) => (
                <span key={index}>
                  {interest}{index < resume.interests.length - 1 ? ', ' : ''}
                </span>
              ))}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
