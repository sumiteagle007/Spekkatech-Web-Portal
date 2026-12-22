"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Cta } from "@/components/ui/cta";
import { primaryNav } from "@/content/site";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={cn(
          "pointer-events-auto mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 rounded-[1.25rem] border pr-2.5 pl-4 backdrop-blur-xl transition-[box-shadow,border-color,background-color] duration-500 sm:pl-5",
          scrolled
            ? "border-line bg-white/92 shadow-[0_18px_50px_-24px_rgb(11_18_32/0.35)]"
            : "border-white/70 bg-white/96 shadow-[0_10px_40px_-22px_rgb(11_18_32/0.45)]",
        )}
      >
        <Link href="/" aria-label="Spekka Technologies, home" className="flex shrink-0 items-center rounded-lg">
          <Logo priority height={38} />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block" onMouseLeave={() => setHovered(null)}>
          <ul className="flex items-center">
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onMouseEnter={() => setHovered(item.href)}
                    onFocus={() => setHovered(item.href)}
                    onBlur={() => setHovered(null)}
                    className={cn(
                      "relative block rounded-full px-3.5 py-2 text-[0.875rem] font-medium tracking-[-0.01em] transition-colors duration-200 xl:px-4",
                      active ? "text-ink" : "text-brand-slate hover:text-ink",
                    )}
                  >
                    {hovered === item.href && (
                      <motion.span
                        layoutId="nav-hover"
                        className="absolute inset-0 rounded-full bg-ink/[0.055]"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                    {active && (
                      <span
                        aria-hidden
                        className="absolute inset-x-3.5 -bottom-[3px] h-[2px] rounded-full bg-linear-to-r from-brand-teal to-brand-blue xl:inset-x-4"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Cta href="/contact" size="sm" className="hidden sm:inline-flex">
            Let&rsquo;s Talk
          </Cta>
          <MobileNav pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
