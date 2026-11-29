
import Link from "next/link";
import { redirect } from "next/navigation";

import { getAdminSession } from "@/lib/admin-auth";
import { getDatabase } from "@/lib/mongodb";
import type { GameProject } from "@/types/game";
import { DeleteGameButton } from "@/components/admin/delete-game-button";

export const dynamic = "force-dynamic";

const statusLabels: Record<GameProject["status"], string> = {
    beta: "Beta",
    completed: "Selesai",
    development: "Dalam Pengembangan",
};

type Props = {
    searchParams: Promise<{
        deleted?: string;
        error?: string;
        updated?: string;
    }>;
};

export default async function AdminGamesPage({ searchParams }: Props) {
    const { deleted, error, updated } = await searchParams;
    const session = await getAdminSession();

    if (!session) {
        redirect("/admin/login");
    }

    const db = await getDatabase();

    const games = await db
        .collection<GameProject>("games")
        .find({})
        .sort({ updatedAt: -1, createdAt: -1 })
        .toArray();

    return (
        <main className="min-h-screen bg-zinc-950 px-4 py-10 text-zinc-100 sm:px-6">
            <div className="mx-auto max-w-5xl">
                {deleted === "1" && (
                    <p className="mb-5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300">
                        Game berhasil dihapus.
                    </p>
                )}

                {updated === "1" && (
                    <p className="mb-5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300">
                        Perubahan game berhasil disimpan.
                    </p>
                )}

                {error && (
                    <p className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
                        {error === "notfound"
                            ? "Game tidak ditemukan."
                            : "Permintaan tidak valid."}
                    </p>
                )}
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <Link
                            href="/admin"
                            className="mb-3 inline-block text-sm text-sky-400 hover:text-sky-300"
                        >
                            ← Kembali ke Dashboard
                        </Link>

                        <h1 className="text-3xl font-bold">
                            Pengelolaan Proyek Game
                        </h1>

                        <p className="mt-2 text-sm text-zinc-400">
                            Kelola daftar proyek game AEROXEE.
                        </p>
                    </div>

                    <Link
                        href="/admin/games/new"
                        className="inline-flex items-center justify-center rounded-lg bg-sky-500 px-4 py-2.5 font-medium text-white transition hover:bg-sky-400"
                    >
                        + Tambah Game
                    </Link>
                </div>

                <div className="mb-6 rounded-xl border border-zinc-800 bg-zinc-900 p-5">
                    <p className="text-sm text-zinc-400">Total proyek game</p>
                    <p className="mt-1 text-3xl font-bold">{games.length}</p>
                </div>

                {games.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-zinc-700 p-10 text-center">
                        <h2 className="text-lg font-semibold">
                            Belum ada proyek game
                        </h2>
                        <p className="mt-2 text-sm text-zinc-400">
                            Tambahkan game pertama melalui tombol di atas.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {games.map((game) => (
                            <article
                                key={game._id?.toString() ?? game.slug}
                                className="rounded-xl border border-zinc-800 bg-zinc-900 p-5"
                            >
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="min-w-0">
                                        <h2 className="break-words text-lg font-semibold">
                                            {game.title}
                                        </h2>

                                        <p className="mt-1 break-all text-sm text-zinc-500">
                                            /games/{game.slug}
                                        </p>

                                        <div className="mt-3 flex flex-wrap gap-2">
                                            <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs text-sky-300">
                                                {statusLabels[game.status] ?? game.status}
                                            </span>

                                            <span
                                                className={`rounded-full px-3 py-1 text-xs ${game.published
                                                    ? "bg-emerald-500/10 text-emerald-300"
                                                    : "bg-amber-500/10 text-amber-300"
                                                    }`}
                                            >
                                                {game.published ? "Dipublikasikan" : "Draft"}
                                            </span>
                                        </div>

                                        <p className="mt-3 text-xs text-zinc-500">
                                            Diperbarui:{" "}
                                            {new Date(game.updatedAt ?? game.createdAt).toLocaleDateString(
                                                "id-ID",
                                                {
                                                    day: "numeric",
                                                    month: "long",
                                                    year: "numeric",
                                                }
                                            )}
                                        </p>
                                    </div>



                                    <div className="flex shrink-0 flex-wrap gap-2">
                                        <Link
                                            href={`/admin/games/${game.slug}/edit`}
                                            className="rounded-lg bg-sky-500 px-4 py-2 text-center text-sm font-medium text-white transition hover:bg-sky-400"
                                        >
                                            Edit
                                        </Link>

                                        {game.published && (
                                            <Link
                                                href={`/games/${game.slug}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="rounded-lg border border-zinc-700 px-4 py-2 text-center text-sm text-zinc-200 transition hover:border-sky-500 hover:text-sky-300"
                                            >
                                                Lihat Halaman →
                                            </Link>
                                        )}

                                        <DeleteGameButton slug={game.slug} title={game.title} />
                                    </div>


                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
