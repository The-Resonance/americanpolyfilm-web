import { pages, primaryCta } from "@/lib/site";
import { ActionLink, TextLink } from "@/components/site/action-link";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70dvh] flex-col justify-center py-24">
      <p className="label text-muted-foreground">404</p>
      <h1 className="display mt-6 max-w-[16ch] text-[length:var(--step-6)]">That page isn&apos;t on the line.</h1>
      <p className="measure mt-6 text-[length:var(--step-1)] text-muted-foreground">It may have moved. Start from the home page, or send what you were looking for and a person will reply.</p>
      <div className="mt-10 flex flex-wrap items-center gap-8">
        <ActionLink href={primaryCta.href} size="lg">
          {primaryCta.label}
        </ActionLink>
        <TextLink href={pages.home.href}>Back to home</TextLink>
      </div>
    </section>
  );
}
