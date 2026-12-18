import type { QuestionTypePracticeBlueprint } from '@/types';

const coverageByQuestionType = {
  'math12-qt09': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['table', 'text'] as const
  },
  'math12-qt10': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['table', 'text'] as const
  }
};

const blueprint = (
  questionTypeId: keyof typeof coverageByQuestionType,
  subTypes: QuestionTypePracticeBlueprint['subTypes']
): QuestionTypePracticeBlueprint => ({
  questionTypeId,
  subTypes,
  coverage: {
    targetQuestionCount: 16,
    minimumQuestionsPerSubType: 6,
    requiredPracticeRoles: [...coverageByQuestionType[questionTypeId].requiredPracticeRoles],
    requiredRepresentations: [...coverageByQuestionType[questionTypeId].requiredRepresentations],
    masteryHoldoutCount: 2
  }
});

export const g12MathModule3PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('math12-qt09', [
    {
      id: 'math12-qt09-st-range',
      name: 'Khoảng biến thiên của mẫu ghép nhóm',
      example: 'Tính khoảng biến thiên $R$ (tránh bẫy nhóm biên tần số $0$) và so sánh với mẫu số liệu gốc.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt09-st-iqr',
      name: 'Tứ phân vị, khoảng tứ phân vị và ngoại lệ',
      example: 'Xác định $Q_1, Q_3$, tính khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$ và kiểm tra giá trị ngoại lệ.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('math12-qt10', [
    {
      id: 'math12-qt10-st-variance-std',
      name: 'Tính phương sai và độ lệch chuẩn ghép nhóm',
      example: 'Tính giá trị đại diện $x_i$, số trung bình $\\overline{x}$, phương sai $s^2$ và độ lệch chuẩn $s$.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt10-st-compare-meaning',
      name: 'Ý nghĩa thực tiễn và biến đổi tuyến tính',
      example: 'So sánh độ ổn định/rủi ro giữa hai mẫu số liệu và xét sự thay đổi $s^2$ khi biến đổi dữ liệu.',
      targetQuestionCount: 8
    }
  ])
];
