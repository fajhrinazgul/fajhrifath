
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  Code2,
  Gamepad2,
  Terminal,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const projects = [
  {
    title: "Persona 3 FES — Indonesian Translation",
    description:
      "Proyek translasi dialog, menu, dan teks game ke bahasa Indonesia.",
    status: "Beta",
    category: "Game Translation",
    slug: "persona-3-fes",
  },
  {
    title: "Shin Megami Tensei III: Nocturne",
    description:
      "Eksplorasi teks game dan eksperimen modifikasi untuk lokalisasi.",
    status: "Dalam Pengembangan",
    category: "Game Modding",
    slug: "smt-nocturne",
  },
];

const articles = [
  {
    title: "Memulai Perjalanan Modifikasi Game",
    description:
      "Catatan awal tentang ekstraksi teks, format file, dan proses translasi.",
    category: "Game Modding",
    date: "Segera hadir",
  },
  {
    title: "Membangun Proyek Web dengan Next.js",
    description:
      "Eksperimen membangun website personal menggunakan teknologi web modern.",
    category: "Web Development",
    date: "Segera hadir",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Badge variant="outline" className="mb-6 gap-2 rounded-full px-3 py-1">
              <span className="size-2 rounded-full bg-primary" />
              Personal Blog &amp; Game Projects
            </Badge>

            <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Coding ideas.
              <br />
              <span className="text-primary">Gaming passion.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              Selamat datang di AEROXEE. Tempat saya berbagi perjalanan
              pemrograman, menulis artikel, dan mendokumentasikan proyek
              modifikasi serta translasi game.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/games">
                <Button size="lg" >
                  <Gamepad2 className="mr-2 size-4" />
                  Jelajahi Proyek
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              </Link>
              <Link href="/blog">
                <Button variant="outline" size="lg" >
                  Baca Blog
                </Button>
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Code2 className="size-4 text-primary" />
                Web Development
              </span>
              <span className="flex items-center gap-2">
                <Gamepad2 className="size-4 text-primary" />
                Game Translation
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-primary/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-card/80 p-6 shadow-2xl sm:p-8">
              <div className="flex items-center gap-2 border-b border-border pb-5">
                <span className="size-3 rounded-full bg-red-400" />
                <span className="size-3 rounded-full bg-yellow-400" />
                <span className="size-3 rounded-full bg-green-400" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">
                  aeroxee@dev:~
                </span>
              </div>
              <div className="space-y-4 py-7 font-mono text-sm">
                <p className="text-muted-foreground">
                  <span className="text-primary">$</span> whoami
                </p>
                <p className="text-lg font-semibold">Game Modder &amp; Developer</p>
                <p className="text-muted-foreground">
                  <span className="text-primary">$</span> cat interests.txt
                </p>
                <div className="space-y-2 pl-4 text-muted-foreground">
                  <p>→ Web development</p>
                  <p>→ Game text translation</p>
                  <p>→ Reverse engineering</p>
                  <p>→ Learning new technologies</p>
                </div>
                <p className="pt-2 text-primary">
                  <Terminal className="mr-2 inline size-4" />
                  Building something meaningful_
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-card/30">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-medium text-primary">SHOWCASE</p>
              <h2 className="text-2xl font-bold sm:text-3xl">Proyek Game</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Eksperimen dan proyek translasi game.
              </p>
            </div>
            <Link href="/games">
              <Button variant="ghost" className="shrink-0">
                  Semua proyek <ArrowDownRight className="ml-2 size-4" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <Card key={project.slug} className="border-white/10 bg-card/70">
                <CardHeader>
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <Badge variant="secondary">{project.category}</Badge>
                    <Badge variant="outline">{project.status}</Badge>
                  </div>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription className="leading-6">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={`/games/${project.slug}`}>
                    <Button variant="outline" size="sm" >
                        Detail proyek <ArrowRight className="ml-2 size-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-primary">FROM THE BLOG</p>
          <h2 className="text-2xl font-bold sm:text-3xl">Artikel Terbaru</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Catatan belajar, tutorial, dan cerita di balik proyek.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {articles.map((article) => (
            <Card key={article.title} className="border-white/10 bg-card/50">
              <CardHeader>
                <Badge variant="outline" className="w-fit">
                  {article.category}
                </Badge>
                <CardTitle className="pt-2">{article.title}</CardTitle>
                <CardDescription className="leading-6">
                  {article.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                {article.date}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
