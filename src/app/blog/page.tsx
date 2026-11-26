import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getPublishedBlogPosts } from "@/lib/blog/queries";
import BlogListingClient from "./blog-listing-client";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata: Metadata = {
  ...pageMetadata(
    "JAMB News, Question Solutions & UTME Prep Blog",
    "Authoritative news, step-by-step question breakdowns, exam hacks, and university cut-off guides for Nigerian UTME candidates.",
    "/blog/",
    true
  ),
};

export default async function BlogIndexPage() {
  const posts = await getPublishedBlogPosts();

  return <BlogListingClient initialPosts={posts} />;
}
