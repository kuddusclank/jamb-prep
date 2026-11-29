import type { StudySubject, StudyTopic } from "./types";
import rawStudyData from "./study-data.json";

export const STUDY_SUBJECTS: StudySubject[] = rawStudyData as StudySubject[];

const SUBJECTS_BY_CODE = new Map<string, StudySubject>();
const TOPICS_BY_KEY = new Map<string, StudyTopic>();

// Backward-compatibility aliases for legacy fragmented subtopics
const TOPIC_SLUG_ALIASES: Record<string, string> = {
  // Topic 1
  "the-anatomy-of-a-jamb-passage": "reading-comprehension-mastery",
  "strategic-step-by-step-technique-for-candidates": "reading-comprehension-mastery",
  "decoding-author-s-tone-attitude": "reading-comprehension-mastery",
  // Topic 2
  "what-is-a-cloze-test": "the-cloze-passage",
  "golden-rules-for-solving-the-cloze-test": "the-cloze-passage",
  // Topic 3
  "core-examination-requirements-10-questions": "the-prescribed-reading-text",
  "what-candidates-must-master-for-the-prescribed-novel": "the-prescribed-reading-text",
  // Topic 4
  "high-frequency-jamb-synonyms-list": "synonyms",
  // Topic 5
  "candidate-trap-alert-the-synonym-distractor": "antonyms",
  "key-high-frequency-antonyms-pairs-in-utme": "antonyms",
  // Topic 6
  "types-of-sentence-interpretation-questions": "sentence-interpretation-and-idioms",
  "essential-idioms-figurative-expressions-for-utme": "sentence-interpretation-and-idioms",
  "modals-and-conditionals-in-sentence-interpretation": "sentence-interpretation-and-idioms",
  // Topic 7
  "what-is-concord": "lexical-and-grammatical-concord",
  "the-12-mandatory-rules-of-concord-for-utme": "lexical-and-grammatical-concord",
  // Topic 8
  "the-sequence-of-tenses": "tenses-aspects-and-mood",
  "the-subjunctive-mood-crucial-utme-trap": "tenses-aspects-and-mood",
  "past-subjunctive-unreal-conditions-wishes": "tenses-aspects-and-mood",
  // Topic 9
  "tricky-dependent-prepositions": "prepositions-phrasal-verbs-and-collocations",
  "redundancy-traps-in-preposition-usage-words-used-without-prepositions": "prepositions-phrasal-verbs-and-collocations",
  "high-frequency-phrasal-verbs-in-utme": "prepositions-phrasal-verbs-and-collocations",
  // Topic 10
  "grammatical-hierarchy": "clauses-and-sentence-architecture",
  "identifying-grammatical-names-and-functions": "clauses-and-sentence-architecture",
  // Topic 11
  "punctuation-marks": "punctuation-capitalization-and-spelling",
  "the-25-most-frequently-misspelled-words-in-utme": "punctuation-capitalization-and-spelling",
  // Topic 12
  "the-12-pure-vowels-monophthongs": "vowel-sounds",
  "the-8-diphthongs-gliding-vowels": "vowel-sounds",
  "high-frequency-vowel-sound-pairs-in-utme": "vowel-sounds",
  // Topic 13
  "classification-by-voicing": "consonant-sounds-and-silent-letters",
  "tricky-consonant-identifications": "consonant-sounds-and-silent-letters",
  "the-silent-consonants-catalogue-guaranteed-utme-questions": "consonant-sounds-and-silent-letters",
  // Topic 14
  "rhyme-patterns": "rhymes-and-homophones",
  "homophones": "rhymes-and-homophones",
  // Topic 15
  "noun-verb-stress-shift-disyllabic-words": "word-stress",
  "suffix-rules-governing-word-stress": "word-stress",
  // Topic 16
  "how-emphatic-stress-is-tested-in-jamb": "emphatic-stress-and-intonation",
  "the-golden-inversion-law-for-emphatic-stress": "emphatic-stress-and-intonation",
};

for (const subject of STUDY_SUBJECTS) {
  SUBJECTS_BY_CODE.set(subject.code.toUpperCase(), subject);
  for (const topic of subject.topics) {
    TOPICS_BY_KEY.set(`${subject.code.toUpperCase()}:${topic.slug.toLowerCase()}`, topic);
  }
}

// Register aliases
for (const [legacySlug, canonicalSlug] of Object.entries(TOPIC_SLUG_ALIASES)) {
  const canonicalTopic = TOPICS_BY_KEY.get(`ENG:${canonicalSlug}`);
  if (canonicalTopic) {
    TOPICS_BY_KEY.set(`ENG:${legacySlug}`, canonicalTopic);
  }
}

export function getAllStudySubjects(): StudySubject[] {
  return STUDY_SUBJECTS;
}

export function getStudySubject(code: string | null | undefined): StudySubject | undefined {
  if (!code) return undefined;
  return SUBJECTS_BY_CODE.get(code.toUpperCase().trim());
}

export function getStudyTopic(
  subjectCode: string | null | undefined,
  topicSlug: string | null | undefined
): StudyTopic | undefined {
  if (!subjectCode || !topicSlug) return undefined;
  return TOPICS_BY_KEY.get(`${subjectCode.toUpperCase().trim()}:${topicSlug.toLowerCase().trim()}`);
}

export function searchStudyTopics(
  query: string,
  subjectCode?: string
): Array<{ subject: StudySubject; topic: StudyTopic }> {
  const cleanQuery = query.toLowerCase().trim();
  if (!cleanQuery) return [];

  const subjectsToSearch = subjectCode
    ? [getStudySubject(subjectCode)].filter((s): s is StudySubject => Boolean(s))
    : STUDY_SUBJECTS;

  const results: Array<{ subject: StudySubject; topic: StudyTopic }> = [];

  for (const subject of subjectsToSearch) {
    for (const topic of subject.topics) {
      if (
        topic.title.toLowerCase().includes(cleanQuery) ||
        topic.subtopics.some((st) => st.toLowerCase().includes(cleanQuery)) ||
        topic.content.toLowerCase().includes(cleanQuery)
      ) {
        results.push({ subject, topic });
      }
    }
  }

  return results;
}
