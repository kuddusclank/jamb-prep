import { pageMetadata } from '@/lib/seo';
import type { ReactNode } from 'react';

export const metadata = pageMetadata(
  'JAMB Mock Exam Simulator 2026 — Timed 4-Subject CBT Test',
  'Take a full-length JAMB UTME mock exam simulator with exact official 4-subject timing (2 hours, 180 questions), real 8-key keyboard controls (A, B, C, D, N, P, S, R), and instant subject diagnostics.',
  '/mock/',
  true,
  [
    'JAMB mock exam',
    'JAMB mock exam simulator',
    'JAMB CBT mock test',
    'JAMB 8-key CBT method',
    'free JAMB mock test 2026',
    'timed UTME mock exam',
    'JAMB CBT practice test',
    'full length JAMB exam',
  ]
);

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}

