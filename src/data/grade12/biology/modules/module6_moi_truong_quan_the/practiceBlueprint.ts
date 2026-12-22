import type { QuestionRepresentationType, QuestionTypePracticeBlueprint } from '@/types';

const blueprint = (
  questionTypeId: string,
  requiredRepresentations: readonly QuestionRepresentationType[],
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

export const g12BiologyModule6PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('bio12-qt18', ['text'], [
    {
      id: 'bio12-qt18-st-nhan-to-ghst',
      name: 'Nhân tố sinh thái & giới hạn sinh thái',
      example: 'Nhân tố nào thuộc nhóm nhân tố hữu sinh?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt18-st-o-sinh-thai',
      name: 'Ổ sinh thái, nơi ở & nhịp sinh học',
      example: 'Vì sao hai loài chim ăn sâu cùng sống trên 1 tán cây vẫn cùng tồn tại ổn định?',
      targetQuestionCount: 8
    }
  ]),
  blueprint('bio12-qt19', ['text', 'equation'], [
    {
      id: 'bio12-qt19-st-dac-trung-qt',
      name: 'Đặc trưng quần thể & kiểu phân bố',
      example: 'Kiểu phân bố nào phổ biến nhất trong tự nhiên?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt19-st-tang-truong-uoc-tinh',
      name: 'Tăng trưởng chữ J/S & ước tính kích thước',
      example: 'Đánh dấu 40 con cá, bắt lại 50 con có 10 con mang dấu. Kích thước ước tính là bao nhiêu?',
      targetQuestionCount: 8
    }
  ])
];
