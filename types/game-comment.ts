
import type { ObjectId } from "mongodb";

export interface GameComment {
    _id?: ObjectId;
    gameSlug: string;
    userId?: string;
    name: string;
    image?: string;
    content: string;
    parentId?: string | null;
    approved: boolean;
    createdAt: Date;
}
