import type { BlogPost } from "@/data/blog";
import { buildPostLeaf } from "@/lib/post-leaf";

const PostLeaf = ({
  post,
  className = "",
}: {
  post: BlogPost;
  className?: string;
}) => {
  const art = buildPostLeaf(post);
  return (
    <svg
      viewBox="0 0 300 560"
      className={`puppet ${className}`}
      aria-hidden
      focusable="false"
    >
      <path className="rod" d="M150 480V560" />
      <path
        className="bead [stroke-width:14] [stroke-dasharray:0_14.5]"
        d={art.body}
      />
      <path className="knife [stroke-width:2.5]" d={art.line} />
      <path className="cut" d={art.cut} />
    </svg>
  );
};

export default PostLeaf;
