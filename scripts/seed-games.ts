
import "dotenv/config";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "aeroxee";

if (!uri) {
    throw new Error("MONGODB_URI tidak ditemukan di .env.local");
}

const now = new Date();

const games = [
    {
        slug: "persona-3-fes",
        title: "Persona 3 FES",
        type: "Translasi Bahasa Indonesia",
        status: "beta",
        description:
            "Proyek translasi Persona 3 FES ke bahasa Indonesia. Fokus pada dialog, teks menu, dan elemen antarmuka dengan tetap menjaga format asli game.",
        thumbnail:
            "https://placehold.co/1200x630/101827/60a5fa?text=Persona+3+FES",
        version: "0.1.0-beta",
        platform: "PlayStation 2",
        language: "Bahasa Indonesia",
        markdown: `# Persona 3 FES — Translasi Bahasa Indonesia

## Tentang proyek

Proyek fan translation untuk menghadirkan teks Persona 3 FES dalam bahasa Indonesia.

## Status

Versi awal proyek. Cakupan terjemahan dan kompatibilitas perlu diperiksa sesuai build yang digunakan.

## Catatan

Buat salinan cadangan file game sebelum memasang mod. Gunakan hanya salinan game yang diperoleh secara sah.`,
        screenshots: [],
        downloadLinks: [],
        requirements: [
            "Salinan Persona 3 FES yang kompatibel",
            "Ikuti petunjuk pemasangan yang akan disediakan",
        ],
        changelog: [
            {
                version: "0.1.0-beta",
                date: now.toISOString().slice(0, 10),
                changes: [
                    "Pencatatan awal proyek AEROXEE",
                    "Informasi proyek disiapkan untuk katalog",
                ],
            },
        ],
        published: true,
        createdAt: now,
        updatedAt: now,
    },
    {
        slug: "smt-nocturne",
        title: "Shin Megami Tensei III: Nocturne",
        type: "Game Modding",
        status: "development",
        description:
            "Eksperimen modifikasi dan lokalisasi Shin Megami Tensei III: Nocturne, termasuk analisis teks ELF dan struktur file game.",
        thumbnail:
            "https://placehold.co/1200x630/101827/60a5fa?text=SMT+Nocturne",
        version: "0.1.0-dev",
        platform: "PlayStation 2",
        language: "Eksperimen Bahasa Indonesia",
        markdown: `# Shin Megami Tensei III: Nocturne

## Tentang proyek

Proyek eksperimen untuk menganalisis teks game, struktur file, dan kemungkinan modifikasi untuk lokalisasi bahasa Indonesia.

## Status pengembangan

Masih dalam tahap pengembangan. Belum semua bagian teks atau antarmuka dipastikan dapat dimodifikasi.

## Catatan

Buat cadangan file sebelum melakukan modifikasi. Kompatibilitas harus diuji pada versi game yang sesuai.`,
        screenshots: [],
        downloadLinks: [],
        requirements: [
            "Salinan game yang kompatibel",
            "Cadangan file asli sebelum modifikasi",
        ],
        changelog: [
            {
                version: "0.1.0-dev",
                date: now.toISOString().slice(0, 10),
                changes: [
                    "Pencatatan awal proyek AEROXEE",
                    "Informasi pengembangan ditambahkan",
                ],
            },
        ],
        published: true,
        createdAt: now,
        updatedAt: now,
    },
];

async function main() {
    const client = new MongoClient(uri!);

    try {
        await client.connect();

        const db = client.db(dbName);
        const collection = db.collection("games");

        const result = await collection.insertMany(games, {
            ordered: true,
        });

        console.log(`Berhasil menambahkan ${result.insertedCount} proyek game.`);
    } finally {
        await client.close();
    }
}

main().catch((error) => {
    console.error("Gagal memasukkan proyek game:", error);
    process.exitCode = 1;
});
