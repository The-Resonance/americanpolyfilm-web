"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { industryImages, nav, pages, type NavGroup, type PageKey } from "@/lib/site";
import { cn } from "@/lib/utils";

export function DesktopNav() {
  const pathname = usePathname();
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
    closeTimer.current = window.setTimeout(() => setState(null), 140);
  };

  const active = nav.find((g) => g.label === open);

  return (
    <nav aria-label="Main" className="hidden flex-1 lg:block" onMouseLeave={release} onMouseEnter={hold}>
      <ul className="pointer-events-auto ml-auto mr-1 flex h-12 w-fit items-center gap-1 bg-white px-2 shadow-[inset_0_0_0_1px_var(--border)]">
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
                  "group inline-flex h-10 items-center gap-1.5 px-3 font-mono text-[0.75rem] uppercase tracking-[0.06em] transition-colors duration-150 xl:px-4",
                  open === group.label || current ? "text-ink group-data-[over=true]/h:text-white" : "text-ink/70 hover:text-ink group-data-[over=true]/h:text-white/85 group-data-[over=true]/h:hover:text-white",
                )}
              >
                <span className="relative">
                  {group.label}
                  {current ? <span aria-hidden className="absolute -bottom-[23px] left-0 right-0 h-px bg-brand md:-bottom-[27px]" /> : null}
                </span>
                <ChevronDown aria-hidden strokeWidth={1.25} className={cn("size-3 opacity-70 transition-transform duration-200", open === group.label && "rotate-180")} />
              </button>
            </li>
          );
        })}
      </ul>

      <AnimatePresence>
        {active ? (
          <motion.div
            id="mega-panel"
            key="panel"
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full mt-2 border border-border bg-white text-ink shadow-[0_30px_50px_-30px_rgba(2,14,29,0.35)]"
            style={{ left: "max(var(--gutter), calc((100vw - 1440px) / 2 + var(--gutter)))", right: "max(var(--gutter), calc((100vw - 1440px) / 2 + var(--gutter)))" }}
          >
            <Panel group={active} pathname={pathname ?? ""} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </nav>
  );
}

function Panel({ group, pathname }: { group: NavGroup; pathname: string }) {
  const isIndustries = group.label === "Industries";
  return (
    <div className="grid grid-cols-12 gap-10 p-8">
      <div className="col-span-3 flex flex-col justify-between">
        <div>
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-muted-foreground">{group.label}</p>
          <p className="display mt-3 max-w-[22ch] text-[1.125rem] leading-[1.3]">{group.blurb}</p>
        </div>
        <Link href={group.href} className="mt-6 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-primary">
          <span className="link-underline">All {group.label.toLowerCase()}</span>
        </Link>
      </div>
      <ul className={cn("col-span-9 grid content-start gap-x-8 gap-y-1", isIndustries ? "grid-cols-3" : "grid-cols-2")}>
        {group.items.map((key) => (
          <PanelItem key={key} k={key} withImage={isIndustries} current={pathname === pages[key].href} />
        ))}
      </ul>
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
          <span className="text-[0.9375rem] transition-colors group-hover:text-primary">{page.title}</span>
          <span className="text-[0.8125rem] leading-snug text-muted-foreground">{page.question}</span>
        </span>
      </Link>
    </li>
  );
}
