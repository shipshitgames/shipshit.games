import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Section title in the display font of the current theme. */
export function SectionHeading({
  as: Tag = "h2",
  className,
  children,
}: {
  as?: "h1" | "h2" | "h3";
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag
      className={cn(
        "font-display text-[clamp(28px,9.7vw,38px)] desk:text-[clamp(38px,4.6vw,66px)] uppercase leading-[1.06] text-balance",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
