"use server";

import Resume from "@/models/resume";
import { editable, requireUser, toPlain } from "@/utils/user";

export async function saveResumeToDb(data) {
  const { email } = await requireUser();
  return toPlain(await Resume.create({ ...editable(data), userEmail: email }));
}

export async function getUserResumesFromDb() {
  const { email } = await requireUser();
  return toPlain(await Resume.find({ userEmail: email }).sort({ updatedAt: -1 }));
}

export async function getResumeFromDb(id) {
  const { email } = await requireUser();
  const resume = await Resume.findOne({ _id: String(id), userEmail: email });
  if (!resume) throw new Error("Resume not found");
  return toPlain(resume);
}

export async function updateResumeFromDb(id, data) {
  const { email } = await requireUser();
  const resume = await Resume.findOneAndUpdate(
    { _id: String(id), userEmail: email },
    { $set: editable(data) },
    { new: true, runValidators: true }
  );
  if (!resume) throw new Error("Resume not found");
  return toPlain(resume);
}

export async function deleteResumeFromDb(id) {
  const { email } = await requireUser();
  const { deletedCount } = await Resume.deleteOne({ _id: String(id), userEmail: email });
  if (!deletedCount) throw new Error("Resume not found");
}
