
import {
    ArrowLeft,
    Gamepad2,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardHeader,
} from "@/components/ui/card";

function Skeleton({
    className = "",
}: {
    className?: string;
}) {
    return (
        <div
            className={`animate-pulse rounded-md bg-muted ${className}`}
        />
    );
}

export default function GameDetailLoading() {
    return (
        <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
            {/* Tombol kembali */}
            <div className="mb-6 flex items-center gap-2">
                <ArrowLeft className="h-4 w-4 text-muted-foreground" />
                <Skeleton className="h-4 w-32" />
            </div>

            {/* Header dan informasi game */}
            <article>
                <div className="overflow-hidden rounded-2xl border border-border bg-card">
                    <div className="relative aspect-video w-full bg-muted/70">
                        <div className="flex size-full items-center justify-center">
                            <Gamepad2 className="h-12 w-12 text-muted-foreground/30" />
                        </div>
                    </div>

                    <div className="space-y-5 p-5 sm:p-8">
                        <div className="flex flex-wrap gap-2">
                            <Badge variant="outline">Memuat status</Badge>
                            <Badge variant="outline">Memuat kategori</Badge>
                        </div>

                        <Skeleton className="h-9 w-3/4 max-w-lg sm:h-11" />

                        <div className="max-w-3xl space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-5/6" />
                            <Skeleton className="h-4 w-2/3" />
                        </div>

                        <div className="grid gap-5 border-t border-border pt-5 sm:grid-cols-3">
                            {["Versi", "Platform", "Bahasa"].map((label) => (
                                <div key={label} className="flex items-center gap-3">
                                    <Skeleton className="h-5 w-5 rounded-full" />
                                    <div className="flex-1 space-y-2">
                                        <p className="text-sm text-muted-foreground">
                                            {label}
                                        </p>
                                        <Skeleton className="h-4 w-24" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Konten utama dan sidebar */}
                <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_300px]">
                    <div className="min-w-0 space-y-8">
                        {/* Tentang proyek */}
                        <section className="rounded-xl border border-border bg-card p-5 sm:p-7">
                            <Skeleton className="mb-6 h-6 w-44" />

                            <div className="space-y-3">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-11/12" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-4/5" />
                                <Skeleton className="mt-6 h-6 w-2/5" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-5/6" />
                            </div>
                        </section>

                        {/* Screenshot */}
                        <section>
                            <Skeleton className="mb-4 h-6 w-32" />
                            <div className="grid gap-4 sm:grid-cols-2">
                                {Array.from({ length: 2 }, (_, index) => (
                                    <Skeleton
                                        key={index}
                                        className="aspect-video w-full rounded-xl"
                                    />
                                ))}
                            </div>
                        </section>

                        {/* Riwayat versi */}
                        <section>
                            <Skeleton className="mb-4 h-6 w-36" />

                            <div className="space-y-4">
                                {Array.from({ length: 2 }, (_, index) => (
                                    <Card key={index}>
                                        <CardHeader className="space-y-3">
                                            <div className="flex items-center justify-between gap-3">
                                                <Skeleton className="h-5 w-28" />
                                                <Skeleton className="h-4 w-24" />
                                            </div>
                                        </CardHeader>
                                        <CardContent className="space-y-3">
                                            <Skeleton className="h-4 w-full" />
                                            <Skeleton className="h-4 w-4/5" />
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <aside className="space-y-6">
                        <Card>
                            <CardHeader>
                                <Skeleton className="h-6 w-24" />
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Skeleton className="h-10 w-full rounded-md" />
                                <Skeleton className="h-10 w-full rounded-md" />
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <Skeleton className="h-6 w-32" />
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {Array.from({ length: 4 }, (_, index) => (
                                    <div key={index} className="flex gap-2">
                                        <Skeleton className="mt-1 h-4 w-4 rounded-full" />
                                        <Skeleton className="h-4 flex-1" />
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </aside>
                </div>
            </article>

            {/* Komentar */}
            <section className="mt-10 space-y-5">
                <Skeleton className="h-7 w-40" />
                <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
                    <Skeleton className="mb-4 h-10 w-full" />
                    <Skeleton className="mb-4 h-28 w-full" />
                    <Skeleton className="h-10 w-32 rounded-md" />
                </div>
                <div className="space-y-4">
                    {Array.from({ length: 2 }, (_, index) => (
                        <div
                            key={index}
                            className="rounded-xl border border-border bg-card p-5"
                        >
                            <Skeleton className="mb-3 h-4 w-32" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="mt-2 h-4 w-3/4" />
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
