import { primaryCta } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ActionLink, TextLink } from "@/components/site/action-link";
import { Reveal } from "@/components/site/reveal";

/**
 * A short closing ask inside a page. The button always goes to the spec form;
 * the label can name the specific ask ("Request medical samples"). It always
 * sits on the white page with a hairline above it, so pages keep one surface;
 * the tone prop is kept for old call sites and no longer changes the color.
 */
export function CtaBand({
  title,
  body,
  action = primaryCta.label,
  secondary,
  tone = "paper",
}: {
  title: React.ReactNode;
  body?: React.ReactNode;
  action?: string;
  secondary?: { label: string; href: string };
  tone?: "paper" | "blue";
}) {
  void tone;
  const blue = false;
  return (
    <section className={cn(blue ? "on-brand bg-primary text-primary-foreground" : "")}>
      <div className="shell">
        <Reveal className={cn("grid gap-8 py-16 md:grid-cols-12 md:items-end md:py-20", !blue && "border-t border-foreground")}>
          <div className="md:col-span-7">
            <h2 className="display text-[length:var(--step-4)]">{title}</h2>
            {body ? <p className={cn("measure mt-4 text-[1.0625rem] leading-[1.6]", blue ? "text-brand-foreground/90" : "text-muted-foreground")}>{body}</p> : null}
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-5 md:justify-end">
            <ActionLink href={primaryCta.href} tone={blue ? "ink" : "primary"} size="lg">
              {action}
            </ActionLink>
            {secondary ? <TextLink href={secondary.href} className={blue ? "text-brand-foreground" : ""}>{secondary.label}</TextLink> : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
