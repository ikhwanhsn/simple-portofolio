import type { BlogPost } from "@/data/blog";
import { plainText } from "@/lib/rich-text";

const countWords = (text: string) => plainText(text).split(/\s+/).length;

export const paragraphLengths = (post: BlogPost) =>
  post.sections.flatMap((section) => section.paragraphs.map(countWords));

export const sentences = (paragraph: string) =>
  plainText(paragraph).split(/(?<=[.!?])\s+/);

export const sentenceLengths = (post: BlogPost) =>
  post.sections.flatMap((section) =>
    section.paragraphs.flatMap((paragraph) =>
      sentences(paragraph).map(countWords),
    ),
  );

export const readingMinutes = (post: BlogPost) => {
  const words = post.sections.reduce((total, section) => {
    const headingWords = section.heading?.split(/\s+/).length ?? 0;
    const bodyWords = countWords(section.paragraphs.join(" "));
    return total + headingWords + bodyWords;
  }, 0);
  return Math.max(1, Math.round(words / 200));
};
