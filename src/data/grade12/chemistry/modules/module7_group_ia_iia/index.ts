import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12ChemistryModule7Manifest } from './manifest';
import { g12ChemistryModule7Topics } from './topics';
import { g12ChemistryModule7Lessons } from './lessons';
import { chem12Module7Theory } from './theory';
import { g12ChemistryModule7Outcomes, g12ChemistryModule7Misconceptions } from './learningPath';
import { g12ChemistryModule7QuestionTypes } from './questionTypes';
import { g12ChemistryModule7Questions } from './questions';
import { g12ChemistryModule7Solutions } from './solutions';
import { g12ChemistryModule7PracticeBlueprints } from './practiceBlueprint';

export const g12ChemistryModule7 = defineCourseModule({
  manifest: g12ChemistryModule7Manifest,
  topics: g12ChemistryModule7Topics,
  lessons: g12ChemistryModule7Lessons,
  theory: chem12Module7Theory,
  outcomes: g12ChemistryModule7Outcomes,
  misconceptions: g12ChemistryModule7Misconceptions,
  questionTypes: g12ChemistryModule7QuestionTypes,
  practiceQuestions: g12ChemistryModule7Questions,
  practiceSolutions: g12ChemistryModule7Solutions,
  practiceBlueprints: g12ChemistryModule7PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12ChemistryModule7.topics;
export const questionTypes = g12ChemistryModule7.questionTypes;
export const questions = g12ChemistryModule7.practiceQuestions;
export const solutions = g12ChemistryModule7.practiceSolutions;
export const outcomes = g12ChemistryModule7.outcomes;
export const misconceptions = g12ChemistryModule7.misconceptions;
export const theory = g12ChemistryModule7.theory;
export const practiceBlueprints = g12ChemistryModule7.practiceBlueprints;
export const assessments = g12ChemistryModule7.assessments;
