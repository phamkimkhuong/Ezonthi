import { defineCourseModule, emptyAssessmentBundle } from '@/data/schema';
import { g12EnglishModule4Manifest } from './manifest';
import { g12EnglishModule4Topics } from './topics';
import { g12EnglishModule4Lessons } from './lessons';
import { eng12Module4Theory } from './theory';
import { g12EnglishModule4Outcomes, g12EnglishModule4Misconceptions } from './learningPath';
import { g12EnglishModule4QuestionTypes } from './questionTypes';
import { g12EnglishModule4Questions } from './questions';
import { g12EnglishModule4Solutions } from './solutions';
import { g12EnglishModule4PracticeBlueprints } from './practiceBlueprint';

export const g12EnglishModule4 = defineCourseModule({
  manifest: g12EnglishModule4Manifest,
  topics: g12EnglishModule4Topics,
  lessons: g12EnglishModule4Lessons,
  theory: eng12Module4Theory,
  outcomes: g12EnglishModule4Outcomes,
  misconceptions: g12EnglishModule4Misconceptions,
  questionTypes: g12EnglishModule4QuestionTypes,
  practiceQuestions: g12EnglishModule4Questions,
  practiceSolutions: g12EnglishModule4Solutions,
  practiceBlueprints: g12EnglishModule4PracticeBlueprints,
  assessments: emptyAssessmentBundle(),
  media: []
});

export const topics = g12EnglishModule4.topics;
export const questionTypes = g12EnglishModule4.questionTypes;
export const questions = g12EnglishModule4.practiceQuestions;
export const solutions = g12EnglishModule4.practiceSolutions;
export const outcomes = g12EnglishModule4.outcomes;
export const misconceptions = g12EnglishModule4.misconceptions;
export const theory = g12EnglishModule4.theory;
export const practiceBlueprints = g12EnglishModule4.practiceBlueprints;
export const assessments = g12EnglishModule4.assessments;
