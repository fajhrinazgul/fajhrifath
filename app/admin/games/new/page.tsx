
import Link from "next/link";
import { redirect } from "next/navigation";

import { getAdminSession } from "@/lib/admin-auth";
import { createGame } from "../actions";

export const dynamic = "force-dynamic";

type PageProps = {
    searchParams: Promise<{
        created?: string;
        error?: string;
    }>;
};

const inputClass =
    "mt-2 w-full rounded-lg border border-slate-700 bg-[#070b14] px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-sky-500";

const labelClass = "block text-sm font-medium text-slate-200";

const errorMessages: Record<string, string> = {
    required: "Mohon lengkapi semua informasi wajib.",
    slug: "Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung.",
    status: "Status proyek tidak valid.",
    length: "Ada kolom yang melewati batas panjang atau jumlah item.",
    "image-url": "URL thumbnail dan screenshot harus berupa URL HTTP/HTTPS yang valid.",
    "download-format": "Format unduhan harus: Nama Unduhan | URL.",
    "download-url": "Nama atau URL unduhan tidak valid.",
    duplicate: "Slug tersebut sudah digunakan oleh proyek lain.",
};

export default async function NewGamePage({ searchParams }: PageProps) {
    const session = await getAdminSession();

    if (!session) {
        redirect("/admin/login");
    }

    const params = await searchParams;
    const errorMessage = params.error
        ? errorMessages[params.error] ?? "Gagal menyimpan proyek."
        : null;

    return (
        <main className="min-h-screen bg-[#070b14] px-4 py-10 text-white">
            <div className="mx-auto max-w-3xl">
                <Link
                    href="/admin"
                    className="text-sm text-sky-400 hover:text-sky-300"
                >
                    ← Kembali ke Dashboard
                </Link>

                <div className="mt-6">
                    <p className="text-sm font-semibold tracking-widest text-sky-400">
                        AEROXEE / ADMIN / GAMES
                    </p>
                    <h1 className="mt-2 text-3xl font-bold">
                        Tambah Proyek Game
                    </h1>
                    <p className="mt-2 text-sm text-slate-400">
                        Isi informasi proyek yang ingin dimasukkan ke katalog.
                    </p>
                </div>

                {params.created === "1" && (
                    <div className="mt-6 rounded-lg border border-emerald-800 bg-emerald-950/40 p-4 text-sm text-emerald-300">
                        Proyek berhasil disimpan.{" "}
                        <Link href="/games" className="underline">
                            Lihat katalog game
                        </Link>
                    </div>
                )}

                {errorMessage && (
                    <div role="alert" className="mt-6 rounded-lg border border-red-900 bg-red-950/40 p-4 text-sm text-red-300">
                        {errorMessage}
                    </div>
                )}

                <form
                    action={createGame}
                    className="mt-8 space-y-8"
                >
                    <section className="space-y-5 rounded-xl border border-slate-800 bg-[#0d1422] p-5 sm:p-7">
                        <h2 className="text-lg font-semibold">Informasi Utama</h2>

                        <div>
                            <label htmlFor="title" className={labelClass}>
                                Judul game *
                            </label>
                            <input id="title" name="title" className={inputClass} maxLength={150} required placeholder="Contoh: Persona 3 FES" />
                        </div>

                        <div>
                            <label htmlFor="slug" className={labelClass}>
                                Slug URL *
                            </label>
                            <input id="slug" name="slug" className={inputClass} maxLength={160} required pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="persona-3-fes" />
                            <p className="mt-1 text-xs text-slate-500">
                                URL akan menjadi /games/slug. Gunakan huruf kecil dan tanda hubung.
                            </p>
                        </div>

                        <div>
                            <label htmlFor="type" className={labelClass}>
                                Kategori proyek *
                            </label>
                            <input id="type" name="type" className={inputClass} maxLength={100} required placeholder="Contoh: Translasi Bahasa Indonesia" />
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label htmlFor="status" className={labelClass}>
                                    Status *
                                </label>
                                <select id="status" name="status" className={inputClass} defaultValue="development">
                                    <option value="development">Dalam Pengembangan</option>
                                    <option value="beta">Beta</option>
                                    <option value="completed">Selesai</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="version" className={labelClass}>
                                    Versi *
                                </label>
                                <input id="version" name="version" className={inputClass} maxLength={50} required defaultValue="0.1.0" />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="description" className={labelClass}>
                                Deskripsi singkat *
                            </label>
                            <textarea id="description" name="description" className={inputClass} rows={3} maxLength={500} required placeholder="Jelaskan proyek game ini secara singkat." />
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label htmlFor="platform" className={labelClass}>
                                    Platform *
                                </label>
                                <input id="platform" name="platform" className={inputClass} maxLength={100} required placeholder="PlayStation 2, PC, dan lainnya" />
                            </div>

                            <div>
                                <label htmlFor="language" className={labelClass}>
                                    Bahasa *
                                </label>
                                <input id="language" name="language" className={inputClass} maxLength={100} required defaultValue="Bahasa Indonesia" />
                            </div>
                        </div>
                    </section>

                    <section className="space-y-5 rounded-xl border border-slate-800 bg-[#0d1422] p-5 sm:p-7">
                        <h2 className="text-lg font-semibold">Media dan Detail</h2>

                        <div>
                            <label htmlFor="thumbnail" className={labelClass}>
                                URL thumbnail *
                            </label>
                            <input id="thumbnail" name="thumbnail" type="url" className={inputClass} required placeholder="https://example.com/thumbnail.jpg" />
                            <p className="mt-1 text-xs text-slate-500">
                                Gunakan URL gambar publik. Upload gambar belum disediakan.
                            </p>
                        </div>

                        <div>
                            <label htmlFor="screenshots" className={labelClass}>
                                URL screenshot
                            </label>
                            <textarea id="screenshots" name="screenshots" className={inputClass} rows={3} placeholder={"https://example.com/screenshot-1.jpg\nhttps://example.com/screenshot-2.jpg"} />
                            <p className="mt-1 text-xs text-slate-500">
                                Satu URL gambar per baris.
                            </p>
                        </div>

                        <div>
                            <label htmlFor="markdown" className={labelClass}>
                                Detail proyek (Markdown)
                            </label>
                            <textarea id="markdown" name="markdown" className={inputClass} rows={10} maxLength={30000} placeholder={"## Tentang Proyek\n\nJelaskan proyek di sini.\n\n## Cara Instalasi\n\n1. Buat cadangan file asli.\n2. Ikuti petunjuk pemasangan."} />
                        </div>

                        <div>
                            <label htmlFor="requirements" className={labelClass}>
                                Persyaratan
                            </label>
                            <textarea id="requirements" name="requirements" className={inputClass} rows={4} placeholder={"Game versi yang kompatibel\nCadangan file asli"} />
                            <p className="mt-1 text-xs text-slate-500">
                                Satu persyaratan per baris.
                            </p>
                        </div>
                    </section>

                    <section className="space-y-5 rounded-xl border border-slate-800 bg-[#0d1422] p-5 sm:p-7">
                        <h2 className="text-lg font-semibold">Unduhan dan Publikasi</h2>

                        <div>
                            <label htmlFor="downloadLinks" className={labelClass}>
                                Tautan unduhan
                            </label>
                            <textarea id="downloadLinks" name="downloadLinks" className={inputClass} rows={3} placeholder={"Patch Bahasa Indonesia | https://example.com/patch.zip\nPanduan Instalasi | https://example.com/guide"} />
                            <p className="mt-1 text-xs text-slate-500">
                                Satu tautan per baris dengan format Nama Unduhan | URL.
                            </p>
                        </div>

                        <div>
                            <label htmlFor="published" className={labelClass}>
                                Status publikasi
                            </label>
                            <select id="published" name="published" className={inputClass} defaultValue="false">
                                <option value="false">Draft — hanya disimpan</option>
                                <option value="true">Terbitkan — tampil di katalog</option>
                            </select>
                        </div>
                    </section>

                    <div className="flex flex-wrap gap-3">
                        <button
                            type="submit"
                            className="rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400"
                        >
                            Simpan Proyek
                        </button>

                        <Link
                            href="/admin"
                            className="rounded-lg border border-slate-700 px-5 py-3 text-sm font-medium text-slate-300 hover:bg-slate-800"
                        >
                            Batal
                        </Link>
                    </div>
                </form>
            </div>
        </main>
    );
}
