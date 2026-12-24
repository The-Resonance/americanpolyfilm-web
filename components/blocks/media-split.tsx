import Image from "next/image";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";
import { SpinBadge } from "@/components/blocks/spin-badge";

/** Image and text side by side. Flip to alternate down a page. */
export function MediaSplit({
  media,
  children,
  flip,
  ratio = "aspect-[4/3]",
  className,
  badge,
}: {
  media: { src: string; alt: string };
  children: React.ReactNode;
  flip?: boolean;
  ratio?: string;
  className?: string;
  /** The spinning Made in Branford badge on the photo's corner. */
  badge?: boolean;
}) {
  return (
    <div className={cn("grid items-center gap-10 lg:grid-cols-12 lg:gap-16", className)}>
      <Reveal className={cn("relative lg:col-span-6", flip && "lg:order-2 lg:col-start-7")}>
        <div className={cn("relative w-full overflow-hidden bg-muted", ratio)}>
          <Image src={media.src} alt={media.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="photo-grade object-cover" />
              <div aria-hidden className="photo-tint" />
              <div aria-hidden className="photo-lift" />
        </div>
        {badge ? <SpinBadge className="absolute -bottom-6 right-4 rounded-full bg-white md:-bottom-8 md:right-8" /> : null}
      </Reveal>
      <Reveal delay={0.08} className={cn("lg:col-span-5", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8")}>
        {children}
      </Reveal>
    </div>
  );
}
