import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12EnglishModule2Manifest } from './manifest';
import { g12EnglishModule2Topics } from './topics';
import { g12EnglishModule2Lessons } from './lessons';
import { eng12Module2Theory } from './theory';
import { g12EnglishModule2Outcomes, g12EnglishModule2Misconceptions } from './learningPath';
import { g12EnglishModule2QuestionTypes } from './questionTypes';
import { g12EnglishModule2Questions } from './questions';
import { g12EnglishModule2Solutions } from './solutions';
import { g12EnglishModule2PracticeBlueprints } from './practiceBlueprint';

export const g12EnglishModule2 = defineCourseModule({
  manifest: g12EnglishModule2Manifest,
  topics: g12EnglishModule2Topics,
  lessons: g12EnglishModule2Lessons,
  theory: eng12Module2Theory,
  outcomes: g12EnglishModule2Outcomes,
  misconceptions: g12EnglishModule2Misconceptions,
  questionTypes: g12EnglishModule2QuestionTypes,
  practiceQuestions: g12EnglishModule2Questions,
  practiceSolutions: g12EnglishModule2Solutions,
  practiceBlueprints: g12EnglishModule2PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12EnglishModule2.topics;
export const questionTypes = g12EnglishModule2.questionTypes;
export const questions = g12EnglishModule2.practiceQuestions;
export const solutions = g12EnglishModule2.practiceSolutions;
export const outcomes = g12EnglishModule2.outcomes;
export const misconceptions = g12EnglishModule2.misconceptions;
export const theory = g12EnglishModule2.theory;
export const practiceBlueprints = g12EnglishModule2.practiceBlueprints;
export const assessments = g12EnglishModule2.assessments;
