import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12EnglishModule2Outcomes: LearningOutcome[] = [
  {
    id: 'out-eng12-m2-01',
    topicId: 'eng12-t02',
    title: 'Diphthongs /ɔɪ/, /aɪ/, /aʊ/ & Culture Vocabulary',
    description: 'Phân biệt chính xác ba nguyên âm đôi /ɔɪ/, /aɪ/, /aʊ/ và dùng đúng từ vựng về bản sắc đa văn hóa.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['eng12-qt04'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-eng12-m2-01'],
    evidenceTypes: ['recognition', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m2-02',
    topicId: 'eng12-t02',
    title: 'Articles (a, an, the, zero article)',
    description: 'Sử dụng chính xác mạo từ a/an, the và trường hợp không dùng mạo từ (zero article).',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['eng12-qt05'],
    prerequisiteOutcomeIds: ['out-eng12-m2-01'],
    misconceptionIds: ['misc-eng12-m2-02'],
    evidenceTypes: ['recognition', 'representation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m2-03',
    topicId: 'eng12-t02',
    title: 'Reading & Communication: Cultural Diversity',
    description: 'Đọc hiểu văn bản về giao thoa văn hóa và chọn lời đáp giao tiếp, sắp xếp hội thoại tự nhiên.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['eng12-qt06'],
    prerequisiteOutcomeIds: ['out-eng12-m2-02'],
    misconceptionIds: ['misc-eng12-m2-03'],
    evidenceTypes: ['reading', 'writing'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12EnglishModule2Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-eng12-m2-01',
    outcomeId: 'out-eng12-m2-01',
    statement: 'Đánh đồng mọi chữ "ou/ow" là /aʊ/ hoặc mọi chữ "i" là /aɪ/.',
    correction: 'Nhớ các ngoại lệ phổ biến: country, custom, couple có /ʌ/; group, route có /uː/; bow (nơ) có /əʊ/ khác bow (cúi chào) /aʊ/.',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m2-02',
    outcomeId: 'out-eng12-m2-02',
    statement: 'Chọn a/an dựa vào chữ cái viết thay vì âm đọc đầu tiên (ví dụ: viết "a hour", "an university").',
    correction: 'Dùng "an" trước âm nguyên âm (/ˈaʊə/ → an hour, an honest person); dùng "a" trước âm phụ âm (/ˌjuːnɪˈvɜːsəti/ → a university, a European city).',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m2-03',
    outcomeId: 'out-eng12-m2-03',
    statement: 'Chọn lời đáp giao tiếp lịch sự nhưng sai chức năng (trả lời lời khen bằng lời xin lỗi).',
    correction: 'Xác định đúng chức năng giao tiếp (giới thiệu, khen ngợi, mời, xin ý kiến, bày tỏ bất ngờ) trước khi chọn câu đáp.',
    severity: 'critical'
  }
];
