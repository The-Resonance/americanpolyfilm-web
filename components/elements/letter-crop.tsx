import { markPaths } from "@/components/site/logo";
import { cn } from "@/lib/utils";

/**
 * Element 02, the letter crop. The A from the mark at architectural scale,
 * cropped by its frame so only the diagonal and the apex are left. The frame
 * carries the 64 px cut (R1). Decorative only.
 */
export function LetterCrop({ tone = "blue", className }: { tone?: "blue" | "ink" | "paper"; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "group/crop cut-64 relative overflow-hidden",
        tone === "blue" && "bg-brand text-brand-foreground",
        tone === "ink" && "bg-ink text-brand",
        tone === "paper" && "bg-card text-brand",
        className,
      )}
    >
      <svg
        viewBox="36 0 80 80"
        preserveAspectRatio="xMidYMid slice"
        className="crop-a absolute inset-[-6%] h-[112%] w-[112%] transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
      >
        <path d={markPaths[0]} fill="currentColor" />
        <path d={markPaths[1]} fill="currentColor" />
      </svg>
    </div>
  );
}
