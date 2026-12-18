import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12MathModule2Manifest } from './manifest';
import { g12MathModule2Topics } from './topics';
import { g12MathModule2Lessons } from './lessons';
import { math12Module2Theory } from './theory';
import {
  g12MathModule2Outcomes,
  g12MathModule2Misconceptions
} from './learningPath';
import { g12MathModule2QuestionTypes } from './questionTypes';
import { g12MathModule2Questions } from './questions';
import { g12MathModule2Solutions } from './solutions';
import { g12MathModule2PracticeBlueprints } from './practiceBlueprint';

export const g12MathModule2 = defineCourseModule({
  manifest: g12MathModule2Manifest,
  topics: g12MathModule2Topics,
  lessons: g12MathModule2Lessons,
  theory: math12Module2Theory,
  outcomes: g12MathModule2Outcomes,
  misconceptions: g12MathModule2Misconceptions,
  questionTypes: g12MathModule2QuestionTypes,
  practiceQuestions: g12MathModule2Questions,
  practiceSolutions: g12MathModule2Solutions,
  practiceBlueprints: g12MathModule2PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12MathModule2.topics;
export const questionTypes = g12MathModule2.questionTypes;
export const questions = g12MathModule2.practiceQuestions;
export const solutions = g12MathModule2.practiceSolutions;
export const outcomes = g12MathModule2.outcomes;
export const misconceptions = g12MathModule2.misconceptions;
export const theory = g12MathModule2.theory;
export const practiceBlueprints = g12MathModule2.practiceBlueprints;
export const assessments = g12MathModule2.assessments;
