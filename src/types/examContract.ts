/**
 * EXTERNAL EXAMS JSON CONTRACT (Cloudflare R2)
 *
 * Hợp đồng dữ liệu tách đề thi tham khảo / đề tỉnh thành khỏi bundle TypeScript của Vite.
 * Cho phép lưu trữ hàng trăm–hàng nghìn đề dưới dạng file JSON rời trên Cloudflare R2,
 * chỉ tải mục lục nhẹ ở màn hình chọn đề và tải lười từng gói đề khi học sinh bấm làm bài.
 */

import type {
  AssessmentBlueprint,
  AssessmentCognitiveLevel,
  AssessmentCompetency,
  GradeCode,
  MockExam,
  Question,
  QuestionResponseType,
  Solution,
  SubjectCode,
} from './index';

/**
 * Tóm tắt cấu trúc tối giản của 1 câu hỏi lưu trong `index.json` của môn học.
 * Đủ để dựng bảng phân tích ma trận / độ khó / cây dạng bài trước khi tải đề
 * mà tuyệt đối không chứa đề bài, đáp án hay lời giải (chống lộ đề).
 */
export interface ExamPreviewQuestionMeta {
  id: string;
  topicId: string;
  questionTypeId: string;
  responseType?: QuestionResponseType;
  cognitiveLevel?: AssessmentCognitiveLevel;
  difficulty?: 'easy' | 'medium' | 'hard';
  points?: number;
  competency?: AssessmentCompetency;
}

/**
 * Gói dữ liệu đầy đủ của 1 đề thi (`exams/<grade>/<subject>/<examId>/exam.json`).
 */
export interface ExternalExamPackage {
  schemaVersion: '1.0.0';
  exam: MockExam;
  blueprint?: AssessmentBlueprint;
  questions: Question[];
  solutions: Solution[];
}

/**
 * Một mục đề thi trong mục lục môn học (`exams/<grade>/<subject>/index.json`).
 */
export interface ExternalExamManifestEntry {
  exam: MockExam;
  blueprint?: AssessmentBlueprint;
}

/**
 * Mục lục đề thi của một môn theo khối lớp (`exams/<grade>/<subject>/index.json`).
 */
export interface ExternalExamCourseIndex {
  schemaVersion: '1.0.0';
  updatedAt: string;
  grade: GradeCode;
  subject: SubjectCode;
  exams: ExternalExamManifestEntry[];
}

/**
 * Thông tin tóm tắt 1 khóa học trong mục lục tổng (`exams/index.json`).
 */
export interface ExternalExamCourseSummary {
  path: string;
  examCount: number;
  updatedAt: string;
}

/**
 * Mục lục tổng quát của kho đề R2 (`exams/index.json`).
 * Giúp client biết ngay khóa học nào có đề R2 để tránh gửi request 404 thừa.
 */
export interface ExternalExamGlobalIndex {
  schemaVersion: '1.0.0';
  updatedAt: string;
  courses: Record<string, ExternalExamCourseSummary>;
}
