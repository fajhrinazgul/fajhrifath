
"use client";

import { useCallback, useEffect, useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";
import {
    LogIn,
    LogOut,
    MessageCircle,
    Reply,
    Send,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type GameComment = {
    id: string;
    userId: string | null;
    name: string;
    image: string | null;
    content: string;
    parentId: string | null;
    createdAt: string;
};

type Props = {
    slug: string;
};

export function GameComments({ slug }: Props) {
    const { data: session, status } = useSession();

    const [comments, setComments] = useState<GameComment[]>([]);
    const [content, setContent] = useState("");
    const [replyTo, setReplyTo] = useState<GameComment | null>(null);
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const loadComments = useCallback(async () => {
        try {
            setError("");

            const response = await fetch(
                `/api/games/${encodeURIComponent(slug)}/comments`,
                { cache: "no-store" },
            );
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Gagal mengambil komentar.");
            }

            setComments(data.comments);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Gagal mengambil komentar.",
            );
        } finally {
            setLoading(false);
        }
    }, [slug]);

    useEffect(() => {
        void loadComments();
    }, [loadComments]);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        setSuccess("");

        if (!session?.user) {
            setError("Silakan login dengan Google terlebih dahulu.");
            return;
        }

        if (!content.trim()) {
            setError("Komentar wajib diisi.");
            return;
        }

        setSending(true);

        try {
            const response = await fetch(
                `/api/games/${encodeURIComponent(slug)}/comments`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        content: content.trim(),
                        parentId: replyTo?.id ?? null,
                    }),
                },
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Gagal mengirim komentar.");
            }

            setContent("");
            setReplyTo(null);
            setSuccess(
                data.message ||
                "Komentar terkirim dan menunggu persetujuan admin.",
            );
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Terjadi kesalahan saat mengirim komentar.",
            );
        } finally {
            setSending(false);
        }
    }

    const rootComments = comments.filter((comment) => !comment.parentId);

    const repliesByParent = comments.reduce<Record<string, GameComment[]>>(
        (groups, comment) => {
            if (comment.parentId) {
                (groups[comment.parentId] ??= []).push(comment);
            }

            return groups;
        },
        {},
    );

    function startReply(comment: GameComment) {
        setReplyTo(comment);
        setContent("");
        setError("");
        setSuccess("");

        document
            .getElementById(`game-comment-form-${slug}`)
            ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    function renderComment(comment: GameComment, isReply = false) {
        return (
            <article
                key={comment.id}
                className={`rounded-xl border border-border bg-card p-4 sm:p-5 ${isReply ? "mt-3" : ""
                    }`}
            >
                <div className="flex items-start gap-3">
                    {comment.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={comment.image}
                            alt=""
                            className="h-10 w-10 shrink-0 rounded-full object-cover"
                        />
                    ) : (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-500/10 font-semibold text-blue-400">
                            {comment.name.charAt(0).toUpperCase()}
                        </div>
                    )}

                    <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <p className="font-medium">{comment.name}</p>
                            <time className="text-xs text-muted-foreground">
                                {new Date(comment.createdAt).toLocaleString(
                                    "id-ID",
                                    {
                                        dateStyle: "medium",
                                        timeStyle: "short",
                                    },
                                )}
                            </time>
                        </div>

                        <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-7 text-muted-foreground">
                            {comment.content}
                        </p>

                        {!isReply && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="mt-2 -ml-2"
                                onClick={() => startReply(comment)}
                            >
                                <Reply className="mr-2 h-4 w-4" />
                                Balas
                            </Button>
                        )}

                        {!isReply &&
                            (repliesByParent[comment.id] ?? []).map((reply) =>
                                renderComment(reply, true),
                            )}
                    </div>
                </div>
            </article>
        );
    }

    const isLoggedIn = status === "authenticated" && !!session?.user;

    return (
        <section className="space-y-6">
            <div className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-blue-400" />
                <h2 className="text-xl font-semibold">Diskusi</h2>
                <span className="text-sm text-muted-foreground">
                    ({comments.length})
                </span>
            </div>

            <form
                id={`game-comment-form-${slug}`}
                onSubmit={handleSubmit}
                className="space-y-4 rounded-xl border border-border bg-card p-5"
            >
                {status === "loading" ? (
                    <p className="text-sm text-muted-foreground">
                        Memeriksa sesi login...
                    </p>
                ) : isLoggedIn ? (
                    <>
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex min-w-0 items-center gap-3">
                                {session.user.image ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                        src={session.user.image}
                                        alt=""
                                        className="h-10 w-10 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/10">
                                        {session.user.name?.charAt(0) || "U"}
                                    </div>
                                )}

                                <div className="min-w-0">
                                    <p className="truncate font-medium">
                                        {session.user.name || "Pengguna Google"}
                                    </p>
                                    <p className="truncate text-xs text-muted-foreground">
                                        {session.user.email}
                                    </p>
                                </div>
                            </div>

                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => signOut()}
                            >
                                <LogOut className="mr-2 h-4 w-4" />
                                Keluar
                            </Button>
                        </div>

                        {replyTo && (
                            <div className="flex items-center justify-between rounded-lg bg-blue-500/10 p-3 text-sm">
                                <span>
                                    Membalas <strong>{replyTo.name}</strong>
                                </span>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setReplyTo(null)}
                                >
                                    Batal
                                </Button>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label
                                htmlFor={`comment-content-${slug}`}
                                className="text-sm font-medium"
                            >
                                {replyTo ? "Balasan" : "Komentar"}
                            </label>

                            <Textarea
                                id={`comment-content-${slug}`}
                                value={content}
                                onChange={(event) =>
                                    setContent(event.target.value)
                                }
                                placeholder={
                                    replyTo
                                        ? `Balas komentar ${replyTo.name}...`
                                        : "Bagikan pendapatmu tentang proyek ini..."
                                }
                                maxLength={1000}
                                rows={4}
                                required
                            />

                            <p className="text-right text-xs text-muted-foreground">
                                {content.length}/1000 karakter
                            </p>
                        </div>

                        <Button type="submit" disabled={sending}>
                            <Send className="mr-2 h-4 w-4" />
                            {sending
                                ? "Mengirim..."
                                : replyTo
                                    ? "Kirim Balasan"
                                    : "Kirim Komentar"}
                        </Button>
                    </>
                ) : (
                    <div className="space-y-3">
                        <p className="text-sm text-muted-foreground">
                            Login dengan Google untuk menulis komentar dan
                            membalas diskusi.
                        </p>

                        <Button
                            type="button"
                            onClick={() =>
                                signIn("google", {
                                    redirectTo: window.location.href,
                                })
                            }
                        >
                            <LogIn className="mr-2 h-4 w-4" />
                            Login dengan Google
                        </Button>
                    </div>
                )}

                {error && (
                    <p role="alert" className="text-sm text-red-400">
                        {error}
                    </p>
                )}

                {success && (
                    <p role="status" className="text-sm text-green-400">
                        {success}
                    </p>
                )}
            </form>

            <div className="space-y-4">
                {loading ? (
                    <p className="text-sm text-muted-foreground">
                        Memuat komentar...
                    </p>
                ) : rootComments.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                        Belum ada komentar. Jadilah yang pertama berdiskusi!
                    </p>
                ) : (
                    rootComments.map((comment) => renderComment(comment))
                )}
            </div>
        </section>
    );
}
