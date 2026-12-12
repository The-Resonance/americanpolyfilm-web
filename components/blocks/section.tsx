import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";

/** Section wrapper with a consistent rhythm. Tone picks the surface. */
export function Section({
  children,
  tone = "paper",
  className,
  id,
  tight,
  bg,
}: {
  children: React.ReactNode;
  tone?: "paper" | "card" | "ink" | "blue";
  className?: string;
  id?: string;
  tight?: boolean;
  /** Background the page fades to while this section is in view (home scroll effect) */
  bg?: string;
}) {
  return (
    <section
      id={id}
      data-bg={bg}
      className={cn(
        tight ? "py-16 md:py-24" : "py-24 md:py-36",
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
      <h2 className={cn("display", size === "lg" ? "text-[length:var(--step-5)]" : "text-[length:var(--step-4)]")}>{title}</h2>
      {intro ? <div className={cn("mt-5 text-[1.0625rem] leading-[1.6]", muted)}>{intro}</div> : null}
    </Reveal>
  );
}
