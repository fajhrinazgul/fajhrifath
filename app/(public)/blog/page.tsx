
import Link from "next/link";
import { getDatabase } from "@/lib/mongodb";
import type { Article } from "@/types/articles";

export const metadata = {
  title: "Blog | AEROXEE",
  description:
    "Artikel, cerita, pemrograman, dan modifikasi game dari AEROXEE.",
};

type Props = {
  searchParams: Promise<{
    q?: string | string[];
    page?: string | string[];
  }>;
};

const PAGE_SIZE = 9;

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function getSingleValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

function buildPageUrl(page: number, query: string) {
  const params = new URLSearchParams();

  if (query) params.set("q", query);
  if (page > 1) params.set("page", String(page));

  const search = params.toString();
  return search ? `/blog?${search}` : "/blog";
}

export default async function BlogPage({ searchParams }: Props) {
  const params = await searchParams;

  const query = (getSingleValue(params.q) ?? "")
    .trim()
    .slice(0, 100);

  const requestedPage = Number(getSingleValue(params.page) ?? "1");
  const currentPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;

  const db = await getDatabase();
  const articles = db.collection<Article>("articles");

  const filter: Record<string, unknown> = {
    status: "published",
  };

  if (query) {
    const safeQuery = escapeRegex(query);

    filter.$or = [
      { title: { $regex: safeQuery, $options: "i" } },
      { description: { $regex: safeQuery, $options: "i" } },
      { category: { $regex: safeQuery, $options: "i" } },
      { tags: { $regex: safeQuery, $options: "i" } },
    ];
  }

  const totalArticles = await articles.countDocuments(filter);
  const totalPages = Math.ceil(totalArticles / PAGE_SIZE);
  const page = Math.min(currentPage, Math.max(totalPages, 1));
  const skip = (page - 1) * PAGE_SIZE;

  const results = await articles
    .find(filter)
    .sort({ publishedAt: -1, createdAt: -1, _id: -1 })
    .skip(skip)
    .limit(PAGE_SIZE)
    .toArray();

  return (
    <main className="min-h-screen bg-[#080b14] text-slate-100">
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <header className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-sky-400">
            AEROXEE JOURNAL
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Blog & Cerita
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            Catatan perjalanan, pemrograman, eksperimen,
            dan proyek modifikasi game.
          </p>
        </header>

        <form
          action="/blog"
          method="GET"
          className="mb-8 flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="search"
            name="q"
            defaultValue={query}
            maxLength={100}
            placeholder="Cari artikel, kategori, atau tag..."
            aria-label="Cari artikel"
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none transition placeholder:text-slate-500 focus:border-sky-400/60"
          />

          <button
            type="submit"
            className="rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            Cari Artikel
          </button>

          {query && (
            <Link
              href="/blog"
              className="rounded-xl border border-white/10 px-5 py-3 text-center text-sm text-slate-300 hover:bg-white/5"
            >
              Reset
            </Link>
          )}
        </form>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-400">
          <p>
            {query
              ? `Hasil pencarian untuk "${query}"`
              : "Semua artikel"}
          </p>
          <p>{totalArticles} artikel</p>
        </div>

        {results.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center">
            <h2 className="text-xl font-semibold">
              {query ? "Artikel tidak ditemukan" : "Belum ada artikel"}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              {query
                ? "Coba kata kunci lain atau periksa ejaan pencarianmu."
                : "Artikel yang sudah diterbitkan akan muncul di sini."}
            </p>

            {query && (
              <Link
                href="/blog"
                className="mt-5 inline-block text-sm text-sky-400 hover:text-sky-300"
              >
                Lihat semua artikel
              </Link>
            )}
          </div>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((article) => (
                <article
                  key={article._id.toString()}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-1 hover:border-sky-400/40"
                >
                  {article.thumbnail && (
                    <Link
                      href={`/blog/${article.slug}`}
                      aria-label={`Baca ${article.title}`}
                    >
                      <img
                        src={article.thumbnail}
                        alt={article.title}
                        loading="lazy"
                        className="aspect-video w-full object-cover"
                      />
                    </Link>
                  )}

                  <div className="p-5">
                    {article.category && (
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-sky-400">
                        {article.category}
                      </p>
                    )}

                    <h2 className="text-xl font-semibold leading-snug transition group-hover:text-sky-300">
                      <Link href={`/blog/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h2>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">
                      {article.description}
                    </p>

                    {article.tags?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {article.tags.slice(0, 3).map((tag: any, index: any) => (
                          <span
                            key={`${tag}-${index}`}
                            className="rounded-full border border-white/10 px-2 py-1 text-xs text-slate-400"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <time className="text-xs text-slate-500">
                        {(article.publishedAt ?? article.createdAt)
                          .toISOString()
                          .slice(0, 10)
                          .split("-")
                          .reverse()
                          .join("-")}
                      </time>

                      <Link
                        href={`/blog/${article.slug}`}
                        className="text-sm font-medium text-sky-400 hover:text-sky-300"
                      >
                        Baca artikel →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {totalPages > 1 && (
              <nav
                aria-label="Navigasi halaman artikel"
                className="mt-10 flex flex-wrap items-center justify-center gap-2"
              >
                {page > 1 && (
                  <Link
                    href={buildPageUrl(page - 1, query)}
                    className="rounded-lg border border-white/10 px-4 py-2 text-sm hover:border-sky-400/50"
                  >
                    ← Sebelumnya
                  </Link>
                )}

                {Array.from({ length: totalPages }, (_, index) => index + 1)
                  .filter(
                    (number) =>
                      number === 1 ||
                      number === totalPages ||
                      Math.abs(number - page) <= 2,
                  )
                  .map((number, index, visiblePages) => (
                    <span key={number} className="contents">
                      {index > 0 &&
                        number - visiblePages[index - 1] > 1 && (
                          <span className="px-1 text-slate-500">…</span>
                        )}

                      <Link
                        href={buildPageUrl(number, query)}
                        aria-current={number === page ? "page" : undefined}
                        className={`rounded-lg border px-4 py-2 text-sm ${
                          number === page
                            ? "border-sky-400 bg-sky-400/10 text-sky-300"
                            : "border-white/10 text-slate-300 hover:border-sky-400/50"
                        }`}
                      >
                        {number}
                      </Link>
                    </span>
                  ))}

                {page < totalPages && (
                  <Link
                    href={buildPageUrl(page + 1, query)}
                    className="rounded-lg border border-white/10 px-4 py-2 text-sm hover:border-sky-400/50"
                  >
                    Berikutnya →
                  </Link>
                )}
              </nav>
            )}
          </>
        )}
      </section>
    </main>
  );
}
