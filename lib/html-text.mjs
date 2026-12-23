const entities = { "&nbsp;": " ", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&amp;": "&" };

// The lines of text in the editor's HTML, one for each paragraph or list item.
export function htmlToLines(html) {
  return (html || "")
    .replace(/<\/(?:p|li|h[1-6])>|<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&(?:nbsp|lt|gt|quot|#39|amp);/g, (entity) => entities[entity])
    .split(/[\r\n]+/)
    .map((line) => line.trim().replace(/^(?:•\s*|[*-]\s+)/, ""))
    .filter(Boolean);
}
