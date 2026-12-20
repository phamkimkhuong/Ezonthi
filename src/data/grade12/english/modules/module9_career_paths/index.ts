import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12EnglishModule9Manifest } from './manifest';
import { g12EnglishModule9Topics } from './topics';
import { g12EnglishModule9Lessons } from './lessons';
import { eng12Module9Theory } from './theory';
import { g12EnglishModule9Outcomes, g12EnglishModule9Misconceptions } from './learningPath';
import { g12EnglishModule9QuestionTypes } from './questionTypes';
import { g12EnglishModule9Questions } from './questions';
import { g12EnglishModule9Solutions } from './solutions';
import { g12EnglishModule9PracticeBlueprints } from './practiceBlueprint';

export const g12EnglishModule9 = defineCourseModule({
  manifest: g12EnglishModule9Manifest,
  topics: g12EnglishModule9Topics,
  lessons: g12EnglishModule9Lessons,
  theory: eng12Module9Theory,
  outcomes: g12EnglishModule9Outcomes,
  misconceptions: g12EnglishModule9Misconceptions,
  questionTypes: g12EnglishModule9QuestionTypes,
  practiceQuestions: g12EnglishModule9Questions,
  practiceSolutions: g12EnglishModule9Solutions,
  practiceBlueprints: g12EnglishModule9PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12EnglishModule9.topics;
export const questionTypes = g12EnglishModule9.questionTypes;
export const questions = g12EnglishModule9.practiceQuestions;
export const solutions = g12EnglishModule9.practiceSolutions;
export const outcomes = g12EnglishModule9.outcomes;
export const misconceptions = g12EnglishModule9.misconceptions;
export const theory = g12EnglishModule9.theory;
export const practiceBlueprints = g12EnglishModule9.practiceBlueprints;
export const assessments = g12EnglishModule9.assessments;
