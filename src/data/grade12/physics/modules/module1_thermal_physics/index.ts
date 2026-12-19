import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12PhysicsModule1Manifest } from './manifest';
import { g12PhysicsModule1Topics } from './topics';
import { g12PhysicsModule1Lessons } from './lessons';
import { phy12Module1Theory } from './theory';
import { g12PhysicsModule1Outcomes, g12PhysicsModule1Misconceptions } from './learningPath';
import { g12PhysicsModule1QuestionTypes } from './questionTypes';
import { g12PhysicsModule1Questions } from './questions';
import { g12PhysicsModule1Solutions } from './solutions';
import { g12PhysicsModule1PracticeBlueprints } from './practiceBlueprint';

export const g12PhysicsModule1 = defineCourseModule({
  manifest: g12PhysicsModule1Manifest,
  topics: g12PhysicsModule1Topics,
  lessons: g12PhysicsModule1Lessons,
  theory: phy12Module1Theory,
  outcomes: g12PhysicsModule1Outcomes,
  misconceptions: g12PhysicsModule1Misconceptions,
  questionTypes: g12PhysicsModule1QuestionTypes,
  practiceQuestions: g12PhysicsModule1Questions,
  practiceSolutions: g12PhysicsModule1Solutions,
  practiceBlueprints: g12PhysicsModule1PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12PhysicsModule1.topics;
export const questionTypes = g12PhysicsModule1.questionTypes;
export const questions = g12PhysicsModule1.practiceQuestions;
export const solutions = g12PhysicsModule1.practiceSolutions;
export const outcomes = g12PhysicsModule1.outcomes;
export const misconceptions = g12PhysicsModule1.misconceptions;
export const theory = g12PhysicsModule1.theory;
export const practiceBlueprints = g12PhysicsModule1.practiceBlueprints;
export const assessments = g12PhysicsModule1.assessments;
