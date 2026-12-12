import { markPaths } from "@/components/site/logo";
import { cn } from "@/lib/utils";

/**
 * The two slanted bars from the "ii" of the APi mark, cut straight from its
 * paths. The site's one recurring marker: it opens labels where a generic
 * rule or dot would otherwise sit.
 */
export function BrandBars({ className }: { className?: string }) {
  return (
    <svg viewBox="201.6 0 45.15 80" aria-hidden className={cn("inline-block h-[0.9em] w-auto shrink-0", className)} fill="currentColor">
      <path d={markPaths[4]} />
      <path d={markPaths[5]} />
    </svg>
  );
}
