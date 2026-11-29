
export default function BlogLoading() {
    return (
        <main className="min-h-screen bg-[#080b14] text-slate-100">
            <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
                {/* Header */}
                <header className="mb-10 animate-pulse">
                    <div className="mb-4 h-4 w-36 rounded bg-sky-400/20" />

                    <div className="h-10 w-64 max-w-full rounded-lg bg-white/10 sm:h-12 sm:w-80" />

                    <div className="mt-4 max-w-2xl space-y-2">
                        <div className="h-4 w-full rounded bg-white/[0.06]" />
                        <div className="h-4 w-4/5 rounded bg-white/[0.06]" />
                    </div>
                </header>

                {/* Form pencarian */}
                <div className="mb-8 flex animate-pulse flex-col gap-3 sm:flex-row">
                    <div className="h-12 min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.03]" />
                    <div className="h-12 rounded-xl bg-sky-500/20 sm:w-36" />
                </div>

                {/* Informasi artikel */}
                <div className="mb-6 flex animate-pulse items-center justify-between gap-4">
                    <div className="h-4 w-32 rounded bg-white/[0.07]" />
                    <div className="h-4 w-20 rounded bg-white/[0.07]" />
                </div>

                {/* Skeleton kartu artikel */}
                <div
                    className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    aria-label="Memuat daftar artikel"
                    aria-busy="true"
                >
                    {Array.from({ length: 9 }, (_, index) => (
                        <article
                            key={index}
                            className="animate-pulse overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
                        >
                            {/* Thumbnail */}
                            <div className="aspect-video w-full bg-gradient-to-br from-sky-500/10 via-white/[0.04] to-white/[0.02]" />

                            <div className="p-5">
                                {/* Kategori */}
                                <div className="mb-3 h-3 w-24 rounded bg-sky-400/15" />

                                {/* Judul */}
                                <div className="space-y-2">
                                    <div className="h-5 w-full rounded bg-white/10" />
                                    <div className="h-5 w-3/4 rounded bg-white/10" />
                                </div>

                                {/* Deskripsi */}
                                <div className="mt-4 space-y-2">
                                    <div className="h-3 w-full rounded bg-white/[0.06]" />
                                    <div className="h-3 w-full rounded bg-white/[0.06]" />
                                    <div className="h-3 w-2/3 rounded bg-white/[0.06]" />
                                </div>

                                {/* Tag */}
                                <div className="mt-4 flex gap-2">
                                    <div className="h-6 w-16 rounded-full bg-white/[0.06]" />
                                    <div className="h-6 w-20 rounded-full bg-white/[0.06]" />
                                </div>

                                {/* Footer kartu */}
                                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                                    <div className="h-3 w-20 rounded bg-white/[0.06]" />
                                    <div className="h-4 w-24 rounded bg-sky-400/15" />
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}
