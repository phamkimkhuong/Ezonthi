import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12ChemistryModule8Manifest } from './manifest';
import { g12ChemistryModule8Topics } from './topics';
import { g12ChemistryModule8Lessons } from './lessons';
import { chem12Module8Theory } from './theory';
import { g12ChemistryModule8Outcomes, g12ChemistryModule8Misconceptions } from './learningPath';
import { g12ChemistryModule8QuestionTypes } from './questionTypes';
import { g12ChemistryModule8Questions } from './questions';
import { g12ChemistryModule8Solutions } from './solutions';
import { g12ChemistryModule8PracticeBlueprints } from './practiceBlueprint';

export const g12ChemistryModule8 = defineCourseModule({
  manifest: g12ChemistryModule8Manifest,
  topics: g12ChemistryModule8Topics,
  lessons: g12ChemistryModule8Lessons,
  theory: chem12Module8Theory,
  outcomes: g12ChemistryModule8Outcomes,
  misconceptions: g12ChemistryModule8Misconceptions,
  questionTypes: g12ChemistryModule8QuestionTypes,
  practiceQuestions: g12ChemistryModule8Questions,
  practiceSolutions: g12ChemistryModule8Solutions,
  practiceBlueprints: g12ChemistryModule8PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12ChemistryModule8.topics;
export const questionTypes = g12ChemistryModule8.questionTypes;
export const questions = g12ChemistryModule8.practiceQuestions;
export const solutions = g12ChemistryModule8.practiceSolutions;
export const outcomes = g12ChemistryModule8.outcomes;
export const misconceptions = g12ChemistryModule8.misconceptions;
export const theory = g12ChemistryModule8.theory;
export const practiceBlueprints = g12ChemistryModule8.practiceBlueprints;
export const assessments = g12ChemistryModule8.assessments;
