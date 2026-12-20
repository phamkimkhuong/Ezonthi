import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12EnglishModule7Outcomes: LearningOutcome[] = [
  {
    id: 'out-eng12-m7-01',
    topicId: 'eng12-t07',
    title: 'Intonation & Mass Media Vocabulary',
    description: 'Nhận diện ngữ điệu lên/xuống tự nhiên và sử dụng từ vựng về truyền thông đại chúng, báo chí, kiểm chứng tin.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['eng12-qt19'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-eng12-m7-01'],
    evidenceTypes: ['recognition', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m7-02',
    topicId: 'eng12-t07',
    title: 'Clauses of Manner & Result',
    description: 'Sử dụng chính xác mệnh đề chỉ cách thức (as if / as though) và kết quả (so…that / such…that).',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['eng12-qt20'],
    prerequisiteOutcomeIds: ['out-eng12-m7-01'],
    misconceptionIds: ['misc-eng12-m7-02'],
    evidenceTypes: ['recognition', 'representation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m7-03',
    topicId: 'eng12-t07',
    title: 'Reading & Discourse: Digital Media',
    description: 'Đọc hiểu kỹ năng kiểm chứng tin tức số và sắp xếp hội thoại, bản tin truyền thông logic.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['eng12-qt21'],
    prerequisiteOutcomeIds: ['out-eng12-m7-02'],
    misconceptionIds: ['misc-eng12-m7-03'],
    evidenceTypes: ['reading', 'writing'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12EnglishModule7Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-eng12-m7-01',
    outcomeId: 'out-eng12-m7-01',
    statement: 'Nhầm mọi câu hỏi đều lên giọng ở cuối (kể cả Wh-questions).',
    correction: 'Wh-questions và câu trần thuật thường XUỐNG giọng (↘); Yes/No questions thường LÊN giọng (↗); liệt kê chưa hết LÊN giọng, mục cuối XUỐNG giọng.',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m7-02',
    outcomeId: 'out-eng12-m7-02',
    statement: 'Nhầm lẫn "so + adj/adv + that" với "such + (a/an) + adj + N + that", hoặc quên lùi thì giả định sau "as if".',
    correction: 'Nhớ khung: SO + adj/adv + that | SUCH + (a/an) + adj + N + that. Với giả định trái thực tế sau as if/as though: lùi về QKĐ (were cho mọi ngôi).',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m7-03',
    outcomeId: 'out-eng12-m7-03',
    statement: 'Tin tưởng ngay số lượt chia sẻ/thích thay vì kiểm chứng nguồn gốc tác giả và bằng chứng chéo.',
    correction: 'Trong bài đọc và sắp xếp tin truyền thông, bám 3 trụ cột: nguồn phát, bằng chứng kiểm chứng, và động cơ chia sẻ.',
    severity: 'critical'
  }
];
