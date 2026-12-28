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
  /** null leaves the button out: the same band, for a note that asks nothing yet */
  action?: string | null;
  secondary?: { label: string; href: string };
  tone?: "paper" | "blue";
}) {
  void tone;
  const blue = false;
  return (
    <section className={cn("section-y", blue ? "on-brand bg-primary text-primary-foreground" : "")}>
      <div className="shell">
        <Reveal className={cn("grid gap-8 pt-10 md:grid-cols-12 md:items-end md:pt-14", !blue && "cta-rule border-t border-border")}>
          <div className={action === null && !secondary ? "md:col-span-10" : "md:col-span-7"}>
            <h2 className="display text-[length:var(--step-4)]">{title}</h2>
            {body ? <p className={cn("measure mt-4 text-[1.0625rem] leading-[1.6]", blue ? "text-brand-foreground/90" : "text-muted-foreground")}>{body}</p> : null}
          </div>
          {action === null && !secondary ? null : (
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-5 md:justify-end">
              {action === null ? null : (
                <ActionLink href={primaryCta.href} tone={blue ? "ink" : "primary"} size="lg">
                  {action}
                </ActionLink>
              )}
              {secondary ? <TextLink href={secondary.href} className={blue ? "text-brand-foreground" : ""}>{secondary.label}</TextLink> : null}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
