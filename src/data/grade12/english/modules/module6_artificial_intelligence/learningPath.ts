import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12EnglishModule6Outcomes: LearningOutcome[] = [
  {
    id: 'out-eng12-m6-01',
    topicId: 'eng12-t06',
    title: 'Compound Stress & AI Vocabulary',
    description: 'Phân biệt trọng âm danh từ ghép và cụm danh từ tự do; dùng đúng từ vựng về trí tuệ nhân tạo.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['eng12-qt16'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-eng12-m6-01'],
    evidenceTypes: ['recognition', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m6-02',
    topicId: 'eng12-t06',
    title: 'Active & Passive Causatives',
    description: 'Vận dụng chính xác thể nhờ bảo chủ động và bị động với have, get, make, let, help.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['eng12-qt17'],
    prerequisiteOutcomeIds: ['out-eng12-m6-01'],
    misconceptionIds: ['misc-eng12-m6-02'],
    evidenceTypes: ['recognition', 'representation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m6-03',
    topicId: 'eng12-t06',
    title: 'Reading & Discourse: AI Ethics',
    description: 'Đọc hiểu văn bản về ứng dụng/đạo đức AI và sắp xếp đoạn văn nghị luận ngắn chặt chẽ.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['eng12-qt18'],
    prerequisiteOutcomeIds: ['out-eng12-m6-02'],
    misconceptionIds: ['misc-eng12-m6-03'],
    evidenceTypes: ['reading', 'writing'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12EnglishModule6Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-eng12-m6-01',
    outcomeId: 'out-eng12-m6-01',
    statement: 'Nhấn cùng một kiểu cho cả danh từ ghép cố định (BLACKboard) lẫn cụm tính từ + danh từ mô tả tự do (black BOARD).',
    correction: 'Danh từ ghép chỉ khái niệm cố định nhấn yếu tố THỨ NHẤT (SEARCH engine, CHATbox); cụm tính từ + danh từ mô tả nhấn yếu tố THỨ HAI (smart STUdent, blue SCREEN).',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m6-02',
    outcomeId: 'out-eng12-m6-02',
    statement: 'Nhầm giữa have + O (người) + V0 với get + O (người) + to V, hoặc quên V3/ed ở dạng bị động.',
    correction: 'Chủ động: have sb + V0 | get sb + to V | make/let sb + V0. Bị động: have/get + sth + V3/ed.',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m6-03',
    outcomeId: 'out-eng12-m6-03',
    statement: 'Bỏ qua sắc thái thận trọng (bias, privacy, human oversight) trong các bài đọc về công nghệ AI.',
    correction: 'Phân tích cả lợi ích lẫn rủi ro đạo đức, và kiểm tra đúng cặp từ nối phản biện (while, despite, however, therefore).',
    severity: 'critical'
  }
];
