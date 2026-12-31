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
        className="inline-flex size-12 items-center justify-center rounded-lg border border-white/15 bg-white/[0.08] text-fg transition-colors duration-[180ms] hover:border-white/25 hover:bg-white/[0.11] lg:hidden"
      >
        <svg viewBox="0 0 20 20" className="size-5" fill="none" aria-hidden>
          <path d="M3 6.5h14M3 13.5h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="glass-2 w-full max-w-none gap-0 border-0 bg-[#090b10]/95 p-0 text-fg data-[side=right]:w-full data-[side=right]:sm:max-w-md"
      >
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/8 px-4">
          <Link href="/" onClick={() => setOpen(false)} aria-label="Spekka Technologies, home">
            <Logo />
          </Link>
          <SheetClose
            aria-label="Close menu"
            className="inline-flex size-12 items-center justify-center rounded-lg border border-white/15 text-fg transition-colors duration-[180ms] hover:bg-white/[0.08]"
          >
            <svg viewBox="0 0 20 20" className="size-5" fill="none" aria-hidden>
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </SheetClose>
        </div>
        <SheetTitle className="sr-only">Site navigation</SheetTitle>
        <SheetDescription className="sr-only">Browse the sections of the Spekka Technologies website.</SheetDescription>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-4">
          <ul>
            {items.map((item, i) => {
              const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href} className="border-b border-white/8 last:border-0">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className="group/link flex min-h-12 items-center gap-4 py-4"
                  >
                    <span className="w-6 type-label tabular-nums text-fg-muted">
                      {String(i).padStart(2, "0")}
                    </span>
                    <span className="flex-1">
                      <span
                        className={cn(
                          "block type-title",
                          active ? "text-gradient-brand" : "text-fg",
                        )}
                      >
                        {item.label}
                      </span>
                      <span className="mt-1 block text-[16px] leading-6 text-fg-secondary">{item.description}</span>
                    </span>
                    <svg viewBox="0 0 16 16" fill="none" className="size-4 text-fg-secondary transition-transform group-hover/link:translate-x-1" aria-hidden>
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-white/8 p-4">
          <Cta href="/contact" size="lg" className="w-full" onClick={() => setOpen(false)}>
            Let&rsquo;s Talk
          </Cta>
        </div>
      </SheetContent>
    </Sheet>
  );
}
