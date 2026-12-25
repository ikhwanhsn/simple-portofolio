import type { CSSProperties } from "react";
import { ARM, agentShapes, emblems, figures, type Piece } from "@/lib/puppets";

export type FigureName = keyof typeof figures;
export type EmblemName = keyof typeof emblems;
export type ShapeName = keyof typeof agentShapes;

export const Leather = ({ piece }: { piece: Piece }) => (
  <>
    <path className="leather" d={piece.solid} />
    {piece.line ? <path className="knife" d={piece.line} /> : null}
    {piece.cut ? <path className="cut" d={piece.cut} /> : null}
  </>
);

const Arm = ({ side, prop }: { side: "front" | "back"; prop?: Piece }) => (
  <g transform={side === "front" ? "translate(264 268)" : "translate(136 266)"}>
    <g className={`joint shoulder-${side}`}>
      <Leather piece={ARM.upper} />
      <g transform="translate(0 112)">
        <g className={`joint elbow-${side}`}>
          {prop ? (
            <g transform="translate(0 130)">
              <path className="joint rod hang" d="M0 0V520" />
            </g>
          ) : null}
          {prop ? (
            <g transform="translate(0 150)">
              <Leather piece={prop} />
            </g>
          ) : null}
          <Leather piece={ARM.fore} />
        </g>
      </g>
    </g>
  </g>
);

/** A jointed puppet. CSS drives the joints through the --sway property. */
export const Figure = ({
  name,
  className = "",
  style,
}: {
  name: FigureName;
  className?: string;
  style?: CSSProperties;
}) => {
  const figure = figures[name];
  return (
    <svg
      viewBox="-60 0 520 700"
      className={`puppet ${className}`}
      style={style}
      aria-hidden
      focusable="false"
    >
      <path className="rod" d="M200 560V700" />
      <Arm side="back" />
      <Leather piece={figure.back} />
      <g className="over">
        <Leather piece={figure.body} />
        <Arm side="front" prop={figure.prop} />
      </g>
    </svg>
  );
};

export const Emblem = ({
  name,
  className = "",
}: {
  name: EmblemName;
  className?: string;
}) => (
  <svg
    viewBox="-60 0 520 700"
    className={`puppet ${className}`}
    aria-hidden
    focusable="false"
  >
    <path className="rod" d="M200 600V700" />
    <Leather piece={emblems[name]} />
  </svg>
);

/** One agent of the brand mark on its control rod. */
export const Shape = ({
  name,
  rod = 420,
  className = "",
  style,
}: {
  name: ShapeName;
  rod?: number;
  className?: string;
  style?: CSSProperties;
}) => (
  <svg
    viewBox="0 0 200 200"
    className={`puppet ${className}`}
    style={style}
    aria-hidden
    focusable="false"
  >
    <path className="rod" d={`M100 100V${100 + rod}`} />
    <Leather piece={agentShapes[name]} />
  </svg>
);
