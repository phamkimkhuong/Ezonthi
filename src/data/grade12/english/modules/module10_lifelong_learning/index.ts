import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12EnglishModule10Manifest } from './manifest';
import { g12EnglishModule10Topics } from './topics';
import { g12EnglishModule10Lessons } from './lessons';
import { eng12Module10Theory } from './theory';
import { g12EnglishModule10Outcomes, g12EnglishModule10Misconceptions } from './learningPath';
import { g12EnglishModule10QuestionTypes } from './questionTypes';
import { g12EnglishModule10Questions } from './questions';
import { g12EnglishModule10Solutions } from './solutions';
import { g12EnglishModule10PracticeBlueprints } from './practiceBlueprint';

export const g12EnglishModule10 = defineCourseModule({
  manifest: g12EnglishModule10Manifest,
  topics: g12EnglishModule10Topics,
  lessons: g12EnglishModule10Lessons,
  theory: eng12Module10Theory,
  outcomes: g12EnglishModule10Outcomes,
  misconceptions: g12EnglishModule10Misconceptions,
  questionTypes: g12EnglishModule10QuestionTypes,
  practiceQuestions: g12EnglishModule10Questions,
  practiceSolutions: g12EnglishModule10Solutions,
  practiceBlueprints: g12EnglishModule10PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12EnglishModule10.topics;
export const questionTypes = g12EnglishModule10.questionTypes;
export const questions = g12EnglishModule10.practiceQuestions;
export const solutions = g12EnglishModule10.practiceSolutions;
export const outcomes = g12EnglishModule10.outcomes;
export const misconceptions = g12EnglishModule10.misconceptions;
export const theory = g12EnglishModule10.theory;
export const practiceBlueprints = g12EnglishModule10.practiceBlueprints;
export const assessments = g12EnglishModule10.assessments;
