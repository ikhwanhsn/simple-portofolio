import Link from "next/link";
import type { BlogPost } from "@/data/blog";
import PageLinks from "@/components/PageLinks";
import Row from "@/components/Row";
import Fins, { finHeights } from "@/components/Fins";
import ReadingRail from "@/components/ReadingRail";
import { getAllPosts, updatedLabel } from "@/data/blog";
import { profile } from "@/data/profile";
import {
  paragraphLengths,
  readingMinutes,
  sentenceLengths,
  sentences,
} from "@/lib/reading";
import { textParts } from "@/lib/rich-text";

const products: Record<string, string> = {
  "Syra AI": profile.products.syra.url,
  Agentrail: profile.products.agentrail.url,
  S3Labs: profile.products.s3labs.url,
};

const linkify = (text: string) =>
  textParts(text)
    .flatMap(({ text, href }) =>
      href
        ? [{ text, href }]
        : text
            .split(/(Syra AI|Agentrail|S3Labs)/g)
            .map((part) => ({ text: part, href: products[part] })),
    )
    .map(({ text, href }, index) => {
      if (!href) return <span key={index}>{text}</span>;
      if (href.startsWith("/")) {
        return (
          <Link key={index} href={href} className="link">
            {text}
          </Link>
        );
      }
      return (
        <a
          key={index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          {text}
        </a>
      );
    });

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
          , {post.label ?? "Note"}, {post.displayDate},{" "}
          {post.updated ? `${updatedLabel(post.updated)}, ` : null}
          {readingMinutes(post)} min read
        </p>
        <h1 className="display title-xl mt-6 max-w-[16ch]" data-m="riffle">{post.title}</h1>
      </div>

      <div className="reader mt-[clamp(3rem,7vw,7rem)]" data-reader>
        <div className="reader-chart shell">
          <Fins values={sentenceLengths(post)} className="h-[var(--chart)]" />
        </div>
        <div className="shell"><div className="grid gap-8 border-t border-line pt-12 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
          <div>
            <ReadingRail widths={finHeights(paragraphLengths(post))} />
          </div>
          <div className="max-w-[43rem]">
            <p className="title-md font-medium" data-m="light" data-span="0.4">{post.summary}</p>
            <article className="mt-10 text-[1.1875rem] leading-[1.62]">
              {post.sections.map((section, sectionIndex) => (
                <section key={sectionIndex} className="space-y-[1.1em]">
                  {section.heading ? (
                    <h2 className="display title-md !mb-5 !mt-14 !leading-[1.1]" data-m="light" data-span="0.3">
                      {section.heading}
                    </h2>
                  ) : null}
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      data-paragraph={paragraphCount++}
                      data-sentences={sentences(paragraph).length}
                    >
                      {linkify(paragraph)}
                    </p>
                  ))}
                </section>
              ))}
            </article>
          </div>
        </div></div>
      </div>

      <div className="shell">
        <nav className="split" aria-label="More notes" data-m="tick" data-span="0.6">
          <h2>More notes</h2>
          <ul className="rows">
            {previous ? (
              <Row
                name={previous.title}
                note="Previous"
                motion="scribe"
                href={`/blog/${previous.slug}`}
              />
            ) : null}
            {next ? (
              <Row name={next.title} note="Next" motion="scribe" href={`/blog/${next.slug}`} />
            ) : null}
          </ul>
        </nav>
        <PageLinks links={[{ href: "/blog", label: "All notes" }]} />
      </div>
    </main>
  );
};

export default BlogArticle;
