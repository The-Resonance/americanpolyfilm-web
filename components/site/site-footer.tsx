import Image from "next/image";
import Link from "next/link";
import { contact, nav, pages, primaryCta, type PageKey } from "@/lib/site";
import { ApiLockup } from "./logo";

const magnets: { k: PageKey; line: string }[] = [
  { k: "filmFinder", line: "Find your film" },
  { k: "checklist", line: "The TPU film spec checklist" },
  { k: "supplierPacket", line: "Supplier packet for quality" },
  { k: "pilotRun", line: "Pilot run planner" },
];

const mono = "font-mono text-[0.6875rem] uppercase tracking-[0.06em]";
const item = `${mono} block w-fit py-1 leading-[1.5] text-white/75 transition-colors hover:text-white`;

/**
 * Footer as a framed panel: a thin inset frame on navy, the closing line in
 * large Telegraf with one mono button and the email as the alternative, the
 * blown film bubble drawn in dots on the right, then a ruled bottom with mono
 * lists and a bordered contact box carrying the legal line.
 */
export function SiteFooter() {
  return (
    <footer className="on-ink bg-ink p-3 text-white md:p-5">
      <div className="relative overflow-hidden border border-white/12 px-5 pb-5 pt-14 md:px-10 md:pb-8 md:pt-20">
        <div className="relative grid gap-10 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-7">
            <p className="display max-w-[16ch] text-balance text-[clamp(2.5rem,1.4rem+4vw,5.5rem)] leading-[0.98] tracking-[-0.03em]">
              The film shows up. The date holds.
            </p>
            <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8 md:mt-14">
              <Link href={primaryCta.href} className={`${mono} inline-flex h-14 w-fit items-center gap-3 bg-brand px-6 text-white transition-colors hover:bg-white hover:text-ink`}>
                <span aria-hidden className="size-2 bg-current" />
                {primaryCta.label}
              </Link>
              <p className={`${mono} flex items-center gap-4`}>
                <span className="text-white/40">[or]</span>
                <a href={contact.emailHref} className="text-white transition-colors hover:text-[#63C4F4]">
                  {contact.email}
                </a>
              </p>
            </div>
          </div>
          <div aria-hidden className="relative mx-auto h-72 w-56 md:h-96 md:w-72 lg:absolute lg:-top-10 lg:right-4 lg:mx-0 lg:h-[25rem] lg:w-[19rem]">
            <Image src="/media/bubble-dots.webp" alt="" fill sizes="22rem" className="object-contain object-bottom" />
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-white/12 pt-8 md:mt-24 lg:grid-cols-12 lg:gap-8">
          <nav aria-label="Footer" className="lg:col-span-3">
            <p className={`${mono} text-white/40`}>[Site]</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 lg:block">
              {nav.map((g) => (
                <li key={g.label}>
                  <Link href={g.href} className={item}>
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <p className={`${mono} text-white/40`}>[Free tools]</p>
            <ul className="mt-4">
              {magnets.map((m) => (
                <li key={m.k}>
                  <Link href={pages[m.k].href} className={item}>
                    {m.line}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col border border-white/12 p-5 lg:col-span-6">
            <p className={`${mono} text-white/40`}>Contact</p>
            <address className="mt-5 grid gap-3 not-italic sm:grid-cols-2">
              <a href={contact.phoneHref} className={`${mono} num flex items-center gap-2.5 text-white/85 transition-colors hover:text-white`}>
                <span aria-hidden className="size-1.5 shrink-0 bg-brand" />
                {contact.phone}
              </a>
              <a href={contact.emailHref} className={`${mono} flex items-center gap-2.5 text-white/85 transition-colors hover:text-white`}>
                <span aria-hidden className="size-1.5 shrink-0 bg-brand" />
                <span className="truncate">{contact.email}</span>
              </a>
              <span className={`${mono} flex gap-2.5 text-white/60 sm:col-span-2`}>
                <span aria-hidden className="mt-[0.45em] size-1.5 shrink-0 bg-brand" />
                <span>
                  {contact.street}, {contact.city}
                </span>
              </span>
              <a href={contact.paymentPortal} className={`${mono} flex items-center gap-2.5 text-white/85 transition-colors hover:text-white`}>
                <span aria-hidden className="size-1.5 shrink-0 bg-brand" />
                Payment portal
              </a>
            </address>
            <div className="mt-8 flex flex-col gap-4 border-t border-white/12 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <span className={`${mono} text-white/40`}>© {new Date().getFullYear()} American Polyfilm, Inc.</span>
              <ApiLockup className="w-32 text-white/70" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
