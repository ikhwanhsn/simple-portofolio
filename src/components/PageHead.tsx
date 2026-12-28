import type { ReactNode } from "react";

/** Title block for inner pages: the title low and left, the art behind it. */
const PageHead = ({
  title,
  children,
  art,
  fit = "ring",
  move,
}: {
  title: ReactNode;
  children?: ReactNode;
  art?: ReactNode;
  fit?: "ring" | "macro";
  /** How the title moves; see lib/motion/pieces. */
  move?: string;
}) => (
  <div className="head" data-art={art ? "" : undefined}>
    {art ? <div className={`head-art art-${fit}`} data-m="blinds">{art}</div> : null}
    <div className="head-body shell pb-6">
      <h1 className="display title-xl max-w-[15ch]" data-m={move}>{title}</h1>
      {children}
    </div>
  </div>
);

export default PageHead;
