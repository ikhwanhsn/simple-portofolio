import type { ReactNode } from "react";
import Backdrop from "@/components/motion/Backdrop";

/** The first screen of an inner page: the title over its film. */
const Opening = ({
  page,
  still,
  title,
  move,
  children,
}: {
  page: string;
  still: string;
  title: string;
  /** How the title comes apart; see lib/motion/pieces. */
  move: string;
  children?: ReactNode;
}) => (
  <>
    <Backdrop page={page} still={still} />
    <div id="opening" className="opening">
      <div className="opening-body shell">
        <h1 className="display title-xl max-w-[15ch]" data-m={move}>
          {title}
        </h1>
        {children}
      </div>
    </div>
  </>
);

export default Opening;
