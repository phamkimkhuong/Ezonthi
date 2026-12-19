import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12PhysicsModule3Manifest } from './manifest';
import { g12PhysicsModule3Topics } from './topics';
import { g12PhysicsModule3Lessons } from './lessons';
import { phy12Module3Theory } from './theory';
import { g12PhysicsModule3Outcomes, g12PhysicsModule3Misconceptions } from './learningPath';
import { g12PhysicsModule3QuestionTypes } from './questionTypes';
import { g12PhysicsModule3Questions } from './questions';
import { g12PhysicsModule3Solutions } from './solutions';
import { g12PhysicsModule3PracticeBlueprints } from './practiceBlueprint';

export const g12PhysicsModule3 = defineCourseModule({
  manifest: g12PhysicsModule3Manifest,
  topics: g12PhysicsModule3Topics,
  lessons: g12PhysicsModule3Lessons,
  theory: phy12Module3Theory,
  outcomes: g12PhysicsModule3Outcomes,
  misconceptions: g12PhysicsModule3Misconceptions,
  questionTypes: g12PhysicsModule3QuestionTypes,
  practiceQuestions: g12PhysicsModule3Questions,
  practiceSolutions: g12PhysicsModule3Solutions,
  practiceBlueprints: g12PhysicsModule3PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12PhysicsModule3.topics;
export const questionTypes = g12PhysicsModule3.questionTypes;
export const questions = g12PhysicsModule3.practiceQuestions;
export const solutions = g12PhysicsModule3.practiceSolutions;
export const outcomes = g12PhysicsModule3.outcomes;
export const misconceptions = g12PhysicsModule3.misconceptions;
export const theory = g12PhysicsModule3.theory;
export const practiceBlueprints = g12PhysicsModule3.practiceBlueprints;
export const assessments = g12PhysicsModule3.assessments;
