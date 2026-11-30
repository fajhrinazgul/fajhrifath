import type { MetadataRoute } from "next";
import { getDatabase } from "@/lib/mongodb";
import type { Article } from "@/types/articles";

export const dynamic = "force-dynamic";

type GameSitemapEntry = {
  slug: string;
  status: string;
  updatedAt?: Date;
  createdAt?: Date;
};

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
    {
      url: `${siteUrl}/games`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const db = await getDatabase();

  // Artikel blog yang sudah dipublikasikan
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

  const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${siteUrl}/blog/${article.slug}`,
    lastModified:
      article.updatedAt ??
      article.publishedAt ??
      new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // Detail game yang sudah dipublikasikan
  const games = await db
    .collection<GameSitemapEntry>("games")
    .find(
      { status: "published" },
      {
        projection: {
          slug: 1,
          status: 1,
          updatedAt: 1,
          createdAt: 1,
        },
      }
    )
    .toArray();

  const gamePages: MetadataRoute.Sitemap = games.map((game) => ({
    url: `${siteUrl}/games/${game.slug}`,
    lastModified:
      game.updatedAt ??
      game.createdAt ??
      new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...articlePages, ...gamePages];
}
