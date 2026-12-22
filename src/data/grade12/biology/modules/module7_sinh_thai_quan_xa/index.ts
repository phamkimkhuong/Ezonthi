import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12BiologyModule7Manifest } from './manifest';
import { g12BiologyModule7Topics } from './topics';
import { g12BiologyModule7Lessons } from './lessons';
import { bio12Module7Theory } from './theory';
import { g12BiologyModule7Outcomes, g12BiologyModule7Misconceptions } from './learningPath';
import { g12BiologyModule7QuestionTypes } from './questionTypes';
import { g12BiologyModule7Questions } from './questions';
import { g12BiologyModule7Solutions } from './solutions';
import { g12BiologyModule7PracticeBlueprints } from './practiceBlueprint';

export const g12BiologyModule7 = defineCourseModule({
  manifest: g12BiologyModule7Manifest,
  topics: g12BiologyModule7Topics,
  lessons: g12BiologyModule7Lessons,
  theory: bio12Module7Theory,
  outcomes: g12BiologyModule7Outcomes,
  misconceptions: g12BiologyModule7Misconceptions,
  questionTypes: g12BiologyModule7QuestionTypes,
  practiceQuestions: g12BiologyModule7Questions,
  practiceSolutions: g12BiologyModule7Solutions,
  practiceBlueprints: g12BiologyModule7PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12BiologyModule7.topics;
export const questionTypes = g12BiologyModule7.questionTypes;
export const questions = g12BiologyModule7.practiceQuestions;
export const solutions = g12BiologyModule7.practiceSolutions;
export const outcomes = g12BiologyModule7.outcomes;
export const misconceptions = g12BiologyModule7.misconceptions;
export const theory = g12BiologyModule7.theory;
export const practiceBlueprints = g12BiologyModule7.practiceBlueprints;
export const assessments = g12BiologyModule7.assessments;
