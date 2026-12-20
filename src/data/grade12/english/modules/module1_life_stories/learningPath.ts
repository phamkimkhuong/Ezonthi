import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12EnglishModule1Outcomes: LearningOutcome[] = [
  {
    id: 'out-eng12-m1-01',
    topicId: 'eng12-t01',
    title: 'Diphthongs /eɪ/, /əʊ/ & Life Stories Vocabulary',
    description: 'Nhận diện nguyên âm đôi /eɪ/, /əʊ/ và vận dụng đúng từ vựng về tiểu sử, nhân vật truyền cảm hứng.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['eng12-qt01'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-eng12-m1-01'],
    evidenceTypes: ['recognition', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m1-02',
    topicId: 'eng12-t01',
    title: 'Past Simple & Past Continuous',
    description: 'Phân biệt và kết hợp chuẩn xác thì quá khứ đơn và quá khứ tiếp diễn trong câu kể chuyện.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['eng12-qt02'],
    prerequisiteOutcomeIds: ['out-eng12-m1-01'],
    misconceptionIds: ['misc-eng12-m1-02'],
    evidenceTypes: ['recognition', 'representation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m1-03',
    topicId: 'eng12-t01',
    title: 'Reading & Discourse: Biographies',
    description: 'Đọc hiểu đoạn văn ngắn về tiểu sử và sắp xếp logic câu/đoạn văn theo mạch thời gian và liên kết.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['eng12-qt03'],
    prerequisiteOutcomeIds: ['out-eng12-m1-02'],
    misconceptionIds: ['misc-eng12-m1-03'],
    evidenceTypes: ['reading', 'writing'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12EnglishModule1Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-eng12-m1-01',
    outcomeId: 'out-eng12-m1-01',
    statement: 'Nhầm mọi chữ "a" hoặc "o" đều phát âm thành /eɪ/ hoặc /əʊ/.',
    correction: 'Kiểm tra phiên âm từng từ: /eɪ/ thường gặp trong a_e, ai, ay (brave, campaign, delay); /əʊ/ thường gặp trong o_e, oa, ow (devote, approach, hero).',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m1-02',
    outcomeId: 'out-eng12-m1-02',
    statement: 'Dùng quá khứ tiếp diễn cho động từ trạng thái (know, believe, own) hoặc hành động ngắn chen ngang.',
    correction: 'Hành động nền đang diễn ra chia QKTD (was/were + V-ing); hành động ngắn xen vào chia QKĐ (V2/ed); động từ trạng thái luôn chia QKĐ.',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m1-03',
    outcomeId: 'out-eng12-m1-03',
    statement: 'Sắp xếp đoạn văn chỉ dựa vào từ giống nhau mà bỏ qua đại từ thay thế (he/she/this) và trình tự thời gian.',
    correction: 'Luôn tìm câu mở đầu giới thiệu nhân vật (không mở bằng đại từ mơ hồ), sau đó nối theo dòng thời gian và từ nối logic.',
    severity: 'critical'
  }
];
