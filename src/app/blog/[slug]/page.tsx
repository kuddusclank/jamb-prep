import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getPublishedBlogPosts, incrementBlogPostViews } from "@/lib/blog/queries";
import ArticleReaderClient from "./article-reader-client";

export async function generateStaticParams() {
  const posts = await getPublishedBlogPosts().catch(() => []);
  if (!posts || posts.length === 0) {
    return [{ slug: "placeholder" }];
  }
  return posts.map((p) => ({ slug: p.slug }));
}

const SITE_URL = "https://jambprep.lecterniq.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | JAMBPrep Blog",
      robots: { index: false, follow: false },
    };
  }

  const cleanSlug = post.slug;
  const canonicalUrl = `${SITE_URL}/blog/${cleanSlug}/`;
  const ogImage = post.featuredImage || `${SITE_URL}/og-image.png`;

  return {
    title: `${post.title} | JAMBPrep`,
    description: post.excerpt,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: canonicalUrl,
      siteName: "JAMBPrep by LecternIQ",
      locale: "en_NG",
      type: "article",
      publishedTime: post.publishedAt ? new Date(post.publishedAt).toISOString() : undefined,
      images: [
        {
          url: ogImage,
          secureUrl: ogImage,
          width: 1200,
          height: 630,
          alt: post.title,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    other: {
      "og:image": ogImage,
      "og:image:secure_url": ogImage,
      "og:image:type": "image/png",
      "og:image:width": "1200",
      "og:image:height": "630",
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Increment view count in background (non-blocking)
  void incrementBlogPostViews(post.id);

  // Generate Google NewsArticle / BlogPosting JSON-LD Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt ? new Date(post.publishedAt).toISOString() : new Date(post.createdAt).toISOString(),
    dateModified: new Date(post.createdAt).toISOString(),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://jambprep.lecterniq.com/blog/${post.slug}/`,
    },
    author: {
      "@type": "Organization",
      name: post.authorName || "JAMBPrep Academic Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: "JAMBPrep by LecternIQ",
      logo: {
        "@type": "ImageObject",
        url: "https://jambprep.lecterniq.com/icon-512.png",
      },
    },
    image: post.featuredImage || "https://jambprep.lecterniq.com/og-image.png",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleReaderClient post={post} />
    </>
  );
}
