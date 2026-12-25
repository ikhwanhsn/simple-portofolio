import type { BlogPost } from "@/data/blog";

export const readingMinutes = (post: BlogPost) => {
  const words = post.sections.reduce((total, section) => {
    const headingWords = section.heading?.split(/\s+/).length ?? 0;
    const bodyWords = section.paragraphs.join(" ").split(/\s+/).length;
    return total + headingWords + bodyWords;
  }, 0);
  return Math.max(1, Math.round(words / 200));
};
