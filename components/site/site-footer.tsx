import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { contact, nav, pages, primaryCta, type PageKey } from "@/lib/site";
import { ApiLockup, ApiMark } from "./logo";
import { ActionLink } from "./action-link";

const magnets: { k: PageKey; line: string }[] = [
  { k: "filmFinder", line: "Find your film" },
  { k: "checklist", line: "The TPU film spec checklist" },
  { k: "supplierPacket", line: "Supplier packet for quality" },
  { k: "pilotRun", line: "Pilot run planner" },
];

const cell = "border-white/12 p-6 md:p-8";
const head = "font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-white/50";
const link = "text-[0.875rem] leading-[1.9] text-white/85 transition-colors hover:text-white";

/**
 * Footer after Cofactr on footer.design (Grid): one framed grid of cells on
 * navy with small type. Top row: the site and contact columns, the free
 * tools, and an electric blue square with the APi mark. Bottom row: the
 * closing ask, the lockup at a normal size, and the legal lines.
 */
export function SiteFooter() {
  return (
    <footer className="on-ink bg-ink text-ink-foreground">
      <div className="shell py-10 md:py-14">
        <div className="grid border border-white/12 lg:grid-cols-12">
          {/* Site and contact */}
          <div className={`${cell} grid grid-cols-2 gap-8 border-b lg:col-span-5 lg:border-r`}>
            <nav aria-label="Footer">
              <p className={head}>Site</p>
              <ul className="mt-4">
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
              <p className={head}>Contact</p>
              <address className="mt-4 not-italic">
                <a href={contact.phoneHref} className={`num block ${link}`}>
                  {contact.phone}
                </a>
                <a href={contact.emailHref} className={`block break-all ${link}`}>
                  {contact.email}
                </a>
                <span className="mt-3 block text-[0.875rem] leading-[1.6] text-white/60">
                  {contact.street}
                  <br />
                  {contact.city}
                </span>
              </address>
            </div>
          </div>

          {/* Free tools */}
          <div className={`${cell} border-b lg:col-span-4 lg:border-r`}>
            <p className={head}>Free tools</p>
            <ul className="mt-4">
              {magnets.map((m) => (
                <li key={m.k}>
                  <Link href={pages[m.k].href} className={link}>
                    {m.line}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* The brand cell */}
          <div aria-hidden className="hidden aspect-square place-items-center border-b border-white/12 bg-brand text-white lg:col-span-3 lg:grid">
            <ApiMark className="w-[42%]" title="" />
          </div>

          {/* Closing ask */}
          <div className={`${cell} border-b lg:col-span-5 lg:border-b-0 lg:border-r`}>
            <p className={head}>Start your project</p>
            <p className="display mt-4 max-w-[16ch] text-[clamp(1.5rem,1.1rem+1.2vw,2.25rem)] leading-[1.1] text-white">The film shows up. The date holds.</p>
            <ActionLink href={primaryCta.href} tone="light" className="mt-8">
              {primaryCta.label}
            </ActionLink>
          </div>

          {/* Lockup */}
          <div className={`${cell} flex items-end border-b lg:col-span-4 lg:border-b-0 lg:border-r`}>
            <ApiLockup className="w-full max-w-[19rem] text-white" />
          </div>

          {/* Legal */}
          <div className={`${cell} flex flex-col justify-end gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-white/55 lg:col-span-3`}>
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
