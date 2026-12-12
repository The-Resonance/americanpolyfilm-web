import Link from "next/link";
import { contact, primaryCta } from "@/lib/site";
import { ApiLockup } from "./logo";
import { ActionLink } from "./action-link";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";
import { HeaderShell } from "./header-shell";

/**
 * The header from the approved homepage in the Melt Strength concept: a white
 * bar, the lockup in electric blue, the menu in sentence case, the phone and
 * the payment portal small on the right, and one blue ask.
 */
export function SiteHeader() {
  return (
    <HeaderShell>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="shell flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <Link href="/" className="shrink-0 text-brand transition-colors group-data-[over=true]/h:text-white" aria-label="American Polyfilm, home">
          <ApiLockup className="w-[138px] md:w-[156px]" />
        </Link>
        <DesktopNav />
        <div className="flex items-center gap-5">
          <a
            href={contact.phoneHref}
            className="num hidden text-[0.8125rem] text-muted-foreground transition-colors hover:text-ink group-data-[over=true]/h:text-white/75 2xl:inline"
          >
            {contact.phone}
          </a>
          <ActionLink href={primaryCta.href} tone="primary" size="sm" className="hidden sm:inline-flex lg:hidden xl:inline-flex group-data-[over=true]/h:[--primary-foreground:#020e1d] group-data-[over=true]/h:[--primary:#ffffff]">
            {primaryCta.label}
          </ActionLink>
          <MobileNav />
        </div>
      </div>
    </HeaderShell>
  );
}
