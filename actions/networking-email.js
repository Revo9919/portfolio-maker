"use server";

import NetworkingEmail from "@/models/networking-email";
import { editable, requireUser, toPlain } from "@/utils/user";

export async function getNetworkingEmails() {
  const { email } = await requireUser();
  return toPlain(await NetworkingEmail.find({ userEmail: email }).sort({ createdAt: -1 }));
}

// Returns null when the document does not exist or belongs to somebody else.
export async function getNetworkingEmailById(id) {
  const { email } = await requireUser();
  return toPlain(await NetworkingEmail.findOne({ _id: String(id), userEmail: email }));
}

export async function createNetworkingEmail(data) {
  const { email } = await requireUser();
  return toPlain(await NetworkingEmail.create({ ...editable(data), userEmail: email }));
}

export async function updateNetworkingEmail(id, data) {
  const { email } = await requireUser();
  const document = await NetworkingEmail.findOneAndUpdate(
    { _id: String(id), userEmail: email },
    { $set: { ...editable(data), updatedAt: new Date() } },
    { new: true, runValidators: true }
  );
  if (!document) throw new Error("Email not found");
  return toPlain(document);
}

export async function deleteNetworkingEmail(id) {
  const { email } = await requireUser();
  const { deletedCount } = await NetworkingEmail.deleteOne({ _id: String(id), userEmail: email });
  if (!deletedCount) throw new Error("Email not found");
}
