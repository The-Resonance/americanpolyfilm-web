"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu as MenuIcon, X } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { contact, industryImages, nav, pages, primaryCta } from "@/lib/site";
import { ApiLockup } from "./logo";
import { ActionLink } from "./action-link";

/**
 * Below laptop width the whole menu moves behind one outlined Menu button and
 * opens full screen as a white sheet that matches the header and the desktop
 * dropdown: lockup and Close on top, sections in Plex Mono that open in
 * place, each page with its question underneath, then the one blue ask.
 */
export function MobileNav() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean) => setOpenOn(v ? pathname : null);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="grid size-12 place-items-center bg-white text-ink shadow-[inset_0_0_0_1px_var(--border)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--ink)] lg:hidden"
          aria-label="Open menu"
        >
          <MenuIcon aria-hidden className="size-5" strokeWidth={1.5} />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full gap-0 overflow-y-auto border-l-0 bg-white p-0 text-ink sm:max-w-none [&>button]:hidden">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div className="sticky top-0 z-10 flex h-16 items-center justify-between bg-white px-3 md:h-[72px] md:px-5">
          <Link href="/" onClick={() => setOpen(false)} className="flex h-12 items-center bg-ink px-4 text-white md:px-5" aria-label="American Polyfilm home">
            <ApiLockup className="w-[118px] md:w-[138px]" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid size-12 place-items-center bg-ink text-white"
          >
            <X aria-hidden className="size-5" strokeWidth={1.5} />
          </button>
        </div>
        <ul className="shell pt-2">
          {nav.map((group) => (
            <li key={group.label} className="border-b border-border">
              <details className="group">
                <summary className="flex h-16 cursor-pointer list-none items-center justify-between font-mono text-[0.8125rem] uppercase tracking-[0.06em] [&::-webkit-details-marker]:hidden">
                  {group.label}
                  <ChevronDown aria-hidden className="size-4 text-muted-foreground transition-transform duration-200 group-open:rotate-180" strokeWidth={1.5} />
                </summary>
                <ul className="flex flex-col gap-1 pb-6">
                  {group.items.map((k) => {
                    const img = group.label === "Industries" ? industryImages[k as keyof typeof industryImages] : null;
                    return (
                      <li key={k}>
                        <Link
                          href={pages[k].href}
                          aria-current={pathname === pages[k].href ? "page" : undefined}
                          className="group/l flex items-start gap-4 py-2.5"
                        >
                          {img ? (
                            <span className="relative block size-12 shrink-0 overflow-hidden bg-ice">
                              <Image src={img.src} alt="" fill sizes="48px" className="photo-grade object-cover" />
                            </span>
                          ) : null}
                          <span className="flex flex-col gap-0.5">
                            <span className="text-[1.0625rem] group-aria-[current=page]/l:text-primary">{pages[k].title}</span>
                            <span className="text-[0.875rem] leading-snug text-muted-foreground">{pages[k].question}</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                  <li>
                    <Link href={group.href} className="mt-2 inline-block font-mono text-[0.75rem] uppercase tracking-[0.06em] text-primary">
                      All {group.label.toLowerCase()}
                    </Link>
                  </li>
                </ul>
              </details>
            </li>
          ))}
        </ul>
        <div className="shell flex flex-col gap-6 py-10">
          <ActionLink href={primaryCta.href} tone="primary" size="lg" className="self-stretch sm:self-start">
            {primaryCta.label}
          </ActionLink>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[0.9375rem]">
            <a href={contact.phoneHref} className="num text-ink">
              {contact.phone}
            </a>
            <a href={contact.paymentPortal} className="text-muted-foreground">
              Payment portal
            </a>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
