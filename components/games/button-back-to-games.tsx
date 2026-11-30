"use client"

import { useRouter } from "next/navigation"
import { Button } from "../ui/button"
import { ArrowLeft } from "lucide-react"

export default function ButtonBackToGames() {
    const router = useRouter()

    return (
        <Button onClick={router.back} variant="ghost" className="mb-6 cursor-pointer">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Kembali ke Games
        </Button>
    )
}
