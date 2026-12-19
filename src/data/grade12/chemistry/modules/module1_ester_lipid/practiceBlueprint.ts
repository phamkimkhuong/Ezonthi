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

export const g12ChemistryModule1PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('chem12-qt01', ['equation', 'text'], [
    {
      id: 'chem12-qt01-st-ester-reactions',
      name: 'Danh pháp, tính chất vật lí và phản ứng của ester',
      example: 'Gọi tên methyl acetate, ethyl formate và tính khối lượng muối khi thủy phân trong NaOH.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt01-st-lipid-fatty-acid',
      name: 'Chất béo, acid béo omega-3/6 và xà phòng hoá',
      example: 'Phân biệt chất béo rắn/lỏng, phản ứng cộng $\\text{H}_2$ và bảo toàn khối lượng chất béo.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('chem12-qt02', ['text', 'diagram'], [
    {
      id: 'chem12-qt02-st-structure-mechanism',
      name: 'Cấu tạo và cơ chế giặt rửa',
      example: 'Nhận biết đầu ưa nước/đuôi kị nước và sự hình thành micelle.',
      targetQuestionCount: 8
    },
    {
      id: 'chem12-qt02-st-soap-vs-synthetic',
      name: 'Phân biệt xà phòng, chất giặt rửa và ứng dụng',
      example: 'Ưu/nhược điểm trong nước cứng, bồ hòn/bồ kết và bảo vệ môi trường.',
      targetQuestionCount: 8
    }
  ])
];
