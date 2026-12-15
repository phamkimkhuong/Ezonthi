import type { ExamSourceDocument } from '@/types';

export interface SplitExamSourceDocumentsResult {
  examPages: ExamSourceDocument[];
  answerKeys: ExamSourceDocument[];
  visibleDocuments: ExamSourceDocument[];
}

function sortDocumentsStable(docs: ExamSourceDocument[]): ExamSourceDocument[] {
  return docs
    .map((doc, index) => ({ doc, index }))
    .sort((a, b) => {
      const aNum = typeof a.doc.pageNumber === 'number' ? a.doc.pageNumber : Number.MAX_SAFE_INTEGER;
      const bNum = typeof b.doc.pageNumber === 'number' ? b.doc.pageNumber : Number.MAX_SAFE_INTEGER;
      if (aNum !== bNum) return aNum - bNum;
      return a.index - b.index;
    })
    .map(({ doc }) => doc);
}

/**
 * Tách và lọc danh sách tài liệu ảnh đính kèm theo ngữ cảnh xem.
 * - Trước khi thi / đang vào phòng thi (`allowAnswerKeys = false`): chỉ giữ `exam_page`,
 *   tuyệt đối loại bỏ `answer_key` để không làm lộ đáp án.
 * - Sau khi nộp bài (`allowAnswerKeys = true`): giữ cả `exam_page` và `answer_key` (nếu có).
 */
export function splitExamSourceDocuments(
  sourceDocuments?: ExamSourceDocument[],
  allowAnswerKeys = false,
): SplitExamSourceDocumentsResult {
  if (!Array.isArray(sourceDocuments) || sourceDocuments.length === 0) {
    return {
      examPages: [],
      answerKeys: [],
      visibleDocuments: [],
    };
  }

  const validDocs = sourceDocuments.filter(
    (doc) => Boolean(doc && typeof doc.path === 'string' && doc.path.trim().length > 0),
  );

  const examPages = sortDocumentsStable(
    validDocs.filter((doc) => doc.kind !== 'answer_key'),
  );
  const answerKeys = allowAnswerKeys
    ? sortDocumentsStable(validDocs.filter((doc) => doc.kind === 'answer_key'))
    : [];

  return {
    examPages,
    answerKeys,
    visibleDocuments: [...examPages, ...answerKeys],
  };
}
