import { pageMetadata } from '@/lib/seo';
import type { ReactNode } from 'react';

export const metadata = pageMetadata(
  'JAMB Mock Exam Simulator 2027 — Timed 4-Subject CBT Test',
  'Take a full-length JAMB UTME 2027 mock exam simulator with exact official 4-subject timing (2 hours, 180 questions), real 8-key keyboard controls (A, B, C, D, N, P, S, R), and instant subject diagnostics.',
  '/mock/',
  true,
  [
    'JAMB mock exam 2027',
    'JAMB mock exam simulator',
    'JAMB CBT mock test',
    'JAMB 8-key CBT method',
    'free JAMB mock test 2027',
    'timed UTME mock exam',
    'JAMB CBT practice test',
    'full length JAMB exam',
  ]
);

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}

