
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { getDatabase } from "@/lib/mongodb";
import { getAdminSession } from "@/lib/admin-auth";
import type { Article } from "@/types/articles";
import { ObjectId } from "mongodb";

const articleSchema = z.object({
  title: z.string().trim().min(1).max(150),
  description: z.string().trim().max(300),
  markdown: z.string().trim().min(1).max(200_000),
  thumbnail: z.string().trim().max(1000),
  category: z.string().trim().max(60),
  tags: z.array(z.string().trim().min(1).max(30)).max(10),
  status: z.enum(["draft", "published"]),
});

function createSlug(title: string) {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 100);
}

export async function createArticle(formData: FormData) {
  const session = await getAdminSession();

  if (!session) {
    throw new Error("Kamu harus login sebagai admin.");
  }

  const rawTags = String(formData.get("tags") ?? "");

  const parsed = articleSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description") ?? "",
    markdown: formData.get("markdown"),
    thumbnail: formData.get("thumbnail") ?? "",
    category: formData.get("category") ?? "",
    tags: rawTags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
    status: formData.get("status"),
  });

  if (!parsed.success) {
    throw new Error("Data artikel tidak valid. Periksa kembali form.");
  }

  const data = parsed.data;
  const baseSlug = createSlug(data.title);

  if (!baseSlug) {
    throw new Error("Judul tidak dapat dijadikan slug.");
  }

  const db = await getDatabase();
  const articles = db.collection<Article>("articles");

  let slug = baseSlug;
  let suffix = 2;

  while (await articles.findOne({ slug }, { projection: { _id: 1 } })) {
    slug = `${baseSlug.slice(0, 100 - String(suffix).length - 1)}-${suffix}`;
    suffix++;
  }

  const now = new Date();

  await articles.insertOne({
    ...data,
    slug,
    views: 0,
    createdAt: now,
    updatedAt: now,
    publishedAt: data.status === "published" ? now : null,
  });

  revalidatePath("/admin");
  revalidatePath("/admin/articles");
  revalidatePath("/blog");
  revalidatePath("/");

  redirect("/admin/articles");
}


/// EDIT

export async function updateArticle(formData: FormData) {
  const session = await getAdminSession();

  if (!session) {
    throw new Error("Kamu harus login sebagai admin.");
  }

  const id = String(formData.get("id") ?? "");

  if (!ObjectId.isValid(id)) {
    throw new Error("ID artikel tidak valid.");
  }

  const rawTags = String(formData.get("tags") ?? "");

  const parsed = articleSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description") ?? "",
    markdown: formData.get("markdown"),
    thumbnail: formData.get("thumbnail") ?? "",
    category: formData.get("category") ?? "",
    tags: rawTags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
    status: formData.get("status"),
  });

  if (!parsed.success) {
    throw new Error("Data artikel tidak valid.");
  }

  const db = await getDatabase();
  const articles = db.collection<Article>("articles");
  const _id = new ObjectId(id);

  const existing = await articles.findOne({ _id });

  if (!existing) {
    throw new Error("Artikel tidak ditemukan.");
  }

  const baseSlug = createSlug(parsed.data.title);

  if (!baseSlug) {
    throw new Error("Judul tidak dapat dijadikan slug.");
  }

  let slug = baseSlug;
  let suffix = 2;

  while (
    await articles.findOne({
      slug,
      _id: { $ne: _id },
    })
  ) {
    slug = `${baseSlug.slice(0, 100 - String(suffix).length - 1)}-${suffix}`;
    suffix++;
  }

  const now = new Date();

  await articles.updateOne(
    { _id },
    {
      $set: {
        ...parsed.data,
        slug,
        updatedAt: now,
        publishedAt:
          parsed.data.status === "published"
            ? existing.publishedAt ?? now
            : null,
      },
    },
  );

  revalidatePath("/admin");
  revalidatePath("/admin/articles");
  revalidatePath("/blog");
  revalidatePath(`/blog/${existing.slug}`);
  revalidatePath(`/blog/${slug}`);

  redirect("/admin/articles");
}


/// DELETE


export async function deleteArticle(formData: FormData) {
  const session = await getAdminSession();

  if (!session) {
    throw new Error("Akses ditolak. Silakan login sebagai admin.");
  }

  const id = formData.get("id");

  if (typeof id !== "string" || !ObjectId.isValid(id)) {
    throw new Error("ID artikel tidak valid.");
  }

  const db = await getDatabase();
  const articles = db.collection("articles");

  const result = await articles.deleteOne({
    _id: new ObjectId(id),
  });

  if (result.deletedCount !== 1) {
    throw new Error("Artikel tidak ditemukan atau gagal dihapus.");
  }

  revalidatePath("/admin");
  revalidatePath("/admin/articles");
  revalidatePath("/blog");

  redirect("/admin/articles");
}
