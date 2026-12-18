import { defineCourse, emptyAssessmentBundle } from '@/data/schema';
import { g12MathCurriculum } from './curriculum';
import { g12MathModule1 } from './modules/module1_function_applications';
import { g12MathModule2 } from './modules/module2_vectors_coordinates';
import { g12MathModule3 } from './modules/module3_grouped_dispersion';
import {
  g12MathAssessmentBlueprints,
  g12MathAssessmentExams,
  g12MathAssessmentQuestions,
  g12MathAssessmentSolutions
} from './assessments';
import { g12MathVideos } from './videos';

export const g12MathCourse = defineCourse({
  course: {
    id: 'grade12:math',
    grade: 'grade12',
    subject: 'math',
    title: 'Toán 12',
    academicYear: '2026-2027',
    curriculumName: 'Chương trình giáo dục phổ thông 2018',
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    contentVersion: '0.2.0',
    reviewStatus: 'source_checked'
  },
  curriculum: g12MathCurriculum,
  modules: [g12MathModule1, g12MathModule2, g12MathModule3],
  assessments: {
    ...emptyAssessmentBundle(),
    exams: g12MathAssessmentExams,
    questions: g12MathAssessmentQuestions,
    solutions: g12MathAssessmentSolutions,
    blueprints: g12MathAssessmentBlueprints
  },
  media: g12MathVideos
});
