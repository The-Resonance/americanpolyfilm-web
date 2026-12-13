import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { contact, nav, pages, primaryCta, type PageKey } from "@/lib/site";
import { ApiLockup } from "./logo";
import { ActionLink } from "./action-link";

const magnets: { k: PageKey; line: string }[] = [
  { k: "filmFinder", line: "Find your film" },
  { k: "checklist", line: "The TPU film spec checklist" },
  { k: "supplierPacket", line: "Supplier packet for quality" },
  { k: "pilotRun", line: "Pilot run planner" },
];

const head = "font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-white/50";
const link = "text-[0.9375rem] leading-[2] text-white/80 transition-colors hover:text-white";

/**
 * Footer, quiet and in the brand's terms: navy, no boxes and no grid of
 * rules. The closing line with the one ask on the left, three small columns on
 * the right, then a single hairline above the lockup and the legal lines.
 */
export function SiteFooter() {
  return (
    <footer className="on-ink bg-ink text-ink-foreground">
      <div className="shell pb-10 pt-20 md:pt-28">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="display max-w-[14ch] text-[clamp(2rem,1.4rem+2vw,3.25rem)] leading-[1.05] tracking-[-0.02em] text-white">The film shows up. The date holds.</p>
            <ActionLink href={primaryCta.href} tone="light" className="mt-10">
              {primaryCta.label}
            </ActionLink>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            <nav aria-label="Footer">
              <p className={head}>Site</p>
              <ul className="mt-5">
                {nav.map((g) => (
                  <li key={g.label}>
                    <Link href={g.href} className={link}>
                      {g.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className={head}>Free tools</p>
              <ul className="mt-5">
                {magnets.map((m) => (
                  <li key={m.k}>
                    <Link href={pages[m.k].href} className={link}>
                      {m.line}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className={head}>Contact</p>
              <address className="mt-5 not-italic">
                <a href={contact.phoneHref} className={`num block ${link}`}>
                  {contact.phone}
                </a>
                <a href={contact.emailHref} className={`block ${link}`}>
                  {contact.email}
                </a>
                <span className="mt-3 block text-[0.9375rem] leading-[1.6] text-white/55">
                  {contact.street}
                  <br />
                  {contact.city}
                </span>
              </address>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-8 border-t border-white/12 pt-8 md:mt-28 md:flex-row md:items-end md:justify-between">
          <ApiLockup className="w-[13rem] text-white md:w-[16rem]" />
          <div className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-white/50">
            <a href={contact.paymentPortal} className="transition-colors hover:text-white">
              Payment portal
            </a>
            <a href="#main" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              Back to top
              <ArrowUp aria-hidden className="size-3" strokeWidth={1.5} />
            </a>
            <span>© {new Date().getFullYear()} American Polyfilm, Inc.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
