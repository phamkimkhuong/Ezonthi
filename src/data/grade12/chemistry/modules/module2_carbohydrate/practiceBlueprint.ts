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

export const g12ChemistryModule2PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('chem12-qt03', ['equation', 'text'], [
    {
      id: 'chem12-qt03-st-structure-id',
      name: 'Phân loại carbohydrate và nhận biết glucose – fructose',
      example: 'Phân biệt glucose và fructose bằng nước bromine.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt03-st-calc-ferment',
      name: 'Phản ứng tráng bạc và lên men rượu',
      example: 'Tính khối lượng Ag hoặc ethanol kèm hiệu suất.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('chem12-qt04', ['text', 'equation'], [
    {
      id: 'chem12-qt04-st-structure-compare',
      name: 'Cấu tạo phân tử và so sánh saccharose – maltose',
      example: 'So sánh liên kết glycoside và đơn vị cấu thành.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt04-st-reactions-apps',
      name: 'Phản ứng hóa học và nhận biết disaccharide',
      example: 'Thủy phân saccharose, tính khử maltose và tráng bạc sau thủy phân.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('chem12-qt05', ['text', 'equation'], [
    {
      id: 'chem12-qt05-st-structure-iodine',
      name: 'Cấu trúc tinh bột, cellulose và phản ứng iodine',
      example: 'So sánh amylose, amylopectin, cellulose và hiện tượng xanh tím.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt05-st-hydrolysis-nitrate',
      name: 'Thủy phân và sản xuất cellulose trinitrate',
      example: 'Tính khối lượng ethanol hoặc thuốc súng không khói.',
      targetQuestionCount: 8
    }
  ])
];
