import Image from "next/image";
import Link from "next/link";
import { Instagram, Linkedin, Youtube } from "lucide-react";
import { contact, nav, pages, socials, type PageKey } from "@/lib/site";
import { ApiLockup } from "./logo";

const magnets: { k: PageKey; line: string }[] = [
  { k: "filmFinder", line: "Find your film" },
  { k: "checklist", line: "The TPU film spec checklist" },
  { k: "supplierPacket", line: "Supplier packet for quality" },
  { k: "pilotRun", line: "Pilot run planner" },
];

const socialIcon = { LinkedIn: Linkedin, YouTube: Youtube, Instagram } as const;

const mono = "font-mono text-[0.6875rem] uppercase tracking-[0.06em]";
const item = `${mono} block w-fit py-1 leading-[1.5] text-white/75 transition-colors hover:text-white`;

/**
 * Footer as a framed panel: a thin inset frame on navy, the APi lockup large,
 * the blown film bubble drawn in dots on the right (the ask lives in the blue
 * band above), then a ruled bottom with mono
 * lists and a bordered contact box carrying the legal line.
 */
export function SiteFooter() {
  return (
    <footer className="on-ink bg-ink px-3 pb-3 pt-3 text-white md:px-5 md:pb-5 md:pt-5">
      <div className="relative overflow-hidden border border-white/12 px-5 pb-5 pt-14 md:px-10 md:pb-8 md:pt-20">
        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="relative z-10 lg:col-span-7">
            <ApiLockup className="w-[16rem] text-white md:w-[26rem] lg:w-[32rem]" />
          </div>
          <div aria-hidden className="relative mx-auto h-64 w-48 md:h-80 md:w-60 lg:col-span-5 lg:mx-0 lg:-mt-6 lg:h-[20rem] lg:w-[15rem] lg:justify-self-end">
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
            <ul className="mt-8 flex gap-2 border-t border-white/12 pt-5">
              {socials.map((x) => {
                const Icon = socialIcon[x.label];
                return (
                  <li key={x.label}>
                    <a href={x.href} aria-label={x.label} className="grid size-10 place-items-center bg-white/75 text-ink transition-colors hover:bg-brand hover:text-white">
                      <Icon aria-hidden className="size-[1.125rem]" strokeWidth={1.75} />
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <span className={`${mono} text-white/40`}>© {new Date().getFullYear()} American Polyfilm, Inc.</span>
              <a href="#main" className={`${mono} text-white/40 transition-colors hover:text-white`}>
                Back to top
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
