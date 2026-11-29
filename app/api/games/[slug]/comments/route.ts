
import { NextResponse } from "next/server";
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
            .sort({ createdAt: -1 })
            .limit(50)
            .toArray();

        return NextResponse.json({
            comments: comments.map((comment) => ({
                id: comment._id?.toString(),
                name: comment.name,
                content: comment.content,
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
        const { slug } = await params;
        const body = await request.json();

        const name =
            typeof body.name === "string" ? body.name.trim() : "";
        const content =
            typeof body.content === "string"
                ? body.content.trim()
                : "";

        // Honeypot sederhana untuk bot.
        // Form asli nantinya harus membiarkan field website kosong.
        if (typeof body.website === "string" && body.website.trim()) {
            return NextResponse.json({ success: true });
        }

        if (!name || name.length > 40) {
            return NextResponse.json(
                { error: "Nama wajib diisi, maksimal 40 karakter." },
                { status: 400 },
            );
        }

        if (!content || content.length > 1000) {
            return NextResponse.json(
                { error: "Komentar wajib diisi, maksimal 1000 karakter." },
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

        const comment: GameComment = {
            gameSlug: slug,
            name,
            content,
            approved: false,
            createdAt: new Date(),
        };

        const result = await db
            .collection<GameComment>("game_comments")
            .insertOne(comment);

        return NextResponse.json(
            {
                success: true,
                comment: {
                    id: result.insertedId.toString(),
                    name: comment.name,
                    content: comment.content,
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
