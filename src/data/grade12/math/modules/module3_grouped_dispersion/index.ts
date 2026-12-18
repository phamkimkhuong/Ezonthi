import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12MathModule3Manifest } from './manifest';
import { g12MathModule3Topics } from './topics';
import { g12MathModule3Lessons } from './lessons';
import { math12Module3Theory } from './theory';
import {
  g12MathModule3Outcomes,
  g12MathModule3Misconceptions
} from './learningPath';
import { g12MathModule3QuestionTypes } from './questionTypes';
import { g12MathModule3Questions } from './questions';
import { g12MathModule3Solutions } from './solutions';
import { g12MathModule3PracticeBlueprints } from './practiceBlueprint';

export const g12MathModule3 = defineCourseModule({
  manifest: g12MathModule3Manifest,
  topics: g12MathModule3Topics,
  lessons: g12MathModule3Lessons,
  theory: math12Module3Theory,
  outcomes: g12MathModule3Outcomes,
  misconceptions: g12MathModule3Misconceptions,
  questionTypes: g12MathModule3QuestionTypes,
  practiceQuestions: g12MathModule3Questions,
  practiceSolutions: g12MathModule3Solutions,
  practiceBlueprints: g12MathModule3PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12MathModule3.topics;
export const questionTypes = g12MathModule3.questionTypes;
export const questions = g12MathModule3.practiceQuestions;
export const solutions = g12MathModule3.practiceSolutions;
export const outcomes = g12MathModule3.outcomes;
export const misconceptions = g12MathModule3.misconceptions;
export const theory = g12MathModule3.theory;
export const practiceBlueprints = g12MathModule3.practiceBlueprints;
export const assessments = g12MathModule3.assessments;
