
import Link from "next/link";
import { notFound } from "next/navigation";
import { ObjectId } from "mongodb";
import { marked } from "marked";
import DOMPurify from "isomorphic-dompurify";

import { getDatabase } from "@/lib/mongodb";
import type { Article } from "@/types/articles";
import Image from "next/image";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const db = await getDatabase();

  const article = await db.collection<Article>("articles").findOne({
    slug,
    status: "published",
  });

  if (!article) {
    return { title: "Artikel tidak ditemukan | AEROXEE" };
  }

  return {
    title: `${article.title} | AEROXEE`,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      images: article.thumbnail ? [article.thumbnail] : [],
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const db = await getDatabase();
  const articles = db.collection<Article>("articles");

  const article = await articles.findOne({
    slug,
    status: "published",
  });

  if (!article) notFound();

  // Naikkan jumlah kunjungan hanya setelah artikel ditemukan.
  // Kunjungan bot atau refresh juga dapat ikut terhitung.
  if (article._id instanceof ObjectId) {
    await articles.updateOne(
      { _id: article._id, status: "published" },
      { $inc: { views: 1 } },
    );
  }

  const markdownHtml = await marked.parse(article.markdown || "");
  const safeHtml = DOMPurify.sanitize(markdownHtml);

  const publishedDate = article.publishedAt ?? article.createdAt;

  return (
    <main className="min-h-screen bg-[#080b14] text-slate-100">
      <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-sky-400 transition hover:text-sky-300"
        >
          <span aria-hidden="true">←</span>
          Kembali ke blog
        </Link>

        <header className="mt-8">
          {article.category && (
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
              {article.category}
            </p>
          )}

          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {article.title}
          </h1>

          {article.description && (
            <p className="mt-5 text-base leading-7 text-slate-400 sm:text-lg">
              {article.description}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
            <time dateTime={publishedDate.toISOString()}>
              {publishedDate.toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>

            <span aria-hidden="true">·</span>
            <span>{article.views + 1} kunjungan</span>
          </div>
        </header>

        {article.thumbnail && (
          <img
            src={article.thumbnail}
            alt={article.title}
            className="mt-8 aspect-video w-full rounded-2xl border border-white/10 object-cover"
          />
        )}

        {article.tags?.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {article.tags.map((tag, index) => (
              <span
                key={`${tag}-${index}`}
                className="rounded-full border border-sky-400/20 bg-sky-400/5 px-3 py-1 text-xs text-sky-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div
          className="prose prose-invert mt-10 max-w-none
            prose-headings:font-semibold prose-headings:tracking-tight
            prose-a:text-sky-400 prose-a:no-underline hover:prose-a:underline
            prose-blockquote:border-sky-400
            prose-pre:overflow-x-auto prose-pre:rounded-xl
            prose-code:text-sky-300
            prose-img:rounded-xl
            prose-hr:border-white/10"
          dangerouslySetInnerHTML={{ __html: safeHtml }}
        />

        <footer className="mt-14 border-t border-white/10 pt-6">
          <Link
            href="/blog"
            className="text-sm font-medium text-sky-400 hover:text-sky-300"
          >
            ← Jelajahi artikel lainnya
          </Link>
        </footer>
      </article>
    </main>
  );
}
