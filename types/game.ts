
import type { ObjectId } from "mongodb";

export type GameStatus = "beta" | "completed" | "development";

export interface GameProject {
    _id?: ObjectId;
    slug: string;
    title: string;
    type: string;
    status: GameStatus;
    description: string;
    thumbnail: string;
    version: string;
    platform: string;
    language: string;
    markdown: string;
    screenshots: string[];
    downloadLinks: {
        label: string;
        url: string;
    }[];
    requirements: string[];
    changelog: {
        version: string;
        date: string;
        changes: string[];
    }[];
    published: boolean;
    createdAt: Date;
    updatedAt: Date;
}
