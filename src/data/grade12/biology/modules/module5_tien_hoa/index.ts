import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12BiologyModule5Manifest } from './manifest';
import { g12BiologyModule5Topics } from './topics';
import { g12BiologyModule5Lessons } from './lessons';
import { bio12Module5Theory } from './theory';
import { g12BiologyModule5Outcomes, g12BiologyModule5Misconceptions } from './learningPath';
import { g12BiologyModule5QuestionTypes } from './questionTypes';
import { g12BiologyModule5Questions } from './questions';
import { g12BiologyModule5Solutions } from './solutions';
import { g12BiologyModule5PracticeBlueprints } from './practiceBlueprint';

export const g12BiologyModule5 = defineCourseModule({
  manifest: g12BiologyModule5Manifest,
  topics: g12BiologyModule5Topics,
  lessons: g12BiologyModule5Lessons,
  theory: bio12Module5Theory,
  outcomes: g12BiologyModule5Outcomes,
  misconceptions: g12BiologyModule5Misconceptions,
  questionTypes: g12BiologyModule5QuestionTypes,
  practiceQuestions: g12BiologyModule5Questions,
  practiceSolutions: g12BiologyModule5Solutions,
  practiceBlueprints: g12BiologyModule5PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12BiologyModule5.topics;
export const questionTypes = g12BiologyModule5.questionTypes;
export const questions = g12BiologyModule5.practiceQuestions;
export const solutions = g12BiologyModule5.practiceSolutions;
export const outcomes = g12BiologyModule5.outcomes;
export const misconceptions = g12BiologyModule5.misconceptions;
export const theory = g12BiologyModule5.theory;
export const practiceBlueprints = g12BiologyModule5.practiceBlueprints;
export const assessments = g12BiologyModule5.assessments;
