import localFont from "next/font/local";

/**
 * The V2 app's two typefaces, Latin subsets made from app-v2/src/main/res/font (both OFL, see
 * website/README.md). Manrope for everything; Doto (dot matrix) for the wordmark and numerals.
 */
export const manrope = localFont({
  src: "../fonts/manrope.woff",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

export const doto = localFont({
  src: "../fonts/doto.woff",
  variable: "--font-doto",
  weight: "800",
  display: "swap",
});
