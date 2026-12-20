import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12EnglishModule5Manifest } from './manifest';
import { g12EnglishModule5Topics } from './topics';
import { g12EnglishModule5Lessons } from './lessons';
import { eng12Module5Theory } from './theory';
import { g12EnglishModule5Outcomes, g12EnglishModule5Misconceptions } from './learningPath';
import { g12EnglishModule5QuestionTypes } from './questionTypes';
import { g12EnglishModule5Questions } from './questions';
import { g12EnglishModule5Solutions } from './solutions';
import { g12EnglishModule5PracticeBlueprints } from './practiceBlueprint';

export const g12EnglishModule5 = defineCourseModule({
  manifest: g12EnglishModule5Manifest,
  topics: g12EnglishModule5Topics,
  lessons: g12EnglishModule5Lessons,
  theory: eng12Module5Theory,
  outcomes: g12EnglishModule5Outcomes,
  misconceptions: g12EnglishModule5Misconceptions,
  questionTypes: g12EnglishModule5QuestionTypes,
  practiceQuestions: g12EnglishModule5Questions,
  practiceSolutions: g12EnglishModule5Solutions,
  practiceBlueprints: g12EnglishModule5PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12EnglishModule5.topics;
export const questionTypes = g12EnglishModule5.questionTypes;
export const questions = g12EnglishModule5.practiceQuestions;
export const solutions = g12EnglishModule5.practiceSolutions;
export const outcomes = g12EnglishModule5.outcomes;
export const misconceptions = g12EnglishModule5.misconceptions;
export const theory = g12EnglishModule5.theory;
export const practiceBlueprints = g12EnglishModule5.practiceBlueprints;
export const assessments = g12EnglishModule5.assessments;
