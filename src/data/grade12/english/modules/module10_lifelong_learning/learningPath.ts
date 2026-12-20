import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12EnglishModule10Outcomes: LearningOutcome[] = [
  {
    id: 'out-eng12-m10-01',
    topicId: 'eng12-t10',
    title: 'Question Intonation & Lifelong Learning Vocabulary',
    description: 'Phân biệt chính xác ngữ điệu các loại câu hỏi và vận dụng từ vựng về học tập suốt đời.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['eng12-qt28'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-eng12-m10-01'],
    evidenceTypes: ['recognition', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m10-02',
    topicId: 'eng12-t10',
    title: 'Reported Speech with to-infinitive',
    description: 'Chuyển đổi chính xác câu tường thuật mệnh lệnh, yêu cầu, đề nghị và lời khuyên dùng (not) to-V.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['eng12-qt29'],
    prerequisiteOutcomeIds: ['out-eng12-m10-01'],
    misconceptionIds: ['misc-eng12-m10-02'],
    evidenceTypes: ['recognition', 'representation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m10-03',
    topicId: 'eng12-t10',
    title: 'Reading & Discourse: Self-directed Learning',
    description: 'Đọc hiểu chiến lược học tập suốt đời và sắp xếp đoạn văn, email học thuật hoàn chỉnh.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['eng12-qt30'],
    prerequisiteOutcomeIds: ['out-eng12-m10-02'],
    misconceptionIds: ['misc-eng12-m10-03'],
    evidenceTypes: ['reading', 'writing'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12EnglishModule10Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-eng12-m10-01',
    outcomeId: 'out-eng12-m10-01',
    statement: 'Đọc lên giọng cuối câu hỏi Wh- hoặc đọc xuống giọng ở câu hỏi nhắc lại tỏ ý ngạc nhiên (echo questions).',
    correction: 'Wh-questions trung tính → ↘; Yes/No questions & lời đề nghị lịch sự (Could you...?) → ↗; Echo question ngạc nhiên → ↗.',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m10-02',
    outcomeId: 'out-eng12-m10-02',
    statement: 'Thêm tân ngữ thừa sau "offer / promise / agree / refuse", hoặc dùng "suggest sb to V" sai ngữ pháp.',
    correction: 'Có tân ngữ: tell/ask/advise/remind/warn/encourage + O + (not) to V. Không có tân ngữ: offer/promise/agree/refuse + (not) to V. Riêng suggest → V-ing (hoặc that S (should) V0).',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m10-03',
    outcomeId: 'out-eng12-m10-03',
    statement: 'Nhầm giữa việc đọc lại thụ động (re-reading) với ôn chủ động (active recall / spaced repetition).',
    correction: 'Đọc kỹ bằng chứng thực nghiệm trong bài và giữ mạch rõ ràng khi sắp xếp đoạn văn học thuật.',
    severity: 'critical'
  }
];
