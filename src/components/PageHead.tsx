import type { ReactNode } from "react";

/** Title block for inner pages: big cut letters, art planted on the right. */
const PageHead = ({
  title,
  children,
  art,
}: {
  title: ReactNode;
  children?: ReactNode;
  art?: ReactNode;
}) => (
  <div className="lit overflow-clip" data-sway>
    <div className="shell grid items-end gap-x-12 gap-y-10 pt-40 sm:pt-44 md:min-h-[32rem] md:grid-cols-[minmax(0,1fr)_auto]">
      <div className="pb-4 md:pb-20">
        <h1 className="display title-xl">{title}</h1>
        {children}
      </div>
      {art ? (
        <div className="justify-self-center md:self-end">{art}</div>
      ) : null}
    </div>
    <div className="gedebog relative z-[1]" />
  </div>
);

export default PageHead;
