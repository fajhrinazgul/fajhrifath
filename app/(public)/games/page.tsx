
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Gamepad2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Game Projects",
  description: "Portofolio modifikasi dan translasi game AEROXEE.",
};

const games = [
  {
    slug: "persona-3-fes",
    title: "Persona 3 FES",
    type: "Translasi Bahasa Indonesia",
    status: "Beta",
    description:
      "Proyek translasi dialog dan teks game ke bahasa Indonesia.",
  },
  {
    slug: "smt-nocturne",
    title: "Shin Megami Tensei III: Nocturne",
    type: "Game Modding",
    status: "Dalam Pengembangan",
    description:
      "Eksperimen ekstraksi teks, modifikasi file, dan lokalisasi game.",
  },
];

export default function GamesPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <Badge variant="outline" className="mb-4">PROJECT SHOWCASE</Badge>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Game Projects
      </h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
        Proyek translasi dan modifikasi game yang sedang saya kerjakan,
        termasuk informasi versi, kompatibilitas, dan petunjuk pemasangan.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {games.map((game) => (
          <Card key={game.slug} className="border-white/10 bg-card/60">
            <CardHeader>
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Gamepad2 className="size-5" />
                <span className="text-sm">{game.type}</span>
              </div>
              <CardTitle>{game.title}</CardTitle>
              <CardDescription className="leading-6">
                {game.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between gap-3">
              <Badge variant="secondary">{game.status}</Badge>
              <Link href={`/games/${game.slug}`}>
                <Button variant="outline" size="sm">
                    Lihat detail <ArrowRight className="ml-2 size-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="mt-8 text-sm text-muted-foreground">
        Catatan: daftar ini masih data contoh dan akan dipindahkan ke MongoDB.
      </p>
    </section>
  );
}
