import type { QuestionTypePracticeBlueprint } from '@/types';

const blueprint = (
  questionTypeId: string,
  requiredRepresentations: readonly ('text' | 'equation' | 'graph' | 'table' | 'diagram')[],
  subTypes: QuestionTypePracticeBlueprint['subTypes']
): QuestionTypePracticeBlueprint => ({
  questionTypeId,
  subTypes,
  coverage: {
    targetQuestionCount: 16,
    minimumQuestionsPerSubType: 6,
    requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
    requiredRepresentations: [...requiredRepresentations],
    masteryHoldoutCount: 2
  }
});

export const g12ChemistryModule6PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('chem12-qt13', ['text', 'diagram'], [
    {
      id: 'chem12-qt13-st-metal-atom-bond',
      name: 'Cấu tạo nguyên tử và liên kết kim loại',
      example: 'Nhận diện liên kết kim loại và electron tự do.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt13-st-crystal-lattice',
      name: 'Các kiểu mạng tinh thể kim loại',
      example: 'So sánh lập phương tâm khối, lập phương tâm diện và lục phương chặt khít.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('chem12-qt14', ['text', 'equation'], [
    {
      id: 'chem12-qt14-st-physical-extremes',
      name: 'Tính chất vật lí chung và các kim loại cực trị',
      example: 'Ag > Cu > Au > Al > Fe; W nóng chảy cao nhất; Hg lỏng; Cr cứng nhất.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt14-st-chemical-reactions',
      name: 'Tính khử của kim loại và bài toán phản ứng',
      example: 'Fe + $\\text{Cl}_2$, Fe + $\\text{H}_2\\text{SO}_4$, tăng giảm khối lượng với $\\text{CuSO}_4$.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('chem12-qt15', ['text', 'equation'], [
    {
      id: 'chem12-qt15-st-ores-methods',
      name: 'Quặng tự nhiên và chọn phương pháp tách kim loại',
      example: 'Bauxite, hematite và phân biệt nhiệt luyện – thủy luyện – điện phân nóng chảy.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt15-st-extraction-calc',
      name: 'Tính toán luyện kim và tái chế kim loại',
      example: 'Khử $\\text{Fe}_2\\text{O}_3$ bằng CO, điện phân $\\text{Al}_2\\text{O}_3$ kèm hiệu suất.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('chem12-qt16', ['text', 'table'], [
    {
      id: 'chem12-qt16-st-alloy-props',
      name: 'Khái niệm và tính chất cơ – lí của hợp kim',
      example: 'Độ cứng tăng, nhiệt độ nóng chảy và độ dẫn điện thường giảm.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt16-st-common-alloys',
      name: 'Thành phần và ứng dụng hợp kim phổ biến',
      example: 'Gang, thép, inox, duralumin, đồng thau, đồng thanh.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('chem12-qt17', ['text', 'diagram'], [
    {
      id: 'chem12-qt17-st-chem-vs-electrochem',
      name: 'Phân biệt ăn mòn hoá học và ăn mòn điện hoá',
      example: 'Kiểm tra 3 điều kiện ăn mòn điện hoá của gang, thép, Zn–Cu.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt17-st-protection',
      name: 'Phương pháp chống ăn mòn và bảo vệ điện hoá',
      example: 'Gắn khối Zn bảo vệ vỏ tàu biển, tôn mạ Zn vs sắt tây mạ Sn.',
      targetQuestionCount: 8
    }
  ])
];
