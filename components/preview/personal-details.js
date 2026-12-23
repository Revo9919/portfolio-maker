import React from "react";

export default function PersonalDetails({ resume }) {
  return (
    <div className="text-gray-900 dark:text-gray-100">
      <h2
        className="font-bold text-xl text-center uppercase"
        style={{ color: resume.themeColor }}
      >
        {resume.name}
      </h2>
      <div className="flex justify-center items-center text-sm flex-wrap text-gray-700 dark:text-gray-300">
        {resume.address && <span>{resume.address}</span>}
        {resume.address && resume.phone && <span className="mx-2">|</span>}
        {resume.phone && <span>{resume.phone}</span>}
        {((resume.address || resume.phone) && resume.email) && <span className="mx-2">|</span>}
        {resume.email && <span>{resume.email}</span>}
        {((resume.address || resume.phone || resume.email) && resume.linkedin) && <span className="mx-2">|</span>}
        {resume.linkedin && <span>{resume.linkedin}</span>}
      </div>
      <hr
        className="border-[1.5px] my-2"
        style={{ borderColor: resume.themeColor }}
      />
    </div>
  );
}
