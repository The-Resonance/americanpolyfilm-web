import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "primary" | "ink" | "light" | "quiet";

const tones: Record<Tone, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-ink",
  ink: "bg-ink text-ink-foreground hover:bg-primary",
  light: "bg-white text-ink hover:bg-ice",
  quiet: "bg-transparent text-foreground shadow-[inset_0_0_0_1px_var(--input)] hover:shadow-[inset_0_0_0_1px_var(--foreground)]",
};

/**
 * The split button (after Q-Industrial and Seasats): the label block and the
 * arrow in its own square tile, two pieces of one color with a hairline gap.
 * On hover the arrow leaves its tile and a new one slides in behind it.
 */
export function ActionLink({
  href,
  children,
  tone = "primary",
  size = "md",
  className,
  external,
}: {
  href: string;
  children: React.ReactNode;
  tone?: Tone;
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
}) {
  const piece = cn("transition-[background-color,color,box-shadow] duration-200 ease-out", tones[tone]);
  const body = (
    <>
      <span className={cn("flex flex-1 items-center", size === "sm" ? "px-4" : size === "md" ? "px-5" : "px-6", piece)}>{children}</span>
      <span data-keep-icon className={cn("relative grid aspect-square h-full shrink-0 place-items-center overflow-hidden", piece)} aria-hidden>
        <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:translate-x-[300%]" strokeWidth={1.5} />
        <ArrowRight className="absolute size-4 -translate-x-[300%] transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:translate-x-0" strokeWidth={1.5} />
      </span>
    </>
  );
  const cls = cn(
    "action-link group inline-flex items-stretch gap-[2px] whitespace-nowrap tracking-[-0.01em] active:translate-y-px",
    size === "sm" ? "h-10 text-[0.875rem]" : size === "md" ? "h-12 text-[0.875rem]" : "h-14 text-base",
    className,
  );
  if (external) {
    return (
      <a href={href} data-tone={tone} className={cls} target="_blank" rel="noreferrer">
        {body}
      </a>
    );
  }
  return (
    <Link href={href} data-tone={tone} className={cls}>
      {body}
    </Link>
  );
}

/** Secondary text link: underlined, no icon. Arrows belong to buttons only. */
export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-2 text-primary", className)}>
      <span className="underline decoration-1 underline-offset-[5px] transition-[text-decoration-color] decoration-current/40 group-hover:decoration-current">{children}</span>
    </Link>
  );
}
