import Image from "next/image";
import { cn } from "@/lib/utils";
import { nb } from "@/lib/nb";
import { Reveal } from "@/components/site/reveal";

type Crumb = { label: string; href: string };

/**
 * Every page opens with its headline. The buyer question each page answers
 * stays in lib/site.ts (it drives the menu and related links) but is not shown here.
 */
export function PageIntro({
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
  variant?: "plain" | "split" | "blue" | "never";
}) {
  // The full electric blue intro is retired: every page opens on the white surface.
  const blue = variant === "never";
  return (
    <section className={cn("page-intro relative", blue ? "on-brand bg-primary text-primary-foreground" : "")}>
      {/* One section gap below the intro, the same as between any two sections (Dec 28). With a wide photo under the text, the photo gets the same gap below it. */}
      <div className={cn("shell grid gap-10 pt-10 md:pt-14", "pb-[clamp(3.5rem,2.5rem+4vw,7rem)]", variant === "split" && media ? "lg:grid-cols-12 lg:items-start" : "")}>
        <div className={cn(variant === "split" && media ? "lg:col-span-7" : "")}>
          <Reveal delay={0.06}>
            <h1 className="display mt-4 max-w-[16ch] text-[length:var(--fs-h1)] md:mt-12">{nb(title)}</h1>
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
          <Reveal delay={0.1} className="lg:col-span-5 lg:mt-12">
            {/* On desktop the photo is capped to the first screen and its top lines up with the headline's. */}
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted lg:aspect-auto lg:h-[clamp(24rem,calc(100dvh-16rem),40rem)]">
              <Image src={media.src} alt={media.alt} fill priority={media.priority} sizes="(min-width: 1024px) 40vw, 100vw" className="photo-grade object-cover" />
              <div aria-hidden className="photo-tint" />
              <div aria-hidden className="photo-lift" />
            </div>
          </Reveal>
        ) : null}
      </div>
      {variant === "plain" && media ? (
        <div className="shell pb-[clamp(3.5rem,2.5rem+4vw,7rem)]">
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
