import type { ReactNode } from "react";
import Link from "next/link";

/** One line of a list: name on the left, year or date on the right. */
const Row = ({
  name,
  note,
  href,
  image,
  children,
}: {
  name: string;
  note: string;
  href?: string | null;
  image?: string;
  children?: ReactNode;
}) => {
  const body = (
    <>
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt=""
          width={56}
          height={56}
          loading="lazy"
          decoding="async"
          className="size-14 shrink-0 self-start object-cover"
        />
      ) : null}
      <span className={image ? "grow" : undefined}>
        <span className={`title-md font-medium ${href ? "hover-hot" : ""}`}>
          {name}
        </span>
        {children ? (
          <span className="mt-1.5 block max-w-[62ch] text-soft">
            {children}
          </span>
        ) : null}
      </span>
      <span className="whitespace-nowrap tabular-nums text-soft">{note}</span>
    </>
  );
  const box = "flex items-baseline justify-between gap-6 py-[1.05rem]";
  if (!href) return <li className={box}>{body}</li>;
  return (
    <li>
      {href.startsWith("/") ? (
        <Link href={href} className={box}>
          {body}
        </Link>
      ) : (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={box}
        >
          {body}
        </a>
      )}
    </li>
  );
};

export default Row;
