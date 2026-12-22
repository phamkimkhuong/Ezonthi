import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12BiologyModule3Outcomes: LearningOutcome[] = [
  {
    id: 'out-bio12-m3-01',
    topicId: 'bio12-t03',
    title: 'Di truyền gene ngoài nhân',
    description: 'Nhận diện và giải thích đặc điểm di truyền theo dòng mẹ của gene nằm trong ti thể và lục lạp.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['bio12-qt12'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-bio12-m3-01'],
    evidenceTypes: ['recognition', 'explanation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-bio12-m3-02',
    topicId: 'bio12-t03',
    title: 'Tương tác kiểu gene – môi trường & chọn giống',
    description: 'Phân biệt thường biến với đột biến, xác định mức phản ứng và ứng dụng thành tựu chọn giống cây trồng – vật nuôi.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['bio12-qt13'],
    prerequisiteOutcomeIds: ['out-bio12-m3-01'],
    misconceptionIds: ['misc-bio12-m3-02'],
    evidenceTypes: ['explanation', 'application'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12BiologyModule3Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-bio12-m3-01',
    outcomeId: 'out-bio12-m3-01',
    statement: 'Nhầm rằng bệnh do gene ti thể ở mẹ chỉ truyền cho con gái (như gene X theo tưởng tượng sai).',
    correction: 'Do tế bào trứng mang hầu hết tế bào chất (ti thể) cho hợp tử, mẹ mang gene ti thể đột biến truyền cho CẢ CON TRAI VÀ CON GÁI (100% con), còn bố không truyền.',
    severity: 'critical'
  },
  {
    id: 'misc-bio12-m3-02',
    outcomeId: 'out-bio12-m3-02',
    statement: 'Nhầm rằng thường biến làm thay đổi kiểu gene và có thể di truyền cho đời con.',
    correction: 'Thường biến chỉ là sự biến đổi kiểu hình trước môi trường trên CÙNG một kiểu gene, giúp sinh vật thích nghi nhưng KHÔNG di truyền.',
    severity: 'critical'
  }
];
