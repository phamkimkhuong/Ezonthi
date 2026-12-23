import type { MockExam, Question, Solution } from '@/types';
import { biologyMidterm1Blueprint } from './blueprints/midterm1';
import { biologyFinal1Blueprint } from './blueprints/final1';
import { biologyMidterm2Blueprint } from './blueprints/midterm2';
import { biologyFinal2Blueprint } from './blueprints/final2';

export { biologyMidterm1Blueprint } from './blueprints/midterm1';
export { biologyFinal1Blueprint } from './blueprints/final1';
export { biologyMidterm2Blueprint } from './blueprints/midterm2';
export { biologyFinal2Blueprint } from './blueprints/final2';

export const g10BiologyAssessmentBlueprints = [
  biologyMidterm1Blueprint,
  biologyFinal1Blueprint,
  biologyMidterm2Blueprint,
  biologyFinal2Blueprint
];

// Đề học kỳ hệ thống đã được dọn; chỉ giữ ma trận đề cho bộ lọc phạm vi ở Lộ trình học.
export const g10BiologyAssessmentExams: MockExam[] = [];
export const g10BiologyAssessmentQuestions: Question[] = [];
export const g10BiologyAssessmentSolutions: Solution[] = [];
