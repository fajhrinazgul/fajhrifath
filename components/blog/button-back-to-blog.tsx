"use client"

import { useRouter } from "next/navigation"

export default function ButtonBackToBlog() {
    const router = useRouter()

    return (
        <button
            onClick={router.back}
            className="cursor-pointer inline-flex items-center gap-2 text-sm text-sky-400 transition hover:text-sky-300"
        >
            <span aria-hidden="true">←</span>
            Kembali ke blog
        </button>
    )
}
