"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Plus } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { contact, nav, pages, primaryCta } from "@/lib/site";
import { ActionLink } from "./action-link";

export function MobileNav() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean) => setOpenOn(v ? pathname : null);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="inline-flex size-12 items-center justify-center text-foreground lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-6" strokeWidth={1.5} />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full gap-0 overflow-y-auto border-l-0 bg-background p-0 sm:max-w-md">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div className="flex h-[72px] items-center border-b border-border px-6">
          <span className="label text-muted-foreground">Menu</span>
        </div>
        <ul className="px-6">
          {nav.map((group) => (
            <li key={group.label} className="border-b border-border">
              <details className="group">
                <summary className="flex h-16 cursor-pointer list-none items-center justify-between text-xl font-medium [&::-webkit-details-marker]:hidden">
                  {group.label}
                  <Plus aria-hidden className="size-5 transition-transform duration-200 group-open:rotate-45" strokeWidth={1.5} />
                </summary>
                <ul className="flex flex-col gap-1 pb-5">
                  {group.items.map((k) => (
                    <li key={k}>
                      <Link
                        href={pages[k].href}
                        aria-current={pathname === pages[k].href ? "page" : undefined}
                        className="block py-2 text-muted-foreground aria-[current=page]:text-primary"
                      >
                        {pages[k].title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-5 px-6 py-8">
          <ActionLink href={primaryCta.href} size="lg" className="self-start">
            {primaryCta.label}
          </ActionLink>
          <a href={contact.phoneHref} className="num text-lg font-medium">
            {contact.phone}
          </a>
          <a href={contact.paymentPortal} className="text-muted-foreground">
            Payment portal
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
