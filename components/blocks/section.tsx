import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";
import { nb } from "@/lib/nb";

/** Section wrapper with a consistent rhythm. Tone picks the surface. */
export function Section({
  children,
  tone = "paper",
  className,
  id,
  tight,
}: {
  children: React.ReactNode;
  tone?: "paper" | "card" | "ink" | "blue";
  className?: string;
  id?: string;
  tight?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        tight ? "py-12 md:py-16" : "section-y",
        tone === "card" && "bg-card",
        tone === "ink" && "on-ink bg-ink text-ink-foreground",
        tone === "blue" && "on-brand bg-primary text-primary-foreground",
        className,
      )}
    >
      <div className="shell">{children}</div>
    </section>
  );
}

/** Left aligned heading with an optional intro set to the reading measure. */
export function SectionHeading({
  title,
  intro,
  className,
  muted = "text-muted-foreground",
  size = "md",
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
  muted?: string;
  size?: "md" | "lg";
}) {
  return (
    <Reveal className={cn("max-w-[44rem]", className)}>
      <h2 className={cn("display", size === "lg" ? "text-[length:var(--fs-h2)]" : "text-[length:var(--step-4)]")}>{nb(title)}</h2>
      {intro ? <div className={cn("mt-5 text-pretty text-[1.0625rem] leading-[1.6]", muted)}>{intro}</div> : null}
    </Reveal>
  );
}
