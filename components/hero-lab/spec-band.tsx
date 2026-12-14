import { specs } from "./data";
import { cn } from "@/lib/utils";

/* The four numbers a buyer checks first, mono labels over large figures. */
export function SpecBand({ className, tone = "brand" }: { className?: string; tone?: "brand" | "plain" }) {
  return (
    <dl className={cn("grid grid-cols-2 gap-y-6 md:grid-cols-4", tone === "brand" ? "text-white" : "text-ink", className)}>
      {specs.map((s, i) => (
        <div key={s.k} className={cn(i % 2 && "border-l pl-5", i > 0 && "md:border-l md:pl-6", tone === "brand" ? "border-white/25" : "border-border")}>
          <dt className={cn("font-mono text-[0.6875rem] uppercase tracking-[0.08em]", tone === "brand" ? "text-white/75" : "text-muted-foreground")}>{s.k}</dt>
          <dd className="num mt-2 text-[clamp(1.375rem,1rem+1.2vw,2rem)] leading-none tracking-[-0.02em]">{s.v}</dd>
        </div>
      ))}
    </dl>
  );
}
