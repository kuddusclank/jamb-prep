import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/supabase/current-user";
import { db } from "@/db";
import { profiles, blogPosts, subjects } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function calculateReadingTime(text: string): number {
  const wordsPerMinute = 200;
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

async function verifyAdmin() {
  const user = await getCurrentUser();
  if (!user) return { error: "Authentication required.", status: 401 };

  const profile = await db.query.profiles.findFirst({
    where: eq(profiles.id, user.id),
  });

  if (!profile || profile.role !== "admin") {
    return { error: "Administrator authorization required.", status: 403 };
  }

  return { user, profile };
}

export async function GET() {
  try {
    const auth = await verifyAdmin();
    if ("error" in auth) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const posts = await db
      .select({
        id: blogPosts.id,
        title: blogPosts.title,
        slug: blogPosts.slug,
        excerpt: blogPosts.excerpt,
        category: blogPosts.category,
        status: blogPosts.status,
        featuredImage: blogPosts.featuredImage,
        isPinned: blogPosts.isPinned,
        targetSubjectId: blogPosts.targetSubjectId,
        readingTimeMinutes: blogPosts.readingTimeMinutes,
        viewsCount: blogPosts.viewsCount,
        publishedAt: blogPosts.publishedAt,
        createdAt: blogPosts.createdAt,
        updatedAt: blogPosts.updatedAt,
        authorName: profiles.displayName,
        subjectName: subjects.name,
      })
      .from(blogPosts)
      .leftJoin(profiles, eq(blogPosts.authorId, profiles.id))
      .leftJoin(subjects, eq(blogPosts.targetSubjectId, subjects.id))
      .orderBy(desc(blogPosts.createdAt));

    return NextResponse.json({ success: true, posts });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const auth = await verifyAdmin();
    if ("error" in auth) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const body = (await req.json()) as Record<string, any>;
    const {
      title,
      excerpt,
      content,
      category,
      status = "draft",
      featuredImage,
      isPinned = false,
      targetSubjectId,
    } = body;

    if (!title || !excerpt || !content || !category) {
      return NextResponse.json(
        { error: "Title, excerpt, content, and category are required." },
        { status: 400 }
      );
    }

    let baseSlug = slugify(title);
    if (!baseSlug) baseSlug = `post-${Date.now()}`;

    // Ensure slug uniqueness
    let finalSlug = baseSlug;
    let counter = 1;
    while (true) {
      const existing = await db.query.blogPosts.findFirst({
        where: eq(blogPosts.slug, finalSlug),
      });
      if (!existing) break;
      finalSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    const readingTime = calculateReadingTime(content);
    const publishedAt = status === "published" ? new Date() : null;

    const [newPost] = await db
      .insert(blogPosts)
      .values({
        title: title.trim(),
        slug: finalSlug,
        excerpt: excerpt.trim(),
        content: content.trim(),
        category,
        status,
        featuredImage: featuredImage || null,
        authorId: auth.user.id,
        isPinned: Boolean(isPinned),
        targetSubjectId: targetSubjectId || null,
        readingTimeMinutes: readingTime,
        publishedAt,
      })
      .returning();

    return NextResponse.json({ success: true, post: newPost }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
