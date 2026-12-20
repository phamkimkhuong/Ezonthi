import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12EnglishModule6Manifest } from './manifest';
import { g12EnglishModule6Topics } from './topics';
import { g12EnglishModule6Lessons } from './lessons';
import { eng12Module6Theory } from './theory';
import { g12EnglishModule6Outcomes, g12EnglishModule6Misconceptions } from './learningPath';
import { g12EnglishModule6QuestionTypes } from './questionTypes';
import { g12EnglishModule6Questions } from './questions';
import { g12EnglishModule6Solutions } from './solutions';
import { g12EnglishModule6PracticeBlueprints } from './practiceBlueprint';

export const g12EnglishModule6 = defineCourseModule({
  manifest: g12EnglishModule6Manifest,
  topics: g12EnglishModule6Topics,
  lessons: g12EnglishModule6Lessons,
  theory: eng12Module6Theory,
  outcomes: g12EnglishModule6Outcomes,
  misconceptions: g12EnglishModule6Misconceptions,
  questionTypes: g12EnglishModule6QuestionTypes,
  practiceQuestions: g12EnglishModule6Questions,
  practiceSolutions: g12EnglishModule6Solutions,
  practiceBlueprints: g12EnglishModule6PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12EnglishModule6.topics;
export const questionTypes = g12EnglishModule6.questionTypes;
export const questions = g12EnglishModule6.practiceQuestions;
export const solutions = g12EnglishModule6.practiceSolutions;
export const outcomes = g12EnglishModule6.outcomes;
export const misconceptions = g12EnglishModule6.misconceptions;
export const theory = g12EnglishModule6.theory;
export const practiceBlueprints = g12EnglishModule6.practiceBlueprints;
export const assessments = g12EnglishModule6.assessments;
