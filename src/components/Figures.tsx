import type { Figure } from "@/data/proof";

/** Numbers that move, linked to their source where it is public. */
const Figures = ({ figures, note }: { figures: Figure[]; note: string }) => (
  <div>
    <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]">
      {figures.map(({ value, label, url }) => {
        const body = (
          <>
            <span
              className={`display title-lg block w-fit tabular-nums ${url ? "hover-hot" : ""}`}
              data-m="roll"
              data-span="0.5"
            >
              {value}
            </span>
            <span className="mt-3 block max-w-[24ch]">{label}</span>
          </>
        );
        return (
          <li key={label}>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer">
                {body}
              </a>
            ) : (
              body
            )}
          </li>
        );
      })}
    </ul>
    <p className="mt-8 text-soft">{note}</p>
  </div>
);

export default Figures;
