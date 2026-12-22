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

export const g12BiologyModule8PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('bio12-qt23', ['text'], [
    {
      id: 'bio12-qt23-st-da-dang-de-doa',
      name: 'Cấp độ đa dạng sinh học & nguyên nhân suy giảm',
      example: 'Nguyên nhân hàng đầu làm suy giảm đa dạng sinh học hiện nay là gì?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt23-st-bao-ton-phuc-hoi',
      name: 'Bảo tồn nội vi/ngoại vi & phục hồi sinh thái',
      example: 'Ngân hàng hạt giống và vườn thú thuộc hình thức bảo tồn nào?',
      targetQuestionCount: 8
    }
  ]),
  blueprint('bio12-qt24', ['text'], [
    {
      id: 'bio12-qt24-st-ben-vung-nl',
      name: '3 trụ cột bền vững & sử dụng tài nguyên',
      example: 'Tài nguyên nào thuộc nhóm tài nguyên tái tạo nhưng vẫn có thể cạn nếu khai thác quá mức?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt24-st-bdkh-ung-dung',
      name: 'Nông nghiệp bền vững & ứng phó BĐKH',
      example: 'Biện pháp nào thuộc nhóm GIẢM THIỂU biến đổi khí hậu?',
      targetQuestionCount: 8
    }
  ])
];
