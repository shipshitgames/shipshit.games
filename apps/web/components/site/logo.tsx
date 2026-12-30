import { cn } from "@/lib/utils";

/** The studio lettering. SHIT takes the accent of the current theme. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-block whitespace-nowrap font-(family-name:--font-anton) text-[22px] min-[380px]:text-[27px] uppercase italic leading-none",
        className,
      )}
    >
      Ship <span className="text-accent transition-colors duration-500">Shit</span> Games
    </span>
  );
}
