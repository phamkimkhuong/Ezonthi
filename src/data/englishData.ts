import englishTopicsJson from './grade9/english/topics.json';
import englishQuestionTypesJson from './grade9/english/questionTypes.json';
import englishQuestionsJson from './grade9/english/questions.json';
import englishSolutionsPart1Json from './grade9/english/solutionsPart1.json';
import englishSolutionsPart2Json from './grade9/english/solutionsPart2.json';
import { Topic, QuestionType, Question, Solution } from '../types';

export const englishTopics = englishTopicsJson as Topic[];
export const englishQuestionTypes = englishQuestionTypesJson as QuestionType[];
export const englishQuestions = englishQuestionsJson as Question[];
export const englishSolutions = [
  ...(englishSolutionsPart1Json as Solution[]),
  ...(englishSolutionsPart2Json as Solution[]),
];
