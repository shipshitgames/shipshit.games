/**
 * Every font on the site. Anton and Archivo are on every page. The other two
 * belong to one game each, so they are not preloaded: the browser downloads one
 * only when a page shows text in it.
 */
import { Anton, Archivo, Baloo_2, Lilita_One } from "next/font/google";

const archivo = Archivo({ subsets: ["latin"], display: "swap", variable: "--font-archivo" });
const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-anton",
});

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: "800",
  display: "swap",
  preload: false,
  variable: "--font-baloo",
});
const lilita = Lilita_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-lilita",
});

export const fontVariables = [archivo, anton, baloo, lilita]
  .map((font) => font.variable)
  .join(" ");
