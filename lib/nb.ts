/** Ties the last two words together so a heading or line never ends on one word alone. */
export function nb<T>(text: T): T | string {
  if (typeof text !== "string") return text;
  const i = text.trimEnd().lastIndexOf(" ");
  return i > 0 ? `${text.slice(0, i)}\u00a0${text.slice(i + 1)}` : text;
}
