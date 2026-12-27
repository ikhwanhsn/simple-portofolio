import type { BlogPost } from "@/data/blog";

const countWords = (text: string) => text.split(/\s+/).length;

export const paragraphLengths = (post: BlogPost) =>
  post.sections.flatMap((section) => section.paragraphs.map(countWords));

export const sentenceLengths = (post: BlogPost) =>
  post.sections.flatMap((section) =>
    section.paragraphs.flatMap((paragraph) =>
      paragraph.split(/(?<=[.!?])\s+/).map(countWords),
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
