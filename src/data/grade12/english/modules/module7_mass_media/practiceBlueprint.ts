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

export const g12EnglishModule7PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('eng12-qt19', ['text'], [
    {
      id: 'eng12-qt19-st-intonation',
      name: 'Ngữ điệu lên (↗) và xuống (↘)',
      example: 'Where did you read that article? (falling / rising)',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt19-st-vocab',
      name: 'Từ vựng chủ đề Mass Media',
      example: 'Always ___ sensational headlines before sharing them online.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt20', ['text'], [
    {
      id: 'eng12-qt20-st-manner',
      name: 'Mệnh đề cách thức (as if / as though)',
      example: 'He spoke as if he ___ the eyewitness himself.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt20-st-result',
      name: 'Mệnh đề kết quả (so…that / such…that)',
      example: 'It was ___ a viral clip that millions watched it overnight.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt21', ['text', 'dialogue'], [
    {
      id: 'eng12-qt21-st-reading',
      name: 'Đọc hiểu Digital Media Literacy',
      example: 'Read the guide on lateral reading and select the right answer.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt21-st-arrangement',
      name: 'Sắp xếp hội thoại & bản tin truyền thông',
      example: 'Put a–b–c–d into a logical dialogue about a viral rumour.',
      targetQuestionCount: 8
    }
  ])
];
