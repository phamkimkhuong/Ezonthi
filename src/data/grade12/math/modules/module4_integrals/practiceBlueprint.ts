import type { QuestionTypePracticeBlueprint } from '@/types';

const coverageByQuestionType = {
  'math12-qt11': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['equation', 'text'] as const
  },
  'math12-qt12': {
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'] as const,
    requiredRepresentations: ['equation', 'text'] as const
  },
  'math12-qt13': {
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

export const g12MathModule4PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('math12-qt11', [
    {
      id: 'math12-qt11-st-basic',
      name: 'Bảng nguyên hàm và tính chất cơ bản',
      example: 'Tìm nguyên hàm hàm đa thức, phân thức, căn thức, mũ và lượng giác.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt11-st-condition',
      name: 'Nguyên hàm thỏa điều kiện ban đầu và ứng dụng',
      example: 'Tìm hằng số $C$ qua $F(x_0) = y_0$ hoặc tìm vận tốc từ gia tốc.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('math12-qt12', [
    {
      id: 'math12-qt12-st-properties',
      name: 'Tính chất tích phân và tách cận',
      example: 'Vận dụng tính tuyến tính, đổi cận, tách tích phân hàm trị tuyệt đối hoặc hàm phân nhánh.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt12-st-compute',
      name: 'Tính tích phân Newton–Leibniz và thực tiễn',
      example: 'Tính giá trị tích phân hữu tỉ, mũ, lượng giác và quãng đường/lưu lượng thực tế.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('math12-qt13', [
    {
      id: 'math12-qt13-st-area',
      name: 'Diện tích hình phẳng giới hạn bởi đường cong',
      example: 'Tính diện tích miền phẳng tạo bởi một hoặc hai đồ thị hàm số.',
      targetQuestionCount: 8
    },
    {
      id: 'math12-qt13-st-volume',
      name: 'Thể tích vật thể và khối tròn xoay',
      example: 'Tính thể tích vật thể theo thiết diện $S(x)$ và thể tích khối tròn xoay quanh $Ox$.',
      targetQuestionCount: 8
    }
  ])
];
