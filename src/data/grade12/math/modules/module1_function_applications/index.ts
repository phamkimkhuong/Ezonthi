import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12MathModule1Manifest } from './manifest';
import { g12MathModule1Topics } from './topics';
import { g12MathModule1Lessons } from './lessons';
import { math12Module1Theory } from './theory';
import {
  g12MathModule1Outcomes,
  g12MathModule1Misconceptions
} from './learningPath';
import { g12MathModule1QuestionTypes } from './questionTypes';
import { g12MathModule1Questions } from './questions';
import { g12MathModule1Solutions } from './solutions';
import { g12MathModule1PracticeBlueprints } from './practiceBlueprint';

export const g12MathModule1 = defineCourseModule({
  manifest: g12MathModule1Manifest,
  topics: g12MathModule1Topics,
  lessons: g12MathModule1Lessons,
  theory: math12Module1Theory,
  outcomes: g12MathModule1Outcomes,
  misconceptions: g12MathModule1Misconceptions,
  questionTypes: g12MathModule1QuestionTypes,
  practiceQuestions: g12MathModule1Questions,
  practiceSolutions: g12MathModule1Solutions,
  practiceBlueprints: g12MathModule1PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12MathModule1.topics;
export const questionTypes = g12MathModule1.questionTypes;
export const questions = g12MathModule1.practiceQuestions;
export const solutions = g12MathModule1.practiceSolutions;
export const outcomes = g12MathModule1.outcomes;
export const misconceptions = g12MathModule1.misconceptions;
export const theory = g12MathModule1.theory;
export const practiceBlueprints = g12MathModule1.practiceBlueprints;
export const assessments = g12MathModule1.assessments;
