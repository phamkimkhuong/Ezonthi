import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12EnglishModule7Manifest } from './manifest';
import { g12EnglishModule7Topics } from './topics';
import { g12EnglishModule7Lessons } from './lessons';
import { eng12Module7Theory } from './theory';
import { g12EnglishModule7Outcomes, g12EnglishModule7Misconceptions } from './learningPath';
import { g12EnglishModule7QuestionTypes } from './questionTypes';
import { g12EnglishModule7Questions } from './questions';
import { g12EnglishModule7Solutions } from './solutions';
import { g12EnglishModule7PracticeBlueprints } from './practiceBlueprint';

export const g12EnglishModule7 = defineCourseModule({
  manifest: g12EnglishModule7Manifest,
  topics: g12EnglishModule7Topics,
  lessons: g12EnglishModule7Lessons,
  theory: eng12Module7Theory,
  outcomes: g12EnglishModule7Outcomes,
  misconceptions: g12EnglishModule7Misconceptions,
  questionTypes: g12EnglishModule7QuestionTypes,
  practiceQuestions: g12EnglishModule7Questions,
  practiceSolutions: g12EnglishModule7Solutions,
  practiceBlueprints: g12EnglishModule7PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12EnglishModule7.topics;
export const questionTypes = g12EnglishModule7.questionTypes;
export const questions = g12EnglishModule7.practiceQuestions;
export const solutions = g12EnglishModule7.practiceSolutions;
export const outcomes = g12EnglishModule7.outcomes;
export const misconceptions = g12EnglishModule7.misconceptions;
export const theory = g12EnglishModule7.theory;
export const practiceBlueprints = g12EnglishModule7.practiceBlueprints;
export const assessments = g12EnglishModule7.assessments;
