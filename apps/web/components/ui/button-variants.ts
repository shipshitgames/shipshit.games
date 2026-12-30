import { cva } from "class-variance-authority";

/** Filled buttons take their colour, cut and corner radius from the page theme. */
const FILLED =
  "[clip-path:var(--button-cut)] rounded-(--button-radius) hover:brightness-110";

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 max-w-full text-center font-display uppercase leading-none desk:whitespace-nowrap transition-[background-color,color,filter] focus-visible:outline-3 focus-visible:-outline-offset-6 focus-visible:outline-current disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: `bg-primary text-primary-foreground ${FILLED}`,
        inverse: `bg-foreground text-background ${FILLED}`,
      },
      size: {
        sm: "h-10 whitespace-nowrap px-2.5 text-[11px] min-[380px]:px-3.5 min-[380px]:text-[13px] desk:px-5.5 desk:text-[15px]",
        lg: "min-h-11 px-4 py-2 text-[17px] desk:h-13 desk:px-7.5 desk:text-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "lg",
    },
  }
);
