import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12ChemistryModule5Manifest } from './manifest';
import { g12ChemistryModule5Topics } from './topics';
import { g12ChemistryModule5Lessons } from './lessons';
import { chem12Module5Theory } from './theory';
import { g12ChemistryModule5Outcomes, g12ChemistryModule5Misconceptions } from './learningPath';
import { g12ChemistryModule5QuestionTypes } from './questionTypes';
import { g12ChemistryModule5Questions } from './questions';
import { g12ChemistryModule5Solutions } from './solutions';
import { g12ChemistryModule5PracticeBlueprints } from './practiceBlueprint';

export const g12ChemistryModule5 = defineCourseModule({
  manifest: g12ChemistryModule5Manifest,
  topics: g12ChemistryModule5Topics,
  lessons: g12ChemistryModule5Lessons,
  theory: chem12Module5Theory,
  outcomes: g12ChemistryModule5Outcomes,
  misconceptions: g12ChemistryModule5Misconceptions,
  questionTypes: g12ChemistryModule5QuestionTypes,
  practiceQuestions: g12ChemistryModule5Questions,
  practiceSolutions: g12ChemistryModule5Solutions,
  practiceBlueprints: g12ChemistryModule5PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12ChemistryModule5.topics;
export const questionTypes = g12ChemistryModule5.questionTypes;
export const questions = g12ChemistryModule5.practiceQuestions;
export const solutions = g12ChemistryModule5.practiceSolutions;
export const outcomes = g12ChemistryModule5.outcomes;
export const misconceptions = g12ChemistryModule5.misconceptions;
export const theory = g12ChemistryModule5.theory;
export const practiceBlueprints = g12ChemistryModule5.practiceBlueprints;
export const assessments = g12ChemistryModule5.assessments;
