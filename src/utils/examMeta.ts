import type { ExamResult, GradeCode, SubjectCode } from '@/types';
import {
  getGradeCodeFromQuestionTypeId,
  getSubjectFromQuestionTypeId,
} from './subject';

/**
 * Suy luận môn học từ bản ghi ExamResult (ưu tiên field mới subjectId,
 * tương thích ngược với bản ghi cũ chỉ có examId dạng `exam-physics-...` hoặc sourceExamId).
 */
export function getExamSubject(
  exam: Pick<ExamResult, 'examId' | 'sourceExamId' | 'subjectId'>,
  fallbackQuestionTypeId?: string
): SubjectCode | null {
  const normalizedExamId = (exam.examId || '').replace(/^exam[-_]/i, '');
  return (
    exam.subjectId ||
    getSubjectFromQuestionTypeId(exam.sourceExamId) ||
    getSubjectFromQuestionTypeId(normalizedExamId) ||
    getSubjectFromQuestionTypeId(fallbackQuestionTypeId) ||
    null
  );
}

/**
 * Suy luận khối lớp từ bản ghi ExamResult (ưu tiên field mới grade,
 * tương thích ngược với bản ghi cũ qua sourceExamId / examId / questionTypeId).
 */
export function getExamGrade(
  exam: Pick<ExamResult, 'examId' | 'sourceExamId' | 'grade'>,
  fallbackQuestionTypeId?: string
): GradeCode | null {
  const normalizedExamId = (exam.examId || '').replace(/^exam[-_]/i, '');
  return (
    exam.grade ||
    getGradeCodeFromQuestionTypeId(exam.sourceExamId) ||
    getGradeCodeFromQuestionTypeId(normalizedExamId) ||
    getGradeCodeFromQuestionTypeId(fallbackQuestionTypeId) ||
    null
  );
}
