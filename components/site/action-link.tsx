import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "primary" | "ink" | "light" | "quiet";

const tones: Record<Tone, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-ink",
  ink: "bg-ink text-ink-foreground hover:bg-primary",
  light: "bg-ink-foreground text-ink hover:bg-brand hover:text-brand-foreground",
  quiet: "bg-transparent text-foreground shadow-[inset_0_0_0_1px_var(--input)] hover:shadow-[inset_0_0_0_1px_var(--foreground)]",
};

/**
 * Buttons are cut on the slant of the APi mark's I bars. The parallelogram is
 * drawn with a skewed backplate so the focus ring and text stay upright.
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
  size?: "md" | "lg";
  className?: string;
  external?: boolean;
}) {
  const body = (
    <>
      <span>{children}</span>
      <ArrowUpRight aria-hidden className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
    </>
  );
  const cls = cn(
    "group relative inline-flex items-center gap-3 font-medium tracking-[-0.005em] transition-[background-color,color,box-shadow,transform] duration-200 ease-out active:translate-y-px",
    "slant-both",
    size === "md" ? "h-12 pl-6 pr-5 text-[0.9375rem]" : "h-14 pl-8 pr-7 text-base",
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

/** Secondary text link with an underline that draws on hover. */
export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-1.5 font-medium text-primary", className)}>
      <span className="link-underline">{children}</span>
      <span aria-hidden className="bars text-current opacity-80">
        <i />
        <i />
      </span>
    </Link>
  );
}
