import { defineCourse, emptyAssessmentBundle } from '@/data/schema';
import { g12PhysicsCurriculum } from './curriculum';
import { g12PhysicsModule1 } from './modules/module1_thermal_physics';
import { g12PhysicsModule2 } from './modules/module2_ideal_gas';
import { g12PhysicsModule3 } from './modules/module3_magnetic_field';
import { g12PhysicsModule4 } from './modules/module4_nuclear_physics';
import {
  g12PhysicsAssessmentBlueprints,
  g12PhysicsAssessmentExams,
  g12PhysicsAssessmentQuestions,
  g12PhysicsAssessmentSolutions
} from './assessments';
import { g12PhysicsVideos } from './videos';

export const g12PhysicsCourse = defineCourse({
  course: {
    id: 'grade12:physics',
    grade: 'grade12',
    subject: 'physics',
    title: 'Vật lí 12',
    academicYear: '2026-2027',
    curriculumName: 'Chương trình giáo dục phổ thông 2018',
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    contentVersion: '0.1.0',
    reviewStatus: 'source_checked'
  },
  curriculum: g12PhysicsCurriculum,
  modules: [
    g12PhysicsModule1,
    g12PhysicsModule2,
    g12PhysicsModule3,
    g12PhysicsModule4
  ],
  assessments: {
    ...emptyAssessmentBundle(),
    exams: g12PhysicsAssessmentExams,
    questions: g12PhysicsAssessmentQuestions,
    solutions: g12PhysicsAssessmentSolutions,
    blueprints: g12PhysicsAssessmentBlueprints
  },
  media: g12PhysicsVideos
});
