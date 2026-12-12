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
      <ul className="ml-auto flex w-fit items-center gap-1 px-1 transition-colors duration-300 group-data-[over=true]/h:bg-ink/55 group-data-[over=true]/h:backdrop-blur-md">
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
                  "group inline-flex h-10 items-center gap-1.5 px-3 text-[0.9375rem] tracking-[-0.005em] transition-colors duration-150 xl:px-4",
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
            className="on-ink absolute inset-x-0 top-full border-b border-ink-line bg-ink text-ink-foreground shadow-[0_40px_60px_-30px_rgba(2,14,29,0.6)]"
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
    <div className="shell grid grid-cols-12 gap-10 py-10">
      <div className="col-span-3 flex flex-col justify-between border-r border-ink-line pr-10">
        <div>
          <p className="label text-film">{group.label}</p>
          <p className="display mt-4 text-[length:var(--fs-h3)] leading-[1.15] text-white">{group.blurb}</p>
        </div>
        <Link href={group.href} className="mt-8 inline-flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-[0.04em] text-film">
          <span className="link-underline">See all of {group.label.toLowerCase()}</span>
        </Link>
      </div>
      <ul className={cn("col-span-9 grid gap-x-8 gap-y-2", isIndustries ? "grid-cols-3" : "grid-cols-2")}>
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
      <Link
        href={page.href}
        aria-current={current ? "page" : undefined}
        className="group flex gap-4 py-3 transition-colors"
      >
        {img ? (
          <span className="relative block size-16 shrink-0 overflow-hidden bg-ink-line">
            <Image src={img.src} alt="" fill sizes="64px" className="object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
          </span>
        ) : null}
        <span className="flex flex-col gap-1">
          <span className="text-white transition-colors group-hover:text-film">{page.title}</span>
          <span className="text-[0.875rem] leading-snug text-ink-muted">{page.question}</span>
        </span>
      </Link>
    </li>
  );
}
