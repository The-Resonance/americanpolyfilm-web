import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";
import { nb } from "@/lib/nb";

/**
 * A short aside for readers new to film: a plain explanation that sits beside
 * the answer, never in front of it. One style on every page (John's copy, Dec 18).
 */
export function Note({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <Reveal className={cn("grid gap-4 border border-border bg-card p-6 md:grid-cols-12 md:gap-8 md:p-8", className)}>
      <p className="text-[1.0625rem] font-medium leading-[1.4] md:col-span-4">{nb(title)}</p>
      <div className="space-y-4 text-[1.0625rem] leading-[1.7] text-muted-foreground md:col-span-8">{children}</div>
    </Reveal>
  );
}
