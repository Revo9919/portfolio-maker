"use server";

import CalendarEvent from "@/models/calendar-event";
import CoverLetter from "@/models/cover-letter";
import JobApplication from "@/models/job-application";
import NetworkingEmail from "@/models/networking-email";
import Resume from "@/models/resume";
import { requireUser } from "@/utils/user";

export async function getDashboardCounts() {
  const { email } = await requireUser();
  const mine = { userEmail: email };
  const [resumes, coverLetters, emails, events, statuses] = await Promise.all([
    Resume.countDocuments(mine),
    CoverLetter.countDocuments(mine),
    NetworkingEmail.countDocuments(mine),
    CalendarEvent.countDocuments({ ...mine, endDate: { $gte: new Date() } }),
    JobApplication.aggregate([{ $match: mine }, { $group: { _id: "$status", count: { $sum: 1 } } }]),
  ]);
  const byStatus = Object.fromEntries(statuses.map(({ _id, count }) => [_id, count]));
  const applications = statuses.reduce((sum, { count }) => sum + count, 0);
  return { resumes, coverLetters, emails, events, applications, byStatus };
}
