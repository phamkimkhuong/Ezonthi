import { defineCourse, emptyAssessmentBundle } from '@/data/schema';
import { g12EnglishCurriculum } from './curriculum';
import { g12EnglishModule1 } from './modules/module1_life_stories';
import { g12EnglishModule2 } from './modules/module2_multicultural_world';
import { g12EnglishModule3 } from './modules/module3_green_living';
import { g12EnglishModule4 } from './modules/module4_urbanisation';
import { g12EnglishModule5 } from './modules/module5_world_of_work';
import { g12EnglishModule6 } from './modules/module6_artificial_intelligence';
import { g12EnglishModule7 } from './modules/module7_mass_media';
import { g12EnglishModule8 } from './modules/module8_wildlife_conservation';
import { g12EnglishModule9 } from './modules/module9_career_paths';
import { g12EnglishModule10 } from './modules/module10_lifelong_learning';
import {
  g12EnglishAssessmentBlueprints,
  g12EnglishAssessmentExams,
  g12EnglishAssessmentQuestions,
  g12EnglishAssessmentSolutions
} from './assessments';
import { g12EnglishVideos } from './videos';

export const g12EnglishCourse = defineCourse({
  course: {
    id: 'grade12:english',
    grade: 'grade12',
    subject: 'english',
    title: 'Tiếng Anh 12',
    academicYear: '2026-2027',
    curriculumName: 'Chương trình giáo dục phổ thông 2018',
    textbookSeries: 'Global Success (Kết nối tri thức với cuộc sống)',
    contentVersion: '0.1.0',
    reviewStatus: 'source_checked'
  },
  curriculum: g12EnglishCurriculum,
  modules: [
    g12EnglishModule1,
    g12EnglishModule2,
    g12EnglishModule3,
    g12EnglishModule4,
    g12EnglishModule5,
    g12EnglishModule6,
    g12EnglishModule7,
    g12EnglishModule8,
    g12EnglishModule9,
    g12EnglishModule10
  ],
  assessments: {
    ...emptyAssessmentBundle(),
    exams: g12EnglishAssessmentExams,
    questions: g12EnglishAssessmentQuestions,
    solutions: g12EnglishAssessmentSolutions,
    blueprints: g12EnglishAssessmentBlueprints
  },
  media: g12EnglishVideos
});
