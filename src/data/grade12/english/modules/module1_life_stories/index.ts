import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12EnglishModule1Manifest } from './manifest';
import { g12EnglishModule1Topics } from './topics';
import { g12EnglishModule1Lessons } from './lessons';
import { eng12Module1Theory } from './theory';
import { g12EnglishModule1Outcomes, g12EnglishModule1Misconceptions } from './learningPath';
import { g12EnglishModule1QuestionTypes } from './questionTypes';
import { g12EnglishModule1Questions } from './questions';
import { g12EnglishModule1Solutions } from './solutions';
import { g12EnglishModule1PracticeBlueprints } from './practiceBlueprint';

export const g12EnglishModule1 = defineCourseModule({
  manifest: g12EnglishModule1Manifest,
  topics: g12EnglishModule1Topics,
  lessons: g12EnglishModule1Lessons,
  theory: eng12Module1Theory,
  outcomes: g12EnglishModule1Outcomes,
  misconceptions: g12EnglishModule1Misconceptions,
  questionTypes: g12EnglishModule1QuestionTypes,
  practiceQuestions: g12EnglishModule1Questions,
  practiceSolutions: g12EnglishModule1Solutions,
  practiceBlueprints: g12EnglishModule1PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12EnglishModule1.topics;
export const questionTypes = g12EnglishModule1.questionTypes;
export const questions = g12EnglishModule1.practiceQuestions;
export const solutions = g12EnglishModule1.practiceSolutions;
export const outcomes = g12EnglishModule1.outcomes;
export const misconceptions = g12EnglishModule1.misconceptions;
export const theory = g12EnglishModule1.theory;
export const practiceBlueprints = g12EnglishModule1.practiceBlueprints;
export const assessments = g12EnglishModule1.assessments;
