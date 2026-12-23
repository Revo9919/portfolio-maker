"use server";

import TodoList from "@/models/todo-list";
import { editable, requireUser, toPlain } from "@/utils/user";

export async function getUserTodoLists() {
  const { email } = await requireUser();
  return toPlain(await TodoList.find({ userEmail: email }));
}

export async function saveTodoList(data) {
  const { email } = await requireUser();
  return toPlain(await TodoList.create({ ...withProgress(editable(data)), userEmail: email }));
}

export async function updateTodoList(id, data) {
  const { email } = await requireUser();
  const todo = await TodoList.findOneAndUpdate(
    { _id: String(id), userEmail: email },
    { $set: withProgress(editable(data)) },
    { new: true, runValidators: true }
  );
  if (!todo) throw new Error("To-do list not found");
  return toPlain(todo);
}

export async function deleteTodoList(id) {
  const { email } = await requireUser();
  const { deletedCount } = await TodoList.deleteOne({ _id: String(id), userEmail: email });
  if (!deletedCount) throw new Error("To-do list not found");
}

// The progress is the share of milestones that are done.
function withProgress(data) {
  if (!Array.isArray(data.milestones)) return data;
  const { length } = data.milestones;
  const done = data.milestones.filter((milestone) => milestone.completed).length;
  return { ...data, progress: length ? Math.round((done / length) * 100) : 0 };
}
