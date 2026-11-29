
import Link from "next/link";
import { ObjectId } from "mongodb";
import { redirect } from "next/navigation";

import { getAdminSession } from "@/lib/admin-auth";
import { getDatabase } from "@/lib/mongodb";
import type { GameComment } from "@/types/game-comment";

import {
    approveGameComment,
    deleteGameComment,
} from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminCommentsPage() {
    const session = await getAdminSession();

    if (!session) {
        redirect("/admin/login");
    }

    const db = await getDatabase();

    const comments = await db
        .collection<GameComment>("game_comments")
        .find({})
        .sort({ createdAt: -1 })
        .limit(100)
        .toArray();

    const pendingCount = comments.filter(
        (comment) => !comment.approved,
    ).length;

    return (
        <main className="min-h-screen bg-[#070b14] px-4 py-10 text-white">
            <div className="mx-auto max-w-5xl">
                <Link
                    href="/admin"
                    className="text-sm text-sky-400 hover:text-sky-300"
                >
                    ← Kembali ke Dashboard
                </Link>

                <div className="mt-6">
                    <p className="text-sm font-semibold tracking-widest text-sky-400">
                        AEROXEE / ADMIN
                    </p>

                    <h1 className="mt-2 text-3xl font-bold">
                        Moderasi Komentar
                    </h1>

                    <p className="mt-2 text-slate-400">
                        Kelola komentar pengunjung pada proyek game.
                    </p>

                    <p className="mt-4 text-sm text-amber-300">
                        {pendingCount} komentar menunggu persetujuan
                        dari {comments.length} komentar terbaru.
                    </p>
                </div>

                <div className="mt-8 space-y-4">
                    {comments.length === 0 ? (
                        <div className="rounded-xl border border-slate-800 bg-[#0d1422] p-8 text-center">
                            <p className="text-slate-400">
                                Belum ada komentar.
                            </p>
                        </div>
                    ) : (
                        comments.map((comment) => (
                            <article
                                key={comment._id?.toString()}
                                className="rounded-xl border border-slate-800 bg-[#0d1422] p-5"
                            >
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h2 className="font-semibold">
                                            {comment.name}
                                        </h2>

                                        <p className="mt-1 text-xs text-slate-400">
                                            Game: {comment.gameSlug}
                                        </p>

                                        <p className="mt-1 text-xs text-slate-500">
                                            {new Date(comment.createdAt).toLocaleString(
                                                "id-ID",
                                                {
                                                    dateStyle: "medium",
                                                    timeStyle: "short",
                                                },
                                            )}
                                        </p>
                                    </div>

                                    <span
                                        className={
                                            comment.approved
                                                ? "rounded-full border border-emerald-800 px-3 py-1 text-xs text-emerald-300"
                                                : "rounded-full border border-amber-800 px-3 py-1 text-xs text-amber-300"
                                        }
                                    >
                                        {comment.approved
                                            ? "Disetujui"
                                            : "Menunggu Persetujuan"}
                                    </span>
                                </div>

                                <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-slate-300">
                                    {comment.content}
                                </p>

                                <div className="mt-5 flex flex-wrap gap-3">
                                    {!comment.approved && (
                                        <form action={approveGameComment}>
                                            <input
                                                type="hidden"
                                                name="id"
                                                value={comment._id?.toString()}
                                            />

                                            <button
                                                type="submit"
                                                className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-sky-400"
                                            >
                                                Setujui
                                            </button>
                                        </form>
                                    )}

                                    <form action={deleteGameComment}>
                                        <input
                                            type="hidden"
                                            name="id"
                                            value={comment._id?.toString()}
                                        />

                                        <button
                                            type="submit"
                                            className="rounded-lg border border-red-900 px-4 py-2 text-sm text-red-300 hover:bg-red-950"
                                        >
                                            Hapus
                                        </button>
                                    </form>
                                </div>
                            </article>
                        ))
                    )}
                </div>
            </div>
        </main>
    );
}
