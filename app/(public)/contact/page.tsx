
import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowDownRight,
  ArrowUpRight,
  Mail,
} from "lucide-react";

import {
  SiFacebook,
  SiInstagram,
  SiYoutube,
  SiGithub,
} from "@icons-pack/react-simple-icons";


import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi AEROXEE melalui media sosial, email, atau GitHub.",
};

const contacts = [
  {
    name: "Facebook",
    description: "Terhubung dan ikuti aktivitas terbaru saya.",
    label: "Kunjungi Facebook",
    href: "https://www.facebook.com/fajhrinazgul",
    icon: SiFacebook,
    color: "group-hover:bg-blue-500/15 group-hover:text-blue-400",
    iconColor: "text-blue-400",
  },
  {
    name: "Instagram",
    description: "Lihat keseharian, foto, dan cerita saya.",
    label: "Ikuti Instagram",
    href: "https://www.instagram.com/fajhri_fath",
    icon: SiInstagram,
    color: "group-hover:bg-pink-500/15 group-hover:text-pink-400",
    iconColor: "text-pink-400",
  },
  {
    name: "YouTube",
    description: "Temukan video, gaming, dan proyek terbaru.",
    label: "Tonton YouTube",
    href: "https://www.youtube.com/@vipercode4792",
    icon: SiYoutube,
    color: "group-hover:bg-red-500/15 group-hover:text-red-400",
    iconColor: "text-red-400",
  },
  {
    name: "Email",
    description: "Untuk pertanyaan, kolaborasi, atau sekadar menyapa.",
    label: "Kirim Email",
    href: "mailto:fathfajhri39@gmail.com",
    icon: Mail,
    color: "group-hover:bg-cyan-500/15 group-hover:text-cyan-400",
    iconColor: "text-cyan-400",
  },
  {
    name: "GitHub",
    description: "Jelajahi kode sumber dan proyek pemrograman saya.",
    label: "Lihat GitHub",
    href: "https://github.com/fajhrinazgul",
    icon: SiGithub,
    color: "group-hover:bg-white/10 group-hover:text-white",
    iconColor: "text-foreground",
  },
];

export default function ContactPage() {
  return (
    <main className="relative isolate min-h-[calc(100vh-4rem)] overflow-hidden">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute right-0 top-[35rem] h-72 w-72 rounded-full bg-cyan-500/5 blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.15)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.15)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
        {/* Hero */}
        <section className="mx-auto max-w-3xl text-center">
          <Badge
            variant="outline"
            className="mb-6 border-blue-400/30 bg-blue-400/5 px-4 py-1.5 text-blue-400"
          >
            <span className="mr-2 inline-block size-2 animate-pulse rounded-full bg-red-400" />
            LET&apos;S CONNECT
          </Badge>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Mari{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Terhubung.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            Punya pertanyaan, ide menarik, atau ingin berkolaborasi?
            Jangan ragu untuk menghubungi saya melalui salah satu
            platform di bawah ini. Saya senang bisa mengenal orang baru
            dan berbagi hal yang menarik.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button className="group">
              <Link href="mailto:EMAIL_KAMU@example.com" className="flex items-center">
                <Mail className="mr-2 size-4" />
                Hubungi Saya
                <ArrowUpRight className="ml-2 size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Button>

            <Button variant="outline">
              <Link href="/about" className="flex items-center">
                Tentang Saya
                <ArrowDownRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Contact cards */}
        <section className="mt-16 sm:mt-20">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-blue-400">
                FIND ME ONLINE
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Temukan Saya
              </h2>
            </div>

            <span className="hidden text-sm text-muted-foreground sm:block">
              05 platform
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {contacts.map((contact) => {
              const Icon = contact.icon;

              return (
                <a
                  key={contact.name}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  aria-label={contact.label}
                >
                  <Card className="h-full border-border/70 bg-card/60 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-blue-400/40 group-hover:bg-card group-hover:shadow-[0_12px_40px_-20px_rgba(59,130,246,0.35)]">
                    <CardContent className="p-5 sm:p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div
                          className={`flex size-12 items-center justify-center rounded-xl bg-muted transition-colors duration-300 ${contact.color}`}
                        >
                          <Icon
                            className={`size-6 ${contact.iconColor}`}
                          />
                        </div>

                        <ArrowUpRight className="size-5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400" />
                      </div>

                      <h3 className="mt-5 text-lg font-semibold">
                        {contact.name}
                      </h3>

                      <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">
                        {contact.description}
                      </p>

                      <div className="mt-5 border-t border-border/70 pt-4">
                        <span className="text-sm font-medium text-blue-400 transition-colors group-hover:text-cyan-300">
                          {contact.label}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              );
            })}
          </div>
        </section>

        {/* Closing banner */}
        <section className="mt-12 sm:mt-16">
          <div className="relative overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-500/10 via-card to-cyan-500/5 p-6 sm:p-10">
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-20 size-56 rounded-full border border-blue-400/10"
            />
            <div
              aria-hidden="true"
              className="absolute -right-2 -top-12 size-40 rounded-full border border-blue-400/10"
            />

            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl">
                <p className="text-sm font-medium text-blue-400">
                  HAVE A PROJECT IN MIND?
                </p>

                <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                  Mari buat sesuatu yang menarik.
                </h2>

                <p className="mt-3 leading-7 text-muted-foreground">
                  Dari pengembangan website hingga proyek game,
                  selalu ada hal baru yang bisa kita kerjakan bersama.
                </p>
              </div>

              <Button size="lg" className="shrink-0">
                <Link href="mailto:fathfajhri39@gmail.com" className="flex items-center">
                  Mulai Percakapan
                  <ArrowUpRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
