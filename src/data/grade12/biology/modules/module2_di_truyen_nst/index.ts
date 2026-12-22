import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12BiologyModule2Manifest } from './manifest';
import { g12BiologyModule2Topics } from './topics';
import { g12BiologyModule2Lessons } from './lessons';
import { bio12Module2Theory } from './theory';
import { g12BiologyModule2Outcomes, g12BiologyModule2Misconceptions } from './learningPath';
import { g12BiologyModule2QuestionTypes } from './questionTypes';
import { g12BiologyModule2Questions } from './questions';
import { g12BiologyModule2Solutions } from './solutions';
import { g12BiologyModule2PracticeBlueprints } from './practiceBlueprint';

export const g12BiologyModule2 = defineCourseModule({
  manifest: g12BiologyModule2Manifest,
  topics: g12BiologyModule2Topics,
  lessons: g12BiologyModule2Lessons,
  theory: bio12Module2Theory,
  outcomes: g12BiologyModule2Outcomes,
  misconceptions: g12BiologyModule2Misconceptions,
  questionTypes: g12BiologyModule2QuestionTypes,
  practiceQuestions: g12BiologyModule2Questions,
  practiceSolutions: g12BiologyModule2Solutions,
  practiceBlueprints: g12BiologyModule2PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12BiologyModule2.topics;
export const questionTypes = g12BiologyModule2.questionTypes;
export const questions = g12BiologyModule2.practiceQuestions;
export const solutions = g12BiologyModule2.practiceSolutions;
export const outcomes = g12BiologyModule2.outcomes;
export const misconceptions = g12BiologyModule2.misconceptions;
export const theory = g12BiologyModule2.theory;
export const practiceBlueprints = g12BiologyModule2.practiceBlueprints;
export const assessments = g12BiologyModule2.assessments;
