import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12BiologyModule1Manifest } from './manifest';
import { g12BiologyModule1Topics } from './topics';
import { g12BiologyModule1Lessons } from './lessons';
import { bio12Module1Theory } from './theory';
import { g12BiologyModule1Outcomes, g12BiologyModule1Misconceptions } from './learningPath';
import { g12BiologyModule1QuestionTypes } from './questionTypes';
import { g12BiologyModule1Questions } from './questions';
import { g12BiologyModule1Solutions } from './solutions';
import { g12BiologyModule1PracticeBlueprints } from './practiceBlueprint';

export const g12BiologyModule1 = defineCourseModule({
  manifest: g12BiologyModule1Manifest,
  topics: g12BiologyModule1Topics,
  lessons: g12BiologyModule1Lessons,
  theory: bio12Module1Theory,
  outcomes: g12BiologyModule1Outcomes,
  misconceptions: g12BiologyModule1Misconceptions,
  questionTypes: g12BiologyModule1QuestionTypes,
  practiceQuestions: g12BiologyModule1Questions,
  practiceSolutions: g12BiologyModule1Solutions,
  practiceBlueprints: g12BiologyModule1PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12BiologyModule1.topics;
export const questionTypes = g12BiologyModule1.questionTypes;
export const questions = g12BiologyModule1.practiceQuestions;
export const solutions = g12BiologyModule1.practiceSolutions;
export const outcomes = g12BiologyModule1.outcomes;
export const misconceptions = g12BiologyModule1.misconceptions;
export const theory = g12BiologyModule1.theory;
export const practiceBlueprints = g12BiologyModule1.practiceBlueprints;
export const assessments = g12BiologyModule1.assessments;
