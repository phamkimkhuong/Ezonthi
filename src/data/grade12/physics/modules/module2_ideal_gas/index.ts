import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12PhysicsModule2Manifest } from './manifest';
import { g12PhysicsModule2Topics } from './topics';
import { g12PhysicsModule2Lessons } from './lessons';
import { phy12Module2Theory } from './theory';
import { g12PhysicsModule2Outcomes, g12PhysicsModule2Misconceptions } from './learningPath';
import { g12PhysicsModule2QuestionTypes } from './questionTypes';
import { g12PhysicsModule2Questions } from './questions';
import { g12PhysicsModule2Solutions } from './solutions';
import { g12PhysicsModule2PracticeBlueprints } from './practiceBlueprint';

export const g12PhysicsModule2 = defineCourseModule({
  manifest: g12PhysicsModule2Manifest,
  topics: g12PhysicsModule2Topics,
  lessons: g12PhysicsModule2Lessons,
  theory: phy12Module2Theory,
  outcomes: g12PhysicsModule2Outcomes,
  misconceptions: g12PhysicsModule2Misconceptions,
  questionTypes: g12PhysicsModule2QuestionTypes,
  practiceQuestions: g12PhysicsModule2Questions,
  practiceSolutions: g12PhysicsModule2Solutions,
  practiceBlueprints: g12PhysicsModule2PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12PhysicsModule2.topics;
export const questionTypes = g12PhysicsModule2.questionTypes;
export const questions = g12PhysicsModule2.practiceQuestions;
export const solutions = g12PhysicsModule2.practiceSolutions;
export const outcomes = g12PhysicsModule2.outcomes;
export const misconceptions = g12PhysicsModule2.misconceptions;
export const theory = g12PhysicsModule2.theory;
export const practiceBlueprints = g12PhysicsModule2.practiceBlueprints;
export const assessments = g12PhysicsModule2.assessments;
