import { BrandBars } from "@/components/elements/brand-bars";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";

type Crumb = { label: string; href: string };

/**
 * Every page opens with the buyer question it answers, set in mono above the
 * headline. It is the site's through line: the sitemap was written as questions.
 */
export function PageIntro({
  crumbs = [],
  question,
  title,
  lede,
  children,
  media,
  variant = "plain",
}: {
  crumbs?: Crumb[];
  question: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children?: React.ReactNode;
  media?: { src: string; alt: string; priority?: boolean };
  variant?: "plain" | "split" | "blue";
}) {
  const blue = variant === "blue";
  return (
    <section className={cn("relative", blue ? "on-brand bg-primary text-primary-foreground" : "")}>
      <div className={cn("shell grid gap-10 pb-16 pt-10 md:pb-24 md:pt-14", variant === "split" && media ? "lg:grid-cols-12 lg:items-end" : "")}>
        <div className={cn(variant === "split" && media ? "lg:col-span-7" : "")}>
          {crumbs.length ? (
            <nav aria-label="Breadcrumb">
              <ol className={cn("flex flex-wrap items-center gap-2 text-[0.875rem]", blue ? "text-brand-foreground/80" : "text-muted-foreground")}>
                {crumbs.map((c, i) => (
                  <li key={c.href} className="flex items-center gap-2">
                    {i > 0 ? <span aria-hidden>/</span> : null}
                    <Link href={c.href} className="hover:underline">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}
          <Reveal>
            <p className={cn("label mt-10 flex max-w-[60ch] items-baseline gap-3 md:mt-16", blue ? "text-brand-foreground/85" : "text-muted-foreground")}>
              <BrandBars className={cn("translate-y-[0.05em]", blue ? "text-brand-foreground/80" : "text-primary")} />
              <span>{question}</span>
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="display mt-6 max-w-[16ch] text-[length:var(--fs-h1)] leading-[1] md:mt-8">{title}</h1>
          </Reveal>
          {lede ? (
            <Reveal delay={0.12}>
              <div className={cn("measure mt-7 text-[length:var(--fs-lead)] leading-[1.5]", blue ? "text-brand-foreground/90" : "text-muted-foreground")}>{lede}</div>
            </Reveal>
          ) : null}
          {children ? (
            <Reveal delay={0.18}>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">{children}</div>
            </Reveal>
          ) : null}
        </div>
        {variant === "split" && media ? (
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
              <Image src={media.src} alt={media.alt} fill priority={media.priority} sizes="(min-width: 1024px) 40vw, 100vw" className="photo-grade object-cover" />
              <div aria-hidden className="photo-tint" />
              <div aria-hidden className="photo-lift" />
            </div>
          </Reveal>
        ) : null}
      </div>
      {variant === "plain" && media ? (
        <div className="shell">
          <div className="relative aspect-[21/9] w-full overflow-hidden bg-muted">
            <Image src={media.src} alt={media.alt} fill priority={media.priority} sizes="100vw" className="photo-grade object-cover" />
              <div aria-hidden className="photo-tint" />
              <div aria-hidden className="photo-lift" />
          </div>
        </div>
      ) : null}
    </section>
  );
}
