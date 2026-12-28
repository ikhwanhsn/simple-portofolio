const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export type TextPart = { text: string; href?: string };

export const plainText = (text: string) => text.replace(LINK, "$1");

/** Splits "[label](url)" links out of a paragraph. */
export const textParts = (text: string): TextPart[] => {
  const parts: TextPart[] = [];
  let end = 0;
  for (const match of Array.from(text.matchAll(LINK))) {
    parts.push({ text: text.slice(end, match.index) });
    parts.push({ text: match[1], href: match[2] });
    end = (match.index ?? 0) + match[0].length;
  }
  parts.push({ text: text.slice(end) });
  return parts.filter((part) => part.text);
};
