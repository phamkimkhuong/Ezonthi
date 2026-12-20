import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12EnglishModule3Outcomes: LearningOutcome[] = [
  {
    id: 'out-eng12-m3-01',
    topicId: 'eng12-t03',
    title: 'Endings -s/-es, -ed & Green Living Vocabulary',
    description: 'Phát âm đúng quy tắc đuôi -s/-es, -ed và vận dụng từ vựng sống xanh, tái chế, tiết kiệm năng lượng.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['eng12-qt07'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-eng12-m3-01'],
    evidenceTypes: ['recognition', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m3-02',
    topicId: 'eng12-t03',
    title: 'Verbs with Prepositions & Non-defining "which"',
    description: 'Dùng chính xác giới từ đi kèm động từ và nối câu bằng mệnh đề quan hệ "which" thay cho cả mệnh đề trước.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['eng12-qt08'],
    prerequisiteOutcomeIds: ['out-eng12-m3-01'],
    misconceptionIds: ['misc-eng12-m3-02'],
    evidenceTypes: ['recognition', 'representation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m3-03',
    topicId: 'eng12-t03',
    title: 'Reading & Discourse: Sustainable Habits',
    description: 'Đọc hiểu đoạn văn về thói quen bền vững và sắp xếp thông báo, đoạn nghị luận sống xanh mạch lạc.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['eng12-qt09'],
    prerequisiteOutcomeIds: ['out-eng12-m3-02'],
    misconceptionIds: ['misc-eng12-m3-03'],
    evidenceTypes: ['reading', 'writing'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12EnglishModule3Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-eng12-m3-01',
    outcomeId: 'out-eng12-m3-01',
    statement: 'Nhầm từ "reuses" đọc đuôi /z/ hoặc "laughed" đọc đuôi /d/.',
    correction: 'Kiểm tra ÂM CUỐI gốc từ: sibilant (/s,z,ʃ,tʃ,dʒ,ʒ/) + -es → /ɪz/; vô thanh + -s → /s/; hữu thanh + -s → /z/. Với -ed: /t,d/ → /ɪd/; vô thanh → /t/; hữu thanh → /d/.',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m3-02',
    outcomeId: 'out-eng12-m3-02',
    statement: 'Dùng "that" hoặc bỏ dấu phẩy trước mệnh đề quan hệ "which" thay thế cả câu.',
    correction: 'Luôn có dấu phẩy trước "which", không thay bằng "that", và động từ theo sau "which" luôn chia SỐ ÍT.',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m3-03',
    outcomeId: 'out-eng12-m3-03',
    statement: 'Đọc lướt bỏ sót điều kiện "rather than / instead of" hoặc từ phủ định trong bài.',
    correction: 'Luôn kiểm tra bằng chứng trong đoạn văn và mạch liên kết problem → solution → result khi sắp xếp.',
    severity: 'critical'
  }
];
