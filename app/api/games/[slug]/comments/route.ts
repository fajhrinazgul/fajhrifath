
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";

import { auth } from "@/auth";
import { getDatabase } from "@/lib/mongodb";
import type { GameComment } from "@/types/game-comment";

type RouteContext = {
    params: Promise<{ slug: string }>;
};

export async function GET(
    _request: Request,
    { params }: RouteContext,
) {
    try {
        const { slug } = await params;
        const db = await getDatabase();

        const game = await db.collection("games").findOne({
            slug,
            published: true,
        });

        if (!game) {
            return NextResponse.json(
                { error: "Game tidak ditemukan." },
                { status: 404 },
            );
        }

        const comments = await db
            .collection<GameComment>("game_comments")
            .find({ gameSlug: slug, approved: true })
            .sort({ createdAt: 1 })
            .limit(500)
            .toArray();

        return NextResponse.json({
            comments: comments.map((comment) => ({
                id: comment._id?.toString(),
                userId: comment.userId ?? null,
                name: comment.name,
                image: comment.image ?? null,
                content: comment.content,
                parentId: comment.parentId ?? null,
                createdAt: comment.createdAt,
            })),
        });
    } catch {
        return NextResponse.json(
            { error: "Gagal mengambil komentar." },
            { status: 500 },
        );
    }
}

export async function POST(
    request: Request,
    { params }: RouteContext,
) {
    try {
        const session = await auth();

        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Silakan login dengan Google terlebih dahulu." },
                { status: 401 },
            );
        }

        const { slug } = await params;
        const body = await request.json();

        const content =
            typeof body.content === "string"
                ? body.content.trim()
                : "";

        const parentId =
            body.parentId == null || body.parentId === ""
                ? null
                : typeof body.parentId === "string"
                    ? body.parentId
                    : undefined;

        if (parentId === undefined) {
            return NextResponse.json(
                { error: "ID komentar induk tidak valid." },
                { status: 400 },
            );
        }

        if (!content || content.length > 1000) {
            return NextResponse.json(
                {
                    error:
                        "Komentar wajib diisi dan maksimal 1000 karakter.",
                },
                { status: 400 },
            );
        }

        const db = await getDatabase();

        const game = await db.collection("games").findOne({
            slug,
            published: true,
        });

        if (!game) {
            return NextResponse.json(
                { error: "Game tidak ditemukan." },
                { status: 404 },
            );
        }

        if (parentId !== null) {
            if (!ObjectId.isValid(parentId)) {
                return NextResponse.json(
                    { error: "Komentar induk tidak valid." },
                    { status: 400 },
                );
            }

            const parent = await db
                .collection<GameComment>("game_comments")
                .findOne({
                    _id: new ObjectId(parentId),
                    gameSlug: slug,
                    approved: true,
                    $or: [
                        { parentId: null },
                        { parentId: { $exists: false } },
                    ],
                });

            if (!parent) {
                return NextResponse.json(
                    {
                        error:
                            "Komentar induk tidak ditemukan atau tidak tersedia.",
                    },
                    { status: 400 },
                );
            }
        }

        const comment: GameComment = {
            gameSlug: slug,
            userId: session.user.id,
            name: session.user.name?.trim() || "Pengguna Google",
            image: session.user.image || undefined,
            content,
            parentId,
            approved: false,
            createdAt: new Date(),
        };

        const result = await db
            .collection<GameComment>("game_comments")
            .insertOne(comment);

        return NextResponse.json(
            {
                success: true,
                message:
                    "Komentar terkirim dan menunggu persetujuan admin.",
                comment: {
                    id: result.insertedId.toString(),
                    name: comment.name,
                    image: comment.image ?? null,
                    content: comment.content,
                    parentId: comment.parentId,
                    createdAt: comment.createdAt,
                },
            },
            { status: 201 },
        );
    } catch {
        return NextResponse.json(
            { error: "Gagal mengirim komentar." },
            { status: 500 },
        );
    }
}
