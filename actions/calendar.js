"use server";

import CalendarEvent from "@/models/calendar-event";
import { editable, requireUser, toPlain } from "@/utils/user";

export async function getUserCalendarEvents({ startDate, endDate }) {
  const { email } = await requireUser();
  const events = await CalendarEvent.find({
    userEmail: email,
    startDate: { $lte: new Date(endDate) },
    endDate: { $gte: new Date(startDate) },
  }).sort({ startDate: 1 });
  return toPlain(events);
}

export async function createCalendarEvent(data) {
  const { email } = await requireUser();
  return toPlain(await CalendarEvent.create({ ...editable(data), userEmail: email }));
}

export async function updateCalendarEvent(id, data) {
  const { email } = await requireUser();
  const event = await CalendarEvent.findOneAndUpdate(
    { _id: String(id), userEmail: email },
    { $set: editable(data) },
    { new: true, runValidators: true }
  );
  if (!event) throw new Error("Event not found");
  return toPlain(event);
}

export async function deleteCalendarEvent(id) {
  const { email } = await requireUser();
  const { deletedCount } = await CalendarEvent.deleteOne({ _id: String(id), userEmail: email });
  if (!deletedCount) throw new Error("Event not found");
}
