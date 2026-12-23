import type { MockExam, Question, Solution } from '@/types';

export {
  g10PhysicsAssessmentBlueprints,
  physicsMidterm1Blueprint,
  physicsFinal1Blueprint,
  physicsMidterm2Blueprint,
  physicsFinal2Blueprint
} from './blueprints';

// Đề chẩn đoán và đề học kỳ hệ thống đã được dọn; chỉ giữ ma trận đề cho bộ lọc Lộ trình học.
export const g10PhysicsAssessmentExams: MockExam[] = [];
export const g10PhysicsAssessmentQuestions: Question[] = [];
export const g10PhysicsAssessmentSolutions: Solution[] = [];
