export type Theme = "light" | "dark";

const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
};

/** Flip the theme by walking around the screen where the browser can show it. */
export const toggleTheme = () => {
  const next: Theme = document.documentElement.classList.contains("dark")
    ? "light"
    : "dark";
  const run = () => {
    applyTheme(next);
    try {
      window.localStorage.setItem("theme", next);
    } catch {
      /* private mode: the choice lasts for this page */
    }
  };

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => unknown;
  };
  if (
    typeof doc.startViewTransition === "function" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    doc.startViewTransition(run);
    return;
  }
  run();
};
