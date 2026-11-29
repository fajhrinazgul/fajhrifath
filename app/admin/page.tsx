
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin-auth";
import AdminLogoutButton from "@/components/admin-logout-button";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-[#070b14] px-4 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-widest text-sky-400">
              AEROXEE / ADMIN
            </p>
            <h1 className="mt-2 text-3xl font-bold">Dashboard</h1>
            <p className="mt-2 text-slate-400">
              Login sebagai {session.username}
            </p>
          </div>

          <AdminLogoutButton />
        </div>

        <section className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-[#0d1422] p-6">
            <h2 className="text-xl font-semibold">Artikel</h2>
            <p className="mt-2 text-sm text-slate-400">
              Kelola tulisan, draft, dan artikel yang diterbitkan.
            </p>
            <Link
              href="/admin/articles"
              className="mt-4 inline-block text-sm text-sky-400 hover:text-sky-300"
            >
              Kelola Artikel →
            </Link>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0d1422] p-6">
            <h2 className="text-xl font-semibold">Proyek Game</h2>
            <p className="mt-2 text-sm text-slate-400">
              Kelola mod game, versi beta, status selesai, dan changelog.
            </p>

            <Link
              href="/admin/games"
              className="text-sky-400 hover:text-sky-300"
            >
              Kelola Proyek Game →
            </Link>

          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0d1422] p-6">
            <h2 className="text-xl font-semibold">Komentar</h2>

            <p className="mt-2 text-sm text-slate-400">
              Tinjau, setujui, atau hapus komentar pengunjung.
            </p>

            <Link
              href="/admin/comments"
              className="mt-4 inline-block text-sm text-sky-400 hover:text-sky-300"
            >
              Moderasi Komentar →
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
