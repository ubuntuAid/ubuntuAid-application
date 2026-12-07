import localFont from "next/font/local";

/**
 * Brand font, self-hosted: Latin subset, normal style only. Designed for
 * legibility (Braille Institute). Arabic uses system fonts, see globals.css.
 */
export const atkinson = localFont({
  src: "../../node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-atkinson",
});
