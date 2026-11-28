
import Link from "next/link";
import { Gamepad2, Menu } from "lucide-react";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/blog", label: "Blog" },
  { href: "/games", label: "Games" },
  { href: "/about", label: "Tentang" },
  { href: "/contact", label: "Kontak" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <Gamepad2 size={21} />
          </span>
          <span>AEROXEE<span className="text-primary">.</span></span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <details className="group relative md:hidden">
          <summary
            aria-label="Buka menu navigasi"
            className="flex size-10 cursor-pointer list-none items-center justify-center rounded-lg border border-border"
          >
            <Menu size={20} />
          </summary>
          <nav className="absolute right-0 top-12 flex w-48 flex-col gap-1 rounded-xl border border-border bg-card p-2 shadow-xl">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm hover:bg-muted"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
