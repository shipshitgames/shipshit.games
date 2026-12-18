import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline gap-2">
      <span className="w-16 shrink-0 font-display text-[11px] font-bold uppercase tracking-[0.3em] text-ash">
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
        "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-display text-xs font-bold uppercase tracking-widest transition-colors",
        active
          ? "border-blood bg-blood text-bone"
          : "border-gunmetal bg-coal text-ash hover:border-hellfire hover:text-bone"
      )}
    >
      {label}
      <span className={cn("font-mono text-[10px]", active ? "text-bone/80" : "text-ash/70")}>
        {count}
      </span>
    </button>
  );
}
