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

export const g12EnglishModule6PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('eng12-qt16', ['text'], [
    {
      id: 'eng12-qt16-st-compound-stress',
      name: 'Trọng âm danh từ ghép vs cụm từ tự do',
      example: 'Compare "greenhouse" (nhà kính) and "green house" (ngôi nhà màu xanh).',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt16-st-vocab',
      name: 'Từ vựng & collocation chủ đề AI',
      example: 'The app uses ___ recognition to unlock the phone.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt17', ['text'], [
    {
      id: 'eng12-qt17-st-active-caus',
      name: 'Sai khiến chủ động (have/get/make/let/help)',
      example: 'We had a technician ___ the lab computers.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt17-st-passive-caus',
      name: 'Sai khiến bị động (have/get sth V3/ed)',
      example: 'She got her smartphone screen ___ yesterday.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt18', ['text'], [
    {
      id: 'eng12-qt18-st-reading',
      name: 'Đọc hiểu ứng dụng & đạo đức AI',
      example: 'Read the passage on AI tutors and choose the best conclusion.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt18-st-arrangement',
      name: 'Sắp xếp đoạn nghị luận về AI',
      example: 'Arrange a–b–c–d into a coherent opinion paragraph.',
      targetQuestionCount: 8
    }
  ])
];
