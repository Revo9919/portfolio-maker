"use server";

import JobApplication from "@/models/job-application";
import { editable, requireUser, toPlain } from "@/utils/user";

// The form sends "" when no document is chosen, which is not a valid id.
const fields = (data) => {
  const { resumeUsed, coverLetterUsed, ...rest } = editable(data);
  return { ...rest, resumeUsed: resumeUsed || null, coverLetterUsed: coverLetterUsed || null };
};

export async function saveJobApplicationToDb(data) {
  const { email } = await requireUser();
  return toPlain(await JobApplication.create({ ...fields(data), userEmail: email }));
}

export async function getUserApplicationsFromDb() {
  const { email } = await requireUser();
  return toPlain(await JobApplication.find({ userEmail: email }).sort({ updatedAt: -1 }));
}

export async function getApplicationById(id) {
  const { email } = await requireUser();
  const application = await JobApplication.findOne({ _id: String(id), userEmail: email });
  if (!application) throw new Error("Application not found");
  return toPlain(application);
}

async function change(id, update) {
  const { email } = await requireUser();
  const application = await JobApplication.findOneAndUpdate(
    { _id: String(id), userEmail: email },
    update,
    { new: true, runValidators: true }
  );
  if (!application) throw new Error("Application not found");
  return toPlain(application);
}

export async function updateJobApplication(id, data) {
  return change(id, { $set: fields(data) });
}

export async function updateApplicationStatus(id, status) {
  return change(id, { $set: { status: String(status) } });
}

export async function addInterviewToApplication(id, interview) {
  return change(id, { $push: { interviews: interview } });
}

export async function addFollowUpToApplication(id, followUp) {
  return change(id, { $push: { followUps: followUp } });
}

export async function deleteJobApplication(id) {
  const { email } = await requireUser();
  const { deletedCount } = await JobApplication.deleteOne({ _id: String(id), userEmail: email });
  if (!deletedCount) throw new Error("Application not found");
}
