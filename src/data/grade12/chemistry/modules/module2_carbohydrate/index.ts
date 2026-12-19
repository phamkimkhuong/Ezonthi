import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12ChemistryModule2Manifest } from './manifest';
import { g12ChemistryModule2Topics } from './topics';
import { g12ChemistryModule2Lessons } from './lessons';
import { chem12Module2Theory } from './theory';
import { g12ChemistryModule2Outcomes, g12ChemistryModule2Misconceptions } from './learningPath';
import { g12ChemistryModule2QuestionTypes } from './questionTypes';
import { g12ChemistryModule2Questions } from './questions';
import { g12ChemistryModule2Solutions } from './solutions';
import { g12ChemistryModule2PracticeBlueprints } from './practiceBlueprint';

export const g12ChemistryModule2 = defineCourseModule({
  manifest: g12ChemistryModule2Manifest,
  topics: g12ChemistryModule2Topics,
  lessons: g12ChemistryModule2Lessons,
  theory: chem12Module2Theory,
  outcomes: g12ChemistryModule2Outcomes,
  misconceptions: g12ChemistryModule2Misconceptions,
  questionTypes: g12ChemistryModule2QuestionTypes,
  practiceQuestions: g12ChemistryModule2Questions,
  practiceSolutions: g12ChemistryModule2Solutions,
  practiceBlueprints: g12ChemistryModule2PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12ChemistryModule2.topics;
export const questionTypes = g12ChemistryModule2.questionTypes;
export const questions = g12ChemistryModule2.practiceQuestions;
export const solutions = g12ChemistryModule2.practiceSolutions;
export const outcomes = g12ChemistryModule2.outcomes;
export const misconceptions = g12ChemistryModule2.misconceptions;
export const theory = g12ChemistryModule2.theory;
export const practiceBlueprints = g12ChemistryModule2.practiceBlueprints;
export const assessments = g12ChemistryModule2.assessments;
