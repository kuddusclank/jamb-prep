import { db } from "@/db";
import { blogPosts, profiles, subjects } from "@/db/schema";
import { eq, and, desc, sql } from "drizzle-orm";

export interface PublicBlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: "news" | "solution" | "tips" | "guide";
  status: "draft" | "published" | "archived";
  featuredImage: string | null;
  isPinned: boolean;
  readingTimeMinutes: number;
  viewsCount: number;
  publishedAt: Date | string | null;
  createdAt: Date | string;
  authorName: string | null;
  subjectName: string | null;
}

export async function getPublishedBlogPosts(category?: string): Promise<PublicBlogPost[]> {
  try {
    const conditions = [eq(blogPosts.status, "published")];
    if (category && category !== "all") {
      conditions.push(eq(blogPosts.category, category as any));
    }

    const rows = await db
      .select({
        id: blogPosts.id,
        title: blogPosts.title,
        slug: blogPosts.slug,
        excerpt: blogPosts.excerpt,
        content: blogPosts.content,
        category: blogPosts.category,
        status: blogPosts.status,
        featuredImage: blogPosts.featuredImage,
        isPinned: blogPosts.isPinned,
        readingTimeMinutes: blogPosts.readingTimeMinutes,
        viewsCount: blogPosts.viewsCount,
        publishedAt: blogPosts.publishedAt,
        createdAt: blogPosts.createdAt,
        authorName: profiles.displayName,
        subjectName: subjects.name,
      })
      .from(blogPosts)
      .leftJoin(profiles, eq(blogPosts.authorId, profiles.id))
      .leftJoin(subjects, eq(blogPosts.targetSubjectId, subjects.id))
      .where(and(...conditions))
      .orderBy(desc(blogPosts.publishedAt));

    return rows as PublicBlogPost[];
  } catch (err) {
    console.error("Error fetching published blog posts:", err);
    return [];
  }
}

export async function getBlogPostBySlug(rawSlug: string): Promise<PublicBlogPost | null> {
  try {
    const slug = decodeURIComponent(rawSlug).replace(/\/+$/, "").trim();
    const [row] = await db
      .select({
        id: blogPosts.id,
        title: blogPosts.title,
        slug: blogPosts.slug,
        excerpt: blogPosts.excerpt,
        content: blogPosts.content,
        category: blogPosts.category,
        status: blogPosts.status,
        featuredImage: blogPosts.featuredImage,
        isPinned: blogPosts.isPinned,
        readingTimeMinutes: blogPosts.readingTimeMinutes,
        viewsCount: blogPosts.viewsCount,
        publishedAt: blogPosts.publishedAt,
        createdAt: blogPosts.createdAt,
        authorName: profiles.displayName,
        subjectName: subjects.name,
      })
      .from(blogPosts)
      .leftJoin(profiles, eq(blogPosts.authorId, profiles.id))
      .leftJoin(subjects, eq(blogPosts.targetSubjectId, subjects.id))
      .where(and(eq(blogPosts.slug, slug), eq(blogPosts.status, "published")));

    return (row as PublicBlogPost) || null;
  } catch (err) {
    console.error("Error fetching blog post by slug:", err);
    return null;
  }
}

export async function incrementBlogPostViews(id: string): Promise<void> {
  try {
    await db
      .update(blogPosts)
      .set({ viewsCount: sql`${blogPosts.viewsCount} + 1` })
      .where(eq(blogPosts.id, id));
  } catch (err) {
    console.error("Failed to increment views:", err);
  }
}

export async function getLatestPinnedAnnouncement(): Promise<PublicBlogPost | null> {
  try {
    const [row] = await db
      .select({
        id: blogPosts.id,
        title: blogPosts.title,
        slug: blogPosts.slug,
        excerpt: blogPosts.excerpt,
        content: blogPosts.content,
        category: blogPosts.category,
        status: blogPosts.status,
        featuredImage: blogPosts.featuredImage,
        isPinned: blogPosts.isPinned,
        readingTimeMinutes: blogPosts.readingTimeMinutes,
        viewsCount: blogPosts.viewsCount,
        publishedAt: blogPosts.publishedAt,
        createdAt: blogPosts.createdAt,
        authorName: profiles.displayName,
        subjectName: subjects.name,
      })
      .from(blogPosts)
      .leftJoin(profiles, eq(blogPosts.authorId, profiles.id))
      .leftJoin(subjects, eq(blogPosts.targetSubjectId, subjects.id))
      .where(and(eq(blogPosts.status, "published"), eq(blogPosts.isPinned, true)))
      .orderBy(desc(blogPosts.publishedAt))
      .limit(1);

    return (row as PublicBlogPost) || null;
  } catch (err) {
    console.error("Error fetching pinned announcement:", err);
    return null;
  }
}
