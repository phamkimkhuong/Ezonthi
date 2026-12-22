import { defineCourse, emptyAssessmentBundle } from '@/data/schema';
import { g12BiologyCurriculum } from './curriculum';
import { g12BiologyModule1 } from './modules/module1_di_truyen_phan_tu';
import { g12BiologyModule2 } from './modules/module2_di_truyen_nst';
import { g12BiologyModule3 } from './modules/module3_mo_rong_nst';
import { g12BiologyModule4 } from './modules/module4_di_truyen_quan_the';
import { g12BiologyModule5 } from './modules/module5_tien_hoa';
import { g12BiologyModule6 } from './modules/module6_moi_truong_quan_the';
import { g12BiologyModule7 } from './modules/module7_sinh_thai_quan_xa';
import { g12BiologyModule8 } from './modules/module8_phat_trien_ben_vung';
import {
  g12BiologyAssessmentBlueprints,
  g12BiologyAssessmentExams,
  g12BiologyAssessmentQuestions,
  g12BiologyAssessmentSolutions
} from './assessments';
import { g12BiologyVideos } from './videos';

export const g12BiologyCourse = defineCourse({
  course: {
    id: 'grade12:biology',
    grade: 'grade12',
    subject: 'biology',
    title: 'Sinh học 12',
    academicYear: '2026-2027',
    curriculumName: 'Chương trình giáo dục phổ thông 2018',
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    contentVersion: '0.1.0',
    reviewStatus: 'source_checked'
  },
  curriculum: g12BiologyCurriculum,
  modules: [
    g12BiologyModule1,
    g12BiologyModule2,
    g12BiologyModule3,
    g12BiologyModule4,
    g12BiologyModule5,
    g12BiologyModule6,
    g12BiologyModule7,
    g12BiologyModule8
  ],
  assessments: {
    ...emptyAssessmentBundle(),
    exams: g12BiologyAssessmentExams,
    questions: g12BiologyAssessmentQuestions,
    solutions: g12BiologyAssessmentSolutions,
    blueprints: g12BiologyAssessmentBlueprints
  },
  media: g12BiologyVideos
});
