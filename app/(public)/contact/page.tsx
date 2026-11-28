
import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi AEROXEE mengenai artikel dan proyek game.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <Badge variant="outline" className="mb-4">GET IN TOUCH</Badge>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Hubungi Saya
      </h1>
      <p className="mt-5 leading-7 text-muted-foreground">
        Punya pertanyaan, menemukan masalah pada proyek translasi, atau ingin
        berdiskusi tentang pemrograman? Kamu bisa menghubungi saya melalui
        kanal yang akan dicantumkan di halaman ini.
      </p>

      <Card className="mt-8">
        <CardHeader>
          <Mail className="mb-2 size-6 text-primary" />
          <CardTitle>Kontak AEROXEE</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-6 text-muted-foreground">
            Alamat email dan tautan media sosial belum dikonfigurasi.
            Tambahkan informasi kontakmu sebelum website dipublikasikan.
          </p>
          <Link href="/">
            <Button variant="outline">
                Kembali ke beranda
            </Button>
            </Link>
        </CardContent>
      </Card>
    </section>
  );
}
