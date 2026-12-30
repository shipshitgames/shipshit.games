/**
 * Every font on the site. Anton and Archivo are on every page. The other nine
 * belong to one game each, so they are not preloaded: the browser downloads one
 * only when a page shows text in it.
 */
import {
  Anton,
  Archivo,
  Baloo_2,
  Bangers,
  Black_Ops_One,
  Bowlby_One,
  Cinzel,
  Lilita_One,
  Michroma,
  Racing_Sans_One,
} from "next/font/google";
import localFont from "next/font/local";

const archivo = Archivo({ subsets: ["latin"], display: "swap", variable: "--font-archivo" });
const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-anton",
});

const bowlby = Bowlby_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-bowlby",
});
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: "900",
  display: "swap",
  preload: false,
  variable: "--font-cinzel",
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
// Not in next/font's Google list. Same file Google serves (SIL Open Font License).
const sairaStencil = localFont({
  src: "./_fonts/saira-stencil-one-latin.woff2",
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-saira-stencil",
});
const racing = Racing_Sans_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-racing",
});
const bangers = Bangers({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-bangers",
});
const michroma = Michroma({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-michroma",
});
const blackOps = Black_Ops_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-black-ops",
});

export const fontVariables = [
  archivo,
  anton,
  bowlby,
  cinzel,
  baloo,
  lilita,
  sairaStencil,
  racing,
  bangers,
  michroma,
  blackOps,
]
  .map((font) => font.variable)
  .join(" ");
