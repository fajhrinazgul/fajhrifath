
import { getDatabase } from "@/lib/mongodb";
import type { Article } from "@/types/articles";

export async function getPublishedArticles() {
  const db = await getDatabase();

  const articles = await db
    .collection<Article>("articles")
    .find({ status: "published" })
    .sort({ publishedAt: -1, createdAt: -1 })
    .toArray();

  return articles.map((article) => ({
    ...article,
    _id: article._id?.toString() ?? "",
    createdAt: article.createdAt.toISOString(),
    updatedAt: article.updatedAt.toISOString(),
    publishedAt: article.publishedAt?.toISOString() ?? null,
  }));
}
