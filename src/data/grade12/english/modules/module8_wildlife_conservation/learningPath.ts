import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12EnglishModule8Outcomes: LearningOutcome[] = [
  {
    id: 'out-eng12-m8-01',
    topicId: 'eng12-t08',
    title: 'Linking Sounds, Weak Forms & Wildlife Vocabulary',
    description: 'Nhận diện nối âm, dạng phát âm yếu/mạnh của từ chức năng và dùng đúng từ vựng bảo tồn động vật hoang dã.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['eng12-qt22'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-eng12-m8-01'],
    evidenceTypes: ['recognition', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m8-02',
    topicId: 'eng12-t08',
    title: 'Clauses of Condition & Comparison',
    description: 'Vận dụng chuẩn xác liên từ điều kiện (unless, provided that, as long as) và mệnh đề so sánh (as…as, than).',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['eng12-qt23'],
    prerequisiteOutcomeIds: ['out-eng12-m8-01'],
    misconceptionIds: ['misc-eng12-m8-02'],
    evidenceTypes: ['recognition', 'representation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m8-03',
    topicId: 'eng12-t08',
    title: 'Reading & Discourse: Conservation',
    description: 'Đọc hiểu báo cáo bảo tồn động vật hoang dã và sắp xếp đoạn văn trình bày đe dọa – giải pháp.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['eng12-qt24'],
    prerequisiteOutcomeIds: ['out-eng12-m8-02'],
    misconceptionIds: ['misc-eng12-m8-03'],
    evidenceTypes: ['reading', 'writing'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12EnglishModule8Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-eng12-m8-01',
    outcomeId: 'out-eng12-m8-01',
    statement: 'Đọc nhấn mạnh mọi từ chức năng (to, of, and, can, for) hoặc không nhận ra nối phụ âm–nguyên âm trong lời nói tự nhiên.',
    correction: 'Phụ âm cuối nối mượt sang nguyên âm đầu từ sau (look_after, turn_off); từ chức năng thường dùng weak form (/tə/, /əv/, /kən/, /fə/), chỉ dùng strong form khi đứng cuối hoặc nhấn tương phản.',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m8-02',
    outcomeId: 'out-eng12-m8-02',
    statement: 'Thêm "not" sai ngay sau "unless" (viết "unless we don\'t protect") hoặc đảo chủ ngữ sai trong "than/as" rút gọn.',
    correction: 'Unless = If ... not (động từ sau unless luôn ở dạng KHẲNG ĐỊNH); provided that / as long as = miễn là (giống if).',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m8-03',
    outcomeId: 'out-eng12-m8-03',
    statement: 'Nhầm lẫn loài vật hưởng lợi trực tiếp hoặc nguyên nhân suy giảm trong bài đọc bảo tồn.',
    correction: 'Bám sát cặp từ nguyên nhân → giải pháp → kết quả (threat → intervention → recovery) khi đọc và sắp xếp câu.',
    severity: 'critical'
  }
];
