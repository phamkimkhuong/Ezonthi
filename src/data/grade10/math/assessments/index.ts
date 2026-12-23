import type { AssessmentBlueprint, MockExam, Question, Solution } from '@/types';
import { g10MathSemester1AssessmentBlueprints } from './blueprints';
import { g10MathSemester2AssessmentBlueprints } from './semester2';

// Đề học kỳ hệ thống đã được dọn; chỉ giữ ma trận đề để phục vụ bộ lọc phạm vi ở Lộ trình học.
export const g10MathAssessmentExams: MockExam[] = [];
export const g10MathAssessmentQuestions: Question[] = [];
export const g10MathAssessmentSolutions: Solution[] = [];

export const g10MathAssessmentBlueprints: AssessmentBlueprint[] = [
  ...g10MathSemester1AssessmentBlueprints,
  ...g10MathSemester2AssessmentBlueprints
];
