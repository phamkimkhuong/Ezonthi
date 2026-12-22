import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12BiologyModule8Manifest } from './manifest';
import { g12BiologyModule8Topics } from './topics';
import { g12BiologyModule8Lessons } from './lessons';
import { bio12Module8Theory } from './theory';
import { g12BiologyModule8Outcomes, g12BiologyModule8Misconceptions } from './learningPath';
import { g12BiologyModule8QuestionTypes } from './questionTypes';
import { g12BiologyModule8Questions } from './questions';
import { g12BiologyModule8Solutions } from './solutions';
import { g12BiologyModule8PracticeBlueprints } from './practiceBlueprint';

export const g12BiologyModule8 = defineCourseModule({
  manifest: g12BiologyModule8Manifest,
  topics: g12BiologyModule8Topics,
  lessons: g12BiologyModule8Lessons,
  theory: bio12Module8Theory,
  outcomes: g12BiologyModule8Outcomes,
  misconceptions: g12BiologyModule8Misconceptions,
  questionTypes: g12BiologyModule8QuestionTypes,
  practiceQuestions: g12BiologyModule8Questions,
  practiceSolutions: g12BiologyModule8Solutions,
  practiceBlueprints: g12BiologyModule8PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12BiologyModule8.topics;
export const questionTypes = g12BiologyModule8.questionTypes;
export const questions = g12BiologyModule8.practiceQuestions;
export const solutions = g12BiologyModule8.practiceSolutions;
export const outcomes = g12BiologyModule8.outcomes;
export const misconceptions = g12BiologyModule8.misconceptions;
export const theory = g12BiologyModule8.theory;
export const practiceBlueprints = g12BiologyModule8.practiceBlueprints;
export const assessments = g12BiologyModule8.assessments;
