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

export const g12ChemistryModule4PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('chem12-qt09', ['text', 'equation'], [
    {
      id: 'chem12-qt09-st-polymer-concept',
      name: 'Cấu trúc mạch và phản ứng trùng hợp – trùng ngưng',
      example: 'Phân biệt điều kiện monomer và mạng không gian.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt09-st-polymer-calc',
      name: 'Mắt xích, hệ số trùng hợp và tính chất vật lí',
      example: 'Tính số mắt xích trung bình của PE, PVC, PS.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('chem12-qt10', ['text', 'equation'], [
    {
      id: 'chem12-qt10-st-material-groups',
      name: 'Chất dẻo, tơ, cao su và vật liệu composite',
      example: 'Phân loại tơ visco, nylon-6,6, cao su isoprene và teflon.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt10-st-apps-env',
      name: 'Ứng dụng, tính toán sản xuất và rác thải nhựa',
      example: 'Tính khối lượng PVC/PE sản xuất và giải pháp giảm rác nhựa.',
      targetQuestionCount: 8
    }
  ])
];
