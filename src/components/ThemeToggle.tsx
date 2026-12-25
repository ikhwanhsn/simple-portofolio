"use client";

import { toggleTheme } from "@/lib/theme";

/** A half-lit disc: the lit half faces the side of the screen you are on. */
export const ThemeToggle = () => (
  <button
    type="button"
    onClick={toggleTheme}
    aria-label="Switch between light and dark mode"
    className="grid size-11 shrink-0 place-items-center"
  >
    <svg
      viewBox="0 0 32 32"
      aria-hidden
      className="size-8 rotate-0 transition-transform duration-500 dark:rotate-180"
    >
      <circle
        cx="16"
        cy="16"
        r="13.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path d="M16 2.5a13.5 13.5 0 0 1 0 27Z" fill="currentColor" />
      <circle cx="10.5" cy="16" r="2" fill="currentColor" />
      <circle cx="21.5" cy="16" r="2" className="fill-background" />
    </svg>
  </button>
);

export const WalkAround = () => (
  <button
    type="button"
    onClick={toggleTheme}
    className="slit text-left font-bold"
  >
    <span className="dark:hidden">Walk behind the screen</span>
    <span className="hidden dark:inline">Walk back to the audience</span>
  </button>
);
