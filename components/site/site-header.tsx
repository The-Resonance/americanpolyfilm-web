import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { contact, primaryCta } from "@/lib/site";
import { ApiLockup } from "./logo";
import { ActionLink } from "./action-link";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";

/**
 * Header: a thin ink strip with the phone (asked for in John's review)
 * and and the payment portal, then a solid white bar with the lockup,
 * the menu and Start your project. Solid, so the phone always reads.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="on-ink keep-color hidden bg-ink text-white md:block">
        <div className="shell flex h-9 items-center justify-end font-mono text-[0.6875rem] uppercase tracking-[0.06em]">
          <div className="flex h-full items-center gap-6">
            <a href={contact.phoneHref} className="num inline-flex items-center gap-2 text-white transition-colors hover:text-white/70">
              <Phone aria-hidden className="size-3" strokeWidth={1.75} />
              {contact.phone}
            </a>
            {/* Lizzie and John, Dec 23: the portal stands out in color so it doesn't blend into the bar. */}
            <a href={contact.paymentPortal} target="_blank" rel="noreferrer" className="portal-link inline-flex h-9 items-center gap-1 bg-brand px-3 text-white transition-colors hover:bg-brand/85">
              Payment portal
              <ArrowUpRight aria-hidden className="size-3" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
      <div className="relative border-b border-border bg-white">
        <div className="shell flex h-16 items-center justify-between gap-3 md:h-[72px]">
          <Link href="/" className="flex h-12 shrink-0 items-center text-ink" aria-label="American Polyfilm, home">
            <ApiLockup className="w-[118px] md:w-[138px]" />
          </Link>
          <DesktopNav />
          <div className="flex items-center gap-2">
            <ActionLink href={primaryCta.href} tone="primary" size="md" className="hidden sm:inline-flex lg:max-xl:hidden">
              {primaryCta.label}
            </ActionLink>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
