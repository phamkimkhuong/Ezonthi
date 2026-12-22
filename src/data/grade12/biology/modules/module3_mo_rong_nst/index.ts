import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12BiologyModule3Manifest } from './manifest';
import { g12BiologyModule3Topics } from './topics';
import { g12BiologyModule3Lessons } from './lessons';
import { bio12Module3Theory } from './theory';
import { g12BiologyModule3Outcomes, g12BiologyModule3Misconceptions } from './learningPath';
import { g12BiologyModule3QuestionTypes } from './questionTypes';
import { g12BiologyModule3Questions } from './questions';
import { g12BiologyModule3Solutions } from './solutions';
import { g12BiologyModule3PracticeBlueprints } from './practiceBlueprint';

export const g12BiologyModule3 = defineCourseModule({
  manifest: g12BiologyModule3Manifest,
  topics: g12BiologyModule3Topics,
  lessons: g12BiologyModule3Lessons,
  theory: bio12Module3Theory,
  outcomes: g12BiologyModule3Outcomes,
  misconceptions: g12BiologyModule3Misconceptions,
  questionTypes: g12BiologyModule3QuestionTypes,
  practiceQuestions: g12BiologyModule3Questions,
  practiceSolutions: g12BiologyModule3Solutions,
  practiceBlueprints: g12BiologyModule3PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12BiologyModule3.topics;
export const questionTypes = g12BiologyModule3.questionTypes;
export const questions = g12BiologyModule3.practiceQuestions;
export const solutions = g12BiologyModule3.practiceSolutions;
export const outcomes = g12BiologyModule3.outcomes;
export const misconceptions = g12BiologyModule3.misconceptions;
export const theory = g12BiologyModule3.theory;
export const practiceBlueprints = g12BiologyModule3.practiceBlueprints;
export const assessments = g12BiologyModule3.assessments;
