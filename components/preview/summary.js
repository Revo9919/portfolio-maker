import React from "react";
import parse from 'html-react-parser';

export default function Summary({ resume }) {
  return (
    <div className="my-6 text-gray-900 dark:text-gray-100">
      <h2 className="font-bold text-sm mb-2 uppercase" style={{ color: resume?.themeColor }}>
        Summary
      </h2>
      <hr style={{ borderColor: resume?.themeColor }} />

      <div className="mt-3">
        {resume?.summary && (
          <div className="text-sm text-gray-800 dark:text-gray-200">{parse(resume.summary)}</div>
        )}
      </div>
    </div>
  );
}
