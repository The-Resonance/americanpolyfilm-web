import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp } from "lucide-react";
import { contact, nav, pages, primaryCta, type PageKey } from "@/lib/site";
import { ApiMark } from "./logo";
import { ActionLink } from "./action-link";

const magnets: { k: PageKey; label: string; line: string }[] = [
  { k: "filmFinder", label: "Tool", line: "Find your film in five questions" },
  { k: "supplierPacket", label: "Download", line: "The supplier packet for quality" },
  { k: "checklist", label: "Checklist", line: "Ten things a TPU film spec needs" },
  { k: "pilotRun", label: "Calculator", line: "How much film a pilot run needs" },
];

/**
 * Footer, on the industrial grid pattern (footer.design, grid and dark): the
 * lead magnets first, then the ask, a hairline grid of every page, and the
 * film band with the APi mark set on the bottom edge.
 */
export function SiteFooter() {
  return (
    <footer className="on-ink bg-ink text-ink-foreground">
      {/* Lead magnets: one row, always in reach */}
      <div className="border-b border-ink-line">
        <ul className="shell grid sm:grid-cols-2 lg:grid-cols-4">
          {magnets.map((m) => (
            <li key={m.k} className="border-ink-line max-sm:border-b sm:max-lg:[&:nth-child(-n+2)]:border-b lg:border-l lg:first:border-l-0">
              <Link href={pages[m.k].href} className="group flex h-full flex-col justify-between gap-8 py-8 transition-colors hover:bg-white/[0.03] lg:px-8 lg:first:pl-0">
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-film">{m.label}</span>
                <span className="flex items-end justify-between gap-6">
                  <span className="max-w-[22ch] text-[1.1875rem] leading-[1.25] tracking-[-0.015em] text-white">{m.line}</span>
                  <ArrowRight aria-hidden className="size-5 shrink-0 text-ink-foreground/60 transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-white" strokeWidth={1.25} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* The ask */}
      <div className="shell grid gap-10 py-20 md:grid-cols-12 md:items-end md:py-28">
        <p className="display text-[length:clamp(2.25rem,1.3rem+3.4vw,4.5rem)] leading-[1] md:col-span-8">
          The film shows up.
          <br />
          <span className="text-film">The date holds.</span>
        </p>
        <div className="flex flex-col gap-6 md:col-span-4 md:items-end">
          <ActionLink href={primaryCta.href} tone="light" size="lg">
            {primaryCta.label}
          </ActionLink>
          <a href={contact.phoneHref} className="num font-mono text-[0.8125rem] uppercase tracking-[0.04em] text-ink-foreground/75 transition-colors hover:text-white">
            Or call {contact.phone}
          </a>
        </div>
      </div>

      {/* Hairline grid: address and every page */}
      <div className="shell">
        <div className="grid grid-cols-2 border-t border-ink-line lg:grid-cols-7">
          <address className="col-span-2 border-b border-ink-line py-8 not-italic lg:col-span-1 lg:py-10 lg:border-b-0 lg:border-r lg:pr-8">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted">Branford, CT</p>
            <p className="mt-5 text-[0.9375rem] leading-[1.6]">
              {contact.company}
              <br />
              {contact.street}
              <br />
              {contact.city}
            </p>
            <p className="num mt-5 flex flex-col gap-1.5 text-[0.9375rem]">
              <a href={contact.emailHref} className="self-start text-ink-foreground transition-colors hover:text-film">
                {contact.email}
              </a>
              <span className="text-ink-muted">Fax {contact.fax}</span>
            </p>
          </address>
          {nav.map((group, i) => (
            <div
              key={group.label}
              className={`border-b border-ink-line py-8 lg:border-b-0 lg:border-r lg:px-6 lg:py-10 lg:last:border-r-0 ${i % 2 === 0 ? "border-r pr-4 lg:pr-6" : "pl-4 lg:pl-6"}`}
            >
              <Link href={group.href} className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted transition-colors hover:text-white">
                {group.label}
              </Link>
              <ul className="mt-5 flex flex-col gap-2.5 text-[0.875rem] leading-snug">
                {group.items.map((k) => (
                  <li key={k}>
                    <Link href={pages[k].href} className="text-ink-foreground/80 transition-colors hover:text-white">
                      {pages[k].title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Film band and the mark on the bottom edge */}
      <div className="relative mt-4 overflow-hidden">
        <div aria-hidden className="relative h-40 md:h-56">
          <Image src="/media/film-light.webp" alt="" fill sizes="100vw" className="object-cover object-[50%_62%] opacity-80" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--ink)_0%,rgba(2,14,29,0.2)_45%,var(--ink)_100%)]" />
        </div>
        <div className="shell relative -mt-16 md:-mt-24">
          <div className="flex flex-col justify-between gap-3 border-t border-ink-line py-5 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink-muted sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} American Polyfilm, Inc. ISO 9001:2015</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a href={contact.paymentPortal} className="transition-colors hover:text-white">
                Payment portal
              </a>
              <Link href={pages.contact.href} className="transition-colors hover:text-white">
                Contact
              </Link>
              <a href="#main" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
                Back to top
                <ArrowUp aria-hidden className="size-3" strokeWidth={1.5} />
              </a>
            </div>
          </div>
          <ApiMark className="w-full translate-y-[18%] text-white" title="APi, American Polyfilm" />
        </div>
      </div>
    </footer>
  );
}
