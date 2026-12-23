import type { MockExam } from '@/types';

// Đề học kỳ hệ thống đã được dọn; chỉ giữ ma trận đề và ngân hàng writingQuestions phục vụ luyện tập.
export const g10EnglishAssessmentExams: MockExam[] = [];
export { g10EnglishAssessmentBlueprints } from './blueprints';
export {
  g10EnglishAssessmentWritingQuestions,
  g10EnglishAssessmentWritingSolutions
} from './writingQuestions';
