import type { QuestionTypePracticeBlueprint } from '@/types';

const coverageByQuestionType = {
  'math12-qt06': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['diagram', 'equation'] as const
  },
  'math12-qt07': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['equation', 'diagram'] as const
  },
  'math12-qt08': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['equation', 'text'] as const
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

export const g12MathModule2PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('math12-qt06', [
    {
      id: 'math12-qt06-st-operations',
      name: 'Tổng, hiệu và quy tắc hình hộp',
      example: 'Rút gọn biểu thức vectơ bằng quy tắc ba điểm, quy tắc hình hộp hoặc tính chất trung điểm, trọng tâm.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt06-st-dot-product',
      name: 'Góc và tích vô hướng trong không gian',
      example: 'Tính góc giữa hai vectơ, tích vô hướng trong hình chóp/lăng trụ và tính công cơ học.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('math12-qt07', [
    {
      id: 'math12-qt07-st-point-coord',
      name: 'Hình chiếu, đối xứng và đỉnh đa diện trong Oxyz',
      example: 'Tìm tọa độ hình chiếu, điểm đối xứng qua trục/mặt tọa độ và đỉnh hình bình hành, hình hộp.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt07-st-vector-coord',
      name: 'Tọa độ vectơ theo đơn vị và cặp điểm',
      example: 'Biểu diễn vectơ qua $\\vec{i},\\vec{j},\\vec{k}$ và tính tọa độ $\\overrightarrow{AB}$ từ hai điểm.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('math12-qt08', [
    {
      id: 'math12-qt08-st-linear-midpoint',
      name: 'Phép toán tuyến tính, trung điểm và trọng tâm',
      example: 'Tính tọa độ $k\\vec{a}+m\\vec{b}$, kiểm tra cùng phương, tìm trung điểm, trọng tâm và điểm chia đoạn.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt08-st-metric-dot',
      name: 'Độ dài, tích vô hướng và ứng dụng Oxyz',
      example: 'Tính độ dài đoạn thẳng, điều kiện vuông góc, góc giữa hai vectơ và bài toán khoảng cách thực tế.',
      targetQuestionCount: 8
    }
  ])
];
