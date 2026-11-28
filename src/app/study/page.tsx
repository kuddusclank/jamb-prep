import type { Metadata } from "next";
import { Suspense } from "react";
import { StudyWorkspace } from "@/components/study-workspace";
import { StudyClient } from "./study-client";
import StudySkeleton from "@/components/study-skeleton";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "JAMB Syllabus Study Notes & Key Summaries — 25+ Subjects (UTME 2027)",
  "Master official JAMB syllabus topics, core formulas, key concepts, and exam revision summaries across 25+ UTME subjects for 2027 including Use of English, Mathematics, Biology, Chemistry, and Physics.",
  "/study/",
  true,
  [
    'JAMB study notes',
    'JAMB syllabus 2027',
    'UTME syllabus summaries',
    'JAMB syllabus topics',
    'JAMB Use of English study guide',
    'JAMB novel summary',
    'JAMB revision notes',
    'UTME 2027',
  ]
);

export default function StudyPage() {
  return (
    <StudyWorkspace>
      <Suspense fallback={<StudySkeleton />}>
        <StudyClient />
      </Suspense>
    </StudyWorkspace>
  );
}
