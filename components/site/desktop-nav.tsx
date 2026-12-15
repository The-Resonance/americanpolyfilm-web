"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { industryImages, menuLine, nav, pages, type NavGroup, type PageKey } from "@/lib/site";
import { cn } from "@/lib/utils";

const noop = () => () => {};

export function DesktopNav() {
  const pathname = usePathname();
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const [state, setState] = useState<{ label: string; path: string | null } | null>(null);
  const open = state && state.path === pathname ? state.label : null;
  const setOpen = (label: string | null) => setState(label ? { label, path: pathname } : null);
  const closeTimer = useRef<number | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setState(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const hold = () => closeTimer.current && window.clearTimeout(closeTimer.current);
  const release = () => {
    closeTimer.current = window.setTimeout(() => setState(null), 260);
  };

  const active = nav.find((g) => g.label === open);

  return (
    <nav aria-label="Main" className="hidden h-full flex-1 self-stretch lg:block" onMouseLeave={release} onMouseEnter={hold}>
      <ul className="mx-auto flex h-full w-fit items-stretch gap-1">
        {nav.map((group) => {
          const current = group.items.some((k) => pathname?.startsWith(pages[k].href)) || pathname?.startsWith(group.href);
          return (
            <li key={group.label}>
              <button
                type="button"
                aria-expanded={open === group.label}
                aria-controls="mega-panel"
                onMouseEnter={() => setOpen(group.label)}
                onClick={() => setOpen(open === group.label ? null : group.label)}
                className={cn(
                  "group relative inline-flex h-full items-center gap-1.5 px-3 text-[0.9375rem] tracking-[-0.005em] transition-colors duration-150 xl:px-4",
                  open === group.label || current ? "text-ink" : "text-ink/70 hover:text-ink",
                )}
              >
                {group.label}
                {current || open === group.label ? <span aria-hidden className="absolute inset-x-3 bottom-0 h-0.5 bg-brand xl:inset-x-4" /> : null}
                <ChevronDown aria-hidden strokeWidth={1.25} className={cn("size-3 opacity-70 transition-transform duration-200", open === group.label && "rotate-180")} />
              </button>
            </li>
          );
        })}
      </ul>

      {/* The page dims behind the open menu so the panel reads as its own layer.
          Rendered on <body>: the header's wireframe filter would trap a fixed layer inside it. */}
      {mounted
        ? createPortal(
            <AnimatePresence>
              {active ? (
                <motion.span
                  key="scrim"
                  aria-hidden
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-none fixed inset-0 z-30 bg-ink/30"
                />
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
      <AnimatePresence>
        {active ? (
          <motion.div
            id="mega-panel"
            key="panel"
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            /* The menu fills the bar's full height and the panel hangs right off its bottom
               edge, so the pointer never leaves the menu on its way down. */
            className="absolute inset-x-0 top-full"
          >
            <div className="border-b border-border bg-white text-ink shadow-[0_24px_40px_-24px_rgba(2,14,29,0.35)]">
              <div className="shell">
                <Panel group={active} pathname={pathname ?? ""} />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </nav>
  );
}

function Panel({ group, pathname }: { group: NavGroup; pathname: string }) {
  const isIndustries = group.label === "Industries";
  return (
    <div className="grid grid-cols-12 gap-10 py-10">
      <div className="col-span-3 flex flex-col justify-between">
        <div>
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-muted-foreground">{group.label}</p>
          <p className="display mt-3 max-w-[22ch] text-[1.125rem] leading-[1.3]">{group.blurb}</p>
        </div>
        <Link href={group.href} className="mt-6 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-primary">
          <span className="link-underline">All {group.label.toLowerCase()}</span>
        </Link>
      </div>
      {/* Short groups (Company, Resources) are set as a row of large tiles so the panel never looks half empty. */}
      {!isIndustries && group.items.length <= 4 ? (
        <ul className={cn("col-span-9 grid content-stretch gap-x-6", group.items.length === 3 ? "grid-cols-3" : "grid-cols-4")}>
          {group.items.map((key) => (
            <PanelTile key={key} k={key} withLine={!group.titlesOnly} current={pathname === pages[key].href} />
          ))}
        </ul>
      ) : (
        <ul className={cn("col-span-9 grid content-start gap-x-8 gap-y-1", isIndustries ? "grid-cols-3" : "grid-cols-2")}>
          {group.items.map((key) => (
            <PanelItem key={key} k={key} withImage={isIndustries} current={pathname === pages[key].href} />
          ))}
        </ul>
      )}
    </div>
  );
}

function PanelItem({ k, withImage, current }: { k: PageKey; withImage: boolean; current: boolean }) {
  const page = pages[k];
  const img = withImage ? industryImages[k as keyof typeof industryImages] : null;
  return (
    <li>
      <Link href={page.href} aria-current={current ? "page" : undefined} className="group flex items-start gap-4 py-2.5">
        {img ? (
          <span className="relative block size-12 shrink-0 overflow-hidden bg-ice">
            <Image src={img.src} alt="" fill sizes="48px" className="photo-grade object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
          </span>
        ) : null}
        <span className="flex flex-col gap-0.5">
          <span className="text-[0.9375rem] underline decoration-transparent decoration-1 underline-offset-4 transition-[color,text-decoration-color] group-hover:text-primary group-hover:decoration-current">{page.title}</span>
          <span className="text-[0.8125rem] leading-snug text-muted-foreground">{menuLine[k] ?? page.question}</span>
        </span>
      </Link>
    </li>
  );
}

function PanelTile({ k, withLine, current }: { k: PageKey; withLine: boolean; current: boolean }) {
  const page = pages[k];
  return (
    <li className="flex">
      <Link
        href={page.href}
        aria-current={current ? "page" : undefined}
        className="group flex min-h-40 w-full flex-col justify-between border-t border-border pt-5 transition-colors hover:border-ink"
      >
        <span className="flex flex-col gap-2">
          <span className="display text-[1.5rem] leading-[1.1] underline decoration-transparent decoration-1 underline-offset-[6px] transition-[text-decoration-color] group-hover:decoration-current group-aria-[current=page]:text-primary">
            {page.title}
          </span>
          {withLine ? <span className="max-w-[30ch] text-[0.875rem] leading-snug text-muted-foreground">{menuLine[k] ?? page.question}</span> : null}
        </span>
        <span aria-hidden className="mt-6 grid size-9 place-items-center border border-border transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-white">
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.5} />
        </span>
      </Link>
    </li>
  );
}
