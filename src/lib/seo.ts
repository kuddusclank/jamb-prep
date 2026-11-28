import type { Metadata } from 'next';

export const SITE_URL = 'https://jambprep.lecterniq.com';

export const DEFAULT_SEO_KEYWORDS = [
  'JAMB CBT practice',
  'free online JAMB CBT practice test',
  'JAMB past questions and answers',
  'JAMB mock exam 2027',
  'JAMB 2027 practice',
  'UTME 2027',
  'JAMB subject combination',
  'JAMB brochure 2027',
  'JAMB CBT app',
  'UTME practice online',
  'JAMB CBT simulator Nigeria',
  'JAMB 8-key exam method',
  'JAMB study notes',
  'JAMB syllabus 2027',
  'JAMBPrep by LecternIQ',
  'LecternIQ',
];

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  index = true,
  customKeywords: string[] = []
): Metadata {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${SITE_URL}${cleanPath}`;
  const brandedTitle = `${title} | JAMBPrep by LecternIQ`;
  const combinedKeywords = Array.from(new Set([...customKeywords, ...DEFAULT_SEO_KEYWORDS]));

  return {
    title,
    description,
    keywords: combinedKeywords,
    alternates: { canonical: url },
    robots: {
      index,
      follow: true,
      googleBot: {
        index,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: brandedTitle,
      description,
      url,
      siteName: 'JAMBPrep by LecternIQ',
      type: 'website',
      locale: 'en_NG',
      images: [
        {
          url: `${SITE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: 'JAMBPrep by LecternIQ — Prepare for JAMB UTME with Confidence',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: brandedTitle,
      description,
      images: [`${SITE_URL}/og-image.png`],
    },
  };
}
