import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12MathModule6Manifest } from './manifest';
import { g12MathModule6Topics } from './topics';
import { g12MathModule6Lessons } from './lessons';
import { math12Module6Theory } from './theory';
import {
  g12MathModule6Outcomes,
  g12MathModule6Misconceptions
} from './learningPath';
import { g12MathModule6QuestionTypes } from './questionTypes';
import { g12MathModule6Questions } from './questions';
import { g12MathModule6Solutions } from './solutions';
import { g12MathModule6PracticeBlueprints } from './practiceBlueprint';

export const g12MathModule6 = defineCourseModule({
  manifest: g12MathModule6Manifest,
  topics: g12MathModule6Topics,
  lessons: g12MathModule6Lessons,
  theory: math12Module6Theory,
  outcomes: g12MathModule6Outcomes,
  misconceptions: g12MathModule6Misconceptions,
  questionTypes: g12MathModule6QuestionTypes,
  practiceQuestions: g12MathModule6Questions,
  practiceSolutions: g12MathModule6Solutions,
  practiceBlueprints: g12MathModule6PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12MathModule6.topics;
export const questionTypes = g12MathModule6.questionTypes;
export const questions = g12MathModule6.practiceQuestions;
export const solutions = g12MathModule6.practiceSolutions;
export const outcomes = g12MathModule6.outcomes;
export const misconceptions = g12MathModule6.misconceptions;
export const theory = g12MathModule6.theory;
export const practiceBlueprints = g12MathModule6.practiceBlueprints;
export const assessments = g12MathModule6.assessments;
