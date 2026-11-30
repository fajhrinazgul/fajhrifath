
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  Code2,
  Gamepad2,
  Globe,
  Languages,
  Rocket,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Tentang Saya",
  description:
    "Kenali AEROXEE, perjalanan belajar pemrograman web, pengembangan proyek, dan eksplorasi modifikasi serta translasi game.",
};

const skills = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Membangun website modern yang responsif, nyaman digunakan, dan memiliki performa yang baik.",
    technologies: ["JavaScript", "TypeScript", "React", "Next.js"],
    number: "01",
  },
  {
    icon: Terminal,
    title: "Backend Development",
    description:
      "Mempelajari logika server, REST API, autentikasi, pengelolaan data, dan integrasi layanan.",
    technologies: ["Go", "Node.js", "MongoDB"],
    number: "02",
  },
  {
    icon: Gamepad2,
    title: "Game Modification",
    description:
      "Mengeksplorasi struktur file game, mengedit resource, dan mencoba berbagai modifikasi.",
    technologies: ["Reverse Engineering", "Binary Files", "Testing"],
    number: "03",
  },
  {
    icon: Languages,
    title: "Game Translation",
    description:
      "Menerjemahkan dialog game ke bahasa Indonesia dengan menjaga format, kode kontrol, dan konteks.",
    technologies: ["Text Extraction", "Localization", "Python"],
    number: "04",
  },
];

const principles = [
  {
    icon: Rocket,
    title: "Terus Berkembang",
    description:
      "Setiap proyek adalah kesempatan untuk mempelajari sesuatu yang baru.",
  },
  {
    icon: Wrench,
    title: "Belajar dengan Praktik",
    description:
      "Memahami teknologi lebih dalam dengan membangun dan menguji proyek nyata.",
  },
  {
    icon: Sparkles,
    title: "Kreativitas Tanpa Batas",
    description:
      "Menggabungkan ketertarikan pada teknologi, game, dan eksplorasi ide.",
  },
];

export default function AboutPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden">
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[130px]" />
        <div className="absolute right-[-10rem] top-[45rem] h-80 w-80 rounded-full bg-cyan-500/10 blur-[110px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.16)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.16)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        {/* Hero */}
        <section className="relative">
          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div>
              <Badge
                variant="outline"
                className="mb-6 border-blue-400/30 bg-blue-400/5 px-4 py-1.5 text-blue-400"
              >
                <span className="mr-2 size-2 animate-pulse rounded-full bg-blue-400" />
                ABOUT AEROXEE
              </Badge>

              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Membangun sesuatu,
                <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                  satu proyek
                  <br className="hidden sm:block" /> dalam satu waktu.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                Selamat datang di AEROXEE, ruang pribadi untuk belajar,
                bereksperimen, dan berbagi perjalanan di dunia pemrograman
                web serta modifikasi game. Di sini, rasa ingin tahu
                diubah menjadi proyek nyata.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button className="group">
                  <Link href="/games" className="flex items-center">
                    Jelajahi Proyek
                    <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>

                <Button variant="outline">
                  <Link href="/contact" className="flex items-center">
                    Hubungi Saya
                    <ArrowDownRight className="ml-2 size-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Decorative identity card */}
            <div className="relative mx-auto w-full max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-transparent to-cyan-400/10 blur-2xl"
              />

              <Card className="relative overflow-hidden rounded-2xl border-blue-400/20 bg-card/80 shadow-2xl shadow-blue-950/20 backdrop-blur">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent" />

                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-red-400" />
                      <span className="size-2 rounded-full bg-yellow-400" />
                      <span className="size-2 rounded-full bg-green-400" />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      aeroxee.my.id
                    </span>
                  </div>

                  <div className="py-12 text-center sm:py-14">
                    <div className="relative mx-auto flex size-24 items-center justify-center rounded-3xl border border-blue-400/30 bg-gradient-to-br from-blue-500/20 to-cyan-400/5 shadow-lg shadow-blue-500/10">
                      <Code2 className="size-12 text-blue-400" />
                      <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-lg border border-blue-400/30 bg-background">
                        <Sparkles className="size-4 text-cyan-300" />
                      </span>
                    </div>

                    <h2 className="mt-6 text-3xl font-bold tracking-[0.15em]">
                      AEROXEE
                    </h2>

                    <p className="mt-3 text-sm text-muted-foreground">
                      Code · Create · Explore
                    </p>
                  </div>

                  <div className="space-y-3 rounded-xl border border-border/70 bg-background/60 p-4 font-mono text-xs sm:text-sm">
                    <p>
                      <span className="text-blue-400">const</span>{" "}
                      <span className="text-cyan-300">passion</span>{" "}
                      = <span className="text-green-400">"technology"</span>;
                    </p>
                    <p>
                      <span className="text-blue-400">const</span>{" "}
                      <span className="text-cyan-300">goal</span>{" "}
                      = <span className="text-green-400">"keep building"</span>;
                    </p>
                    <p className="text-muted-foreground">
                      {"// "}Learning never stops.
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-blue-400" />
                      Always learning
                    </span>
                    <span>Est. with curiosity</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="my-20 h-px bg-gradient-to-r from-transparent via-border to-transparent sm:my-24" />

        {/* Skills */}
        <section>
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.2em] text-blue-400">
              WHAT I DO
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Hal yang saya eksplorasi.
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Dari menulis kode hingga membongkar format file game,
              saya menikmati proses memahami bagaimana sesuatu bekerja.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <Card
                  key={skill.number}
                  className="group relative overflow-hidden border-border/70 bg-card/60 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-card"
                >
                  <CardContent className="p-6 sm:p-7">
                    <div className="flex items-start justify-between">
                      <div className="flex size-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-blue-400 transition-colors group-hover:bg-blue-400/15">
                        <Icon className="size-6" />
                      </div>
                      <span className="font-mono text-sm text-muted-foreground/50">
                        /{skill.number}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-semibold">
                      {skill.title}
                    </h3>

                    <p className="mt-3 leading-7 text-muted-foreground">
                      {skill.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {skill.technologies.map((technology) => (
                        <Badge
                          key={technology}
                          variant="secondary"
                          className="border border-border/60 bg-muted/50 font-normal"
                        >
                          {technology}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Philosophy */}
        <section className="mt-20 sm:mt-24">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.2em] text-blue-400">
              MY APPROACH
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Bukan sekadar menulis kode.
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Yang terpenting bukan hanya hasil akhirnya, tetapi juga
              proses belajar dan pengalaman yang didapatkan sepanjang jalan.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <div
                  key={principle.title}
                  className="rounded-xl border border-border/70 bg-card/40 p-6 transition-colors hover:border-blue-400/30"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="size-6 text-blue-400" />
                    <span className="font-mono text-xs text-muted-foreground">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-semibold">
                    {principle.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-20 sm:mt-24">
          <div className="relative overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-500/10 via-card to-cyan-500/5 p-7 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-24 size-72 rounded-full border border-blue-400/10"
            />
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-12 size-48 rounded-full border border-cyan-400/10"
            />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <Badge
                  variant="outline"
                  className="border-blue-400/30 text-blue-400"
                >
                  LET&apos;S BUILD SOMETHING
                </Badge>

                <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                  Punya ide yang menarik?
                </h2>

                <p className="mt-3 leading-7 text-muted-foreground">
                  Jelajahi proyek yang sedang saya kerjakan atau
                  hubungi saya untuk berbagi ide dan berdiskusi.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3">
                <Button>
                  <Link href="/games" className="flex items-center">
                    Lihat Proyek
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>

                <Button variant="outline" className="flex items-center">
                  <Link href="/contact">
                    Kontak
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
