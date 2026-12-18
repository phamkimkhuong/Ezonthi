import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12MathModule4Manifest } from './manifest';
import { g12MathModule4Topics } from './topics';
import { g12MathModule4Lessons } from './lessons';
import { math12Module4Theory } from './theory';
import {
  g12MathModule4Outcomes,
  g12MathModule4Misconceptions
} from './learningPath';
import { g12MathModule4QuestionTypes } from './questionTypes';
import { g12MathModule4Questions } from './questions';
import { g12MathModule4Solutions } from './solutions';
import { g12MathModule4PracticeBlueprints } from './practiceBlueprint';

export const g12MathModule4 = defineCourseModule({
  manifest: g12MathModule4Manifest,
  topics: g12MathModule4Topics,
  lessons: g12MathModule4Lessons,
  theory: math12Module4Theory,
  outcomes: g12MathModule4Outcomes,
  misconceptions: g12MathModule4Misconceptions,
  questionTypes: g12MathModule4QuestionTypes,
  practiceQuestions: g12MathModule4Questions,
  practiceSolutions: g12MathModule4Solutions,
  practiceBlueprints: g12MathModule4PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12MathModule4.topics;
export const questionTypes = g12MathModule4.questionTypes;
export const questions = g12MathModule4.practiceQuestions;
export const solutions = g12MathModule4.practiceSolutions;
export const outcomes = g12MathModule4.outcomes;
export const misconceptions = g12MathModule4.misconceptions;
export const theory = g12MathModule4.theory;
export const practiceBlueprints = g12MathModule4.practiceBlueprints;
export const assessments = g12MathModule4.assessments;
