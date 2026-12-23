"use server";

import CoverLetter from "@/models/cover-letter";
import { editable, requireUser, toPlain } from "@/utils/user";

export async function getCoverLetters() {
  const { email } = await requireUser();
  return toPlain(await CoverLetter.find({ userEmail: email }).sort({ createdAt: -1 }));
}

// Returns null when the document does not exist or belongs to somebody else.
export async function getCoverLetterById(id) {
  const { email } = await requireUser();
  return toPlain(await CoverLetter.findOne({ _id: String(id), userEmail: email }));
}

export async function createCoverLetter(data) {
  const { id, email } = await requireUser();
  return toPlain(await CoverLetter.create({ ...editable(data), userId: id, userEmail: email }));
}

export async function updateCoverLetter(id, data) {
  const { email } = await requireUser();
  const document = await CoverLetter.findOneAndUpdate(
    { _id: String(id), userEmail: email },
    { $set: { ...editable(data), updatedAt: new Date() } },
    { new: true, runValidators: true }
  );
  if (!document) throw new Error("Cover letter not found");
  return toPlain(document);
}

export async function deleteCoverLetter(id) {
  const { email } = await requireUser();
  const { deletedCount } = await CoverLetter.deleteOne({ _id: String(id), userEmail: email });
  if (!deletedCount) throw new Error("Cover letter not found");
}
