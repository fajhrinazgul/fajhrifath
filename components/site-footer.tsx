"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Gamepad2,
} from "lucide-react";
import { SiFacebook, SiGithub, SiInstagram, SiYoutube } from "@icons-pack/react-simple-icons";

const footerLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/games", label: "Games" },
  { href: "/about", label: "Tentang" },
  { href: "/contact", label: "Kontak" },
];

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 overflow-hidden border-t border-white/10 bg-background">
      {/* Dekorasi cahaya */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-40 w-3/4 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Bagian utama */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          {/* Identitas */}
          <div>
            <Link
              href="/"
              className="group inline-flex items-center gap-3"
              aria-label="AEROXEE — Beranda"
            >
              <span className="flex size-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20">
                <Gamepad2 size={24} />
              </span>

              <span className="text-xl font-bold tracking-tight text-foreground">
                AEROXEE<span className="text-blue-400">.</span>
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
              Ruang pribadi untuk berbagi cerita, mengembangkan proyek
              pemrograman, dan mengeksplorasi dunia modifikasi serta
              translasi game.
            </p>
          </div>

          {/* Navigasi */}
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              Navigasi
            </h2>

            <nav
              aria-label="Navigasi footer"
              className="mt-4 flex flex-col items-start gap-3"
            >
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-blue-400"
                >
                  {link.label}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </Link>
              ))}
            </nav>
          </div>

          {/* Media sosial */}
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              Temukan Saya
            </h2>

            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Kunjungi media sosial atau hubungi saya untuk berdiskusi
              tentang proyek dan pengembangan web.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <SocialLink
                href="https://github.com/fajhrinazgul"
                label="GitHub"
              >
                <SiGithub size={18} />
              </SocialLink>

              <SocialLink
                href="https://instagram.com/fajhri_fath"
                label="Instagram"
              >
                <SiInstagram size={18} />
              </SocialLink>

              <SocialLink
                href="https://www.youtube.com/@vipercode4792"
                label="YouTube"
              >
                <SiYoutube size={18} />
              </SocialLink>

              <SocialLink
                href="https://facebook.com/fajhrinazgul"
                label="Facebook"
              >
                <SiFacebook size={18} />
              </SocialLink>
            </div>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
            >
              Hubungi saya
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} AEROXEE. Hak cipta dilindungi.
          </p>

          <p>
            Dibuat dengan <span className="text-blue-400">♥</span> menggunakan
            Next.js dan Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  const isPlaceholder = href.includes("USERNAME");

  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      target={isPlaceholder ? undefined : "_blank"}
      rel={isPlaceholder ? undefined : "noopener noreferrer"}
      className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-muted-foreground transition-all hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-blue-400"
    >
      {children}
    </Link>
  );
}
