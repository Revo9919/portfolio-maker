import db from "@/utils/db";
import { currentUser } from "@clerk/nextjs/server";

// Every document belongs to an email address, so each action starts here:
// it stops visitors who are not signed in, then connects to the database.
export async function requireUser() {
  const user = await currentUser();
  const email = user?.primaryEmailAddress?.emailAddress;
  if (!email) throw new Error("Please sign in first");
  await db();
  return { id: user.id, email };
}

// Plain copies of Mongoose documents, which is all that can be sent to the browser.
export const toPlain = (value) => JSON.parse(JSON.stringify(value));

// Fields that the browser must never set.
export function editable({ _id, userEmail, userId, createdAt, updatedAt, __v, ...fields }) {
  return fields;
}
