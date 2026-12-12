import { cn } from "@/lib/utils";

/**
 * A dimension line from an engineering drawing: end ticks, arrowheads and
 * the measure set in the middle. Horizontal by default, vertical when asked.
 * Decorative: the measure it shows is always stated in the text as well.
 */
export function DimensionLine({ label, vertical = false, className }: { label: string; vertical?: boolean; className?: string }) {
  if (vertical) {
    return (
      <div aria-hidden className={cn("flex h-full flex-col items-center", className)}>
        <span className="h-px w-3 bg-current" />
        <span className="relative w-px flex-1 bg-current/60">
          <span className="absolute -left-[3px] top-0 border-x-[3.5px] border-b-[6px] border-x-transparent border-b-current" />
        </span>
        <span className="num my-2 font-mono text-[0.75rem] uppercase tracking-[0.06em] [writing-mode:vertical-rl]">{label}</span>
        <span className="relative w-px flex-1 bg-current/60">
          <span className="absolute -left-[3px] bottom-0 border-x-[3.5px] border-t-[6px] border-x-transparent border-t-current" />
        </span>
        <span className="h-px w-3 bg-current" />
      </div>
    );
  }
  return (
    <div aria-hidden className={cn("flex items-center", className)}>
      <span className="h-3 w-px bg-current" />
      <span className="relative h-px flex-1 bg-current/60">
        <span className="absolute -top-[3px] left-0 border-y-[3.5px] border-r-[6px] border-y-transparent border-r-current" />
      </span>
      <span className="num mx-3 whitespace-nowrap font-mono text-[0.75rem] uppercase tracking-[0.06em]">{label}</span>
      <span className="relative h-px flex-1 bg-current/60">
        <span className="absolute -top-[3px] right-0 border-y-[3.5px] border-l-[6px] border-y-transparent border-l-current" />
      </span>
      <span className="h-3 w-px bg-current" />
    </div>
  );
}
