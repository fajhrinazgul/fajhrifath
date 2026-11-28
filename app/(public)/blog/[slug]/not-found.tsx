
import Link from "next/link";

export default function BlogNotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#080b14] px-5 text-center text-slate-100">
      <p className="text-sm font-semibold tracking-[0.25em] text-sky-400">
        ERROR 404
      </p>

      <h1 className="mt-4 text-3xl font-bold">
        Artikel tidak ditemukan
      </h1>

      <p className="mt-3 max-w-md text-slate-400">
        Artikel mungkin sudah dihapus, belum diterbitkan,
        atau alamatnya tidak benar.
      </p>

      <Link
        href="/blog"
        className="mt-7 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
      >
        Kembali ke blog
      </Link>
    </main>
  );
}
