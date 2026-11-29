import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import "./globals.css";
import PwaProvider from "@/components/pwa-provider";
import { WhatsAppChannelPrompt } from "@/components/whatsapp-channel-prompt";

export const viewport: Viewport = { themeColor: "#116149", viewportFit: "cover" };

export const metadata: Metadata = {
  ...pageMetadata(
    'JAMB CBT Practice, Mock Exams & Syllabus Notes (UTME 2027)',
    'Prepare for Nigeria JAMB UTME 2027 with free CBT practice questions, full-length timed mock exams, official course combinations, and detailed diagnostic solutions.',
    '/',
    true
  ),
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'JAMBPrep by LecternIQ — JAMB CBT Practice & UTME Mock Exams (2027)',
    template: '%s | JAMBPrep by LecternIQ',
  },
  applicationName: 'JAMBPrep by LecternIQ',
  creator: 'LecternIQ',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/lecterniq-mark.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

const rootStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'JAMBPrep by LecternIQ',
      alternateName: ['JAMBPrep', 'LecternIQ JAMB CBT', 'JAMB CBT Practice Portal 2027'],
      description: 'Free online JAMB CBT practice test, 4-subject timed mock exam simulator, and official IBASS course combination guide for UTME 2027.',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${SITE_URL}/combinations?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'EducationalOrganization',
      '@id': `${SITE_URL}/#organization`,
      name: 'LecternIQ',
      url: 'https://lecterniq.com',
      logo: `${SITE_URL}/icon-512.png`,
      sameAs: [
        'https://whatsapp.com/channel/0029VbDUuq0C1Fu5dXjTsw38',
        'https://x.com/lecterniq',
      ],
      description: 'Educational technology platform providing CBT practice, digital curriculums, and school assessment infrastructure across Nigeria.',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18548324491"
          strategy="afterInteractive"
        />
        <Script id="google-tag-aw-18548324491" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18548324491');
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col antialiased bg-[#F6F8F5] text-[#092E28]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootStructuredData) }}
        />
        {children}
        <PwaProvider />
        <WhatsAppChannelPrompt />
      </body>
    </html>
  );
}
