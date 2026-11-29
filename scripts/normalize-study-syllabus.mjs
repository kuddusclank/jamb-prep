import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");

const studyDataPath = path.join(repoRoot, "src/lib/study/study-data.json");
const engNotePath = path.join(repoRoot, "bmad/Use-Of-English-Note.md");

console.log("Loading study data and Use-Of-English note...");
const studyData = JSON.parse(fs.readFileSync(studyDataPath, "utf8"));
const engNoteMd = fs.readFileSync(engNotePath, "utf8");

// 1. Build the 16 Canonical Use of English Topics
const topicMatches = [...engNoteMd.matchAll(/## Topic (\d+):\s*([^\n]+)\n([\s\S]*?)(?=(?:## Topic \d+:|# SECTION D:|$))/g)];

const slugMap = {
  1: "reading-comprehension-mastery",
  2: "the-cloze-passage",
  3: "the-prescribed-reading-text",
  4: "synonyms",
  5: "antonyms",
  6: "sentence-interpretation-and-idioms",
  7: "lexical-and-grammatical-concord",
  8: "tenses-aspects-and-mood",
  9: "prepositions-phrasal-verbs-and-collocations",
  10: "clauses-and-sentence-architecture",
  11: "punctuation-capitalization-and-spelling",
  12: "vowel-sounds",
  13: "consonant-sounds-and-silent-letters",
  14: "rhymes-and-homophones",
  15: "word-stress",
  16: "emphatic-stress-and-intonation",
};

const subtopicsOverride = {
  3: ["Core Examination Requirements", "What Candidates Must Master for the Novel"],
  4: ["Core Concept & Strategy", "High-Frequency JAMB Synonyms List"],
  5: ["Core Concept & Strategy", "The Synonym Distractor Trap", "Key High-Frequency Antonyms Pairs"],
  15: ["Noun-Verb Stress Shift", "Suffix Rules Governing Word Stress"],
  16: ["How Emphatic Stress is Tested in JAMB", "The Golden Inversion Law for Emphatic Stress"],
};

const canonicalEngTopics = topicMatches.map((m) => {
  const num = parseInt(m[1], 10);
  const title = m[2].trim();
  const rawContent = m[3].trim();

  // Strip trailing section headers, topic headers, and hr
  const cleanContent = rawContent
    .replace(/\n+---\s*\n+#+\s*SECTION[\s\S]*$/i, "")
    .replace(/\n+---\s*\n+#+\s*Topic\s*\d+[\s\S]*$/i, "")
    .replace(/\n+---\s*$/, "")
    .trim();

  // Extract clean subtopics
  let cleanSubtopics = subtopicsOverride[num];
  if (!cleanSubtopics) {
    const allH3 = [...cleanContent.matchAll(/###\s*(?:\d+[\.\)]\s*)?([^\n]+)/g)].map((x) => x[1].trim());
    cleanSubtopics = allH3.filter(
      (st) => !st.startsWith("# Rule") && !st.startsWith("# Example") && !st.startsWith("# ")
    );
    if (cleanSubtopics.length === 0) {
      cleanSubtopics = [title];
    }
  }

  const slug = slugMap[num] || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const wordCount = cleanContent.split(/\s+/).filter(Boolean).length;
  const readingTimeMinutes = Math.max(4, Math.ceil(wordCount / 180));

  return {
    id: `eng-${slug}`,
    slug,
    title,
    order: num,
    readingTimeMinutes,
    subtopics: cleanSubtopics,
    content: cleanContent,
  };
});

console.log(`Parsed ${canonicalEngTopics.length} canonical topics for Use of English.`);

// 2. Update English subject in studyData
const engSubject = studyData.find((s) => s.code === "ENG");
if (!engSubject) {
  throw new Error("Could not find ENG in studyData");
}

engSubject.topics = canonicalEngTopics;
engSubject.totalTopics = canonicalEngTopics.length;

// 3. Clean trailing section and topic headers in all 24 other subjects
let otherTopicsUpdated = 0;
studyData.forEach((s) => {
  if (s.code === "ENG") return;
  s.topics.forEach((t) => {
    const original = t.content;
    // Strip trailing hr + SECTION headers
    t.content = t.content.replace(/\n+---\s*\n+#+\s*SECTION[\s\S]*$/i, "");
    // Strip trailing hr + Topic headers
    t.content = t.content.replace(/\n+---\s*\n+#+\s*Topic\s*\d+[\s\S]*$/i, "");
    // Strip trailing standalone hr
    t.content = t.content.replace(/\n+---\s*$/, "").trim();

    if (t.content !== original) {
      otherTopicsUpdated++;
    }
  });
});

console.log(`Cleaned trailing inverted headers across other subjects: ${otherTopicsUpdated} topics updated.`);

// 4. Verify no stranded headers remain
let remainingIssues = 0;
studyData.forEach((s) => {
  s.topics.forEach((t) => {
    if (/(?:## Topic \d+|# SECTION \d+)/i.test(t.content)) {
      console.warn(`Warning: remaining issue in [${s.code}] ${t.title}`);
      remainingIssues++;
    }
  });
});

if (remainingIssues > 0) {
  console.warn(`Found ${remainingIssues} remaining issues.`);
} else {
  console.log("Verified: 0 stranded headers remaining in any topic content!");
}

// 5. Save updated study-data.json
fs.writeFileSync(studyDataPath, JSON.stringify(studyData, null, 2), "utf8");
console.log(`Updated ${studyDataPath} successfully.`);
