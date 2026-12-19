import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12ChemistryModule6Manifest } from './manifest';
import { g12ChemistryModule6Topics } from './topics';
import { g12ChemistryModule6Lessons } from './lessons';
import { chem12Module6Theory } from './theory';
import { g12ChemistryModule6Outcomes, g12ChemistryModule6Misconceptions } from './learningPath';
import { g12ChemistryModule6QuestionTypes } from './questionTypes';
import { g12ChemistryModule6Questions } from './questions';
import { g12ChemistryModule6Solutions } from './solutions';
import { g12ChemistryModule6PracticeBlueprints } from './practiceBlueprint';

export const g12ChemistryModule6 = defineCourseModule({
  manifest: g12ChemistryModule6Manifest,
  topics: g12ChemistryModule6Topics,
  lessons: g12ChemistryModule6Lessons,
  theory: chem12Module6Theory,
  outcomes: g12ChemistryModule6Outcomes,
  misconceptions: g12ChemistryModule6Misconceptions,
  questionTypes: g12ChemistryModule6QuestionTypes,
  practiceQuestions: g12ChemistryModule6Questions,
  practiceSolutions: g12ChemistryModule6Solutions,
  practiceBlueprints: g12ChemistryModule6PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12ChemistryModule6.topics;
export const questionTypes = g12ChemistryModule6.questionTypes;
export const questions = g12ChemistryModule6.practiceQuestions;
export const solutions = g12ChemistryModule6.practiceSolutions;
export const outcomes = g12ChemistryModule6.outcomes;
export const misconceptions = g12ChemistryModule6.misconceptions;
export const theory = g12ChemistryModule6.theory;
export const practiceBlueprints = g12ChemistryModule6.practiceBlueprints;
export const assessments = g12ChemistryModule6.assessments;
