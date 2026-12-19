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

export const g12ChemistryModule7PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('chem12-qt18', ['text', 'equation'], [
    {
      id: 'chem12-qt18-st-alkali-metals',
      name: 'Tính chất, bảo quản và thử màu ngọn lửa kim loại kiềm',
      example: 'Xu hướng $t^\\circ_{\\text{nc}}$, bảo quản trong dầu hỏa, Na + $\\text{H}_2\\text{O}$.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt18-st-ia-compounds-solvay',
      name: 'Hợp chất NaOH, $\\text{NaHCO}_3$, $\\text{Na}_2\\text{CO}_3$ và quy trình Solvay',
      example: 'Nhiệt phân $\\text{NaHCO}_3$ và sản xuất soda theo Solvay.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('chem12-qt19', ['text', 'table'], [
    {
      id: 'chem12-qt19-st-iia-trends',
      name: 'Tính chất kim loại kiềm thổ và hợp chất nhóm IIA',
      example: 'Xu hướng độ tan hydroxide/sulfate, màu ngọn lửa, nhiệt phân $\\text{CaCO}_3$, thạch cao.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt19-st-hard-water',
      name: 'Phân loại, tác hại và cách làm mềm nước cứng',
      example: 'Tạm thời vs vĩnh cửu; dùng đun sôi, $\\text{Na}_2\\text{CO}_3$, $\\text{Na}_3\\text{PO}_4$, nhựa trao đổi ion.',
      targetQuestionCount: 8
    }
  ])
];
