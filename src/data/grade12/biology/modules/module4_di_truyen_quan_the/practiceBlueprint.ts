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

export const g12BiologyModule4PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('bio12-qt14', ['text', 'equation'], [
    {
      id: 'bio12-qt14-st-tan-so-tu-phoi',
      name: 'Tần số allele & quần thể tự phối',
      example: 'Từ 0,4 AA : 0,4 Aa : 0,2 aa sau 2 thế hệ tự phối có tỉ lệ Aa là bao nhiêu?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt14-st-hardy-weinberg',
      name: 'Cân bằng Hardy–Weinberg & xác suất',
      example: 'Quần thể cân bằng có 4% cây hoa trắng ($aa$). Tần số $Aa$ là bao nhiêu?',
      targetQuestionCount: 8
    }
  ])
];
