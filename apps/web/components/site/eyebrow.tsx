import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("text-[17px] font-bold text-[var(--page-accent)]", className)}>
      {children}
    </p>
  );
}
