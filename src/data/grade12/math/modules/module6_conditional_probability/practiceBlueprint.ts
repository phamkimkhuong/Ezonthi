import type { QuestionTypePracticeBlueprint } from '@/types';

const coverageByQuestionType = {
  'math12-qt18': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['equation', 'table'] as const
  },
  'math12-qt19': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['text', 'diagram'] as const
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

export const g12MathModule6PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('math12-qt18', [
    {
      id: 'math12-qt18-st-formula',
      name: 'Công thức xác suất có điều kiện và quy tắc nhân',
      example: 'Tính $P(A \\mid B)$, xác suất giao biến cố và kiểm tra biến cố độc lập.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt18-st-tree-table',
      name: 'Tính xác suất có điều kiện qua bảng số liệu và không gian mẫu thu hẹp',
      example: 'Đọc bảng phân loại hai chiều hoặc đếm trực tiếp trên tập điều kiện đã biết.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('math12-qt19', [
    {
      id: 'math12-qt19-st-total',
      name: 'Công thức xác suất toàn phần',
      example: 'Tính xác suất tổng hợp $P(B)$ theo hai hoặc ba nhánh phân hoạch không gian mẫu.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt19-st-bayes',
      name: 'Công thức Bayes và bài toán xác suất hậu nghiệm',
      example: 'Suy ngược xác suất nguyên nhân sau khi đã biết kết quả quan sát $B$ xảy ra.',
      targetQuestionCount: 8
    }
  ])
];
