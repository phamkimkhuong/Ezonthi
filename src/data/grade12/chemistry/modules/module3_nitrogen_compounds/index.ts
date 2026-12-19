import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12ChemistryModule3Manifest } from './manifest';
import { g12ChemistryModule3Topics } from './topics';
import { g12ChemistryModule3Lessons } from './lessons';
import { chem12Module3Theory } from './theory';
import { g12ChemistryModule3Outcomes, g12ChemistryModule3Misconceptions } from './learningPath';
import { g12ChemistryModule3QuestionTypes } from './questionTypes';
import { g12ChemistryModule3Questions } from './questions';
import { g12ChemistryModule3Solutions } from './solutions';
import { g12ChemistryModule3PracticeBlueprints } from './practiceBlueprint';

export const g12ChemistryModule3 = defineCourseModule({
  manifest: g12ChemistryModule3Manifest,
  topics: g12ChemistryModule3Topics,
  lessons: g12ChemistryModule3Lessons,
  theory: chem12Module3Theory,
  outcomes: g12ChemistryModule3Outcomes,
  misconceptions: g12ChemistryModule3Misconceptions,
  questionTypes: g12ChemistryModule3QuestionTypes,
  practiceQuestions: g12ChemistryModule3Questions,
  practiceSolutions: g12ChemistryModule3Solutions,
  practiceBlueprints: g12ChemistryModule3PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12ChemistryModule3.topics;
export const questionTypes = g12ChemistryModule3.questionTypes;
export const questions = g12ChemistryModule3.practiceQuestions;
export const solutions = g12ChemistryModule3.practiceSolutions;
export const outcomes = g12ChemistryModule3.outcomes;
export const misconceptions = g12ChemistryModule3.misconceptions;
export const theory = g12ChemistryModule3.theory;
export const practiceBlueprints = g12ChemistryModule3.practiceBlueprints;
export const assessments = g12ChemistryModule3.assessments;
