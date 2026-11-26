import { NextResponse } from "next/server";
import { getLatestPinnedAnnouncement } from "@/lib/blog/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const announcement = await getLatestPinnedAnnouncement();
    if (!announcement) {
      return NextResponse.json({ announcement: null });
    }

    return NextResponse.json({
      announcement: {
        id: announcement.id,
        title: announcement.title,
        slug: announcement.slug,
        excerpt: announcement.excerpt,
        category: announcement.category,
        readingTimeMinutes: announcement.readingTimeMinutes,
        publishedAt: announcement.publishedAt,
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
