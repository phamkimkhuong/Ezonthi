import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12ChemistryModule1Manifest } from './manifest';
import { g12ChemistryModule1Topics } from './topics';
import { g12ChemistryModule1Lessons } from './lessons';
import { chem12Module1Theory } from './theory';
import { g12ChemistryModule1Outcomes, g12ChemistryModule1Misconceptions } from './learningPath';
import { g12ChemistryModule1QuestionTypes } from './questionTypes';
import { g12ChemistryModule1Questions } from './questions';
import { g12ChemistryModule1Solutions } from './solutions';
import { g12ChemistryModule1PracticeBlueprints } from './practiceBlueprint';

export const g12ChemistryModule1 = defineCourseModule({
  manifest: g12ChemistryModule1Manifest,
  topics: g12ChemistryModule1Topics,
  lessons: g12ChemistryModule1Lessons,
  theory: chem12Module1Theory,
  outcomes: g12ChemistryModule1Outcomes,
  misconceptions: g12ChemistryModule1Misconceptions,
  questionTypes: g12ChemistryModule1QuestionTypes,
  practiceQuestions: g12ChemistryModule1Questions,
  practiceSolutions: g12ChemistryModule1Solutions,
  practiceBlueprints: g12ChemistryModule1PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12ChemistryModule1.topics;
export const questionTypes = g12ChemistryModule1.questionTypes;
export const questions = g12ChemistryModule1.practiceQuestions;
export const solutions = g12ChemistryModule1.practiceSolutions;
export const outcomes = g12ChemistryModule1.outcomes;
export const misconceptions = g12ChemistryModule1.misconceptions;
export const theory = g12ChemistryModule1.theory;
export const practiceBlueprints = g12ChemistryModule1.practiceBlueprints;
export const assessments = g12ChemistryModule1.assessments;
