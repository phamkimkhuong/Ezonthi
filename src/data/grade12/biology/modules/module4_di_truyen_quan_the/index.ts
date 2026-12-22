import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12BiologyModule4Manifest } from './manifest';
import { g12BiologyModule4Topics } from './topics';
import { g12BiologyModule4Lessons } from './lessons';
import { bio12Module4Theory } from './theory';
import { g12BiologyModule4Outcomes, g12BiologyModule4Misconceptions } from './learningPath';
import { g12BiologyModule4QuestionTypes } from './questionTypes';
import { g12BiologyModule4Questions } from './questions';
import { g12BiologyModule4Solutions } from './solutions';
import { g12BiologyModule4PracticeBlueprints } from './practiceBlueprint';

export const g12BiologyModule4 = defineCourseModule({
  manifest: g12BiologyModule4Manifest,
  topics: g12BiologyModule4Topics,
  lessons: g12BiologyModule4Lessons,
  theory: bio12Module4Theory,
  outcomes: g12BiologyModule4Outcomes,
  misconceptions: g12BiologyModule4Misconceptions,
  questionTypes: g12BiologyModule4QuestionTypes,
  practiceQuestions: g12BiologyModule4Questions,
  practiceSolutions: g12BiologyModule4Solutions,
  practiceBlueprints: g12BiologyModule4PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12BiologyModule4.topics;
export const questionTypes = g12BiologyModule4.questionTypes;
export const questions = g12BiologyModule4.practiceQuestions;
export const solutions = g12BiologyModule4.practiceSolutions;
export const outcomes = g12BiologyModule4.outcomes;
export const misconceptions = g12BiologyModule4.misconceptions;
export const theory = g12BiologyModule4.theory;
export const practiceBlueprints = g12BiologyModule4.practiceBlueprints;
export const assessments = g12BiologyModule4.assessments;
