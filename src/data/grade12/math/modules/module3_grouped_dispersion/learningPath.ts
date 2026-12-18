import type { LearningOutcome, LearningMisconception } from '@/types';

export const g12MathModule3Outcomes: LearningOutcome[] = [
  {
    id: 'out-math12-m3-01',
    topicId: 'math12-t03',
    title: 'Khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu ghép nhóm',
    description: 'Tính đúng khoảng biến thiên, tứ phân vị $Q_1, Q_3$, khoảng tứ phân vị $\\Delta_Q$ và phát hiện giá trị ngoại lệ của mẫu số liệu ghép nhóm.',
    scope: 'core',
    orderIndex: 1,
    questionTypeIds: ['math12-qt09'],
    prerequisiteOutcomeIds: [],
    misconceptionIds: ['misc-math12-m3-01'],
    evidenceTypes: ['calculation', 'explanation'],
    estimatedMinutes: 45,
    isCritical: true
  },
  {
    id: 'out-math12-m3-02',
    topicId: 'math12-t03',
    title: 'Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm',
    description: 'Tính phương sai, độ lệch chuẩn bằng giá trị đại diện và giải thích mức độ phân tán, độ ổn định hoặc rủi ro trong các bài toán thực tiễn.',
    scope: 'core',
    orderIndex: 2,
    questionTypeIds: ['math12-qt10'],
    prerequisiteOutcomeIds: ['out-math12-m3-01'],
    misconceptionIds: ['misc-math12-m3-02'],
    evidenceTypes: ['calculation', 'explanation'],
    estimatedMinutes: 50,
    isCritical: true
  }
];

export const g12MathModule3Misconceptions: LearningMisconception[] = [
  {
    id: 'misc-math12-m3-01',
    outcomeId: 'out-math12-m3-01',
    statement: 'Khoảng biến thiên luôn bằng đầu mút phải nhóm cuối trừ đầu mút trái nhóm đầu kể cả khi các nhóm biên có tần số bằng $0$.',
    correction: 'Chỉ lấy đầu mút trái của nhóm đầu tiên có chứa số liệu ($m_1 > 0$) và đầu mút phải của nhóm cuối cùng có chứa số liệu ($m_k > 0$); mọi nhóm biên tần số $0$ phải bỏ qua.',
    severity: 'critical'
  },
  {
    id: 'misc-math12-m3-02',
    outcomeId: 'out-math12-m3-02',
    statement: 'Phương sai mẫu ghép nhóm chia cho $n - 1$, hoặc khi cộng thêm cùng một hằng số vào các nhóm thì phương sai thay đổi.',
    correction: 'Trong chương trình SGK Toán 12 (Kết nối tri thức), phương sai mẫu ghép nhóm chia cho đúng cỡ mẫu $n$; phép tịnh tiến dữ liệu không làm thay đổi phương sai và độ lệch chuẩn.',
    severity: 'critical'
  }
];
