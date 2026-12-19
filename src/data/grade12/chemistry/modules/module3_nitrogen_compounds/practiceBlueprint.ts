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

export const g12ChemistryModule3PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('chem12-qt06', ['text', 'equation'], [
    {
      id: 'chem12-qt06-st-classification-base',
      name: 'Bậc amine, danh pháp và so sánh tính base',
      example: 'Phân biệt bậc một/hai/ba và xếp thứ tự lực base.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt06-st-reactions-calc',
      name: 'Phản ứng đặc trưng của aniline và trung hòa amine',
      example: 'Aniline + nước $\\text{Br}_2$, amine + $\\text{HCl}$ tính muối.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('chem12-qt07', ['text', 'equation'], [
    {
      id: 'chem12-qt07-st-amino-acid',
      name: 'Cấu tạo, tính lưỡng tính và điện di của amino acid',
      example: 'Đổi màu quỳ tím và hướng điện di của Gly, Glu, Lys theo pH.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt07-st-peptide-biuret',
      name: 'Peptide, liên kết peptide và phản ứng màu biuret',
      example: 'Đếm liên kết peptide và thủy phân trong NaOH.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('chem12-qt08', ['text'], [
    {
      id: 'chem12-qt08-st-protein-props',
      name: 'Tính chất hóa học và sự đông tụ của protein',
      example: 'Luộc trứng, nấu riêu cua, phản ứng màu với $\\text{HNO}_3$ và biuret.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt08-st-enzyme-role',
      name: 'Cấu tạo và vai trò xúc tác của enzyme',
      example: 'Tính đặc hiệu, điều kiện nhiệt độ/pH tối ưu và ứng dụng.',
      targetQuestionCount: 8
    }
  ])
];
