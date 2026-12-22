import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12BiologyModule6Manifest } from './manifest';
import { g12BiologyModule6Topics } from './topics';
import { g12BiologyModule6Lessons } from './lessons';
import { bio12Module6Theory } from './theory';
import { g12BiologyModule6Outcomes, g12BiologyModule6Misconceptions } from './learningPath';
import { g12BiologyModule6QuestionTypes } from './questionTypes';
import { g12BiologyModule6Questions } from './questions';
import { g12BiologyModule6Solutions } from './solutions';
import { g12BiologyModule6PracticeBlueprints } from './practiceBlueprint';

export const g12BiologyModule6 = defineCourseModule({
  manifest: g12BiologyModule6Manifest,
  topics: g12BiologyModule6Topics,
  lessons: g12BiologyModule6Lessons,
  theory: bio12Module6Theory,
  outcomes: g12BiologyModule6Outcomes,
  misconceptions: g12BiologyModule6Misconceptions,
  questionTypes: g12BiologyModule6QuestionTypes,
  practiceQuestions: g12BiologyModule6Questions,
  practiceSolutions: g12BiologyModule6Solutions,
  practiceBlueprints: g12BiologyModule6PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12BiologyModule6.topics;
export const questionTypes = g12BiologyModule6.questionTypes;
export const questions = g12BiologyModule6.practiceQuestions;
export const solutions = g12BiologyModule6.practiceSolutions;
export const outcomes = g12BiologyModule6.outcomes;
export const misconceptions = g12BiologyModule6.misconceptions;
export const theory = g12BiologyModule6.theory;
export const practiceBlueprints = g12BiologyModule6.practiceBlueprints;
export const assessments = g12BiologyModule6.assessments;
