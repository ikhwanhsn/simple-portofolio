type BrandMarkProps = {
  className?: string;
  title?: string;
};

/** The brand mark redrawn as vectors: one human, six agents, one live signal. */
const BrandMark = ({
  className = "size-5",
  title = "Ikhwanul Husna",
}: BrandMarkProps) => (
  <svg
    viewBox="190 190 644 596"
    className={`shrink-0 ${className}`}
    role={title ? "img" : undefined}
    aria-label={title || undefined}
    aria-hidden={title ? undefined : true}
  >
    <circle
      cx="512"
      cy="236"
      r="32"
      className="fill-ember dark:fill-highlight"
    />
    <g fill="currentColor">
      <circle cx="512" cy="425" r="40" />
      <path d="M460 518a52 52 0 0 1 104 0L553 670q-2 23-24 23h-34q-22 0-24-23Z" />
      <path d="M310 276l44 25v50l-44 25-44-25v-50ZM675 285h83v83h-83ZM777 477l47 47-47 47-47-47ZM713 685l44 32-16 51h-55l-16-51ZM311 685l45 81h-90Z" />
      <circle cx="246" cy="525" r="47" />
    </g>
    <path
      d="M512 285v82M360 366l52 52M662 372l-48 46M312 525h100M612 525h102M346 700l66-67M674 694l-61-61"
      stroke="currentColor"
      strokeWidth="13"
      strokeLinecap="round"
    />
  </svg>
);

export default BrandMark;
