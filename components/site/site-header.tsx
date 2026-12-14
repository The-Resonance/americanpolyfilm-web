import Link from "next/link";
import { contact, primaryCta } from "@/lib/site";
import { ApiLockup } from "./logo";
import { ActionLink } from "./action-link";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";
import { HeaderShell } from "./header-shell";

/**
 * Floating header after Cofactr: no bar, just pieces over the page. The lockup
 * in its own navy box on the left, the menu in a white box, the blue ask, and
 * on phones a square white menu button. The header band lets clicks through.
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
      <div className="shell flex h-16 items-center justify-between gap-3 md:h-[72px]">
        <Link href="/" className="pointer-events-auto flex h-12 shrink-0 items-center text-ink transition-colors duration-300 group-data-[logo=light]/h:text-white" aria-label="American Polyfilm, home">
          <ApiLockup className="w-[118px] md:w-[138px]" />
        </Link>
        <DesktopNav />
        <div className="pointer-events-auto flex items-center gap-2 lg:max-xl:hidden">
          <a
            href={contact.phoneHref}
            className="num hidden text-[0.8125rem] text-muted-foreground transition-colors hover:text-ink group-data-[over=true]/h:text-white/75 2xl:inline"
          >
            {contact.phone}
          </a>
          <ActionLink href={primaryCta.href} tone="primary" size="md" className="hidden sm:inline-flex lg:hidden xl:inline-flex">
            {primaryCta.label}
          </ActionLink>
          <MobileNav />
        </div>
      </div>
    </HeaderShell>
  );
}
