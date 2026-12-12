import Image from "next/image";
import Link from "next/link";
import { contact, nav, pages, primaryCta } from "@/lib/site";
import { ApiMark } from "./logo";
import { ActionLink } from "./action-link";

export function SiteFooter() {
  return (
    <footer className="on-ink bg-ink text-ink-foreground">
      <div className="relative overflow-hidden">
      <Image src="/media/film-navy.webp" alt="" fill sizes="100vw" className="object-cover object-[30%_50%] opacity-90" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--ink)_0%,rgba(2,14,29,0.55)_55%,rgba(2,14,29,0.2)_100%)]" />
      <div className="shell relative">
      <div className="grid gap-12 py-24 md:grid-cols-12 md:py-36">
        <div className="md:col-span-7">
          <p className="display text-[length:var(--step-6)]">
            The film shows up.
            <br />
            <span className="text-film">The date holds.</span>
          </p>
        </div>
        <div className="flex flex-col justify-end gap-8 md:col-span-4 md:col-start-9">
          <p className="text-lg leading-relaxed text-ink-muted">
            Your program gets film in the run size it needs, on the day it planned for, from people who pick up the phone.
          </p>
          <ActionLink href={primaryCta.href} tone="light" size="lg" className="self-start">
            {primaryCta.label}
          </ActionLink>
        </div>
      </div>
      </div>
      </div>

      <div className="shell grid gap-10 border-t border-ink-line py-16 sm:grid-cols-2 lg:grid-cols-12">
        <address className="not-italic lg:col-span-4">
          <p className="label text-ink-muted">Branford, Connecticut</p>
          <p className="mt-5 leading-relaxed">
            {contact.company}
            <br />
            {contact.street}
            <br />
            {contact.city}
          </p>
          <p className="num mt-5 flex flex-col gap-1">
            <a href={contact.phoneHref} className="link-underline self-start">
              {contact.phone}
            </a>
            <a href={contact.emailHref} className="link-underline self-start">
              {contact.email}
            </a>
            <span className="text-ink-muted">Fax {contact.fax}</span>
          </p>
        </address>
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:col-span-2 md:grid-cols-3 lg:col-span-8">
        {nav.map((group) => (
          <div key={group.label}>
            <p className="label text-ink-muted">{group.label}</p>
            <ul className="mt-5 flex flex-col gap-2.5 text-[0.9375rem]">
              {group.items.map((k) => (
                <li key={k}>
                  <Link href={pages[k].href} className="text-ink-foreground/85 transition-colors hover:text-film">
                    {pages[k].title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        </div>
      </div>

      <div className="shell flex flex-col gap-10 pb-10">
        <ApiMark className="w-full max-w-none text-ink-line" title="APi" />
        <div className="flex flex-col justify-between gap-3 text-[0.8125rem] text-ink-muted sm:flex-row">
          <p>© {new Date().getFullYear()} American Polyfilm, Inc. ISO 9001:2015.</p>
          <div className="flex gap-6">
            <a href={contact.paymentPortal} className="hover:text-ink-foreground">
              Payment portal
            </a>
            <Link href={pages.contact.href} className="hover:text-ink-foreground">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
