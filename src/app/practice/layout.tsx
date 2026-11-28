import { pageMetadata } from '@/lib/seo';
import type { ReactNode } from 'react';

export const metadata = pageMetadata(
  'JAMB CBT Practice 2027 — Topic-by-Topic Practice & Past Questions',
  'Free online JAMB CBT practice test covering 25+ UTME subjects. Practice past questions by syllabus topic for JAMB 2027 with instant diagnostic explanations, speed tracking, and detailed score breakdowns.',
  '/practice/',
  true,
  [
    'JAMB CBT practice',
    'free online JAMB CBT practice test',
    'JAMB past questions and answers',
    'JAMB practice app',
    'UTME practice questions',
    'JAMB CBT test 2027',
    'practice JAMB past questions online',
    'JAMB English past questions',
    'JAMB Mathematics CBT practice',
    'JAMB 2027',
  ]
);

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}

