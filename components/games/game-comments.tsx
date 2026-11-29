
"use client";

import { useCallback, useEffect, useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

type GameComment = {
    id: string;
    name: string;
    content: string;
    createdAt: string;
};

type Props = {
    slug: string;
};

export function GameComments({ slug }: Props) {
    const [comments, setComments] = useState<GameComment[]>([]);
    const [name, setName] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const loadComments = useCallback(async () => {
        try {
            const response = await fetch(
                `/api/games/${encodeURIComponent(slug)}/comments`,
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

        if (!name.trim() || !content.trim()) {
            setError("Nama dan komentar wajib diisi.");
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
                        name: name.trim(),
                        content: content.trim(),
                        website: "",
                    }),
                },
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Gagal mengirim komentar.");
            }

            setContent("");
            setSuccess(
                "Komentar terkirim dan sedang menunggu persetujuan admin.",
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
                onSubmit={handleSubmit}
                className="space-y-4 rounded-xl border border-border bg-card p-5"
            >
                <div className="space-y-2">
                    <label htmlFor={`comment-name-${slug}`} className="text-sm font-medium">
                        Nama
                    </label>
                    <Input
                        id={`comment-name-${slug}`}
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Masukkan nama"
                        maxLength={40}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor={`comment-content-${slug}`} className="text-sm font-medium">
                        Komentar
                    </label>
                    <Textarea
                        id={`comment-content-${slug}`}
                        value={content}
                        onChange={(event) => setContent(event.target.value)}
                        placeholder="Bagikan pendapatmu tentang proyek ini..."
                        maxLength={1000}
                        rows={4}
                        required
                    />
                    <p className="text-right text-xs text-muted-foreground">
                        {content.length}/1000 karakter
                    </p>
                </div>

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

                <Button type="submit" disabled={sending}>
                    <Send className="mr-2 h-4 w-4" />
                    {sending ? "Mengirim..." : "Kirim Komentar"}
                </Button>
            </form>

            <div className="space-y-4">
                {loading ? (
                    <p className="text-sm text-muted-foreground">
                        Memuat komentar...
                    </p>
                ) : comments.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                        Belum ada komentar. Jadilah yang pertama berdiskusi!
                    </p>
                ) : (
                    comments.map((comment) => (
                        <article
                            key={comment.id}
                            className="rounded-xl border border-border bg-card p-5"
                        >
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                <p className="font-medium">{comment.name}</p>
                                <time className="text-xs text-muted-foreground">
                                    {new Date(comment.createdAt).toLocaleString("id-ID", {
                                        dateStyle: "medium",
                                        timeStyle: "short",
                                    })}
                                </time>
                            </div>
                            <p className="whitespace-pre-wrap break-words text-sm leading-7 text-muted-foreground">
                                {comment.content}
                            </p>
                        </article>
                    ))
                )}
            </div>
        </section>
    );
}
