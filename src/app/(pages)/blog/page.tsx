import type { Metadata } from "next";
import Link from "next/link";
import Opening from "@/components/motion/Opening";
import PageLinks from "@/components/PageLinks";
import Fins from "@/components/Fins";
import { getAllPosts, updatedLabel } from "@/data/blog";
import { SITE_URL } from "@/data/profile";
import { sentenceLengths, readingMinutes } from "@/lib/reading";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on Syra AI, S3Labs, agents that pay per call, and teaching Solana in Indonesia.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "Blog",
    description:
      "Notes on Syra AI, S3Labs, agents that pay per call, and teaching Solana in Indonesia.",
    url: `${SITE_URL}/blog`,
  },
};

const BlogPage = () => (
  <main>
    <Opening page="blog" still="deck" title="Notes from the build" move="riffle">
      <p className="lede mt-6 max-w-[40ch]" data-m="part">
        Syra AI, S3Labs, agents that pay per call, and teaching Solana in
        Indonesia.
      </p>
    </Opening>

    <div className="page-body shell">
      <ul className="rows mt-16 md:mt-24" data-thread="after">
        {getAllPosts().map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="grid items-end gap-x-[clamp(2rem,5vw,6rem)] gap-y-7 py-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:py-12"
            >
              <span className="block">
                <h2 className="display title-lg !leading-none">
                  <span className="hover-hot block" data-m="riffle" data-span="0.36">
                    {post.title}
                  </span>
                </h2>
                <span className="mt-5 block max-w-[56ch]">{post.summary}</span>
                <span className="mt-3 block text-soft">
                  {post.label ? `${post.label}, ` : null}
                  {post.displayDate},{" "}
                  {post.updated ? `${updatedLabel(post.updated)}, ` : null}
                  {readingMinutes(post)} min
                </span>
              </span>
              <Fins values={sentenceLengths(post)} motion className="h-20 md:h-32" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="border-t border-line pt-5 text-soft">
        One blade per sentence. The taller the blade, the longer the sentence.
      </p>

      <PageLinks
        links={[
          { href: "/about", label: "About" },
          { href: "/now", label: "Now" },
        ]}
      />
    </div>
  </main>
);

export default BlogPage;
