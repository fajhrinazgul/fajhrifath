
"use client";

import { deleteArticle } from "@/app/admin/articles/actions";

type Props = {
  id: string;
  title: string;
};

export default function AdminDeleteArticleButton({
  id,
  title,
}: Props) {
  return (
    <form
      action={deleteArticle}
      onSubmit={(event) => {
        const confirmed = window.confirm(
          `Yakin ingin menghapus artikel "${title}"? Tindakan ini tidak dapat dibatalkan.`,
        );

        if (!confirmed) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />

      <button
        type="submit"
        className="rounded-lg border border-red-500/40 px-3 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
      >
        Hapus
      </button>
    </form>
  );
}
