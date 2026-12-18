import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12MathModule5Manifest } from './manifest';
import { g12MathModule5Topics } from './topics';
import { g12MathModule5Lessons } from './lessons';
import { math12Module5Theory } from './theory';
import {
  g12MathModule5Outcomes,
  g12MathModule5Misconceptions
} from './learningPath';
import { g12MathModule5QuestionTypes } from './questionTypes';
import { g12MathModule5Questions } from './questions';
import { g12MathModule5Solutions } from './solutions';
import { g12MathModule5PracticeBlueprints } from './practiceBlueprint';

export const g12MathModule5 = defineCourseModule({
  manifest: g12MathModule5Manifest,
  topics: g12MathModule5Topics,
  lessons: g12MathModule5Lessons,
  theory: math12Module5Theory,
  outcomes: g12MathModule5Outcomes,
  misconceptions: g12MathModule5Misconceptions,
  questionTypes: g12MathModule5QuestionTypes,
  practiceQuestions: g12MathModule5Questions,
  practiceSolutions: g12MathModule5Solutions,
  practiceBlueprints: g12MathModule5PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12MathModule5.topics;
export const questionTypes = g12MathModule5.questionTypes;
export const questions = g12MathModule5.practiceQuestions;
export const solutions = g12MathModule5.practiceSolutions;
export const outcomes = g12MathModule5.outcomes;
export const misconceptions = g12MathModule5.misconceptions;
export const theory = g12MathModule5.theory;
export const practiceBlueprints = g12MathModule5.practiceBlueprints;
export const assessments = g12MathModule5.assessments;
