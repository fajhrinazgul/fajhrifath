
export default function BlogDetailLoading() {
    return (
        <main className="min-h-screen bg-[#080b14] text-slate-100">
            <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
                {/* Tombol kembali */}
                <div className="h-5 w-32 animate-pulse rounded bg-sky-400/20" />

                {/* Header artikel */}
                <header className="mt-8 animate-pulse">
                    {/* Kategori */}
                    <div className="mb-4 h-3 w-28 rounded bg-sky-400/20" />

                    {/* Judul */}
                    <div className="space-y-3">
                        <div className="h-9 w-full rounded-lg bg-white/10 sm:h-12" />
                        <div className="h-9 w-4/5 rounded-lg bg-white/10 sm:h-12" />
                    </div>

                    {/* Deskripsi */}
                    <div className="mt-5 space-y-2">
                        <div className="h-4 w-full rounded bg-white/[0.06]" />
                        <div className="h-4 w-full rounded bg-white/[0.06]" />
                        <div className="h-4 w-3/5 rounded bg-white/[0.06]" />
                    </div>

                    {/* Tanggal dan kunjungan */}
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                        <div className="h-4 w-28 rounded bg-white/[0.06]" />
                        <div className="h-4 w-24 rounded bg-white/[0.06]" />
                    </div>
                </header>

                {/* Thumbnail artikel */}
                <div className="mt-8 aspect-video w-full animate-pulse rounded-2xl border border-white/10 bg-gradient-to-br from-sky-500/10 via-white/[0.04] to-white/[0.02]" />

                {/* Tag artikel */}
                <div className="mt-6 flex animate-pulse flex-wrap gap-2">
                    <div className="h-7 w-20 rounded-full bg-sky-400/10" />
                    <div className="h-7 w-24 rounded-full bg-sky-400/10" />
                    <div className="h-7 w-16 rounded-full bg-sky-400/10" />
                </div>

                {/* Isi artikel / Markdown */}
                <section
                    className="mt-10 animate-pulse space-y-6"
                    aria-label="Memuat isi artikel"
                    aria-busy="true"
                >
                    {/* Paragraf pertama */}
                    <div className="space-y-3">
                        <div className="h-4 w-full rounded bg-white/[0.07]" />
                        <div className="h-4 w-full rounded bg-white/[0.07]" />
                        <div className="h-4 w-11/12 rounded bg-white/[0.07]" />
                        <div className="h-4 w-4/5 rounded bg-white/[0.07]" />
                    </div>

                    {/* Subjudul */}
                    <div className="h-7 w-3/5 rounded-lg bg-white/10" />

                    {/* Paragraf kedua */}
                    <div className="space-y-3">
                        <div className="h-4 w-full rounded bg-white/[0.07]" />
                        <div className="h-4 w-11/12 rounded bg-white/[0.07]" />
                        <div className="h-4 w-full rounded bg-white/[0.07]" />
                        <div className="h-4 w-2/3 rounded bg-white/[0.07]" />
                    </div>

                    {/* Blok kode */}
                    <div className="space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                        <div className="h-3 w-2/3 rounded bg-sky-400/10" />
                        <div className="h-3 w-4/5 rounded bg-white/[0.06]" />
                        <div className="h-3 w-1/2 rounded bg-white/[0.06]" />
                        <div className="h-3 w-3/4 rounded bg-white/[0.06]" />
                    </div>

                    {/* Paragraf ketiga */}
                    <div className="space-y-3">
                        <div className="h-4 w-full rounded bg-white/[0.07]" />
                        <div className="h-4 w-full rounded bg-white/[0.07]" />
                        <div className="h-4 w-4/5 rounded bg-white/[0.07]" />
                    </div>
                </section>

                {/* Footer artikel */}
                <footer className="mt-14 border-t border-white/10 pt-6">
                    <div className="h-5 w-48 animate-pulse rounded bg-sky-400/15" />
                </footer>
            </article>
        </main>
    );
}
