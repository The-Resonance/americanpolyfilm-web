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
 * The button from the Figma homepage: a square block, the label in Telegraf,
 * and an arrow that slides on hover. No radius, no shadow.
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
  const body = (
    <>
      <span>{children}</span>
      <ArrowRight
        aria-hidden
        className="size-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:translate-x-1"
        strokeWidth={1.5}
      />
    </>
  );
  const cls = cn(
    "group inline-flex items-center justify-between gap-6 whitespace-nowrap tracking-[-0.01em] transition-[background-color,color,box-shadow] duration-200 ease-out active:translate-y-px",
    size === "sm" ? "h-10 gap-4 px-4 text-[0.875rem]" : size === "md" ? "h-12 px-5 text-[0.9375rem]" : "h-14 px-6 text-base",
    tones[tone],
    className,
  );
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noreferrer">
        {body}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {body}
    </Link>
  );
}

/** Secondary text link: underlined, with a small arrow. */
export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-2 text-primary", className)}>
      <span className="underline decoration-1 underline-offset-[5px] transition-[text-decoration-color] decoration-current/40 group-hover:decoration-current">{children}</span>
      <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.5} />
    </Link>
  );
}
