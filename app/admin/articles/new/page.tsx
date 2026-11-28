
import Link from "next/link";
import { redirect } from "next/navigation";

import { getAdminSession } from "@/lib/admin-auth";
import { createArticle } from "../actions";

export const dynamic = "force-dynamic";

export default async function NewArticlePage() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-[#070b14] px-4 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/admin/articles"
          className="text-sm text-sky-400 hover:text-sky-300"
        >
          ← Kembali ke artikel
        </Link>

        <h1 className="mt-4 text-3xl font-bold">Artikel Baru</h1>

        <p className="mt-2 text-slate-400">
          Tulis artikel dan simpan sebagai draft atau terbitkan.
        </p>

        <form action={createArticle} className="mt-8 space-y-6">
          <div>
            <label htmlFor="title" className="mb-2 block text-sm">
              Judul *
            </label>
            <input
              id="title"
              name="title"
              required
              maxLength={150}
              className="w-full rounded-lg border border-slate-700 bg-[#0d1422] px-4 py-3 outline-none focus:border-sky-400"
              placeholder="Contoh: Proses Menerjemahkan Persona 3 FES"
            />
          </div>

          <div>
            <label htmlFor="description" className="mb-2 block text-sm">
              Deskripsi singkat
            </label>
            <textarea
              id="description"
              name="description"
              maxLength={300}
              rows={3}
              className="w-full rounded-lg border border-slate-700 bg-[#0d1422] px-4 py-3 outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label htmlFor="category" className="mb-2 block text-sm">
              Kategori
            </label>
            <input
              id="category"
              name="category"
              maxLength={60}
              className="w-full rounded-lg border border-slate-700 bg-[#0d1422] px-4 py-3 outline-none focus:border-sky-400"
              placeholder="Game Translation"
            />
          </div>

          <div>
            <label htmlFor="tags" className="mb-2 block text-sm">
              Tags (pisahkan dengan koma)
            </label>
            <input
              id="tags"
              name="tags"
              className="w-full rounded-lg border border-slate-700 bg-[#0d1422] px-4 py-3 outline-none focus:border-sky-400"
              placeholder="Persona 3, Translation, Modding"
            />
          </div>

          <div>
            <label htmlFor="thumbnail" className="mb-2 block text-sm">
              URL thumbnail
            </label>
            <input
              id="thumbnail"
              name="thumbnail"
              type="url"
              maxLength={1000}
              className="w-full rounded-lg border border-slate-700 bg-[#0d1422] px-4 py-3 outline-none focus:border-sky-400"
              placeholder="https://..."
            />
          </div>

          <div>
            <label htmlFor="markdown" className="mb-2 block text-sm">
              Konten Markdown *
            </label>
            <textarea
              id="markdown"
              name="markdown"
              required
              maxLength={200000}
              rows={18}
              className="w-full rounded-lg border border-slate-700 bg-[#0d1422] px-4 py-3 font-mono text-sm leading-6 outline-none focus:border-sky-400"
              placeholder={"# Judul artikel\n\nTulis artikelmu di sini...\n\n## Bagian pertama"}
            />
            <p className="mt-2 text-xs text-slate-500">
              Markdown: gunakan # untuk judul, **teks** untuk tebal,
              dan - untuk daftar.
            </p>
          </div>

          <div>
            <label htmlFor="status" className="mb-2 block text-sm">
              Status
            </label>
            <select
              id="status"
              name="status"
              defaultValue="draft"
              className="w-full rounded-lg border border-slate-700 bg-[#0d1422] px-4 py-3 outline-none focus:border-sky-400"
            >
              <option value="draft">Simpan sebagai draft</option>
              <option value="published">Terbitkan sekarang</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-lg bg-sky-500 px-5 py-3 font-semibold text-slate-950 hover:bg-sky-400"
            >
              Simpan Artikel
            </button>

            <Link
              href="/admin/articles"
              className="rounded-lg border border-slate-700 px-5 py-3 text-slate-300 hover:border-slate-500"
            >
              Batal
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
