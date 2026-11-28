
import Link from "next/link";
import { redirect } from "next/navigation";

import { getDatabase } from "@/lib/mongodb";
import { getAdminSession } from "@/lib/admin-auth";
import AdminDeleteArticleButton from "@/components/admin-delete-article-button";

export const dynamic = "force-dynamic";

export default async function AdminArticlesPage() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  const db = await getDatabase();

  const articles = await db
    .collection("articles")
    .find(
      {},
      {
        projection: {
          title: 1,
          slug: 1,
          status: 1,
          updatedAt: 1,
        },
      },
    )
    .sort({ updatedAt: -1 })
    .limit(100)
    .toArray();

  return (
    <main className="min-h-screen bg-[#070b14] px-4 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/admin"
              className="text-sm text-sky-400 hover:text-sky-300"
            >
              ← Dashboard
            </Link>

            <h1 className="mt-3 text-3xl font-bold">Artikel</h1>

            <p className="mt-2 text-slate-400">
              Kelola artikel dan draft AEROXEE.
            </p>
          </div>

          <Link
            href="/admin/articles/new"
            className="rounded-lg bg-sky-500 px-4 py-3 font-semibold text-slate-950 hover:bg-sky-400"
          >
            + Artikel Baru
          </Link>
        </div>

        <div className="mt-8 overflow-hidden rounded-xl border border-slate-800">
          {articles.length === 0 ? (
            <div className="p-8 text-center">
              <h2 className="text-lg font-semibold">
                Belum ada artikel
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Buat artikel pertamamu untuk mulai mengisi blog.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-800">
              {articles.map((article) => (
                <div
                  key={article._id.toString()}
                  className="flex flex-wrap items-center justify-between gap-4 bg-[#0d1422] p-5"
                >
                  <div className="min-w-0">
                    <h2 className="font-semibold">
                      {String(article.title)}
                    </h2>
                    

                    <p className="mt-1 break-all text-sm text-slate-400">
                      /blog/{String(article.slug)}
                    </p>

                    <p className="mt-2 text-xs text-slate-500">
                      Diperbarui:{" "}
                      {article.updatedAt instanceof Date
                        ? article.updatedAt.toLocaleDateString("id-ID")
                        : "Belum tersedia"}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    
                  <span
                    className={`flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                      article.status === "published"
                        ? "bg-emerald-400/10 text-emerald-400"
                        : "bg-amber-400/10 text-amber-400"
                    }`}
                  >
                    {article.status === "published"
                      ? "Published"
                      : "Draft"}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/admin/articles/${article._id.toString()}/edit`}
                      className="rounded-lg border px-3 py-2 text-sm"
                    >
                      Edit
                    </Link>

                    <AdminDeleteArticleButton
                      id={article._id.toString()}
                      title={article.title}
                    />
                  </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
