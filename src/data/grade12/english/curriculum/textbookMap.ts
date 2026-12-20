import type { CourseLesson } from '@/data/schema';

const lesson = (
  lessonNumber: number,
  moduleNumber: number,
  title: string,
  kind: CourseLesson['kind'] = 'content'
): CourseLesson => ({
  id: `eng12-gs-l${lessonNumber}`,
  courseId: 'grade12:english',
  moduleId: `eng12-m${moduleNumber}`,
  chapterNumber: moduleNumber,
  lessonNumber,
  title,
  kind,
  orderIndex: lessonNumber,
  sourceIds: ['eng12-source-global-success'],
  reviewStatus: 'source_checked'
});

export const g12EnglishTextbookLessons: CourseLesson[] = [
  // Unit 1: Life stories we admire
  lesson(1, 1, 'Unit 1 – Pronunciation (/eɪ/, /əʊ/) & Vocabulary: Life stories'),
  lesson(2, 1, 'Unit 1 – Grammar: Past Simple & Past Continuous'),
  lesson(3, 1, 'Unit 1 – Reading & Writing: Biographies & Discourse'),

  // Unit 2: A multicultural world
  lesson(4, 2, 'Unit 2 – Pronunciation (/ɔɪ/, /aɪ/, /aʊ/) & Vocabulary: Multiculturalism'),
  lesson(5, 2, 'Unit 2 – Grammar: Articles (a, an, the, zero article)'),
  lesson(6, 2, 'Unit 2 – Reading & Communication: Cultural Diversity'),

  // Unit 3: Green living
  lesson(7, 3, 'Unit 3 – Pronunciation (-s/-es, -ed) & Vocabulary: Green living'),
  lesson(8, 3, 'Unit 3 – Grammar: Verbs with prepositions & Relative clause "which"'),
  lesson(9, 3, 'Unit 3 – Reading & Writing: Sustainable Habits'),

  // Unit 4: Urbanisation
  lesson(10, 4, 'Unit 4 – Pronunciation (3+ syllable stress) & Vocabulary: Urbanisation'),
  lesson(11, 4, 'Unit 4 – Grammar: Present Perfect & Double Comparatives'),
  lesson(12, 4, 'Unit 4 – Reading & Writing: City Growth & Infrastructure'),

  // Unit 5: The world of work
  lesson(13, 5, 'Unit 5 – Pronunciation (Word-family stress) & Vocabulary: Employment'),
  lesson(14, 5, 'Unit 5 – Grammar: Simple, Compound & Complex Sentences'),
  lesson(15, 5, 'Unit 5 – Reading & Writing: Job Applications & Workplace'),

  // Unit 6: Artificial intelligence
  lesson(16, 6, 'Unit 6 – Pronunciation (Compound stress) & Vocabulary: AI'),
  lesson(17, 6, 'Unit 6 – Grammar: Active & Passive Causatives'),
  lesson(18, 6, 'Unit 6 – Reading & Writing: AI Applications & Ethics'),

  // Unit 7: The world of mass media
  lesson(19, 7, 'Unit 7 – Pronunciation (Intonation) & Vocabulary: Mass media'),
  lesson(20, 7, 'Unit 7 – Grammar: Adverbial Clauses of Manner & Result'),
  lesson(21, 7, 'Unit 7 – Reading & Writing: Digital Media Literacy'),

  // Unit 8: Wildlife conservation
  lesson(22, 8, 'Unit 8 – Pronunciation (Linking & Weak forms) & Vocabulary: Wildlife'),
  lesson(23, 8, 'Unit 8 – Grammar: Adverbial Clauses of Condition & Comparison'),
  lesson(24, 8, 'Unit 8 – Reading & Writing: Protecting Endangered Species'),

  // Unit 9: Career paths
  lesson(25, 9, 'Unit 9 – Pronunciation (Sentence stress & rhythm) & Vocabulary: Careers'),
  lesson(26, 9, 'Unit 9 – Grammar: Three-word Phrasal Verbs'),
  lesson(27, 9, 'Unit 9 – Reading & Writing: Career Planning & Interviews'),

  // Unit 10: Lifelong learning
  lesson(28, 10, 'Unit 10 – Pronunciation (Question intonation) & Vocabulary: Lifelong learning'),
  lesson(29, 10, 'Unit 10 – Grammar: Reported Speech (Orders, Requests, Offers, Advice)'),
  lesson(30, 10, 'Unit 10 – Reading & Writing: Self-directed Learning')
];
