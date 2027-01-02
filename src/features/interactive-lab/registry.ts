import type { GradeCode, SubjectCode } from '@/types';

/**
 * Nguồn sự thật duy nhất về các khóa môn & dạng bài đã mở tab "Chơi mà học".
 * Dùng chung cho courseRoutes.ts (route guard), AppLayout.tsx (sidebar) và QuestionTypeDetail.tsx.
 * Giữ tách riêng để các shell không phải nạp dữ liệu mini-game sớm.
 */
const SUPPORTED_COURSES = new Set<string>([
  'grade10:physics',
  'grade10:chemistry',
  'grade10:biology',
  'grade10:history',
  'grade10:english',
  'grade10:math',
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
  // Vật lí 10 — Động lực học (phy10-t2)
  'phy10-qt19',
  'phy10-qt20',
  'phy10-qt21',
  'phy10-qt22',
  'phy10-qt23',
  'phy10-qt24',
  'phy10-qt25',
  'phy10-qt26',
  'phy10-qt27',
  'phy10-qt29',
  'phy10-qt30',
  // Vật lí 10 — Công, năng lượng & công suất (phy10-t3)
  'phy10-qt31',
  'phy10-qt32',
  'phy10-qt33',
  'phy10-qt34',
  'phy10-qt35',
  'phy10-qt36',
  'phy10-qt37',
  'phy10-qt38',
  // Vật lí 10 — Động lượng (phy10-t4)
  'phy10-qt39',
  'phy10-qt40',
  'phy10-qt41',
  'phy10-qt42',
  'phy10-qt43',
  'phy10-qt44',
  'phy10-qt45',
  'phy10-qt46',
  // Hóa học 10 — Cấu tạo nguyên tử (chem10-t1)
  'chem10-qt1',
  'chem10-qt2',
  'chem10-qt3',
  'chem10-qt4',
  'chem10-qt5',
  'chem10-qt6',
  'chem10-qt7',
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
  // Hóa học 10 — Phản ứng oxi hóa – khử (chem10-t4)
  'chem10-qt18',
  'chem10-qt19',
  'chem10-qt20',
  'chem10-qt21',
  // Hóa học 10 — Năng lượng hóa học (chem10-t5)
  'chem10-qt22',
  'chem10-qt23',
  'chem10-qt24',
  'chem10-qt25',
  // Sinh học 10 (bio10-t1..t3)
  'bio10-qt2',
  'bio10-qt3',
  'bio10-qt4',
  'bio10-qt14',
  'bio10-qt15',
  'bio10-qt16',
  'bio10-qt17',
  'bio10-qt18',
  'bio10-qt21',
  'bio10-qt22',
  'bio10-qt23',
  'bio10-qt24',
  'bio10-qt26',
  'bio10-qt28',
  'bio10-qt29',
  'bio10-qt30',
  'bio10-qt31',
  // Lịch sử 10 (g10-his-topic-3, 4, 6)
  'g10-his-type-5',
  'g10-his-type-6',
  'g10-his-type-7',
  'g10-his-type-8',
  'g10-his-type-11',
  'g10-his-type-12',
  // Tiếng Anh 10 (eng10-t1..t3)
  'eng10-qt1',
  'eng10-qt2',
  'eng10-qt3',
  'eng10-qt4',
  'eng10-qt7',
  'eng10-qt9',
  'eng10-qt10',
  'eng10-qt11',
  'eng10-qt14',
  'eng10-qt15',
  'eng10-qt16',
  // Toán 10 (math10-t1, t3, t5)
  'math10-qt1',
  'math10-qt2',
  'math10-qt4',
  'math10-qt5',
  'math10-qt7',
  'math10-qt20',
  'math10-qt21',
  'math10-qt23',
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
