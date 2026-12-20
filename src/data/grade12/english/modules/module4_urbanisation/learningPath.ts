import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12EnglishModule4Outcomes: LearningOutcome[] = [
  {
    id: 'out-eng12-m4-01',
    topicId: 'eng12-t04',
    title: 'Multi-syllable Stress & Urbanisation Vocabulary',
    description: 'Xác định đúng trọng âm từ 3 âm tiết trở lên và sử dụng từ vựng về đô thị hóa, nhà ở và hạ tầng.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['eng12-qt10'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-eng12-m4-01'],
    evidenceTypes: ['recognition', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m4-02',
    topicId: 'eng12-t04',
    title: 'Present Perfect & Double Comparatives',
    description: 'Sử dụng đúng thì hiện tại hoàn thành mở rộng và cấu trúc so sánh kép The + comp…, the + comp…',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['eng12-qt11'],
    prerequisiteOutcomeIds: ['out-eng12-m4-01'],
    misconceptionIds: ['misc-eng12-m4-02'],
    evidenceTypes: ['recognition', 'representation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-eng12-m4-03',
    topicId: 'eng12-t04',
    title: 'Reading & Discourse: City Growth & Infrastructure',
    description: 'Đọc hiểu dữ liệu/xu hướng đô thị hóa và sắp xếp đoạn văn trình bày thuận lợi – khó khăn.',
    scope: 'core',
    orderIndex: 3,
    questionTypeIds: ['eng12-qt12'],
    prerequisiteOutcomeIds: ['out-eng12-m4-02'],
    misconceptionIds: ['misc-eng12-m4-03'],
    evidenceTypes: ['reading', 'writing'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12EnglishModule4Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-eng12-m4-01',
    outcomeId: 'out-eng12-m4-01',
    statement: 'Nhầm từ có tiền tố dài như "infrastructure" nhấn âm 3 hoặc âm 4.',
    correction: 'Áp dụng quy tắc hậu tố: -tion/-sion/-ic nhấn âm ngay trước; -ity/-ble nhấn âm thứ 3 từ cuối; kiểm tra riêng ngoại lệ infrastructure (nhấn âm 1).',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m4-02',
    outcomeId: 'out-eng12-m4-02',
    statement: 'Quên mạo từ "The" ở đầu cả hai vế so sánh kép, hoặc ghép nhầm "more faster / more crowdeder".',
    correction: 'So sánh kép luôn giữ khung: The + adj/adv-er (hoặc more + adj/adv dài) + S + V, the + adj/adv-er (hoặc more + adj/adv dài) + S + V.',
    severity: 'critical'
  },
  {
    id: 'misc-eng12-m4-03',
    outcomeId: 'out-eng12-m4-03',
    statement: 'Nhầm lẫn nguyên nhân với kết quả hoặc bỏ sót ý đối lập khi đọc bài về mặt trái đô thị hóa.',
    correction: 'Tách rõ vế tích cực (On the one hand) và vế tiêu cực (On the other hand / However) cả khi đọc hiểu lẫn sắp xếp câu.',
    severity: 'critical'
  }
];
