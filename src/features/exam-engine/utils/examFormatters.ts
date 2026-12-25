import type { MockExam } from '@/types';
import { inferAssessmentSemester } from '@/features/roadmap/examScopeModel';

export const formatTime = (seconds: number): string => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const displayMins = mins < 10 ? `0${mins}` : mins;
  const displaySecs = secs < 10 ? `0${secs}` : secs;

  if (hrs > 0) {
    return `${hrs}:${displayMins}:${displaySecs}`;
  }
  return `${displayMins}:${displaySecs}`;
};

export const formatCompletedDate = (isoStr?: string): string => {
  if (!isoStr) return '';
  try {
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return isoStr;
    return d.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return isoStr;
  }
};

const COURSE_CONTEXT_SUFFIX_REGEX =
  /\s*(?:[–·-]\s*)?(?:Toán học|Toán|Vật l[íý]|H[oó]a học|H[oó]a|Sinh học|Sinh|Tiếng Anh|Lịch sử|Khoa học tự nhiên)\s*(?:lớp\s*)?(?:9|10|11|12)\b/gi;
const FORM_CODE_SUFFIX_REGEX = /\s*\(Mã\s+[A-Z0-9]+\)\s*$/i;

/**
 * Gọt bỏ ngữ cảnh Khối lớp / Môn học và hậu tố mã đề khỏi chuỗi tiêu đề đề thi
 * khi trang hiện tại đã xác định rõ khối và môn đang học.
 */
export const stripCourseContextFromTitle = (rawTitle: string): string => {
  return String(rawTitle || '')
    .replace(FORM_CODE_SUFFIX_REGEX, '')
    .replace(COURSE_CONTEXT_SUFFIX_REGEX, '')
    .replace(/\s*[–·-]\s*$/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
};

const BASE_KIND_LABELS: Record<string, string> = {
  diagnostic: 'Chẩn đoán',
  module_checkpoint: 'Kiểm tra Chuyên đề',
  midterm: 'Giữa kỳ',
  final: 'Cuối kỳ',
  full_course: 'Tổng hợp toàn khóa',
};

/**
 * Nhãn phân loại kỳ thi kèm học kỳ (VD: `Cuối kỳ I`, `Giữa kỳ II`).
 */
export const formatExamCategoryLabel = (exam: Pick<MockExam, 'id' | 'title' | 'kind' | 'focus' | 'theoryScope' | 'semester'>): string => {
  if (exam.focus === 'theory') {
    return exam.theoryScope === 'comprehensive' ? 'Lý thuyết tổng hợp' : 'Lý thuyết chuyên đề';
  }
  const baseLabel = BASE_KIND_LABELS[exam.kind ?? 'module_checkpoint'] ?? 'Kiểm tra';
  if (exam.kind === 'midterm' || exam.kind === 'final') {
    const sem = inferAssessmentSemester(exam);
    if (sem === 1) return `${baseLabel} I`;
    if (sem === 2) return `${baseLabel} II`;
  }
  return baseLabel;
};

/**
 * Tiêu đề gọn cho thẻ đề thi và header panel chi tiết (mỗi thông tin chỉ xuất hiện 1 lần):
 * - Đề Sở/Trường (`official_reference`): hiển thị tên Trường/Sở.
 * - Đề chuẩn hệ thống (`system`): hiển thị tên kỳ/chuyên đề đã loại bỏ môn/lớp lặp lại.
 */
export const formatExamCardTitle = (exam: MockExam): string => {
  if (exam.examOrigin === 'official_reference' && exam.sourceOrganization?.trim()) {
    return exam.sourceOrganization.trim();
  }
  return stripCourseContextFromTitle(exam.title);
};

/**
 * Ghi chú ngắn phân biệt tính chất đề (VD: `Khảo sát chất lượng`), bỏ qua nếu trùng với badge kỳ thi.
 */
export const formatExamContextualNote = (exam: MockExam): string | null => {
  if (exam.examOrigin !== 'official_reference') return null;
  if (/khảo\s*sát\s*chất\s*lượng/i.test(exam.title)) {
    return 'Khảo sát chất lượng';
  }
  return null;
};

/**
 * Khóa gom nhóm các mã đề song song (A/B) của cùng 1 đề mà không phụ thuộc việc nhồi tên trường vào `title`.
 */
export const getExamGroupKey = (exam: MockExam): string => {
  if (exam.parallelFormGroup) return exam.parallelFormGroup;
  if (exam.examOrigin === 'official_reference') return exam.id;
  return stripCourseContextFromTitle(exam.title);
};

/**
 * Tiêu đề đầy đủ không lặp môn/lớp dùng cho Modal toàn màn hình hoặc thanh nhắc bài làm dở.
 */
export const formatExamSummaryTitle = (exam: MockExam): string => {
  if (exam.examOrigin === 'official_reference' && exam.sourceOrganization?.trim()) {
    const category = formatExamCategoryLabel(exam);
    const codePart = exam.formCode ? ` (Mã ${exam.formCode})` : '';
    return `${category} · ${exam.sourceOrganization.trim()}${codePart}`;
  }
  const clean = stripCourseContextFromTitle(exam.title);
  return exam.formCode ? `${clean} (Mã ${exam.formCode})` : clean;
};

/**
 * Tiêu đề đề dùng riêng trong Modal ảnh tài liệu gốc (nơi header đã tách riêng dòng `sourceOrganization`).
 */
export const formatExamDocumentHeadline = (exam: MockExam): string => {
  const cleanTitle = stripCourseContextFromTitle(exam.title);
  const category = formatExamCategoryLabel(exam);
  if (exam.examOrigin === 'official_reference') {
    const base = /khảo\s*sát\s*chất\s*lượng/i.test(cleanTitle)
      ? `Khảo sát chất lượng ${category}`
      : `Đề kiểm tra ${category}`;
    return exam.formCode ? `${base} · Mã ${exam.formCode}` : base;
  }
  return exam.formCode ? `${cleanTitle} · Mã ${exam.formCode}` : cleanTitle;
};

const CHOICE_PREFIX_REGEX = /^([A-Da-d])(?:\.|\))\s*(.*)$/s;

export type RawChoiceOption = string | { id?: string; text?: string };

/**
 * Chuẩn hóa một phương án trắc nghiệm từ cả 3 định dạng dữ liệu đang tồn tại:
 * - Object legacy `{ id: 'A', text: '...' }`
 * - Chuỗi có tiền tố `'A. ...'`
 * - Chuỗi thuần `'...'` (suy ra nhãn `A/B/C/D` theo vị trí `index`)
 */
export const parseChoiceOption = (
  option: RawChoiceOption,
  index: number
): { letter: string; text: string } => {
  const fallbackLetter = String.fromCharCode(65 + index);
  if (option && typeof option === 'object') {
    const rawId = String(option.id ?? '').trim().toUpperCase();
    const letter = /^[A-D]$/.test(rawId) ? rawId : fallbackLetter;
    const rawText = String(option.text ?? '').trim();
    const stripped = rawText.replace(CHOICE_PREFIX_REGEX, '$2').trim();
    return { letter, text: stripped || rawText };
  }
  const str = String(option ?? '').trim();
  const match = str.match(CHOICE_PREFIX_REGEX);
  if (match) {
    return { letter: match[1].toUpperCase(), text: match[2].trim() };
  }
  return { letter: fallbackLetter, text: str };
};

/**
 * Chuyển danh sách `options` (nếu chứa object `{id, text}`) sang mảng chuỗi `'A. ...'`
 * để tương thích mọi màn hình dùng `Question.options: string[]` (như Sổ lỗi sai).
 */
export const normalizeChoiceOptions = (options?: RawChoiceOption[]): string[] | undefined => {
  if (!Array.isArray(options)) return undefined;
  if (options.length === 0) return [];
  const hasObjectOption = options.some(opt => opt !== null && typeof opt === 'object');
  if (!hasObjectOption) return options as string[];
  return options.map((opt, idx) => {
    const { letter, text } = parseChoiceOption(opt, idx);
    return `${letter}. ${text}`;
  });
};
