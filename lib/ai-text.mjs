// Helpers that turn the AI's text into data for the forms.

// The JSON object or array in the answer, even when it is wrapped in other text.
export function readJson(text) {
  const start = text.search(/[[{]/);
  const end = Math.max(text.lastIndexOf("}"), text.lastIndexOf("]"));
  if (start < 0 || end < start) throw new Error("The AI did not return JSON");
  return JSON.parse(text.slice(start, end + 1));
}

const escapeHtml = (text) =>
  String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export const toParagraph = (text) => `<p>${escapeHtml(text.trim())}</p>`;

export const toBulletList = (points) => `<ul>${points.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul>`;

// Adds the new names that are not in the list yet, ignoring case.
export function newNames(existing, suggested) {
  const known = new Set(existing.map((name) => name.trim().toLowerCase()));
  return suggested
    .map((name) => String(name).trim())
    .filter((name) => name && !known.has(name.toLowerCase()) && known.add(name.toLowerCase()));
}
