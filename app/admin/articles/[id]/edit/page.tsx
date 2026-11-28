
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ObjectId } from "mongodb";

import { getDatabase } from "@/lib/mongodb";
import { getAdminSession } from "@/lib/admin-auth";
import { updateArticle } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  const { id } = await params;

  if (!ObjectId.isValid(id)) {
    notFound();
  }

  const db = await getDatabase();

  const article = await db.collection("articles").findOne({
    _id: new ObjectId(id),
  });

  if (!article) {
    notFound();
  }

  const tags = Array.isArray(article.tags)
    ? article.tags.join(", ")
    : "";

  return (
    <main className="min-h-screen bg-[#070b14] px-4 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/admin/articles"
          className="text-sm text-sky-400 hover:text-sky-300"
        >
          ← Kembali ke artikel
        </Link>

        <h1 className="mt-4 text-3xl font-bold">Edit Artikel</h1>
        <p className="mt-2 text-slate-400">
          Perubahan akan disimpan ke MongoDB.
        </p>

        <form action={updateArticle} className="mt-8 space-y-6">
          <input type="hidden" name="id" value={id} />

          <div>
            <label htmlFor="title" className="mb-2 block text-sm">
              Judul *
            </label>
            <input
              id="title"
              name="title"
              required
              maxLength={150}
              defaultValue={String(article.title ?? "")}
              className="w-full rounded-lg border border-slate-700 bg-[#0d1422] px-4 py-3 outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label htmlFor="description" className="mb-2 block text-sm">
              Deskripsi
            </label>
            <textarea
              id="description"
              name="description"
              maxLength={300}
              rows={3}
              defaultValue={String(article.description ?? "")}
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
              defaultValue={String(article.category ?? "")}
              className="w-full rounded-lg border border-slate-700 bg-[#0d1422] px-4 py-3 outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label htmlFor="tags" className="mb-2 block text-sm">
              Tags
            </label>
            <input
              id="tags"
              name="tags"
              defaultValue={tags}
              className="w-full rounded-lg border border-slate-700 bg-[#0d1422] px-4 py-3 outline-none focus:border-sky-400"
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
              defaultValue={String(article.thumbnail ?? "")}
              className="w-full rounded-lg border border-slate-700 bg-[#0d1422] px-4 py-3 outline-none focus:border-sky-400"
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
              rows={20}
              defaultValue={String(article.markdown ?? "")}
              className="w-full rounded-lg border border-slate-700 bg-[#0d1422] px-4 py-3 font-mono text-sm leading-6 outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label htmlFor="status" className="mb-2 block text-sm">
              Status
            </label>
            <select
              id="status"
              name="status"
              defaultValue={
                article.status === "published" ? "published" : "draft"
              }
              className="w-full rounded-lg border border-slate-700 bg-[#0d1422] px-4 py-3 outline-none focus:border-sky-400"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>

          <button
            type="submit"
            className="rounded-lg bg-sky-500 px-5 py-3 font-semibold text-slate-950 hover:bg-sky-400"
          >
            Simpan Perubahan
          </button>
        </form>
      </div>
    </main>
  );
}
