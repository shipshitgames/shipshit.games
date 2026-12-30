import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline gap-2">
      <span className="w-16 shrink-0 text-[11px] font-bold text-muted-foreground">
        {label}
      </span>
      {children}
    </div>
  );
}

export function FilterPill({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-bold transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-muted-foreground hover:border-accent hover:text-foreground"
      )}
    >
      {label}
      <span className={cn("font-mono text-[10px]", active ? "text-primary-foreground" : "text-muted-foreground")}>
        {count}
      </span>
    </button>
  );
}
