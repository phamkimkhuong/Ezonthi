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

export const g12EnglishModule1PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('eng12-qt01', ['text'], [
    {
      id: 'eng12-qt01-st-ipa',
      name: 'Nguyên âm đôi /eɪ/ và /əʊ/',
      example: 'Which word contains /eɪ/: brave, orphan, honour, genius?',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt01-st-vocab',
      name: 'Từ vựng & collocation chủ đề Life Stories',
      example: 'She decided to devote her life ___ medical research.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt02', ['text'], [
    {
      id: 'eng12-qt02-st-past-tense',
      name: 'Nhận diện QKĐ hay QKTD theo dấu hiệu thời gian',
      example: 'At 9 p.m. yesterday, she ___ her biography.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt02-st-combo-clause',
      name: 'Kết hợp mệnh đề with when / while / as',
      example: 'While he was studying, the power went out.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt03', ['text', 'dialogue'], [
    {
      id: 'eng12-qt03-st-reading',
      name: 'Đọc hiểu tiểu sử ngắn & ý chính',
      example: 'Read the short biography and choose the best statement.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt03-st-arrangement',
      name: 'Sắp xếp hội thoại & đoạn văn logic',
      example: 'Arrange a–b–c–d into a meaningful conversation/paragraph.',
      targetQuestionCount: 8
    }
  ])
];
