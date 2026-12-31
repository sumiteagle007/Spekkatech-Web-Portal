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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
      <div
        className={cn(
          "glass-2 pointer-events-auto mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 rounded-2xl pr-2 pl-4 md:pl-6",
          scrolled && "bg-white/[0.11]",
        )}
      >
        <Link href="/" aria-label="Spekka Technologies, home" className="flex shrink-0 items-center rounded-lg">
          <Logo priority height={32} />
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
                      "relative flex h-10 items-center rounded-lg px-4 text-[16px] leading-6 font-medium tracking-[-0.01em] transition-colors duration-[180ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]",
                      active ? "text-fg" : "text-fg-secondary hover:text-fg",
                    )}
                  >
                    {hovered === item.href && (
                      <motion.span
                        layoutId="nav-hover"
                        className="absolute inset-0 rounded-lg bg-white/[0.08]"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                    {active && (
                      <span
                        aria-hidden
                        className="absolute inset-x-4 bottom-1 h-0.5 rounded-full bg-linear-to-r from-brand-teal to-brand-blue"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Cta href="/contact" size="sm" variant="secondary" className="hidden sm:inline-flex">
            Let&rsquo;s Talk
          </Cta>
          <MobileNav pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
