import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12ChemistryModule4Manifest } from './manifest';
import { g12ChemistryModule4Topics } from './topics';
import { g12ChemistryModule4Lessons } from './lessons';
import { chem12Module4Theory } from './theory';
import { g12ChemistryModule4Outcomes, g12ChemistryModule4Misconceptions } from './learningPath';
import { g12ChemistryModule4QuestionTypes } from './questionTypes';
import { g12ChemistryModule4Questions } from './questions';
import { g12ChemistryModule4Solutions } from './solutions';
import { g12ChemistryModule4PracticeBlueprints } from './practiceBlueprint';

export const g12ChemistryModule4 = defineCourseModule({
  manifest: g12ChemistryModule4Manifest,
  topics: g12ChemistryModule4Topics,
  lessons: g12ChemistryModule4Lessons,
  theory: chem12Module4Theory,
  outcomes: g12ChemistryModule4Outcomes,
  misconceptions: g12ChemistryModule4Misconceptions,
  questionTypes: g12ChemistryModule4QuestionTypes,
  practiceQuestions: g12ChemistryModule4Questions,
  practiceSolutions: g12ChemistryModule4Solutions,
  practiceBlueprints: g12ChemistryModule4PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12ChemistryModule4.topics;
export const questionTypes = g12ChemistryModule4.questionTypes;
export const questions = g12ChemistryModule4.practiceQuestions;
export const solutions = g12ChemistryModule4.practiceSolutions;
export const outcomes = g12ChemistryModule4.outcomes;
export const misconceptions = g12ChemistryModule4.misconceptions;
export const theory = g12ChemistryModule4.theory;
export const practiceBlueprints = g12ChemistryModule4.practiceBlueprints;
export const assessments = g12ChemistryModule4.assessments;
