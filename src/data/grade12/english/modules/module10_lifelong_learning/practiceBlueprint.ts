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

export const g12EnglishModule10PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('eng12-qt28', ['text'], [
    {
      id: 'eng12-qt28-st-intonation',
      name: 'Ngữ điệu các loại câu hỏi',
      example: 'Compare "What are you studying?" (↘) and "Are you studying online?" (↗).',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt28-st-vocab',
      name: 'Từ vựng & collocation Lifelong Learning',
      example: 'She took a weekend course to ___ up on her French.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt29', ['text'], [
    {
      id: 'eng12-qt29-st-with-obj',
      name: 'Tường thuật có tân ngữ (tell/ask/advise/remind/warn + O)',
      example: '"Don\'t skip revision," the teacher warned us. → warned us not to skip.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt29-st-no-obj-suggest',
      name: 'Không tân ngữ (offer/promise/refuse) & suggest',
      example: 'He offered ___ me carry the books. / She suggested ___ notes.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt30', ['text', 'dialogue'], [
    {
      id: 'eng12-qt30-st-reading',
      name: 'Đọc hiểu chiến lược tự học suốt đời',
      example: 'Read the short guide on spaced repetition and choose the main idea.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt30-st-arrangement',
      name: 'Sắp xếp email & hội thoại học thuật',
      example: 'Arrange a–b–c–d into a study-group message or conversation.',
      targetQuestionCount: 8
    }
  ])
];
