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

export const g12BiologyModule5PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('bio12-qt15', ['text'], [
    {
      id: 'bio12-qt15-st-giai-phau-hoa-thach',
      name: 'Hóa thạch & giải phẫu so sánh',
      example: 'Cánh chim và cánh côn trùng là ví dụ của loại cơ quan nào?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt15-st-phan-tu-phoi',
      name: 'Phôi sinh học, địa lí & sinh học phân tử',
      example: 'Bằng chứng nào chính xác nhất để xác định quan hệ họ hàng giữa các loài?',
      targetQuestionCount: 8
    }
  ]),
  blueprint('bio12-qt16', ['text'], [
    {
      id: 'bio12-qt16-st-co-che-darwin',
      name: 'Biến dị cá thể & chọn lọc tự nhiên',
      example: 'Theo Darwin, nguyên liệu chủ yếu của chọn lọc tự nhiên là gì?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt16-st-phan-biet-han-che',
      name: 'Phân biệt Darwin–Lamarck & hạn chế lịch sử',
      example: 'Hạn chế lớn nhất trong học thuyết tiến hóa của Darwin là gì?',
      targetQuestionCount: 8
    }
  ]),
  blueprint('bio12-qt17', ['text'], [
    {
      id: 'bio12-qt17-st-nhan-to-th',
      name: '5 nhân tố tiến hóa & đơn vị tiến hóa',
      example: 'Nhân tố tiến hóa nào vừa làm thay đổi tần số allele vừa có hướng?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt17-st-hinh-thanh-loai',
      name: 'Cách li sinh sản, hình thành loài & tiến hóa lớn',
      example: 'Hiệu ứng cổ chai thuộc nhân tố tiến hóa nào?',
      targetQuestionCount: 8
    }
  ])
];
