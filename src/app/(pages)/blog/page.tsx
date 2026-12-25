import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import PageLinks from "@/components/PageLinks";
import PostLeaf from "@/components/art/PostLeaf";
import { getAllPosts } from "@/data/blog";
import { SITE_URL } from "@/data/profile";
import { readingMinutes } from "@/lib/reading";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on agents, building, and running a company without a traditional org chart.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "Blog",
    description:
      "Notes on agents, building, and running a company without a traditional org chart.",
    url: `${SITE_URL}/blog`,
  },
};

const BlogPage = () => {
  const [featured, ...rest] = getAllPosts();

  return (
    <main>
      <PageHead
        title="Notes from the build"
        art={
          featured ? (
            <div className="swing w-40 origin-bottom [--reach:5deg] md:w-60">
              <PostLeaf post={featured} className="-mb-6" />
            </div>
          ) : null
        }
      >
        <p className="lede mt-6 max-w-[34ch]">
          Agents, machine money, Solana, and running a company without a
          traditional org chart.
        </p>
      </PageHead>

      <div className="shell">
        {featured ? (
          <Link
            href={`/blog/${featured.slug}`}
            className="mt-16 block max-w-4xl md:mt-24"
          >
            <p className="text-greyText">
              <span className="font-bold text-emberText">
                {featured.label ?? "Latest"}
              </span>
              , {featured.displayDate}, {readingMinutes(featured)} min
            </p>
            <h2 className="display title-lg mt-3">
              <span className="slit slit-quiet">{featured.title}</span>
            </h2>
            <p className="lede mt-5 max-w-[52ch]">{featured.summary}</p>
          </Link>
        ) : null}

        <ul className="mt-20 grid gap-x-16 gap-y-14 md:grid-cols-2" data-sway>
          {rest.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="grid grid-cols-[4.5rem_1fr] items-start gap-6 sm:grid-cols-[6rem_1fr]"
              >
                <span className="swing block origin-bottom [--reach:7deg]">
                  <PostLeaf post={post} />
                </span>
                <span className="block">
                  <h2 className="display title-md">
                    <span className="slit slit-quiet">{post.title}</span>
                  </h2>
                  <span className="mt-3 block">{post.summary}</span>
                  <span className="mt-2 block text-greyText">
                    {post.label ? `${post.label}, ` : null}
                    {post.displayDate}, {readingMinutes(post)} min
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-14 max-w-[52ch] text-greyText">
          Each note cuts its own leaf: one node per section, one cut per
          paragraph.
        </p>

        <PageLinks
          links={[
            { href: "/", label: "Work" },
            { href: "/about", label: "About" },
          ]}
        />
      </div>
    </main>
  );
};

export default BlogPage;
