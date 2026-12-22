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

export const g12BiologyModule3PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('bio12-qt12', ['text'], [
    {
      id: 'bio12-qt12-st-co-che-tn',
      name: 'Đặc điểm & cơ chế di truyền dòng mẹ',
      example: 'Vì sao đời con của phép lai thuận và nghịch đều giống mẹ?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt12-st-so-sanh-ud',
      name: 'Phân biệt ngoài nhân & ứng dụng thực tiễn',
      example: 'Ứng dụng của DNA ti thể trong truy tìm nguồn gốc theo dòng mẹ.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('bio12-qt13', ['text'], [
    {
      id: 'bio12-qt13-st-thuong-bien',
      name: 'Thường biến & mức phản ứng',
      example: 'Hoa cẩm tú cầu cùng kiểu gene cho màu xanh/hồng theo pH đất thể hiện điều gì?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt13-st-chon-giong',
      name: 'Ứng dụng & thành tựu chọn giống',
      example: 'Vì sao không dùng cơ thể lai $F_1$ có ưu thế lai cao để làm giống cho đời sau?',
      targetQuestionCount: 8
    }
  ])
];
