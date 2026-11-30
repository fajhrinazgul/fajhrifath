
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Gamepad2, Search } from "lucide-react";

import { getDatabase } from "@/lib/mongodb";
import type { GameProject, GameStatus } from "@/types/game";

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

export const dynamic = "force-dynamic";

type GamesPageProps = {
  searchParams: Promise<{
    q?: string | string[];
    status?: string | string[];
  }>;
};

function getSingleValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

function getStatusLabel(status: GameStatus) {
  switch (status) {
    case "beta":
      return "Beta";
    case "completed":
      return "Selesai";
    case "development":
      return "Dalam Pengembangan";
  }
}

export default async function GamesPage({
  searchParams,
}: GamesPageProps) {
  const params = await searchParams;
  const query = (getSingleValue(params.q) ?? "").trim().slice(0, 100);

  const requestedStatus = getSingleValue(params.status);
  const validStatuses: GameStatus[] = [
    "beta",
    "completed",
    "development",
  ];

  const status = validStatuses.includes(requestedStatus as GameStatus)
    ? (requestedStatus as GameStatus)
    : "";

  const db = await getDatabase();

  const filter: {
    published: boolean;
    status?: GameStatus;
    $or?: Array<Record<string, unknown>>;
  } = {
    published: true,
  };

  if (status) {
    filter.status = status;
  }

  if (query) {
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    filter.$or = [
      { title: { $regex: safeQuery, $options: "i" } },
      { description: { $regex: safeQuery, $options: "i" } },
      { type: { $regex: safeQuery, $options: "i" } },
    ];
  }

  const games = await db
    .collection<GameProject>("games")
    .find(filter)
    .sort({ updatedAt: -1, createdAt: -1 })
    .toArray();

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <Badge variant="outline" className="mb-4">
        PROJECT SHOWCASE
      </Badge>

      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Game Projects
      </h1>

      <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
        Proyek translasi dan modifikasi game AEROXEE, lengkap dengan
        informasi versi, kompatibilitas, dan petunjuk pemasangan.
      </p>

      <form
        action="/games"
        method="GET"
        className="mt-8 flex flex-col gap-3 sm:flex-row"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Cari proyek game..."
            maxLength={100}
            className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        <select
          name="status"
          defaultValue={status}
          className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="">Semua status</option>
          <option value="beta">Beta</option>
          <option value="development">Dalam Pengembangan</option>
          <option value="completed">Selesai</option>
        </select>

        <Button type="submit">
          Cari proyek
        </Button>
      </form>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {games.length} proyek ditemukan
        </p>

        {(query || status) && (
          <Link
            href="/games"
            className="text-sm text-primary hover:underline"
          >
            Reset filter
          </Link>
        )}
      </div>

      {games.length > 0 ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {games.map((game) => (
            <Card
              key={game.slug}
              className="pt-0 overflow-hidden border-white/10 bg-card/60 transition-colors hover:border-primary/40"
            >
              {game.thumbnail && (
                <div className="aspect-video overflow-hidden bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={game.thumbnail}
                    alt={`Thumbnail ${game.title}`}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
              )}

              <CardHeader>
                <div className="mb-2 flex items-center gap-2 text-primary">
                  <Gamepad2 className="size-5 shrink-0" />
                  <span className="text-sm">{game.type}</span>
                </div>

                <CardTitle>{game.title}</CardTitle>

                <CardDescription className="leading-6">
                  {game.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex items-center justify-between gap-3">
                <Badge variant="secondary">
                  {getStatusLabel(game.status)}
                </Badge>

                <Link href={`/games/${game.slug}`}>
                  <Button variant="outline" size="sm" className="cursor-pointer">
                    Lihat detail
                    <ArrowRight className="ml-2 size-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-dashed border-white/15 px-6 py-16 text-center">
          <Gamepad2 className="mx-auto size-10 text-muted-foreground" />

          <h2 className="mt-4 text-lg font-semibold">
            Belum ada proyek ditemukan
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Coba kata kunci atau filter status lainnya.
          </p>
        </div>
      )}
    </section>
  );
}
