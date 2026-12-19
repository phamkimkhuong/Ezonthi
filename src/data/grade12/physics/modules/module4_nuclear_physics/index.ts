import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12PhysicsModule4Manifest } from './manifest';
import { g12PhysicsModule4Topics } from './topics';
import { g12PhysicsModule4Lessons } from './lessons';
import { phy12Module4Theory } from './theory';
import { g12PhysicsModule4Outcomes, g12PhysicsModule4Misconceptions } from './learningPath';
import { g12PhysicsModule4QuestionTypes } from './questionTypes';
import { g12PhysicsModule4Questions } from './questions';
import { g12PhysicsModule4Solutions } from './solutions';
import { g12PhysicsModule4PracticeBlueprints } from './practiceBlueprint';

export const g12PhysicsModule4 = defineCourseModule({
  manifest: g12PhysicsModule4Manifest,
  topics: g12PhysicsModule4Topics,
  lessons: g12PhysicsModule4Lessons,
  theory: phy12Module4Theory,
  outcomes: g12PhysicsModule4Outcomes,
  misconceptions: g12PhysicsModule4Misconceptions,
  questionTypes: g12PhysicsModule4QuestionTypes,
  practiceQuestions: g12PhysicsModule4Questions,
  practiceSolutions: g12PhysicsModule4Solutions,
  practiceBlueprints: g12PhysicsModule4PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12PhysicsModule4.topics;
export const questionTypes = g12PhysicsModule4.questionTypes;
export const questions = g12PhysicsModule4.practiceQuestions;
export const solutions = g12PhysicsModule4.practiceSolutions;
export const outcomes = g12PhysicsModule4.outcomes;
export const misconceptions = g12PhysicsModule4.misconceptions;
export const theory = g12PhysicsModule4.theory;
export const practiceBlueprints = g12PhysicsModule4.practiceBlueprints;
export const assessments = g12PhysicsModule4.assessments;
