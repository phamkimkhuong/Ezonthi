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

export const g12EnglishModule5PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('eng12-qt13', ['text'], [
    {
      id: 'eng12-qt13-st-stress',
      name: 'Dịch chuyển trọng âm theo họ từ',
      example: 'Compare the primary stress of apply, applicant, and application.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt13-st-vocab',
      name: 'Từ vựng tuyển dụng & nơi làm việc',
      example: 'She works night ___ at a busy hospital.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt14', ['text'], [
    {
      id: 'eng12-qt14-st-conjunctions',
      name: 'Liên từ ghép & phụ thuộc (Mệnh đề vs Cụm từ)',
      example: '___ she had little experience, she impressed the panel.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt14-st-sentence-type',
      name: 'Phân loại & kết hợp câu đơn / ghép / phức',
      example: 'Identify whether the sentence is simple, compound, or complex.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('eng12-qt15', ['text', 'dialogue'], [
    {
      id: 'eng12-qt15-st-reading',
      name: 'Đọc hiểu tin tuyển dụng & nơi làm việc',
      example: 'Read the job advert and identify which applicant qualifies.',
      targetQuestionCount: 8
    },
    {
      id: 'eng12-qt15-st-arrangement',
      name: 'Sắp xếp thư ứng tuyển & hội thoại phỏng vấn',
      example: 'Put the sentences of the cover letter into correct order.',
      targetQuestionCount: 8
    }
  ])
];
