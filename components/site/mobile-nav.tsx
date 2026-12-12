"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { contact, nav, pages, primaryCta } from "@/lib/site";
import { ActionLink } from "./action-link";

/**
 * Below laptop width the whole menu moves behind one outlined MENU button and
 * opens full screen on navy, with the film render behind the links.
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
          className="inline-flex h-10 items-center px-4 text-[0.875rem] text-ink shadow-[inset_0_0_0_1px_var(--input)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--ink)] group-data-[over=true]/h:text-white group-data-[over=true]/h:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6)] lg:hidden"
          aria-label="Open menu"
        >
          Menu
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="on-ink w-full gap-0 overflow-y-auto border-l-0 bg-ink p-0 text-ink-foreground sm:max-w-none [&>button]:hidden">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] opacity-60">
          <Image src="/media/film-navy.webp" alt="" fill sizes="100vw" className="object-cover object-[30%_50%]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--ink),transparent_60%)]" />
        </div>
        <div className="shell relative flex h-16 items-center justify-between border-b border-ink-line md:h-[72px]">
          <span className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-ink-foreground/70">American Polyfilm</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex h-10 items-center px-4 font-mono text-[0.75rem] uppercase tracking-[0.06em] text-white shadow-[inset_0_0_0_1px_rgba(234,242,248,0.45)]"
          >
            Close
          </button>
        </div>
        <ul className="shell relative pt-4">
          {nav.map((group) => (
            <li key={group.label} className="border-b border-ink-line">
              <details className="group">
                <summary className="flex h-[72px] cursor-pointer list-none items-center justify-between text-[length:var(--step-3)] tracking-[-0.03em] text-white [&::-webkit-details-marker]:hidden">
                  {group.label}
                  <Plus aria-hidden className="size-5 text-film transition-transform duration-200 group-open:rotate-45" strokeWidth={1.25} />
                </summary>
                <ul className="flex flex-col pb-6">
                  {group.items.map((k) => (
                    <li key={k}>
                      <Link
                        href={pages[k].href}
                        aria-current={pathname === pages[k].href ? "page" : undefined}
                        className="block py-2.5 text-[1.0625rem] text-ink-foreground/75 transition-colors hover:text-white aria-[current=page]:text-film"
                      >
                        {pages[k].title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ul>
        <div className="shell relative flex flex-col gap-6 py-10">
          <ActionLink href={primaryCta.href} tone="light" size="lg" className="self-stretch sm:self-start">
            {primaryCta.label}
          </ActionLink>
          <div className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-[0.875rem] uppercase tracking-[0.04em]">
            <a href={contact.phoneHref} className="num text-white">
              {contact.phone}
            </a>
            <a href={contact.paymentPortal} className="text-ink-foreground/70">
              Payment portal
            </a>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
