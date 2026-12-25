import { memo } from "react";
import { KAYON_VIEWBOX, buildKayon } from "@/lib/kayon";

const art = buildKayon();

/** The kayon: 256 cuts for 256 agents, one human standing in the gate. */
const Kayon = ({
  className = "",
  label,
  byOrg = false,
}: {
  className?: string;
  label?: string;
  byOrg?: boolean;
}) => (
  <svg
    viewBox={KAYON_VIEWBOX}
    className={`puppet ${className}`}
    role={label ? "img" : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
    focusable="false"
  >
    <path className="rod" style={{ strokeWidth: 16 }} d="M600 1640V1840" />
    <path className="bead" d={art.body} />
    <path className="knife" d={art.veins} />
    <path className="cut" d={art.gate} />
    <path className="leather" d={art.human} />
    {byOrg ? (
      art.orgs.map((org) => (
        <path key={org.id} className={`cut org-cut o-${org.id}`} d={org.d} />
      ))
    ) : (
      <path className="cut" d={art.orgs.map((org) => org.d).join("")} />
    )}
  </svg>
);

export default memo(Kayon);
