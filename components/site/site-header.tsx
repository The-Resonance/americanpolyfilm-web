import Link from "next/link";
import { contact, primaryCta } from "@/lib/site";
import { ApiLockup } from "./logo";
import { ActionLink } from "./action-link";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";

/**
 * One thin navy bar: the lockup, the menu in Plex Mono capitals, the phone and
 * a solid white ask. Benchmarked on the deep tech manufacturers (Hadrian),
 * set in the APi Final Design Study palette.
 */
export function SiteHeader() {
  return (
    <header className="on-ink sticky top-0 z-40 border-b border-ink-line bg-ink text-ink-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="shell flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <Link href="/" className="shrink-0 text-white" aria-label="American Polyfilm, home">
          <ApiLockup className="w-[138px] md:w-[156px]" />
        </Link>
        <DesktopNav />
        <div className="flex items-center gap-5">
          <a
            href={contact.phoneHref}
            className="num hidden font-mono text-[0.75rem] tracking-[0.04em] text-ink-foreground/75 transition-colors hover:text-white 2xl:inline"
          >
            {contact.phone}
          </a>
          <ActionLink href={primaryCta.href} tone="light" size="sm" className="hidden sm:inline-flex lg:hidden xl:inline-flex">
            {primaryCta.label}
          </ActionLink>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
