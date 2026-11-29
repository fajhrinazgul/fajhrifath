
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getAdminSession } from "@/lib/admin-auth";
import { getDatabase } from "@/lib/mongodb";
import type { GameProject, GameStatus } from "@/types/game";

function getText(formData: FormData, key: string) {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
}

function getLines(value: string) {
    return value
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
}

function isValidUrl(value: string) {
    try {
        const url = new URL(value);
        return url.protocol === "https:" || url.protocol === "http:";
    } catch {
        return false;
    }
}

export async function createGame(formData: FormData) {
    const session = await getAdminSession();

    if (!session) {
        redirect("/admin/login");
    }

    const title = getText(formData, "title");
    const slug = getText(formData, "slug").toLowerCase();
    const type = getText(formData, "type");
    const status = getText(formData, "status");
    const description = getText(formData, "description");
    const thumbnail = getText(formData, "thumbnail");
    const version = getText(formData, "version");
    const platform = getText(formData, "platform");
    const language = getText(formData, "language");
    const markdown = getText(formData, "markdown");
    const requirements = getLines(
        getText(formData, "requirements"),
    );
    const screenshots = getLines(
        getText(formData, "screenshots"),
    );
    const rawDownloads = getLines(
        getText(formData, "downloadLinks"),
    );

    const fail = (reason: string): never => {
        redirect(`/admin/games/new?error=${reason}`);
    };

    if (
        !title ||
        !slug ||
        !type ||
        !description ||
        !thumbnail ||
        !version ||
        !platform ||
        !language
    ) {
        fail("required");
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        fail("slug");
    }

    if (
        !["beta", "completed", "development"].includes(status)
    ) {
        fail("status");
    }

    if (
        title.length > 150 ||
        slug.length > 160 ||
        type.length > 100 ||
        description.length > 500 ||
        version.length > 50 ||
        platform.length > 100 ||
        language.length > 100 ||
        markdown.length > 30000
    ) {
        fail("length");
    }

    if (
        !isValidUrl(thumbnail) ||
        screenshots.some((url) => !isValidUrl(url))
    ) {
        fail("image-url");
    }

    const downloadLinks = [];

    for (const line of rawDownloads) {
        const separator = line.indexOf("|");

        if (separator < 1) {
            fail("download-format");
        }

        const label = line.slice(0, separator).trim();
        const url = line.slice(separator + 1).trim();

        if (!label || label.length > 100 || !isValidUrl(url)) {
            fail("download-url");
        }

        downloadLinks.push({ label, url });
    }

    if (
        requirements.length > 30 ||
        screenshots.length > 20 ||
        downloadLinks.length > 20 ||
        requirements.some((item) => item.length > 300)
    ) {
        fail("length");
    }

    const db = await getDatabase();
    const collection = db.collection<GameProject>("games");

    const existing = await collection.findOne({ slug });

    if (existing) {
        fail("duplicate");
    }

    const now = new Date();
    const published = getText(formData, "published") === "true";

    const game: GameProject = {
        slug,
        title,
        type,
        status: status as GameStatus,
        description,
        thumbnail,
        version,
        platform,
        language,
        markdown,
        screenshots,
        downloadLinks,
        requirements,
        changelog: [
            {
                version,
                date: now.toISOString().slice(0, 10),
                changes: ["Proyek ditambahkan ke katalog AEROXEE."],
            },
        ],
        published,
        createdAt: now,
        updatedAt: now,
    };

    await collection.insertOne(game);

    revalidatePath("/games");
    revalidatePath("/admin");
    revalidatePath("/admin/games");

    redirect("/admin/games/new?created=1");
}

export async function updateGame(formData: FormData) {
    console.log("Update trigger...")
    const session = await getAdminSession();

    if (!session) {
        redirect("/admin/login");
    }

    const originalSlug = String(formData.get("originalSlug") ?? "").trim();
    const title = String(formData.get("title") ?? "").trim();
    const slug = String(formData.get("slug") ?? "").trim();
    const type = String(formData.get("type") ?? "").trim();
    const status = String(formData.get("status") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();
    const version = String(formData.get("version") ?? "").trim();
    const platform = String(formData.get("platform") ?? "").trim();
    const language = String(formData.get("language") ?? "").trim();
    const thumbnail = String(formData.get("thumbnail") ?? "").trim();
    const markdown = String(formData.get("markdown") ?? "").trim();
    const published = formData.get("published") === "true";

    const screenshots = String(formData.get("screenshots") ?? "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

    const requirements = String(formData.get("requirements") ?? "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

    const downloadLinks = String(formData.get("downloadLinks") ?? "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
            const separator = line.indexOf("|");

            if (separator < 1) {
                return null;
            }

            return {
                label: line.slice(0, separator).trim(),
                url: line.slice(separator + 1).trim(),
            };
        });

    const changelogLines = String(formData.get("changelog") ?? "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

    const changelog = changelogLines.map((line) => {
        const [entryVersion, date, changesText] = line.split("|");

        return {
            version: (entryVersion ?? "").trim(),
            date: (date ?? "").trim(),
            changes: (changesText ?? "")
                .split(";")
                .map((change) => change.trim())
                .filter(Boolean),
        };
    });

    if (
        !originalSlug ||
        !title ||
        !slug ||
        !type ||
        !description ||
        !version ||
        !platform ||
        !language
    ) {
        redirect(
            `/admin/games/${encodeURIComponent(originalSlug)}/edit?error=required`
        );
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        redirect(
            `/admin/games/${encodeURIComponent(originalSlug)}/edit?error=slug`
        );
    }

    if (!["beta", "completed", "development"].includes(status)) {
        redirect(
            `/admin/games/${encodeURIComponent(originalSlug)}/edit?error=status`
        );
    }

    if (
        title.length > 150 ||
        slug.length > 150 ||
        type.length > 80 ||
        description.length > 1000 ||
        version.length > 40 ||
        platform.length > 150 ||
        language.length > 100 ||
        markdown.length > 100000 ||
        screenshots.length > 20 ||
        requirements.length > 30 ||
        downloadLinks.length > 20 ||
        changelog.length > 100 ||
        requirements.some((item) => item.length > 300) ||
        downloadLinks.some(
            (item) =>
                !item ||
                !item.label ||
                item.label.length > 100 ||
                item.url.length > 2000
        ) ||
        changelog.some(
            (item) =>
                !item.version ||
                !item.date ||
                !/^\d{4}-\d{2}-\d{2}$/.test(item.date) ||
                item.changes.length === 0
        )
    ) {
        redirect(
            `/admin/games/${encodeURIComponent(originalSlug)}/edit?error=invalid`
        );
    }

    const urls = [
        ...(thumbnail ? [thumbnail] : []),
        ...screenshots,
        ...downloadLinks.map((item) => item!.url),
    ];

    if (
        urls.some((url) => {
            try {
                const parsed = new URL(url);
                return !["http:", "https:"].includes(parsed.protocol);
            } catch {
                return true;
            }
        })
    ) {
        redirect(
            `/admin/games/${encodeURIComponent(originalSlug)}/edit?error=url`
        );
    }

    const db = await getDatabase();
    const collection = db.collection<GameProject>("games");

    const existing = await collection.findOne({ slug: originalSlug });

    if (!existing) {
        redirect("/admin/games?error=notfound");
    }

    const duplicate = await collection.findOne({
        slug,
        _id: { $ne: existing._id },
    });

    if (duplicate) {
        redirect(
            `/admin/games/${encodeURIComponent(originalSlug)}/edit?error=duplicate`
        );
    }

    await collection.updateOne(
        { _id: existing._id },
        {
            $set: {
                title,
                slug,
                type,
                status: status as GameProject["status"],
                description,
                version,
                platform,
                language,
                thumbnail,
                markdown,
                screenshots,
                requirements,
                downloadLinks: downloadLinks as NonNullable<
                    GameProject["downloadLinks"]
                >,
                changelog,
                published,
                updatedAt: new Date(),
            },
        }
    );

    revalidatePath("/games");
    revalidatePath(`/games/${originalSlug}`);
    revalidatePath(`/games/${slug}`);
    revalidatePath("/admin");
    revalidatePath("/admin/games");

    redirect("/admin/games?updated=1");
}


export async function deleteGame(formData: FormData) {
    const session = await getAdminSession();

    if (!session) {
        redirect("/admin/login");
    }

    const slug = String(formData.get("slug") ?? "").trim();

    if (!slug) {
        redirect("/admin/games?error=invalid");
    }

    const db = await getDatabase();
    const games = db.collection<GameProject>("games");

    const game = await games.findOne({ slug });

    if (!game) {
        redirect("/admin/games?error=notfound");
    }

    // Hapus hanya game yang dipilih.
    await games.deleteOne({ _id: game._id });

    // Bersihkan komentar yang terkait dengan game ini.
    await db.collection("game_comments").deleteMany({
        gameSlug: slug,
    });

    revalidatePath("/games");
    revalidatePath(`/games/${slug}`);
    revalidatePath("/admin");
    revalidatePath("/admin/games");
    revalidatePath("/admin/comments");

    redirect("/admin/games?deleted=1");
}
