import type { Figure } from "@/data/proof";

/** Numbers that move, each linked to its source, with the date they were read. */
const Figures = ({ figures, note }: { figures: Figure[]; note?: string }) => (
  <div>
    <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]">
      {figures.map((figure) => (
        <li key={figure.label}>
          <a href={figure.url} target="_blank" rel="noopener noreferrer">
            <span className="display title-lg hover-hot block tabular-nums">
              {figure.value}
            </span>
            <span className="mt-3 block max-w-[24ch]">{figure.label}</span>
          </a>
        </li>
      ))}
    </ul>
    <p className="mt-8 text-soft">
      {note ? `${note}, as of ` : "As of "}
      {figures[0].asOf}
    </p>
  </div>
);

export default Figures;
