
import type { ObjectId } from "mongodb";

export interface GameComment {
    _id?: ObjectId;
    gameSlug: string;
    name: string;
    content: string;
    approved: boolean;
    createdAt: Date;
}
