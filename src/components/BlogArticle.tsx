import Link from "next/link";
import type { BlogPost } from "@/data/blog";
import PageLinks from "@/components/PageLinks";
import Row from "@/components/Row";
import Fins, { finHeights } from "@/components/Fins";
import ReadingRail from "@/components/ReadingRail";
import { getAllPosts } from "@/data/blog";
import { profile } from "@/data/profile";
import {
  paragraphLengths,
  readingMinutes,
  sentenceLengths,
} from "@/lib/reading";

const linkify = (text: string) => {
  const parts = text.split(/(Syra AI|Agentrail|S3Labs)/g);
  return parts.map((part, index) => {
    if (part === "Syra AI") {
      return (
        <a
          key={index}
          href={profile.products.syra.url}
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          Syra AI
        </a>
      );
    }
    if (part === "Agentrail") {
      return (
        <a
          key={index}
          href={profile.products.agentrail.url}
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          Agentrail
        </a>
      );
    }
    if (part === "S3Labs") {
      return (
        <a
          key={index}
          href={profile.products.s3labs.url}
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          S3Labs
        </a>
      );
    }
    return <span key={index}>{part}</span>;
  });
};

const BlogArticle = ({ post }: { post: BlogPost }) => {
  const posts = getAllPosts();
  const index = posts.findIndex((item) => item.slug === post.slug);
  const previous = index >= 0 ? posts[index + 1] : undefined;
  const next = index > 0 ? posts[index - 1] : undefined;

  let paragraphCount = 0;

  return (
    <main>
      <div className="shell pt-32 md:pt-44">
        <p className="text-soft">
          <Link href="/blog" className="link text-text">
            Blog
          </Link>
          , {post.label ?? "Note"}, {post.displayDate}, {readingMinutes(post)}{" "}
          min read
        </p>
        <h1 className="display title-xl mt-6 max-w-[16ch]">{post.title}</h1>
        <Fins
          values={sentenceLengths(post)}
          className="mt-[clamp(3rem,7vw,7rem)] h-[clamp(7rem,20vw,19rem)]"
        />
      </div>

      <div className="shell">
        <div className="grid gap-8 border-t border-line pt-12 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
          <div>
            <ReadingRail widths={finHeights(paragraphLengths(post))} />
          </div>
          <div className="max-w-[43rem]">
            <p className="title-md font-medium">{post.summary}</p>
            <article className="mt-10 text-[1.1875rem] leading-[1.62]">
              {post.sections.map((section, sectionIndex) => (
                <section key={sectionIndex} className="space-y-[1.1em]">
                  {section.heading ? (
                    <h2 className="display title-md !mb-5 !mt-14 !leading-[1.1]">
                      {section.heading}
                    </h2>
                  ) : null}
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex} data-paragraph={paragraphCount++}>
                      {linkify(paragraph)}
                    </p>
                  ))}
                </section>
              ))}
            </article>
          </div>
        </div>

        <nav className="split" aria-label="More notes">
          <h2>More notes</h2>
          <ul className="rows">
            {previous ? (
              <Row
                name={previous.title}
                note="Previous"
                href={`/blog/${previous.slug}`}
              />
            ) : null}
            {next ? (
              <Row name={next.title} note="Next" href={`/blog/${next.slug}`} />
            ) : null}
          </ul>
        </nav>
        <PageLinks links={[{ href: "/blog", label: "All notes" }]} />
      </div>
    </main>
  );
};

export default BlogArticle;
