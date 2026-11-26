import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/supabase/current-user";
import { db } from "@/db";
import { profiles, blogPosts, subjects } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ id: "placeholder" }];
}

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

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await verifyAdmin();
    if ("error" in auth) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const { id } = await params;
    const post = await db.query.blogPosts.findFirst({
      where: eq(blogPosts.id, id),
      with: {
        author: true,
        targetSubject: true,
      },
    }).catch(async () => {
      // Fallback if relations not set up in Drizzle schema
      const [row] = await db
        .select()
        .from(blogPosts)
        .where(eq(blogPosts.id, id));
      return row;
    });

    if (!post) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, post });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await verifyAdmin();
    if ("error" in auth) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const { id } = await params;
    const body = (await req.json()) as Record<string, any>;

    const existing = await db.query.blogPosts.findFirst({
      where: eq(blogPosts.id, id),
    });

    if (!existing) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

    const updates: Partial<typeof blogPosts.$inferInsert> = {
      updatedAt: new Date(),
    };

    if (body.title !== undefined) {
      updates.title = body.title.trim();
      if (body.slug) {
        updates.slug = slugify(body.slug);
      }
    }
    if (body.excerpt !== undefined) updates.excerpt = body.excerpt.trim();
    if (body.content !== undefined) {
      updates.content = body.content.trim();
      updates.readingTimeMinutes = calculateReadingTime(body.content);
    }
    if (body.category !== undefined) updates.category = body.category;
    if (body.featuredImage !== undefined) updates.featuredImage = body.featuredImage || null;
    if (body.isPinned !== undefined) updates.isPinned = Boolean(body.isPinned);
    if (body.targetSubjectId !== undefined) updates.targetSubjectId = body.targetSubjectId || null;

    if (body.status !== undefined) {
      updates.status = body.status;
      if (body.status === "published" && !existing.publishedAt) {
        updates.publishedAt = new Date();
      }
    }

    const [updated] = await db
      .update(blogPosts)
      .set(updates)
      .where(eq(blogPosts.id, id))
      .returning();

    return NextResponse.json({ success: true, post: updated });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await verifyAdmin();
    if ("error" in auth) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const { id } = await params;
    await db.delete(blogPosts).where(eq(blogPosts.id, id));

    return NextResponse.json({ success: true, message: "Post deleted." });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
