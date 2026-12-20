import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12EnglishModule3Manifest } from './manifest';
import { g12EnglishModule3Topics } from './topics';
import { g12EnglishModule3Lessons } from './lessons';
import { eng12Module3Theory } from './theory';
import { g12EnglishModule3Outcomes, g12EnglishModule3Misconceptions } from './learningPath';
import { g12EnglishModule3QuestionTypes } from './questionTypes';
import { g12EnglishModule3Questions } from './questions';
import { g12EnglishModule3Solutions } from './solutions';
import { g12EnglishModule3PracticeBlueprints } from './practiceBlueprint';

export const g12EnglishModule3 = defineCourseModule({
  manifest: g12EnglishModule3Manifest,
  topics: g12EnglishModule3Topics,
  lessons: g12EnglishModule3Lessons,
  theory: eng12Module3Theory,
  outcomes: g12EnglishModule3Outcomes,
  misconceptions: g12EnglishModule3Misconceptions,
  questionTypes: g12EnglishModule3QuestionTypes,
  practiceQuestions: g12EnglishModule3Questions,
  practiceSolutions: g12EnglishModule3Solutions,
  practiceBlueprints: g12EnglishModule3PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12EnglishModule3.topics;
export const questionTypes = g12EnglishModule3.questionTypes;
export const questions = g12EnglishModule3.practiceQuestions;
export const solutions = g12EnglishModule3.practiceSolutions;
export const outcomes = g12EnglishModule3.outcomes;
export const misconceptions = g12EnglishModule3.misconceptions;
export const theory = g12EnglishModule3.theory;
export const practiceBlueprints = g12EnglishModule3.practiceBlueprints;
export const assessments = g12EnglishModule3.assessments;
