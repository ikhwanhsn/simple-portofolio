import Link from "next/link";
import type { BlogPost } from "@/data/blog";
import PageHead from "@/components/PageHead";
import PageLinks from "@/components/PageLinks";
import PostLeaf from "@/components/art/PostLeaf";
import { getAllPosts } from "@/data/blog";
import { profile } from "@/data/profile";
import { readingMinutes } from "@/lib/reading";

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
          className="slit"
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
          className="slit"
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
          className="slit"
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

  return (
    <main>
      <PageHead
        title={<span className="block text-[0.72em]">{post.title}</span>}
        art={
          <div className="swing w-32 origin-bottom [--reach:5deg] md:w-56">
            <PostLeaf post={post} className="-mb-6" />
          </div>
        }
      >
        <p className="mt-6">
          <Link href="/blog" className="slit font-bold">
            Blog
          </Link>
          , {post.label ?? "Note"}, {post.displayDate}, {readingMinutes(post)}{" "}
          min read
        </p>
      </PageHead>

      <div className="shell">
        <div className="mx-auto max-w-[41rem] pt-14 md:pt-20">
          <p className="lede font-bold">{post.summary}</p>
          <article className="mt-10 text-[1.3125rem] leading-[1.58]">
            {post.sections.map((section, sectionIndex) => (
              <section key={sectionIndex} className="prose-cut">
                {section.heading ? (
                  <h2 className="display title-md mb-4 mt-14">
                    {section.heading}
                  </h2>
                ) : null}
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{linkify(paragraph)}</p>
                ))}
              </section>
            ))}
          </article>
        </div>

        <nav
          className="mt-24 grid gap-x-16 gap-y-10 md:grid-cols-2"
          aria-label="More notes"
          data-sway
        >
          {[
            { label: "Previous", item: previous },
            { label: "Next", item: next },
          ].map(({ label, item }) =>
            item ? (
              <Link
                key={label}
                href={`/blog/${item.slug}`}
                className="grid grid-cols-[4.5rem_1fr] items-end gap-6"
              >
                <span className="swing block origin-bottom [--reach:7deg]">
                  <PostLeaf post={item} />
                </span>
                <span className="block pb-4">
                  <span className="block text-greyText">{label}</span>
                  <span className="display title-md mt-1 block">
                    <span className="slit slit-quiet">{item.title}</span>
                  </span>
                </span>
              </Link>
            ) : null,
          )}
        </nav>
        <PageLinks links={[{ href: "/blog", label: "All notes" }]} />
      </div>
    </main>
  );
};

export default BlogArticle;
