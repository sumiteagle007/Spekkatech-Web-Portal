"use client";

import Link from "next/link";
import { useState } from "react";

import { Logo } from "@/components/layout/logo";
import { Cta } from "@/components/ui/cta";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { contactNav, primaryNav } from "@/content/site";
import { cn } from "@/lib/utils";

export function MobileNav({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const items = [{ label: "Home", href: "/", description: "Overview" }, ...primaryNav, contactNav];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open menu"
        className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-mist lg:hidden"
      >
        <svg viewBox="0 0 20 20" className="size-5" fill="none" aria-hidden>
          <path d="M3 6.5h14M3 13.5h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-full max-w-none gap-0 border-0 bg-white p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md"
      >
        <div className="flex h-[5.25rem] shrink-0 items-center justify-between border-b border-line px-5">
          <Link href="/" onClick={() => setOpen(false)} aria-label="Spekka Technologies, home">
            <Logo />
          </Link>
          <SheetClose
            aria-label="Close menu"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-mist"
          >
            <svg viewBox="0 0 20 20" className="size-5" fill="none" aria-hidden>
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </SheetClose>
        </div>
        <SheetTitle className="sr-only">Site navigation</SheetTitle>
        <SheetDescription className="sr-only">Browse the sections of the Spekka Technologies website.</SheetDescription>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
          <ul>
            {items.map((item, i) => {
              const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href} className="border-b border-line last:border-0">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className="group/link flex items-center gap-4 py-4"
                  >
                    <span className="w-6 font-mono text-[0.6875rem] tracking-[0.12em] text-brand-slate/70">
                      {String(i).padStart(2, "0")}
                    </span>
                    <span className="flex-1">
                      <span
                        className={cn(
                          "block font-display text-[1.375rem] leading-tight font-semibold tracking-[-0.03em]",
                          active ? "text-gradient-brand" : "text-ink",
                        )}
                      >
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-sm text-brand-slate">{item.description}</span>
                    </span>
                    <svg viewBox="0 0 16 16" fill="none" className="size-4 text-brand-slate transition-transform group-hover/link:translate-x-1" aria-hidden>
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-line bg-mist p-5">
          <Cta href="/contact" size="lg" className="w-full" onClick={() => setOpen(false)}>
            Let&rsquo;s Talk
          </Cta>
        </div>
      </SheetContent>
    </Sheet>
  );
}
