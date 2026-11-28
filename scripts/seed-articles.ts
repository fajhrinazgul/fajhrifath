
import "dotenv/config";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "aeroxee";

if (!uri) {
  throw new Error("MONGODB_URI tidak ditemukan di .env.local");
}

const now = new Date();

const articles = [
  {
    title: "Mengenal Dunia Modifikasi Game",
    slug: "mengenal-dunia-modifikasi-game",
    description: "Pengenalan game modding dan proses membuat mod.",
    markdown: "# Mengenal Dunia Modifikasi Game\n\nGame modding adalah kegiatan mengubah atau menambahkan konten pada game.\n\n## Manfaat modding\n\n- Menambahkan fitur.\n- Mengubah gameplay.\n- Menerjemahkan game.\n- Belajar teknologi game.",
    thumbnail: "https://cdn.pixabay.com/photo/2026/11/07/06/45/arabervollblut-black-horse-10561321_1280.jpg",
    category: "Game Modding",
    tags: ["modding", "game", "tutorial"],
  },
  {
    title: "Perjalanan Belajar Pemrograman",
    slug: "perjalanan-belajar-pemrograman",
    description: "Catatan belajar pemrograman dari dasar hingga membuat proyek.",
    markdown: "# Perjalanan Belajar Pemrograman\n\nBelajar pemrograman membutuhkan latihan dan konsistensi.\n\n## Mulai dari dasar\n\nPelajari variabel, kondisi, perulangan, fungsi, dan struktur data.\n\n## Buat proyek\n\nMulailah dengan aplikasi kecil yang bermanfaat.",
    thumbnail: "https://cdn.pixabay.com/photo/2026/11/07/06/45/arabervollblut-black-horse-10561321_1280.jpg",
    category: "Programming",
    tags: ["programming", "learning"],
  },
  {
    title: "Mengenal Bahasa Pemrograman Go",
    slug: "mengenal-bahasa-pemrograman-go",
    description: "Pengenalan Go untuk pengembangan backend dan API.",
    markdown: "# Mengenal Go\n\nGo merupakan bahasa pemrograman yang sederhana dan efisien.\n\n## Kelebihan\n\n- Sintaks sederhana.\n- Goroutine dan channel.\n- Cocok untuk API.\n- Mendukung aplikasi server.",
    thumbnail: "https://cdn.pixabay.com/photo/2026/11/07/06/45/arabervollblut-black-horse-10561321_1280.jpg",
    category: "Programming",
    tags: ["golang", "backend", "api"],
  },
  {
    title: "Membuat REST API dengan Go",
    slug: "membuat-rest-api-dengan-go",
    description: "Dasar pembuatan REST API untuk aplikasi web.",
    markdown: "# Membuat REST API dengan Go\n\nREST API menghubungkan frontend dengan backend melalui HTTP.\n\nContoh endpoint:\n\n- `GET /articles`\n- `GET /articles/:id`\n- `POST /articles`\n- `PUT /articles/:id`\n- `DELETE /articles/:id`\n\nSelalu validasi input dan tangani error.",
    thumbnail: "https://cdn.pixabay.com/photo/2026/11/07/06/45/arabervollblut-black-horse-10561321_1280.jpg",
    category: "Programming",
    tags: ["golang", "rest-api"],
  },
  {
    title: "Membangun Website dengan Next.js",
    slug: "membangun-website-dengan-nextjs",
    description: "Mengenal fitur Next.js untuk aplikasi web modern.",
    markdown: "# Membangun Website dengan Next.js\n\nNext.js adalah framework React untuk membangun aplikasi web.\n\n## Fitur\n\n- App Router.\n- Server Components.\n- Routing berbasis folder.\n- Metadata halaman.\n- Integrasi deployment.",
    thumbnail: "https://cdn.pixabay.com/photo/2026/11/07/06/45/arabervollblut-black-horse-10561321_1280.jpg",
    category: "Web Development",
    tags: ["nextjs", "react", "frontend"],
  },
  {
    title: "Mengenal MongoDB untuk Pemula",
    slug: "mengenal-mongodb-untuk-pemula",
    description: "Memahami database dokumen dan collection di MongoDB.",
    markdown: "# Mengenal MongoDB\n\nMongoDB menyimpan data dalam dokumen BSON.\n\n## Konsep utama\n\n- Database menyimpan collection.\n- Collection menyimpan dokumen.\n- Dokumen memiliki field.\n\nMongoDB dapat digunakan untuk menyimpan artikel dan data aplikasi.",
    thumbnail: "https://cdn.pixabay.com/photo/2026/11/07/06/45/arabervollblut-black-horse-10561321_1280.jpg",
    category: "Database",
    tags: ["mongodb", "database"],
  },
  {
    title: "Tips Membuat UI Dark Gaming",
    slug: "tips-membuat-ui-dark-gaming",
    description: "Tips membuat antarmuka gaming yang nyaman dan konsisten.",
    markdown: "# Tips UI Dark Gaming\n\nTema gelap dapat terlihat modern tanpa terlalu banyak efek.\n\n## Tips\n\n- Gunakan latar gelap.\n- Pilih aksen biru.\n- Pastikan kontras teks.\n- Jaga konsistensi komponen.",
    thumbnail: "https://cdn.pixabay.com/photo/2026/11/07/06/45/arabervollblut-black-horse-10561321_1280.jpg",
    category: "Web Design",
    tags: ["ui", "design", "tailwindcss"],
  },
  {
    title: "Apa Itu Reverse Engineering Game?",
    slug: "apa-itu-reverse-engineering-game",
    description: "Pengantar analisis struktur file dan perilaku game.",
    markdown: "# Reverse Engineering Game\n\nReverse engineering adalah proses mempelajari cara kerja suatu sistem.\n\nDalam game, proses ini dapat mencakup analisis file, struktur data, dan teks.\n\nSelalu buat cadangan dan hormati hak cipta serta ketentuan penggunaan.",
    thumbnail: "https://cdn.pixabay.com/photo/2026/11/07/06/45/arabervollblut-black-horse-10561321_1280.jpg",
    category: "Reverse Engineering",
    tags: ["reverse-engineering", "game"],
  },
  {
    title: "Menerjemahkan Game ke Bahasa Indonesia",
    slug: "menerjemahkan-game-ke-bahasa-indonesia",
    description: "Tips menjaga kualitas terjemahan dialog game.",
    markdown: "# Menerjemahkan Game\n\nTerjemahan game perlu mempertahankan makna dan karakter dialog.\n\n## Hal penting\n\n- Sesuaikan gaya bicara karakter.\n- Perhatikan batas teks.\n- Pertahankan kode kontrol.\n- Uji hasil terjemahan di dalam game.",
    thumbnail: "https://cdn.pixabay.com/photo/2026/11/07/06/45/arabervollblut-black-horse-10561321_1280.jpg",
    category: "Game Translation",
    tags: ["translation", "localization"],
  },
  {
    title: "Mengenal Format File Game",
    slug: "mengenal-format-file-game",
    description: "Gambaran format arsip, teks, dan data biner dalam game.",
    markdown: "# Format File Game\n\nGame dapat menyimpan data dalam berbagai format.\n\nContohnya adalah arsip, file teks, data biner, audio, dan gambar.\n\nMulailah dengan membuat salinan file sebelum menganalisis atau mengubahnya.",
    thumbnail: "https://cdn.pixabay.com/photo/2026/11/07/06/45/arabervollblut-black-horse-10561321_1280.jpg",
    category: "Reverse Engineering",
    tags: ["binary", "file-format", "modding"],
  },
  {
    title: "Belajar Python untuk Membuat Tool",
    slug: "belajar-python-untuk-membuat-tool",
    description: "Menggunakan Python untuk otomatisasi dan alat bantu modding.",
    markdown: "# Python untuk Membuat Tool\n\nPython cocok untuk membuat skrip otomatisasi.\n\nContoh penggunaan:\n\n- Membaca dan menulis file.\n- Mengolah teks.\n- Membuat GUI sederhana.\n- Memproses data.",
    thumbnail: "https://cdn.pixabay.com/photo/2026/11/07/06/45/arabervollblut-black-horse-10561321_1280.jpg",
    category: "Programming",
    tags: ["python", "automation", "tools"],
  },
  {
    title: "Menggunakan Git untuk Proyek Pribadi",
    slug: "menggunakan-git-untuk-proyek-pribadi",
    description: "Dasar Git untuk mencatat perubahan kode.",
    markdown: "# Menggunakan Git\n\nGit membantu melacak perubahan kode.\n\nPerintah dasar:\n\n- `git init`\n- `git status`\n- `git add`\n- `git commit`\n- `git log`\n\nJangan masukkan password atau API key ke repository.",
    thumbnail: "https://cdn.pixabay.com/photo/2026/11/07/06/45/arabervollblut-black-horse-10561321_1280.jpg",
    category: "Development Tools",
    tags: ["git", "github", "workflow"],
  },
  {
    title: "Menyiapkan Website untuk Vercel",
    slug: "menyiapkan-website-untuk-vercel",
    description: "Checklist dasar sebelum deployment aplikasi Next.js.",
    markdown: "# Deployment ke Vercel\n\nSebelum deployment:\n\n1. Jalankan pemeriksaan TypeScript.\n2. Pastikan build berhasil.\n3. Atur environment variables.\n4. Periksa koneksi database.\n5. Uji autentikasi admin.\n\nJangan unggah file `.env.local` ke repository.",
    thumbnail: "https://cdn.pixabay.com/photo/2026/11/07/06/45/arabervollblut-black-horse-10561321_1280.jpg",
    category: "Deployment",
    tags: ["vercel", "deployment", "nextjs"],
  },
  {
    title: "Membuat Dokumentasi Proyek",
    slug: "membuat-dokumentasi-proyek",
    description: "Cara menjelaskan instalasi, penggunaan, dan fitur proyek.",
    markdown: "# Dokumentasi Proyek\n\nDokumentasi yang baik membantu orang lain memahami proyek.\n\nSertakan tujuan, fitur, persyaratan, langkah instalasi, cara penggunaan, dan riwayat perubahan.\n\nPerbarui dokumentasi saat fitur berubah.",
    thumbnail: "https://cdn.pixabay.com/photo/2026/11/07/06/45/arabervollblut-black-horse-10561321_1280.jpg",
    category: "Development Tools",
    tags: ["documentation", "readme"],
  },
  {
    title: "Rencana Pengembangan AEROXEE",
    slug: "rencana-pengembangan-aeroxee",
    description: "Rencana AEROXEE sebagai tempat berbagi proyek dan catatan teknis.",
    markdown: "# Rencana Pengembangan AEROXEE\n\nAEROXEE menjadi tempat mendokumentasikan proyek dan proses belajar.\n\n## Fokus\n\n- Artikel pemrograman.\n- Dokumentasi mod game.\n- Catatan penerjemahan.\n- Eksperimen teknis.\n- Riwayat versi proyek.",
    thumbnail: "https://cdn.pixabay.com/photo/2026/11/07/06/45/arabervollblut-black-horse-10561321_1280.jpg",
    category: "AEROXEE",
    tags: ["aeroxee", "portfolio", "projects"],
  },
];

async function main() {
  const client = new MongoClient(uri!);

  try {
    await client.connect();

    const db = client.db(dbName);
    const collection = db.collection("articles");

    const existing = new Set(
      (
        await collection
          .find({}, { projection: { slug: 1 } })
          .toArray()
      ).map((article) => article.slug as string)
    );

    const documents = articles
      .filter((article) => !existing.has(article.slug))
      .map((article) => ({
        ...article,
        status: "published",
        views: 0,
        createdAt: now,
        updatedAt: now,
        publishedAt: now,
      }));

    if (documents.length === 0) {
      console.log("Semua artikel contoh sudah ada. Tidak ada data baru.");
      return;
    }

    const result = await collection.insertMany(documents);

    console.log(`Berhasil menambahkan ${result.insertedCount} artikel.`);
    console.log(`Artikel yang dilewati: ${articles.length - documents.length}`);
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  console.error("Gagal memasukkan artikel:", error);
  process.exitCode = 1;
});
