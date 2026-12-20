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

export const g12EnglishModule8PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('eng12-qt22', ['text'], [
    {
      id: 'eng12-qt22-st-linking-weak',
      name: 'Nối âm & dạng yếu (weak forms)',
      example: 'In "Yes, we can!", how is "can" pronounced (/kæn/ or /kən/)?',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt22-st-vocab',
      name: 'Từ vựng chủ đề Wildlife Conservation',
      example: 'Loss of natural ___ is the leading threat to tigers.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt23', ['text'], [
    {
      id: 'eng12-qt23-st-condition',
      name: 'Điều kiện (unless, provided that, as long as)',
      example: 'Tigers will disappear ___ illegal hunting is stopped.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt23-st-comparison',
      name: 'So sánh (as…as, not as…as, comparative than)',
      example: 'The wetland is twice as large ___ it was ten years ago.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt24', ['text'], [
    {
      id: 'eng12-qt24-st-reading',
      name: 'Đọc hiểu dự án bảo tồn thiên nhiên',
      example: 'Read the short update on wildlife corridors and answer.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt24-st-arrangement',
      name: 'Sắp xếp đoạn văn bảo tồn',
      example: 'Put a–b–c–d into a logical conservation report.',
      targetQuestionCount: 8
    }
  ])
];
