import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp } from "lucide-react";
import { contact, nav, pages, primaryCta, type PageKey } from "@/lib/site";
import { ApiMark } from "./logo";
import { ActionLink } from "./action-link";
import { BrandBars } from "@/components/elements/brand-bars";

const magnets: { k: PageKey; label: string; line: string }[] = [
  { k: "filmFinder", label: "Tool", line: "Find your film" },
  { k: "checklist", label: "Checklist", line: "The TPU film spec checklist" },
  { k: "supplierPacket", label: "Download", line: "Supplier packet for quality" },
  { k: "pilotRun", label: "Calculator", line: "Pilot run planner" },
];

/**
 * Footer as the last frame of the page (after TerraFirma and Digital Metal on
 * footer.design): the film fills it, one statement up top, the tools in a
 * quiet row, the APi mark set large over the film, and only top level links.
 */
export function SiteFooter() {
  return (
    <footer className="on-ink relative isolate overflow-hidden bg-ink text-ink-foreground">
      <Image src="/media/film-navy.webp" alt="" aria-hidden fill sizes="100vw" className="-z-10 object-cover object-[30%_50%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--ink)_0%,rgba(2,14,29,0.2)_38%,rgba(2,14,29,0.05)_62%,var(--ink)_100%)]" />

      {/* Statement */}
      <div className="shell flex flex-col gap-10 pt-28 md:flex-row md:items-end md:justify-between md:pt-40">
        <div>
          <p className="label flex items-center gap-2.5 text-film"><BrandBars />Start your project</p>
          <p className="display mt-6 text-[length:var(--fs-h1)] leading-[0.98] text-white">
            The film shows up.
            <br />
            The date holds.
          </p>
        </div>
        <div className="flex flex-col gap-5 md:items-end">
          <ActionLink href={primaryCta.href} tone="light" size="lg">
            {primaryCta.label}
          </ActionLink>
          <a href={contact.phoneHref} className="num font-mono text-[0.75rem] uppercase tracking-[0.06em] text-white/70 transition-colors hover:text-white">
            Or call {contact.phone}
          </a>
        </div>
      </div>

      {/* Tools */}
      <div className="shell mt-24 md:mt-36">
        <ul className="grid grid-cols-2 border-t border-white/15 lg:grid-cols-4">
          {magnets.map((m, i) => (
            <li key={m.k} className={`border-white/15 ${i % 2 === 0 ? "border-r" : ""} max-lg:[&:nth-child(-n+2)]:border-b ${i < 3 ? "lg:border-r" : "lg:border-r-0"}`}>
              <Link href={pages[m.k].href} className={`group flex h-full flex-col gap-3 py-6 ${i % 2 === 0 ? "pr-4" : "pl-4"} ${i === 0 ? "lg:pl-0 lg:pr-6" : "lg:px-6"}`}>
                <span className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-film">{m.label}</span>
                <span className="flex items-start justify-between gap-3 text-[0.875rem] leading-snug text-white">
                  {m.line}
                  <ArrowRight aria-hidden className="mt-0.5 size-4 shrink-0 text-white/50 transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-white" strokeWidth={1.25} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* The mark, large, over the film */}
      <div className="shell pt-20 md:pt-28">
        <ApiMark className="w-full text-white" title="APi, American Polyfilm" />
      </div>

      {/* Links and legal */}
      <div className="shell">
        <div className="mt-10 grid gap-8 border-t border-white/15 py-8 font-mono text-[0.75rem] uppercase tracking-[0.06em] md:mt-14 lg:grid-cols-12 lg:items-start">
          <address className="not-italic leading-[1.8] text-white/60 lg:col-span-4">
            {contact.street}, {contact.city}
            <br />
            <a href={contact.emailHref} className="normal-case tracking-normal text-white/80 transition-colors hover:text-white">
              {contact.email}
            </a>
          </address>
          <nav aria-label="Footer" className="lg:col-span-5">
            <ul className="grid grid-cols-3 gap-x-6 gap-y-3 font-sans text-[0.875rem] normal-case tracking-normal text-white/85">
              {nav.map((g) => (
                <li key={g.label}>
                  <Link href={g.href} className="transition-colors hover:text-white">
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-3 text-white/60 lg:col-span-3 lg:items-end lg:text-right">
            <a href={contact.paymentPortal} className="transition-colors hover:text-white">
              Payment portal
            </a>
            <a href="#main" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              Back to top
              <ArrowUp aria-hidden className="size-3" strokeWidth={1.5} />
            </a>
            <p>© {new Date().getFullYear()} American Polyfilm, Inc.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
