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

export const g12EnglishModule3PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('eng12-qt07', ['text'], [
    {
      id: 'eng12-qt07-st-endings',
      name: 'Quy tắc phát âm đuôi -s/-es và -ed',
      example: 'Choose the word with /ɪd/: planted, stopped, cleaned, reused.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt07-st-vocab',
      name: 'Từ vựng & collocation Green Living',
      example: 'Switch off lights to reduce your ___ footprint.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt08', ['text'], [
    {
      id: 'eng12-qt08-st-prep-verb',
      name: 'Động từ đi kèm giới từ',
      example: 'Students should care ___ reducing plastic waste at school.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt08-st-which-clause',
      name: 'Mệnh đề quan hệ "which" thay cả mệnh đề',
      example: 'Many people cycle to work, ___ reduces air pollution.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt09', ['text'], [
    {
      id: 'eng12-qt09-st-reading',
      name: 'Đọc hiểu lối sống xanh & thông báo',
      example: 'Read the leaflet on green offices and answer the question.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt09-st-arrangement',
      name: 'Sắp xếp đoạn văn vấn đề – giải pháp',
      example: 'Put a–b–c–d in logical order to form a short essay paragraph.',
      targetQuestionCount: 8
    }
  ])
];
