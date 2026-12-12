import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { contact, crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";
import Link from "next/link";

export const metadata: Metadata = { title: "Contact", description: pages.contact.question };

export default function ContactPage() {
  const ways = [
    { href: pages.spec.href, k: "Send your spec", v: "For a quote or a sample. Only your name and work email are required." },
    { href: contact.paymentPortal, k: "Payment portal", v: "Pay an invoice online.", external: true },
    { href: pages.faq.href, k: "Questions people ask", v: "Minimums, samples, grades, documents and freight, answered." },
  ];
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.contact.question}
        title="Call the main line, and a person picks up."
        lede="For a quote, send your spec through the form. A person replies within one business day."
      />

      <section className="on-ink grain bg-ink text-ink-foreground">
        <div className="shell grid lg:grid-cols-12">
          <div className="grid gap-px py-16 sm:grid-cols-2 md:py-20 lg:col-span-7 lg:pr-12">
            <Reveal className="border-t border-ink-line py-8 sm:pr-8">
              <p className="label text-ink-muted">Phone</p>
              <a href={contact.phoneHref} className="num display mt-4 block text-[length:var(--step-3)] hover:text-brand">
                {contact.phone}
              </a>
              <p className="num mt-2 text-ink-muted">Fax {contact.fax}</p>
            </Reveal>
            <Reveal delay={0.04} className="border-t border-ink-line py-8">
              <p className="label text-ink-muted">Email</p>
              <a href={contact.emailHref} className="mt-4 block break-words text-[length:var(--step-2)] font-medium hover:text-brand">
                {contact.email}
              </a>
              <p className="mt-2 text-ink-muted">Drawings and spec sheets welcome</p>
            </Reveal>
            <Reveal delay={0.08} className="border-t border-ink-line py-8 sm:col-span-2">
              <p className="label text-ink-muted">Address</p>
              <address className="mt-4 not-italic text-[length:var(--step-2)] leading-snug">
                {contact.company}
                <br />
                {contact.street}, {contact.city}
              </address>
            </Reveal>
          </div>
          <div className="relative min-h-[320px] lg:col-span-5">
            <Image src="/media/gauge.webp" alt="Film rolls on the warehouse racks at 15 Baldwin Drive" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <Section>
        <p className="label text-muted-foreground">Other ways to get what you need</p>
        <ul className="mt-8">
          {ways.map((w) => (
            <li key={w.k} className="border-t border-border last:border-b">
              {w.external ? (
                <a href={w.href} className="group grid gap-2 py-7 md:grid-cols-[1fr_1fr_auto] md:items-center md:gap-8">
                  <span className="display text-[length:var(--step-3)] group-hover:text-primary">{w.k}</span>
                  <span className="text-muted-foreground">{w.v}</span>
                  <ArrowUpRight aria-hidden className="hidden size-5 md:block" strokeWidth={1.5} />
                </a>
              ) : (
                <Link href={w.href} className="group grid gap-2 py-7 md:grid-cols-[1fr_1fr_auto] md:items-center md:gap-8">
                  <span className="display text-[length:var(--step-3)] group-hover:text-primary">{w.k}</span>
                  <span className="text-muted-foreground">{w.v}</span>
                  <ArrowUpRight aria-hidden className="hidden size-5 md:block" strokeWidth={1.5} />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Section>
      <Related keys={["company", "firstOrder", "pricing"]} />
    </>
  );
}
