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

export const g12EnglishModule9PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('eng12-qt25', ['text'], [
    {
      id: 'eng12-qt25-st-sentence-stress',
      name: 'Trọng âm câu & nhịp điệu (Content vs Function)',
      example: 'Which words are stressed in: "She wants to build a career."?',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt25-st-vocab',
      name: 'Từ vựng & collocation Career Paths',
      example: 'He completed a two-year ___ to become an electrician.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt26', ['text'], [
    {
      id: 'eng12-qt26-st-meaning',
      name: 'Nghĩa cụm động từ 3 từ',
      example: 'Engineers must ___ with rapid changes in software.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt26-st-form-prep',
      name: 'Giới từ cuối & dạng V-ing sau "to"',
      example: 'I look forward to ___ your team next Monday.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt27', ['text', 'dialogue'], [
    {
      id: 'eng12-qt27-st-reading',
      name: 'Đọc hiểu lập kế hoạch nghề nghiệp',
      example: 'Read the counsellor\'s note on job shadowing and answer.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt27-st-arrangement',
      name: 'Sắp xếp hội thoại & thư hướng nghiệp',
      example: 'Arrange a–b–c–d into a career mentoring conversation.',
      targetQuestionCount: 8
    }
  ])
];
