import type { QuestionTypePracticeBlueprint } from '@/types';

const coverageByQuestionType = {
  'math12-qt14': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['equation', 'text'] as const
  },
  'math12-qt15': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['equation', 'text'] as const
  },
  'math12-qt16': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['equation', 'diagram'] as const
  },
  'math12-qt17': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['equation', 'diagram'] as const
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

export const g12MathModule5PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('math12-qt14', [
    {
      id: 'math12-qt14-st-equation',
      name: 'Lập phương trình mặt phẳng',
      example: 'Viết phương trình mặt phẳng qua điểm có VTPT, theo đoạn chắn hoặc qua ba điểm.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt14-st-dist-pos',
      name: 'Khoảng cách và vị trí tương đối của mặt phẳng',
      example: 'Tính khoảng cách điểm tới mặt phẳng, khoảng cách hai mặt phẳng song song và điều kiện vuông góc.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('math12-qt15', [
    {
      id: 'math12-qt15-st-equation',
      name: 'Phương trình tham số và chính tắc đường thẳng',
      example: 'Lập phương trình đường thẳng qua hai điểm, vuông góc mặt phẳng và tìm hình chiếu.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt15-st-position',
      name: 'Vị trí tương đối và giao điểm trong không gian',
      example: 'Phân biệt song song, trùng, cắt, chéo nhau giữa hai đường thẳng và tìm tham số.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('math12-qt16', [
    {
      id: 'math12-qt16-st-line-plane',
      name: 'Góc giữa hai đường thẳng và giữa đường thẳng với mặt phẳng',
      example: 'Tính cosin góc hai đường thẳng và sin góc giữa đường thẳng với mặt phẳng.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt16-st-two-planes',
      name: 'Góc giữa hai mặt phẳng và ứng dụng thực tiễn',
      example: 'Tính góc tạo bởi hai mặt phẳng hoặc độ nghiêng mái nhà, mặt phẳng tọa độ.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('math12-qt17', [
    {
      id: 'math12-qt17-st-center-radius',
      name: 'Tâm, bán kính và vị trí tương đối của mặt cầu',
      example: 'Xác định tâm, bán kính, điều kiện tồn tại mặt cầu và đường tròn giao tuyến.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt17-st-construct',
      name: 'Lập phương trình mặt cầu theo điều kiện hình học',
      example: 'Lập phương trình mặt cầu biết tâm và tiếp xúc mặt phẳng hoặc nhận đoạn làm đường kính.',
      targetQuestionCount: 8
    }
  ])
];
