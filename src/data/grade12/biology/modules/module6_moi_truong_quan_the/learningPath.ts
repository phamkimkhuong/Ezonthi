import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12BiologyModule6Outcomes: LearningOutcome[] = [
  {
    id: 'out-bio12-m6-01',
    topicId: 'bio12-t06',
    title: 'Môi trường, nhân tố sinh thái & giới hạn sinh thái',
    description: 'Phân biệt nhân tố vô sinh/hữu sinh, giải thích giới hạn sinh thái, ổ sinh thái và quy luật phân bố loài.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['bio12-qt18'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-bio12-m6-01'],
    evidenceTypes: ['recognition', 'explanation'],
    estimatedMinutes: 40,
    isCritical: true
  },
  {
    id: 'out-bio12-m6-02',
    topicId: 'bio12-t06',
    title: 'Sinh thái học quần thể',
    description: 'Phân tích các đặc trưng cơ bản của quần thể, kiểu phân bố cá thể, đường cong tăng trưởng chữ J/S và ước tính kích thước quần thể.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['bio12-qt19'],
    prerequisiteOutcomeIds: ['out-bio12-m6-01'],
    misconceptionIds: ['misc-bio12-m6-02'],
    evidenceTypes: ['data', 'calculation'],
    estimatedMinutes: 40,
    isCritical: true
  }
];

export const g12BiologyModule6Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-bio12-m6-01',
    outcomeId: 'out-bio12-m6-01',
    statement: 'Nhầm lẫn "nơi ở" (habitat — địa chỉ cư trú) với "ổ sinh thái" (ecological niche — không gian sinh thái và vai trò dinh dưỡng của loài).',
    correction: 'Hai loài có thể sống chung một NƠI Ở (ví dụ cùng trên 1 cây cổ thụ) nhưng có Ổ SINH THÁI khác nhau (ăn lá non tầng trên vs ăn côn trùng vỏ thân).',
    severity: 'critical'
  },
  {
    id: 'misc-bio12-m6-02',
    outcomeId: 'out-bio12-m6-02',
    statement: 'Nhầm rằng mật độ quần thể luôn cố định hoặc kích thước quần thể thực tế có thể tăng theo hàm mũ chữ J mãi mãi trong tự nhiên.',
    correction: 'Tăng trưởng thực tế trong môi trường bị giới hạn luôn tuân theo đường cong chữ S (tiệm cận sức chứa $K$ của môi trường).',
    severity: 'critical'
  }
];
