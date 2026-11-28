
import type { ObjectId } from "mongodb";

export type ArticleStatus = "draft" | "published";

export interface Article {
  _id?: ObjectId;
  title: string;
  slug: string;
  description: string;
  markdown: string;
  thumbnail: string;
  category: string;
  tags: string[];
  status: ArticleStatus;
  views: number;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date | null;
}
