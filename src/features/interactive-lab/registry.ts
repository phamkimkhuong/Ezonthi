import type { GradeCode, SubjectCode } from '@/types';

/**
 * Danh sách nhẹ các khóa môn & dạng bài đã có màn "Chơi mà học".
 * Giữ tách riêng để AppLayout và QuestionTypeDetail không phải nạp dữ liệu mini-game sớm.
 */
const SUPPORTED_COURSES = new Set<string>([
  'grade10:physics',
  'grade10:chemistry',
]);

const PILOT_QUESTION_TYPE_IDS = new Set<string>([
  // Vật lí 10 — Động học (phy10-t1)
  'phy10-qt8',
  'phy10-qt9',
  'phy10-qt10',
  'phy10-qt11',
  'phy10-qt12',
  'phy10-qt13',
  'phy10-qt14',
  'phy10-qt15',
  'phy10-qt16',
  // Hóa học 10 — Bảng tuần hoàn & Liên kết hóa học (chem10-t2, chem10-t3)
  'chem10-qt8',
  'chem10-qt9',
  'chem10-qt10',
  'chem10-qt11',
  'chem10-qt12',
  'chem10-qt13',
  'chem10-qt14',
  'chem10-qt15',
  'chem10-qt16',
  'chem10-qt17',
]);

export function hasInteractiveLabForCourse(
  grade?: GradeCode | string | null,
  subject?: SubjectCode | string | null
): boolean {
  if (!grade || !subject) return false;
  return SUPPORTED_COURSES.has(`${grade}:${subject}`);
}

export function hasInteractiveActivities(questionTypeId?: string | null): boolean {
  if (!questionTypeId) return false;
  return PILOT_QUESTION_TYPE_IDS.has(questionTypeId);
}
