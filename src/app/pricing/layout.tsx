import { pageMetadata } from '@/lib/seo';
import type { ReactNode } from 'react';

export const metadata = pageMetadata(
  "Plans & Pricing — Free CBT Practice & Pro Access (UTME 2027)",
  "Compare free daily JAMB CBT practice sessions with Pro full-length timed UTME 2027 mock exams, offline practice packs, and unlimited diagnostic insights.",
  "/pricing/",
  true,
  [
    'JAMB CBT app price',
    'JAMB practice plan',
    'JAMB mock exam price',
    'JAMBPrep Pro',
    'JAMB 2027 price',
  ]
);

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}

