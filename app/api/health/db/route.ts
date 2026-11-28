import { getDatabase } from "@/lib/mongodb"
import { NextResponse } from "next/server";

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET() {
    try {
        const db = await getDatabase();
        await db.command({ping: 1});

        return NextResponse.json({
            success: true,
            message: "Koneksi MongoDB berhasil.",
            database: db.databaseName,
        });
    } catch (error) {
        console.error("MongoBD health check failed:", error);

        return NextResponse.json({
            success: false,
            message: "Koneksi database gagal. Periksa konfigurasi server.",
        }, {status: 500})
    }
}