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

export const g12ChemistryModule5PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('chem12-qt11', ['equation', 'table'], [
    {
      id: 'chem12-qt11-st-standard-potential',
      name: 'Cặp oxi hoá – khử và quy tắc dự đoán chiều phản ứng',
      example: 'So sánh tính khử từ $E^\\circ$ và kiểm tra phản ứng $\\text{Cu} + \\text{Fe}^{3+}$.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt11-st-galvani-emf',
      name: 'Cấu tạo pin Galvani, nguồn điện hoá học và tính $E^\\circ_{\\text{pin}}$',
      example: 'Xác định anode, cathode, chiều electron và tính $E^\\circ_{\\text{pin}}$ Zn–Cu, Zn–Ag.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('chem12-qt12', ['equation'], [
    {
      id: 'chem12-qt12-st-electrolysis-order',
      name: 'Thứ tự điện phân nóng chảy, dung dịch và ứng dụng',
      example: 'Sản phẩm điện phân dung dịch $\\text{NaCl}$ có màng ngăn, $\\text{CuSO}_4$ điện cực trơ.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt12-st-faraday-calc',
      name: 'Tính toán khối lượng và thể tích khí theo định luật Faraday',
      example: 'Dùng $m = \\frac{AIt}{nF}$ và $n_e = \\frac{It}{96500}$.',
      targetQuestionCount: 8
    }
  ])
];
