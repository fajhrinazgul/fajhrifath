
"use client";

import { useState } from "react";
import { deleteGame } from "@/app/admin/games/actions";

type DeleteGameButtonProps = {
    slug: string;
    title: string;
};

export function DeleteGameButton({
    slug,
    title,
}: DeleteGameButtonProps) {
    const [pending, setPending] = useState(false);

    return (
        <form
            action={deleteGame}
            onSubmit={(event) => {
                const confirmed = window.confirm(
                    `Yakin ingin menghapus game "${title}"?\n\nData game dan komentar terkait akan dihapus permanen.`
                );

                if (!confirmed) {
                    event.preventDefault();
                    return;
                }

                setPending(true);
            }}
        >
            <input type="hidden" name="slug" value={slug} />

            <button
                type="submit"
                disabled={pending}
                className="rounded-lg border border-red-500/40 px-4 py-2 text-sm text-red-300 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {pending ? "Menghapus..." : "Hapus"}
            </button>
        </form>
    );
}
