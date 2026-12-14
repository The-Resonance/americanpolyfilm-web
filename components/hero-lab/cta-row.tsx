import { ActionLink, TextLink } from "@/components/site/action-link";
import { pages, primaryCta } from "@/lib/site";
import { cn } from "@/lib/utils";

export function CtaRow({ className, light }: { className?: string; light?: boolean }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-7 gap-y-4", className)}>
      <ActionLink href={pages.spec.href} tone={light ? "light" : "primary"}>
        {primaryCta.label}
      </ActionLink>
      <TextLink href={pages.checklist.href} className={light ? "text-white" : undefined}>
        Download the spec checklist
      </TextLink>
    </div>
  );
}
