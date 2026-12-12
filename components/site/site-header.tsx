import Link from "next/link";
import { Phone } from "lucide-react";
import { contact, primaryCta } from "@/lib/site";
import { ApiLockup } from "./logo";
import { ActionLink } from "./action-link";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-ink-foreground"
      >
        Skip to content
      </a>
      <div className="on-ink hidden bg-ink text-ink-muted md:block">
        <div className="shell flex h-9 items-center justify-between text-[0.8125rem]">
          <p>TPU film, extruded to order in Branford, Connecticut</p>
          <div className="flex items-center gap-6">
            <a href={contact.phoneHref} className="num inline-flex items-center gap-2 text-ink-foreground transition-colors hover:text-brand">
              <Phone aria-hidden className="size-3.5" strokeWidth={1.75} />
              {contact.phone}
            </a>
            <a href={contact.paymentPortal} className="transition-colors hover:text-ink-foreground">
              Payment portal
            </a>
          </div>
        </div>
      </div>
      <div className="border-b border-border bg-background/92 backdrop-blur-md supports-[backdrop-filter]:bg-background/80">
        <div className="shell flex h-[72px] items-center justify-between gap-6">
          <Link href="/" className="shrink-0 text-ink" aria-label="American Polyfilm, home">
            <ApiLockup className="w-[150px] sm:w-[172px]" />
          </Link>
          <DesktopNav />
          <div className="flex items-center gap-3">
            <ActionLink href={primaryCta.href} className="hidden sm:inline-flex">
              {primaryCta.label}
            </ActionLink>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
