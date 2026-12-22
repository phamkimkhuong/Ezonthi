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

export const g12BiologyModule7PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('bio12-qt20', ['text'], [
    {
      id: 'bio12-qt20-st-dac-trung-qx',
      name: 'Thành phần loài & phân tầng quần xã',
      example: 'Loài có số lượng lớn, sinh khối cao chi phối mạnh môi trường gọi là gì?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt20-st-quan-he-loai',
      name: 'Mối quan hệ hỗ trợ & đối kháng khác loài',
      example: 'Mối quan hệ giữa tảo giáp nở hoa tiết độc gây chết cá là gì?',
      targetQuestionCount: 8
    }
  ]),
  blueprint('bio12-qt21', ['text', 'equation'], [
    {
      id: 'bio12-qt21-st-chuoi-thap',
      name: 'Chuỗi/lưới thức ăn & 3 dạng tháp sinh thái',
      example: 'Trong chuỗi Cỏ → Sâu → Ếch → Rắn, ếch là bậc dinh dưỡng cấp mấy?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt21-st-hieu-suat',
      name: 'Tính hiệu suất sinh thái & dòng năng lượng',
      example: 'Cỏ tích lũy $10^5$ kcal, hiệu suất mỗi bậc 10%. SV tiêu thụ bậc 2 nhận bao nhiêu kcal?',
      targetQuestionCount: 8
    }
  ]),
  blueprint('bio12-qt22', ['text'], [
    {
      id: 'bio12-qt22-st-dien-the-biome',
      name: 'Diễn thế sinh thái & các khu sinh học',
      example: 'Quá trình phục hồi thảm thực vật sau cháy rừng thuộc dạng diễn thế nào?',
      targetQuestionCount: 8
    },
    {
      id: 'bio12-qt22-st-chu-trinh',
      name: 'Chu trình carbon, nitrogen và nước',
      example: 'Nhóm vi sinh vật nào chuyển hóa $\\text{N}_2$ khí quyển thành $\\text{NH}_4^+$ cho cây?',
      targetQuestionCount: 8
    }
  ])
];
