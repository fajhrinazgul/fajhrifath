
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  Gamepad2,
  Menu,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/blog", label: "Blog" },
  { href: "/games", label: "Games" },
  { href: "/about", label: "Tentang" },
  { href: "/contact", label: "Kontak" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-background/75 backdrop-blur-2xl">
      {/* Top accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-500/70 to-transparent" />

      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex shrink-0 items-center gap-3"
          aria-label="AEROXEE - Beranda"
        >
          <span className="relative flex size-10 items-center justify-center overflow-hidden rounded-xl border border-blue-400/20 bg-gradient-to-br from-blue-500/20 to-cyan-400/5 text-blue-400 shadow-lg shadow-blue-500/5 transition-all duration-300 group-hover:border-blue-400/50 group-hover:shadow-blue-500/20">
            <span className="absolute inset-0 bg-blue-400/0 transition-colors group-hover:bg-blue-400/10" />
            <Gamepad2 className="relative size-[22px] transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110" />
          </span>

          <span className="flex flex-col leading-none">
            <span className="text-[17px] font-extrabold tracking-[0.12em]">
              AEROXEE<span className="text-blue-400">.</span>
            </span>
            <span className="mt-1.5 text-[9px] font-medium tracking-[0.23em] text-muted-foreground">
              CODE · CREATE · EXPLORE
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.02] p-1 md:flex"
        >
          {links.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-200 ${active
                  ? "bg-blue-500/10 text-blue-400"
                  : "text-muted-foreground hover:bg-white/[0.05] hover:text-foreground"
                  }`}
              >
                {active && (
                  <span className="absolute inset-x-4 -top-1 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button
            size="sm"
            className="group rounded-full bg-blue-500 px-4 text-white shadow-lg shadow-blue-500/15 transition-all hover:bg-blue-400 hover:shadow-blue-500/25"
          >
            <Link href="/contact" className="flex items-center">
              <Code2 className="mr-2 size-4" />
              Mari Terhubung
              <ArrowUpRight className="ml-1 size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
          className="flex size-10 items-center justify-center rounded-xl border border-border/80 bg-card/60 transition-colors hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-400 md:hidden"
        >
          {mobileOpen ? (
            <X className="size-5" />
          ) : (
            <Menu className="size-5" />
          )}
        </button>
      </div>

      {/* Mobile navigation */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/[0.06] bg-background/95 px-4 pb-5 pt-3 shadow-2xl shadow-black/10 backdrop-blur-2xl md:hidden"
        >
          <nav aria-label="Navigasi mobile" className="mx-auto max-w-7xl">
            <p className="mb-3 px-3 text-[10px] font-semibold tracking-[0.2em] text-muted-foreground">
              NAVIGATION
            </p>

            <div className="space-y-1">
              {links.map((link, index) => {
                const active = isActive(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`group flex items-center justify-between rounded-xl border px-3 py-3 transition-all ${active
                      ? "border-blue-400/15 bg-blue-500/[0.08] text-blue-400"
                      : "border-transparent text-muted-foreground hover:border-border hover:bg-muted/50 hover:text-foreground"
                      }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-5 font-mono text-[10px] text-muted-foreground/60">
                        0{index + 1}
                      </span>
                      <span className="text-sm font-medium">
                        {link.label}
                      </span>
                    </span>

                    <ChevronDown
                      className={`size-4 -rotate-90 transition-transform ${active
                        ? "text-blue-400"
                        : "text-muted-foreground/40 group-hover:translate-x-0.5"
                        }`}
                    />
                  </Link>
                );
              })}
            </div>

            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
            >
              Mari Terhubung
              <ArrowUpRight className="size-4" />
            </Link>

            <p className="mt-4 text-center text-[10px] tracking-wider text-muted-foreground/60">
              AEROXEE · CODE · CREATE · EXPLORE
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
