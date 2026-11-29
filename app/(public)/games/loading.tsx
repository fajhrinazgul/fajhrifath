
import { Gamepad2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
} from "@/components/ui/card";

export default function GamesLoading() {
    return (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            {/* Header */}
            <div className="animate-pulse">
                <Badge variant="outline" className="mb-4">
                    PROJECT SHOWCASE
                </Badge>

                <div className="h-10 w-64 max-w-full rounded-lg bg-muted sm:h-12 sm:w-80" />

                <div className="mt-4 max-w-2xl space-y-2">
                    <div className="h-4 w-full rounded bg-muted" />
                    <div className="h-4 w-4/5 rounded bg-muted" />
                </div>
            </div>

            {/* Form pencarian dan filter */}
            <div className="mt-8 flex animate-pulse flex-col gap-3 sm:flex-row">
                <div className="h-10 min-w-0 flex-1 rounded-md border border-input bg-muted/40" />
                <div className="h-10 rounded-md border border-input bg-muted/40 sm:w-48" />
                <div className="h-10 rounded-md bg-primary/20 sm:w-32" />
            </div>

            {/* Informasi jumlah proyek */}
            <div className="mt-6 flex animate-pulse items-center justify-between">
                <div className="h-4 w-32 rounded bg-muted" />
            </div>

            {/* Skeleton kartu game */}
            <div
                className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                aria-label="Memuat daftar proyek game"
                aria-busy="true"
            >
                {Array.from({ length: 6 }, (_, index) => (
                    <Card
                        key={index}
                        className="animate-pulse overflow-hidden border-white/10 bg-card/60"
                    >
                        {/* Thumbnail */}
                        <div className="aspect-video overflow-hidden bg-muted/70">
                            <div className="flex size-full items-center justify-center">
                                <Gamepad2 className="size-10 text-muted-foreground/30" />
                            </div>
                        </div>

                        <CardHeader>
                            {/* Jenis game */}
                            <div className="mb-2 flex items-center gap-2">
                                <div className="size-5 rounded bg-primary/20" />
                                <div className="h-4 w-28 rounded bg-muted" />
                            </div>

                            {/* Judul */}
                            <div className="space-y-2">
                                <div className="h-6 w-4/5 rounded bg-muted" />
                                <div className="h-6 w-2/3 rounded bg-muted" />
                            </div>

                            {/* Deskripsi */}
                            <CardDescription className="space-y-2 pt-2">
                                <div className="h-4 w-full rounded bg-muted" />
                                <div className="h-4 w-full rounded bg-muted" />
                                <div className="h-4 w-3/4 rounded bg-muted" />
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="flex items-center justify-between gap-3">
                            <div className="h-6 w-24 rounded-full bg-muted" />
                            <div className="h-9 w-32 rounded-md bg-primary/20" />
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
}
