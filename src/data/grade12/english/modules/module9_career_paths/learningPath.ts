import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12EnglishModule9Outcomes: LearningOutcome[] = [
  {
    id: 'out-eng12-m9-01',
    topicId: 'eng12-t09',
    title: 'Sentence Stress & Career Vocabulary',
    description: 'Phân biệt từ nội dung và từ chức năng trong trọng âm câu; vận dụng từ vựng hướng nghiệp.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['eng12-qt25'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-eng12-m9-01'],
    evidenceTypes: ['recognition', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m9-02',
    topicId: 'eng12-t09',
    title: 'Three-word Phrasal Verbs',
    description: 'Hiểu đúng nghĩa và sử dụng chuẩn xác các cụm động từ 3 từ trong Unit 9.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['eng12-qt26'],
    prerequisiteOutcomeIds: ['out-eng12-m9-01'],
    misconceptionIds: ['misc-eng12-m9-02'],
    evidenceTypes: ['recognition', 'representation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m9-03',
    topicId: 'eng12-t09',
    title: 'Reading & Discourse: Career Planning & Interviews',
    description: 'Đọc hiểu tư vấn hướng nghiệp và sắp xếp hội thoại phỏng vấn, thư trao đổi nghề nghiệp.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['eng12-qt27'],
    prerequisiteOutcomeIds: ['out-eng12-m9-02'],
    misconceptionIds: ['misc-eng12-m9-03'],
    evidenceTypes: ['reading', 'writing'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12EnglishModule9Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-eng12-m9-01',
    outcomeId: 'out-eng12-m9-01',
    statement: 'Nhấn trọng âm đều lên mọi từ trong câu hoặc nhấn vào mạo từ/giới từ thay vì từ mang nghĩa chính.',
    correction: 'Tiếng Anh theo nhịp trọng âm (stress-timed): nhấn TỪ NỘI DUNG (danh, động chính, tính, trạng, từ hỏi, phủ định); đọc nhẹ TỪ CHỨC NĂNG (mạo từ, giới từ, đại từ, liên từ, trợ động từ khẳng định).',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m9-02',
    outcomeId: 'out-eng12-m9-02',
    statement: 'Nhầm nghĩa giữa "look up to" (kính trọng) với "look down on" (coi thường), hoặc dùng V0 sau "look forward to / get round to".',
    correction: 'Trong "look forward to" và "get round to", từ "to" là GIỚI TỪ nên theo sau phải là V-ing hoặc danh từ (KHÔNG dùng V nguyên mẫu).',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m9-03',
    outcomeId: 'out-eng12-m9-03',
    statement: 'Chọn nghề chỉ dựa vào nhận định phiến diện hoặc xếp sai thứ tự lượt lời trong buổi hướng nghiệp.',
    correction: 'Kết hợp 3 tiêu chí hướng nghiệp (sở thích – thế mạnh – nhu cầu xã hội) khi đọc hiểu, và nối đúng các lượt hỏi–đáp.',
    severity: 'critical'
  }
];
