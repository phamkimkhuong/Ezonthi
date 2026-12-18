import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12MathModule6Outcomes: LearningOutcome[] = [
  {
    id: 'out-math12-m6-01',
    topicId: 'math12-t06',
    title: 'Xác suất có điều kiện và công thức nhân xác suất',
    description: 'Nhận biết khái niệm xác suất có điều kiện $P(A \\mid B)$, vận dụng công thức nhân và đọc số liệu từ bảng hai chiều hoặc phép thử không hoàn lại.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['math12-qt18'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-math12-m6-01'],
    evidenceTypes: ['recognition', 'calculation'],
    estimatedMinutes: 50,
    isCritical: true
  },
  {
    id: 'out-math12-m6-02',
    topicId: 'math12-t06',
    title: 'Công thức xác suất toàn phần và công thức Bayes',
    description: 'Tính xác suất của một biến cố qua hệ đầy đủ các trường hợp bằng công thức toàn phần và cập nhật xác suất hậu nghiệm theo công thức Bayes.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['math12-qt19'],
    prerequisiteOutcomeIds: ['out-math12-m6-01'],
    misconceptionIds: ['misc-math12-m6-02'],
    evidenceTypes: ['calculation', 'application'],
    estimatedMinutes: 55,
    isCritical: true
  }
];

export const g12MathModule6Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-math12-m6-01',
    outcomeId: 'out-math12-m6-01',
    statement: 'Đánh đồng $P(A \\mid B)$ với $P(B \\mid A)$ hoặc chia nhầm mẫu số cho $P(A)$ thay vì $P(B)$ khi biến cố $B$ là điều kiện đã xảy ra.',
    correction: 'Biến cố đứng sau dấu gạch đứng ($B$) chính là không gian mẫu thu hẹp ở mẫu số: $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$ ($P(B) > 0$).',
    severity: 'critical'
  },
  {
    id: 'misc-math12-m6-02',
    outcomeId: 'out-math12-m6-02',
    statement: 'Cộng trực tiếp các xác suất có điều kiện $P(B \\mid A) + P(B \\mid \\overline{A})$ hoặc đảo ngược chiều suy luận nguyên nhân–kết quả trong công thức Bayes.',
    correction: 'Luôn nhân mỗi nhánh với xác suất tiên nghiệm $P(A_i)$ tương ứng để tính xác suất toàn phần $P(B) = \\sum P(A_i)P(B \\mid A_i)$, rồi chia nhánh cần tìm cho $P(B)$ để ra $P(A_k \\mid B)$.',
    severity: 'critical'
  }
];
