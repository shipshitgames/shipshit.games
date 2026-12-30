import { cva } from "class-variance-authority";

/** Filled buttons take their colour, cut and corner radius from the page theme. */
const FILLED =
  "[clip-path:var(--button-cut)] rounded-(--button-radius) hover:brightness-110";

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-display uppercase leading-none transition-[background-color,color,filter] focus-visible:outline-3 focus-visible:-outline-offset-6 focus-visible:outline-current disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: `bg-primary text-primary-foreground ${FILLED}`,
        inverse: `bg-foreground text-background ${FILLED}`,
      },
      size: {
        sm: "h-10 px-3.5 text-[13px] desk:px-5.5 desk:text-[15px]",
        lg: "h-11 px-4 text-[17px] desk:h-13 desk:px-7.5 desk:text-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "lg",
    },
  }
);
