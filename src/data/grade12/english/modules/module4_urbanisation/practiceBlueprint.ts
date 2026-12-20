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

export const g12EnglishModule4PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('eng12-qt10', ['text'], [
    {
      id: 'eng12-qt10-st-stress',
      name: 'Trọng âm từ ≥ 3 âm tiết',
      example: 'Choose the word with primary stress on the second syllable.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt10-st-vocab',
      name: 'Từ vựng chủ đề Urbanisation',
      example: 'Rapid growth strained public transport and ___ housing.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt11', ['text'], [
    {
      id: 'eng12-qt11-st-present-perfect',
      name: 'Hiện tại hoàn thành mở rộng',
      example: 'This is the first time our town ___ a subway line.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt11-st-double-comp',
      name: 'So sánh kép (The + comp…, the + comp…)',
      example: 'The bigger the city grows, the ___ housing becomes.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt12', ['text'], [
    {
      id: 'eng12-qt12-st-reading',
      name: 'Đọc hiểu xu hướng đô thị & giải pháp',
      example: 'Read the short report on 15-minute cities and answer.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt12-st-arrangement',
      name: 'Sắp xếp đoạn nghị luận ưu/nhược điểm',
      example: 'Arrange a–b–c–d into a balanced paragraph.',
      targetQuestionCount: 8
    }
  ])
];
