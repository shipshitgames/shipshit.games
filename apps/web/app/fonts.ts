/**
 * Every font on the site. Anton and Archivo are on every page. The others
 * belong to one game each, so they are not preloaded: the browser downloads one
 * only when a page shows text in it.
 */
import { Anton, Archivo, Baloo_2, Lilita_One, Passion_One } from "next/font/google";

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
const passion = Passion_One({
  subsets: ["latin"],
  weight: "700",
  display: "swap",
  preload: false,
  variable: "--font-passion",
});

export const fontVariables = [archivo, anton, baloo, lilita, passion]
  .map((font) => font.variable)
  .join(" ");
