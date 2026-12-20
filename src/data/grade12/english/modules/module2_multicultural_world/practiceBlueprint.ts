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

export const g12EnglishModule2PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('eng12-qt04', ['text'], [
    {
      id: 'eng12-qt04-st-ipa',
      name: 'Nguyên âm đôi /ɔɪ/, /aɪ/ và /aʊ/',
      example: 'Which word contains /aʊ/: country, proud, group, pour?',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt04-st-vocab',
      name: 'Từ vựng chủ đề Đa văn hóa',
      example: 'Traditional costumes reflect a nation\'s cultural ___.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt05', ['text'], [
    {
      id: 'eng12-qt05-st-indef-def',
      name: 'Mạo từ a / an / the theo âm đọc & xác định',
      example: 'She studied at ___ European university for ___ hour.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt05-st-zero-geo',
      name: 'Zero article & tên địa lý/quốc gia',
      example: '___ Nile flows through ___ Egypt into the Mediterranean Sea.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt06', ['text', 'dialogue'], [
    {
      id: 'eng12-qt06-st-reading',
      name: 'Đọc hiểu đa văn hóa & thông báo sự kiện',
      example: 'Read the festival notice and select the correct answer.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt06-st-dialogue',
      name: 'Giao tiếp & sắp xếp hội thoại văn hóa',
      example: 'Choose the most suitable response to a compliment on traditional dress.',
      targetQuestionCount: 8
    }
  ])
];
