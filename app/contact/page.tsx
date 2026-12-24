import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { contact, crumbs, pages } from "@/lib/site";
import { PageIntro } from "@/components/blocks/page-intro";
import { Section } from "@/components/blocks/section";
import { Related } from "@/components/blocks/related";
import { Reveal } from "@/components/site/reveal";
import Link from "next/link";
import { Note } from "@/components/blocks/note";
import { Confirm } from "@/components/wireframe/confirm";
import { VideoFeature } from "@/components/blocks/video-feature";

export const metadata: Metadata = { title: "Contact", description: pages.contact.question };

export default function ContactPage() {
  const ways = [
    { href: pages.spec.href, k: "Start your project", v: "For a quote or a sample. Only your name and work email are required." },
    { href: contact.paymentPortal, k: "Payment portal", v: "Pay an invoice online.", external: true },
    { href: pages.faq.href, k: "Questions people ask", v: "Minimums, samples, grades, documents and freight, answered." },
  ];
  return (
    <>
      <PageIntro
        crumbs={crumbs()}
        question={pages.contact.question}
        title="Call us, email us, fill out a form."
        lede="We'll be there to respond, from your first inquiry through your production run."
      />

      <section className="bg-card">
        <div className="shell grid lg:grid-cols-12">
          <div className="grid gap-px py-16 sm:grid-cols-2 md:py-20 lg:col-span-7 lg:pr-12">
            <Reveal className="border-t border-border py-8 sm:pr-8">
              <p className="label text-muted-foreground">Phone</p>
              <a href={contact.phoneHref} className="num display mt-4 block text-[length:var(--step-3)] hover:text-primary">
                {contact.phone}
              </a>
              <p className="num mt-2 text-muted-foreground">Fax {contact.fax}</p>
            </Reveal>
            <Reveal delay={0.04} className="border-t border-border py-8">
              <p className="label text-muted-foreground">Email</p>
              <a href={contact.emailHref} className="mt-4 block break-words text-[length:var(--fs-h3)] font-medium hover:text-primary">
                {contact.email}
              </a>
              <p className="mt-2 text-muted-foreground">Drawings and spec sheets welcome.</p>
            </Reveal>
            <Reveal delay={0.08} className="border-t border-border py-8 sm:pr-8">
              <p className="label text-muted-foreground">Address</p>
              <address className="mt-4 not-italic text-[length:var(--fs-h3)] leading-snug">
                {contact.company}
                <br />
                {contact.street}, {contact.city}
              </address>
            </Reveal>
            <Reveal delay={0.12} className="border-t border-border py-8">
              <p className="label text-muted-foreground">Hours</p>
              <p className="mt-4 leading-snug">
                <Confirm q={16} note="Office hours and time zone" />
              </p>
            </Reveal>
          </div>
          <div className="relative min-h-[320px] lg:col-span-5">
            <Image src="/media/gauge.webp" alt="Film rolls on the warehouse racks at 15 Baldwin Drive" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <Section>
        <Note className="mb-14" title="Not sure who to ask? Just call.">
          <p>Whether you&apos;re placing a reorder or have a question about an idea, the main line gets you to the right person. If they can&apos;t answer it on the spot, they&apos;ll find the person who can.</p>
        </Note>
        <p className="label text-muted-foreground">Other ways to get what you need</p>
        <ul className="mt-8">
          {ways.map((w) => (
            <li key={w.k} className="border-t border-border last:border-b">
              {w.external ? (
                <a href={w.href} className="group grid gap-2 py-7 md:grid-cols-[1fr_1fr_auto] md:items-center md:gap-8">
                  <span className="display text-[length:var(--step-3)] group-hover:text-primary">{w.k}</span>
                  <span className="text-muted-foreground">{w.v}</span>
                  <ArrowRight aria-hidden className="hidden size-5 md:block" strokeWidth={1.5} />
                </a>
              ) : (
                <Link href={w.href} className="group grid gap-2 py-7 md:grid-cols-[1fr_1fr_auto] md:items-center md:gap-8">
                  <span className="display text-[length:var(--step-3)] group-hover:text-primary">{w.k}</span>
                  <span className="text-muted-foreground">{w.v}</span>
                  <ArrowRight aria-hidden className="hidden size-5 md:block" strokeWidth={1.5} />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Section>
      {/* From the January shoot plan (John, Dec 16) */}
      <VideoFeature title="What happens after you reach out." line="A real person reads your inquiry, and you'll know quickly if we're a fit." video="Video: Lizzie on what happens after you reach out (30 s)" />
      <Related keys={["company", "howToOrder", "faq"]} />
    </>
  );
}
