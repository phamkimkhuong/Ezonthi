import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12EnglishModule8Manifest } from './manifest';
import { g12EnglishModule8Topics } from './topics';
import { g12EnglishModule8Lessons } from './lessons';
import { eng12Module8Theory } from './theory';
import { g12EnglishModule8Outcomes, g12EnglishModule8Misconceptions } from './learningPath';
import { g12EnglishModule8QuestionTypes } from './questionTypes';
import { g12EnglishModule8Questions } from './questions';
import { g12EnglishModule8Solutions } from './solutions';
import { g12EnglishModule8PracticeBlueprints } from './practiceBlueprint';

export const g12EnglishModule8 = defineCourseModule({
  manifest: g12EnglishModule8Manifest,
  topics: g12EnglishModule8Topics,
  lessons: g12EnglishModule8Lessons,
  theory: eng12Module8Theory,
  outcomes: g12EnglishModule8Outcomes,
  misconceptions: g12EnglishModule8Misconceptions,
  questionTypes: g12EnglishModule8QuestionTypes,
  practiceQuestions: g12EnglishModule8Questions,
  practiceSolutions: g12EnglishModule8Solutions,
  practiceBlueprints: g12EnglishModule8PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12EnglishModule8.topics;
export const questionTypes = g12EnglishModule8.questionTypes;
export const questions = g12EnglishModule8.practiceQuestions;
export const solutions = g12EnglishModule8.practiceSolutions;
export const outcomes = g12EnglishModule8.outcomes;
export const misconceptions = g12EnglishModule8.misconceptions;
export const theory = g12EnglishModule8.theory;
export const practiceBlueprints = g12EnglishModule8.practiceBlueprints;
export const assessments = g12EnglishModule8.assessments;
