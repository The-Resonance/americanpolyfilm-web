"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu as MenuIcon, Phone, X } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { contact, industryImages, menuLine, nav, pages, primaryCta } from "@/lib/site";
import { ApiLockup } from "./logo";
import { ActionLink } from "./action-link";
import { Disclosure } from "./disclosure";
import { motion } from "motion/react";
import type { GlyphName } from "@/components/illustrations/iso-glyph";

/* A small drawing for each page that has no photo of its own. */
const menuGlyphs: Partial<Record<string, GlyphName>> = {
  films: "roll", matte: "matte", processing: "cut",
  compare: "versus", bigVsMto: "rolls", argotec: "versus",
  pricing: "tag", minimum: "rolls", leadTime: "clock", sizeFirst: "width", firstOrder: "box",
  filmFinder: "layers", supplierPacket: "document", checklist: "checklist", pilotRun: "tower", tpuVsOther: "versus", secondSource: "plant", glossary: "document", faq: "document",
  company: "plant", quality: "seal", customers: "box", contact: "pin",
};

/**
 * Below laptop width the whole menu moves behind one outlined Menu button and
 * opens full screen as a white sheet that matches the header and the desktop
 * dropdown: lockup and Close on top, sections in Plex Mono that open in
 * place, each page with its question underneath, then the one blue ask.
 */
export function MobileNav() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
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
        <div className="shell sticky top-0 z-10 flex h-16 items-center justify-between bg-white md:h-[72px]">
          <Link href="/" onClick={() => setOpen(false)} className="flex h-12 items-center text-ink" aria-label="American Polyfilm home">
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
              <Disclosure
                open={openGroup === group.label}
                onOpenChange={(o) => setOpenGroup(o ? group.label : null)}
                buttonClassName="flex h-16 w-full items-center justify-between text-left font-mono text-[0.8125rem] uppercase tracking-[0.06em] transition-opacity active:opacity-60"
                summary={(open) => (
                  <>
                    {group.label}
                    <ChevronDown aria-hidden className={`size-4 text-muted-foreground transition-transform duration-300 ease-out ${open ? "rotate-180" : ""}`} strokeWidth={1.5} />
                  </>
                )}
              >
                <ul className="flex flex-col gap-1 pb-6">
                  {group.items.map((k, idx) => {
                    const img = group.label === "Industries" ? industryImages[k as keyof typeof industryImages] : null;
                    return (
                      <motion.li key={k} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + idx * 0.035, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                        <Link
                          href={pages[k].href}
                          aria-current={pathname === pages[k].href ? "page" : undefined}
                          className={`group/l flex ${group.titlesOnly ? "items-center" : "items-start"} gap-4 py-2.5 transition-[opacity,transform] duration-150 active:scale-[0.985] active:opacity-70`}
                        >
                          {img ? (
                            <span className="relative block size-12 shrink-0 overflow-hidden bg-ice">
                              <Image src={img.src} alt="" fill sizes="48px" className="photo-grade object-cover" />
                            </span>
                          ) : menuGlyphs[k] ? (
                            <span data-wf-graphic="" aria-hidden className="block size-12 shrink-0 bg-muted" />
                          ) : null}
                          <span className="flex flex-col gap-0.5">
                            <span className="text-[1.0625rem] group-aria-[current=page]/l:text-primary">{pages[k].title}</span>
                            {group.titlesOnly ? null : <span className="text-[0.875rem] leading-snug text-muted-foreground">{menuLine[k] ?? pages[k].question}</span>}
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
                  <li>
                    <Link href={group.href} className="mt-2 inline-block font-mono text-[0.75rem] uppercase tracking-[0.06em] text-primary">
                      All {group.label.toLowerCase()}
                    </Link>
                  </li>
                </ul>
              </Disclosure>
            </li>
          ))}
        </ul>
        <div className="shell flex flex-col gap-2 py-10">
          <ActionLink href={primaryCta.href} tone="primary" size="lg" className="self-stretch sm:self-start">
            {primaryCta.label}
          </ActionLink>
          <div className="grid gap-2 sm:grid-cols-2">
            <a
              href={contact.phoneHref}
              aria-label={`Call ${contact.phone}`}
              className="flex h-14 items-center gap-2.5 border border-border px-3.5 transition-colors active:bg-ice"
            >
              <Phone data-keep-icon aria-hidden className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.5} />
              <span className="num whitespace-nowrap text-[0.875rem] text-ink">{contact.phone}</span>
            </a>
            <a
              href={contact.paymentPortal}
              className="flex h-14 items-center justify-between gap-2.5 border border-border px-3.5 transition-colors active:bg-ice"
            >
              <span className="whitespace-nowrap text-[0.875rem] text-ink">Payment portal</span>
              <ArrowUpRight data-keep-icon aria-hidden className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
