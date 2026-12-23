"use server";

import Job from "@/models/job";
import db from "@/utils/db";

const PAGE_SIZE = 20;

export async function getJobFilters() {
  await db();
  const [countries, experiences, roles] = await Promise.all([
    Job.distinct("country"),
    Job.distinct("experience"),
    Job.distinct("role"),
  ]);
  return { countries, experiences, roles };
}

export async function searchJobs({ query = "", country, experience, role, page = 1 }) {
  await db();

  const filters = {};
  if (country) filters.country = String(country);
  if (experience) filters.experience = String(experience);
  if (role) filters.role = String(role);

  // Ignore case and spaces, so that "front end" also finds "Frontend".
  const letters = [...String(query).slice(0, 100).replace(/\s+/g, "")];
  if (letters.length) {
    const pattern = letters.map((letter) => letter.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("\\s*");
    filters.job_title = { $regex: pattern, $options: "i" };
  }

  const currentPage = Math.max(1, Math.floor(Number(page)) || 1);
  const [totalJobs, jobs] = await Promise.all([
    Job.countDocuments(filters),
    Job.find(filters).sort({ _id: 1 }).skip((currentPage - 1) * PAGE_SIZE).limit(PAGE_SIZE).lean(),
  ]);

  return {
    jobs: jobs.map((job) => ({
      _id: String(job._id),
      job_title: job.job_title || "",
      role: job.role || "",
      experience: job.experience || "",
      qualifications: job.qualifications || "",
      salary_range: job.salary_range || "",
      country: job.country || "",
      skills: job.skills || "",
    })),
    pagination: { currentPage, totalJobs, pageSize: PAGE_SIZE, totalPages: Math.ceil(totalJobs / PAGE_SIZE) },
  };
}
