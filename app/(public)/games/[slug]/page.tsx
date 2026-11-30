
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import DOMPurify from "isomorphic-dompurify";
import {
    ArrowLeft,
    CalendarDays,
    Download,
    Gamepad2,
    Languages,
    Monitor,
} from "lucide-react";

import { getDatabase } from "@/lib/mongodb";
import type { GameProject } from "@/types/game";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { GameComments } from "@/components/games/game-comments";

export const dynamic = "force-dynamic";

type PageProps = {
    params: Promise<{ slug: string }>;
};

async function getGame(slug: string) {
    const db = await getDatabase();

    return db.collection<GameProject>("games").findOne({
        slug,
        published: true,
    });
}

export async function generateMetadata({
    params,
}: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const game = await getGame(slug);

    if (!game) {
        return { title: "Game Tidak Ditemukan" };
    }

    return {
        title: game.title,
        description: game.description,
    };
}

const statusLabels: Record<string, string> = {
    beta: "Beta",
    completed: "Selesai",
    development: "Dalam Pengembangan",
};

export default async function GameDetailPage({ params }: PageProps) {
    const { slug } = await params;
    const game = await getGame(slug);

    if (!game) {
        notFound();
    }

    const markdownHtml = DOMPurify.sanitize(
        await marked.parse(game.markdown || ""),
    );

    return (
        <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
            <Link href="/games">
                <Button variant="ghost" className="mb-6">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Kembali ke Games
                </Button>
            </Link>

            <article>
                <div className="overflow-hidden rounded-2xl border border-border bg-card">
                    <img
                        src={game.thumbnail}
                        alt={game.title}
                        className="aspect-video w-full object-cover"
                    />

                    <div className="space-y-5 p-5 sm:p-8">
                        <div className="flex flex-wrap items-center gap-2">
                            <Badge>
                                {statusLabels[game.status] ?? game.status}
                            </Badge>
                            <Badge variant="outline">{game.type}</Badge>
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            {game.title}
                        </h1>

                        <p className="max-w-3xl leading-7 text-muted-foreground">
                            {game.description}
                        </p>

                        <div className="grid gap-4 border-t border-border pt-5 sm:grid-cols-3">
                            <div className="flex items-center gap-3">
                                <Gamepad2 className="h-5 w-5 text-blue-400" />
                                <div>
                                    <p className="text-sm text-muted-foreground">Versi</p>
                                    <p className="font-medium">{game.version}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Monitor className="h-5 w-5 text-blue-400" />
                                <div>
                                    <p className="text-sm text-muted-foreground">Platform</p>
                                    <p className="font-medium">{game.platform}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Languages className="h-5 w-5 text-blue-400" />
                                <div>
                                    <p className="text-sm text-muted-foreground">Bahasa</p>
                                    <p className="font-medium">{game.language}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_300px]">
                    <div className="min-w-0 space-y-8">
                        <section className="rounded-xl border border-border bg-card p-5 sm:p-7">
                            <h2 className="mb-5 text-xl font-semibold">
                                Tentang Proyek
                            </h2>

                            <div
                                className="prose prose-invert max-w-none break-words
                  prose-headings:font-semibold
                  prose-a:text-blue-400
                  prose-code:text-blue-300
                  prose-li:my-1"
                                dangerouslySetInnerHTML={{ __html: markdownHtml }}
                            />
                        </section>

                        {game.screenshots.length > 0 && (
                            <section>
                                <h2 className="mb-4 text-xl font-semibold">
                                    Screenshot
                                </h2>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    {game.screenshots.map((image, index) => (
                                        <a
                                            key={`${image}-${index}`}
                                            href={image}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="overflow-hidden rounded-xl border border-border"
                                        >
                                            <img
                                                src={image}
                                                alt={`${game.title} screenshot ${index + 1}`}
                                                className="aspect-video w-full object-cover transition hover:scale-105"
                                            />
                                        </a>
                                    ))}
                                </div>
                            </section>
                        )}

                        <section>
                            <h2 className="mb-4 text-xl font-semibold">
                                Riwayat Versi
                            </h2>

                            {game.changelog.length > 0 ? (
                                <div className="space-y-4">
                                    {game.changelog.map((entry, index) => (
                                        <Card key={`${entry.version}-${index}`}>
                                            <CardHeader>
                                                <CardTitle className="flex flex-wrap items-center justify-between gap-2 text-base">
                                                    <span>Versi {entry.version}</span>
                                                    <span className="flex items-center gap-2 text-sm font-normal text-muted-foreground">
                                                        <CalendarDays className="h-4 w-4" />
                                                        {entry.date}
                                                    </span>
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <ul className="list-inside list-disc space-y-2 text-sm text-muted-foreground">
                                                    {entry.changes.map((change, changeIndex) => (
                                                        <li key={changeIndex}>{change}</li>
                                                    ))}
                                                </ul>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    Belum ada riwayat versi.
                                </p>
                            )}
                        </section>
                    </div>

                    <aside className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Unduhan</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {game.downloadLinks.length > 0 ? (
                                    game.downloadLinks.map((download, index) => (
                                        <Button
                                            key={`${download.url}-${index}`}
                                            className="w-full"
                                        >
                                            <a
                                                href={download.url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="flex gap-2"
                                            >
                                                <Download className="mr-2 h-4 w-4" />
                                                {download.label}
                                            </a>
                                        </Button>
                                    ))
                                ) : (
                                    <p className="text-sm text-muted-foreground">
                                        Unduhan belum tersedia.
                                    </p>
                                )}
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Persyaratan</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {game.requirements.length > 0 ? (
                                    <ul className="list-inside list-disc space-y-2 text-sm text-muted-foreground">
                                        {game.requirements.map((requirement, index) => (
                                            <li key={index}>{requirement}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-sm text-muted-foreground">
                                        Informasi persyaratan belum tersedia.
                                    </p>
                                )}
                            </CardContent>
                        </Card>
                    </aside>
                </div>
            </article>

            <div className="mt-10">
                <GameComments slug={game.slug} />
            </div>
        </main>
    );
}
