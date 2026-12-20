import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12EnglishModule5Outcomes: LearningOutcome[] = [
  {
    id: 'out-eng12-m5-01',
    topicId: 'eng12-t05',
    title: 'Word-family Stress & World of Work Vocabulary',
    description: 'Nhận diện sự dịch chuyển trọng âm theo họ từ và vận dụng từ vựng về tuyển dụng, môi trường làm việc.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['eng12-qt13'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-eng12-m5-01'],
    evidenceTypes: ['recognition', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m5-02',
    topicId: 'eng12-t05',
    title: 'Simple, Compound & Complex Sentences',
    description: 'Phân loại và nối chính xác câu đơn, câu ghép (FANBOYS) và câu phức (liên từ phụ thuộc).',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['eng12-qt14'],
    prerequisiteOutcomeIds: ['out-eng12-m5-01'],
    misconceptionIds: ['misc-eng12-m5-02'],
    evidenceTypes: ['recognition', 'representation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m5-03',
    topicId: 'eng12-t05',
    title: 'Reading & Discourse: Job Applications',
    description: 'Đọc hiểu tin tuyển dụng và sắp xếp thư ứng tuyển, hội thoại phỏng vấn chuẩn mực.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['eng12-qt15'],
    prerequisiteOutcomeIds: ['out-eng12-m5-02'],
    misconceptionIds: ['misc-eng12-m5-03'],
    evidenceTypes: ['reading', 'writing'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12EnglishModule5Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-eng12-m5-01',
    outcomeId: 'out-eng12-m5-01',
    statement: 'Giữ nguyên trọng âm của động từ gốc cho mọi từ trong họ (ví dụ đọc "APplicant" thành "apPLIcant").',
    correction: 'Kiểm tra hậu tố mỗi từ: apPLY (2) → APplicant (1) → appliCAtion (3); emPLOY (2) → emPLOYer (2) → employEE (3).',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m5-02',
    outcomeId: 'out-eng12-m5-02',
    statement: 'Dùng song song hai liên từ thừa (Although ... but ..., Because ... so ...) trong cùng một câu.',
    correction: 'Trong tiếng Anh chỉ chọn MỘT liên từ nối hai mệnh đề: "Although A, B" HOẶC "A, but B" (tuyệt đối không dùng cả hai).',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m5-03',
    outcomeId: 'out-eng12-m5-03',
    statement: 'Nhầm thứ tự bố cục thư xin việc (cover letter) hoặc đọc sót yêu cầu bắt buộc trong tin tuyển dụng.',
    correction: 'Bố cục thư ứng tuyển chuẩn: Salutation → Position applied for & source → Relevant skills/experience → Availability & polite closing.',
    severity: 'critical'
  }
];
