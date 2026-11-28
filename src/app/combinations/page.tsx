import type { Metadata } from 'next';
import { pageMetadata, SITE_URL } from '@/lib/seo';
import {
  JAMB_COURSE_COMBINATIONS,
  POPULAR_COURSE_IDS,
  resolveCourseElectives,
} from '@/lib/curriculum/jamb-course-combinations';
import { COMBINATIONS_FAQS } from './combinations-faq-data';
import { CombinationsClient } from './combinations-client';

export const metadata: Metadata = {
  ...pageMetadata(
    'JAMB Subject Combination Finder for All Courses (Official IBASS Guide 2027)',
    'Find the official JAMB UTME 2027 4-subject combination, flexible electives, and target cut-off scores for 420+ accredited Nigerian university, polytechnic, and college courses.',
    '/combinations/',
    true,
    [
      'JAMB subject combination 2027',
      'JAMB subject combination for all courses',
      'UTME subject combination finder',
      'JAMB IBASS brochure 2027',
      'JAMB subject combination for Medicine and Surgery',
      'JAMB subject combination for Computer Science',
      'JAMB subject combination for Nursing',
      'JAMB subject combination for Law',
      'JAMB subject combination for Accounting',
      'JAMB subject combination for Mass Communication',
      'JAMBPrep by LecternIQ',
      'UTME 2027',
    ]
  ),
};

export default function CombinationsPage() {
  const popularCourses = POPULAR_COURSE_IDS.map((id) =>
    JAMB_COURSE_COMBINATIONS.find((c) => c.id === id)
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'JAMB Subject Combinations',
        item: `${SITE_URL}/combinations/`,
      },
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'JAMB UTME Subject Combinations for 420+ Accredited Courses',
    description:
      'Official JAMB IBASS 4-subject UTME requirements, flexible electives, and cut-off benchmarks for accredited Nigerian higher education courses.',
    url: `${SITE_URL}/combinations/`,
    isPartOf: {
      '@type': 'WebSite',
      name: 'JAMBPrep by LecternIQ',
      url: `${SITE_URL}/`,
    },
    about: {
      '@type': 'Thing',
      name: 'JAMB UTME Subject Combinations',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: COMBINATIONS_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'JAMB UTME Subject Combinations for Accredited Nigerian Courses',
    description:
      'Official JAMB IBASS 4-subject UTME combinations across Medical Sciences, Engineering, Sciences, Law, Social Sciences, Management, Arts, Agriculture, and Education.',
    numberOfItems: JAMB_COURSE_COMBINATIONS.length,
    itemListElement: popularCourses.map((course, idx) => {
      const resolved = resolveCourseElectives(course);
      return {
        '@type': 'ListItem',
        position: idx + 1,
        name: `${course.title} — Use of English, ${resolved.electiveNames.join(', ')}`,
        url: `${SITE_URL}/combinations/#course-${course.id}`,
      };
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <CombinationsClient />
    </>
  );
}
