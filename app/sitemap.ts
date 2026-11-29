
import type { MetadataRoute } from "next";
import { getDatabase } from "@/lib/mongodb";
import type { Article } from "@/types/articles";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://fajhrifath.vercel.app"
  ).replace(/\/$/, "");

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/blog`,
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  const db = await getDatabase();

  const articles = await db
    .collection<Article>("articles")
    .find(
      { status: "published" },
      {
        projection: {
          slug: 1,
          updatedAt: 1,
          publishedAt: 1,
        },
      }
    )
    .toArray();

  const articlePages: MetadataRoute.Sitemap = articles.map(
    (article) => ({
      url: `${siteUrl}/blog/${article.slug}`,
      lastModified:
        article.updatedAt ??
        article.publishedAt ??
        new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [...staticPages, ...articlePages];
}
