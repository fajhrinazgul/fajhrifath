
"use server";

import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getAdminSession } from "@/lib/admin-auth";
import { getDatabase } from "@/lib/mongodb";
import type { GameComment } from "@/types/game-comment";

async function requireAdmin() {
    const session = await getAdminSession();

    if (!session) {
        redirect("/admin/login");
    }
}

function getCommentId(formData: FormData) {
    const id = formData.get("id");

    if (typeof id !== "string" || !ObjectId.isValid(id)) {
        throw new Error("ID komentar tidak valid.");
    }

    return new ObjectId(id);
}

export async function approveGameComment(formData: FormData) {
    await requireAdmin();

    const id = getCommentId(formData);
    const db = await getDatabase();
    const collection = db.collection<GameComment>("game_comments");

    const comment = await collection.findOne({ _id: id });

    if (!comment) {
        throw new Error("Komentar tidak ditemukan.");
    }

    await collection.updateOne(
        { _id: id },
        { $set: { approved: true } },
    );

    revalidatePath("/admin/comments");
    revalidatePath(`/games/${comment.gameSlug}`);
}

export async function deleteGameComment(formData: FormData) {
    await requireAdmin();

    const id = getCommentId(formData);
    const db = await getDatabase();
    const collection = db.collection<GameComment>("game_comments");

    const comment = await collection.findOne({ _id: id });

    if (!comment) {
        throw new Error("Komentar tidak ditemukan.");
    }

    await collection.deleteOne({ _id: id });

    revalidatePath("/admin/comments");
    revalidatePath(`/games/${comment.gameSlug}`);
}
