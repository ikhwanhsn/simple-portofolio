import localFont from "next/font/local";

/** Archivo, SIL Open Font License, cut to the widths and weights in use. */
export const sans = localFont({
  src: "./archivo.woff2",
  weight: "400 600",
  declarations: [{ prop: "font-stretch", value: "100% 116%" }],
  variable: "--font-sans",
  adjustFontFallback: "Arial",
});
