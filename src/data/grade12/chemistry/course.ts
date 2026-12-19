import { defineCourse, emptyAssessmentBundle } from '@/data/schema';
import { g12ChemistryCurriculum } from './curriculum';
import { g12ChemistryModule1 } from './modules/module1_ester_lipid';
import { g12ChemistryModule2 } from './modules/module2_carbohydrate';
import { g12ChemistryModule3 } from './modules/module3_nitrogen_compounds';
import { g12ChemistryModule4 } from './modules/module4_polymer';
import { g12ChemistryModule5 } from './modules/module5_electrochemistry';
import { g12ChemistryModule6 } from './modules/module6_general_metals';
import { g12ChemistryModule7 } from './modules/module7_group_ia_iia';
import { g12ChemistryModule8 } from './modules/module8_transition_complexes';
import {
  g12ChemistryAssessmentBlueprints,
  g12ChemistryAssessmentExams,
  g12ChemistryAssessmentQuestions,
  g12ChemistryAssessmentSolutions
} from './assessments';
import { g12ChemistryVideos } from './videos';

export const g12ChemistryCourse = defineCourse({
  course: {
    id: 'grade12:chemistry',
    grade: 'grade12',
    subject: 'chemistry',
    title: 'Hóa học 12',
    academicYear: '2026-2027',
    curriculumName: 'Chương trình giáo dục phổ thông 2018',
    textbookSeries: 'Kết nối tri thức với cuộc sống',
    contentVersion: '0.1.0',
    reviewStatus: 'source_checked'
  },
  curriculum: g12ChemistryCurriculum,
  modules: [
    g12ChemistryModule1,
    g12ChemistryModule2,
    g12ChemistryModule3,
    g12ChemistryModule4,
    g12ChemistryModule5,
    g12ChemistryModule6,
    g12ChemistryModule7,
    g12ChemistryModule8
  ],
  assessments: {
    ...emptyAssessmentBundle(),
    exams: g12ChemistryAssessmentExams,
    questions: g12ChemistryAssessmentQuestions,
    solutions: g12ChemistryAssessmentSolutions,
    blueprints: g12ChemistryAssessmentBlueprints
  },
  media: g12ChemistryVideos
});
