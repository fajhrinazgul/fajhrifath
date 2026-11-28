
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Tentang",
  description: "Tentang AEROXEE dan perjalanan pengembangan proyek.",
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
      <Badge variant="outline" className="mb-4">ABOUT AEROXEE</Badge>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Tentang Saya
      </h1>
      <p className="mt-6 text-lg leading-8 text-muted-foreground">
        AEROXEE adalah ruang pribadi untuk mendokumentasikan perjalanan
        belajar pemrograman, berbagi pengetahuan, dan mengembangkan proyek
        modifikasi serta translasi game.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Web Development</CardTitle></CardHeader>
          <CardContent className="leading-7 text-muted-foreground">
            Membangun aplikasi web menggunakan JavaScript, TypeScript,
            React, Next.js, dan teknologi backend.
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Game Translation</CardTitle></CardHeader>
          <CardContent className="leading-7 text-muted-foreground">
            Mengeksplorasi format file game, mengekstrak teks,
            menerjemahkan dialog, dan menguji hasil modifikasi.
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
