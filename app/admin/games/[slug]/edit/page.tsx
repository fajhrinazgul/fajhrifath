
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { getAdminSession } from "@/lib/admin-auth";
import { getDatabase } from "@/lib/mongodb";
import type { GameProject } from "@/types/game";
import { updateGame } from "../../actions";

export const dynamic = "force-dynamic";

type Props = {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ error?: string }>;
};

export default async function EditGamePage({
    params,
    searchParams,
}: Props) {
    const session = await getAdminSession();

    if (!session) {
        redirect("/admin/login");
    }

    const { slug } = await params;
    const { error } = await searchParams;

    const db = await getDatabase();
    const game = await db.collection<GameProject>("games").findOne({ slug });

    if (!game) {
        notFound();
    }

    const inputClass =
        "mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-100 outline-none focus:border-sky-500";

    const labelClass = "block text-sm font-medium text-zinc-300";

    const errorMessages: Record<string, string> = {
        required: "Lengkapi semua kolom wajib.",
        slug: "Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung.",
        status: "Status game tidak valid.",
        invalid: "Ada data yang melebihi batas atau formatnya tidak valid.",
        url: "Pastikan semua URL menggunakan alamat HTTP atau HTTPS yang valid.",
        duplicate: "Slug tersebut sudah digunakan oleh proyek lain.",
    };

    const changelogText = (game.changelog ?? [])
        .map(
            (entry) =>
                `${entry.version} | ${entry.date} | ${entry.changes.join("; ")}`
        )
        .join("\n");

    return (
        <main className="min-h-screen bg-zinc-950 px-4 py-10 text-zinc-100 sm:px-6">
            <div className="mx-auto max-w-3xl">
                <Link
                    href="/admin/games"
                    className="text-sm text-sky-400 hover:text-sky-300"
                >
                    ← Kembali ke daftar game
                </Link>

                <h1 className="mt-5 text-3xl font-bold">Edit Proyek Game</h1>
                <p className="mt-2 text-sm text-zinc-400">
                    Perubahan akan disimpan ke database proyek game.
                </p>

                {error && (
                    <div className="mt-6 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
                        {errorMessages[error] ?? "Terjadi kesalahan."}
                    </div>
                )}

                <form
                    action={updateGame}
                    className="mt-8 space-y-6 rounded-xl border border-zinc-800 bg-zinc-900 p-5 sm:p-7"
                >
                    <input
                        type="hidden"
                        name="originalSlug"
                        value={game.slug}
                    />

                    <div>
                        <label className={labelClass}>Judul game *</label>
                        <input
                            name="title"
                            required
                            maxLength={150}
                            defaultValue={game.title}
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className={labelClass}>Slug URL *</label>
                        <input
                            name="slug"
                            required
                            maxLength={150}
                            pattern="[a-z0-9]+(-[a-z0-9]+)*"
                            defaultValue={game.slug}
                            className={inputClass}
                        />
                        <p className="mt-1 text-xs text-zinc-500">
                            Contoh: persona-3-fes-indonesia
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className={labelClass}>Jenis game *</label>
                            <input
                                name="type"
                                required
                                maxLength={80}
                                defaultValue={game.type}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Status *</label>
                            <select
                                name="status"
                                defaultValue={game.status}
                                className={inputClass}
                            >
                                <option value="beta">Beta</option>
                                <option value="completed">Selesai</option>
                                <option value="development">Dalam Pengembangan</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>Versi *</label>
                            <input
                                name="version"
                                required
                                maxLength={40}
                                defaultValue={game.version}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Platform *</label>
                            <input
                                name="platform"
                                required
                                maxLength={150}
                                defaultValue={game.platform}
                                className={inputClass}
                            />
                        </div>
                    </div>

                    <div>
                        <label className={labelClass}>Bahasa *</label>
                        <input
                            name="language"
                            required
                            maxLength={100}
                            defaultValue={game.language}
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className={labelClass}>Deskripsi singkat *</label>
                        <textarea
                            name="description"
                            required
                            maxLength={1000}
                            rows={3}
                            defaultValue={game.description}
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className={labelClass}>URL thumbnail</label>
                        <input
                            name="thumbnail"
                            type="url"
                            defaultValue={game.thumbnail}
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className={labelClass}>Screenshot (satu URL per baris)</label>
                        <textarea
                            name="screenshots"
                            rows={4}
                            defaultValue={(game.screenshots ?? []).join("\n")}
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className={labelClass}>Persyaratan (satu per baris)</label>
                        <textarea
                            name="requirements"
                            rows={4}
                            defaultValue={(game.requirements ?? []).join("\n")}
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className={labelClass}>
                            Tautan unduhan (Label | URL, satu per baris)
                        </label>
                        <textarea
                            name="downloadLinks"
                            rows={4}
                            defaultValue={(game.downloadLinks ?? [])
                                .map((item) => `${item.label} | ${item.url}`)
                                .join("\n")}
                            className={inputClass}
                            placeholder={"Google Drive | https://...\nMirror | https://..."}
                        />
                    </div>

                    <div>
                        <label className={labelClass}>
                            Changelog (Versi | Tanggal | Perubahan; perubahan berikutnya)
                        </label>
                        <textarea
                            name="changelog"
                            rows={5}
                            defaultValue={changelogText}
                            className={inputClass}
                            placeholder="1.0.0 | 2026-11-29 | Rilis awal; Perbaikan bug"
                        />
                        <p className="mt-1 text-xs text-zinc-500">
                            Satu versi per baris. Gunakan format tanggal YYYY-MM-DD.
                        </p>
                    </div>

                    <div>
                        <label className={labelClass}>Konten detail (Markdown)</label>
                        <textarea
                            name="markdown"
                            rows={10}
                            defaultValue={game.markdown}
                            className={inputClass}
                            placeholder="## Tentang proyek ini"
                        />
                    </div>

                    <div>
                        <label className={labelClass}>Publikasi</label>
                        <select
                            name="published"
                            defaultValue={String(game.published)}
                            className={inputClass}
                        >
                            <option value="false">Draft — tidak tampil di halaman publik</option>
                            <option value="true">Publikasikan</option>
                        </select>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <button
                            type="submit"
                            className="rounded-lg bg-sky-500 px-5 py-3 font-medium text-white transition hover:bg-sky-400"
                        >
                            Simpan Perubahan
                        </button>

                        <Link
                            href="/admin/games"
                            className="rounded-lg border border-zinc-700 px-5 py-3 text-center text-sm text-zinc-300 hover:bg-zinc-800"
                        >
                            Batal
                        </Link>
                    </div>
                </form>
            </div>
        </main>
    );
}
