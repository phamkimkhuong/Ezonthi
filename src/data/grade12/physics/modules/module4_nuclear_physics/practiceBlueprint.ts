import type { QuestionTypePracticeBlueprint } from '@/types';

const blueprint = (
  questionTypeId: string,
  requiredRepresentations: readonly ('text' | 'equation' | 'graph' | 'table' | 'diagram')[],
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

export const g12PhysicsModule4PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('phy12-qt18', ['text', 'equation'], [
    { id: 'phy12-qt18-st-composition', name: 'Kí hiệu hạt nhân, đồng vị và số hạt', example: 'Tìm $Z, A, N$, nhận biết đồng vị từ ${}_Z^A X$.', targetQuestionCount: 8 },
    { id: 'phy12-qt18-st-size-amu', name: 'Đơn vị amu, kích thước và năng lượng nghỉ', example: 'Tính bán kính $R = 1{,}2\\times 10^{-15}A^{1/3}$ và $E = mc^2$.', targetQuestionCount: 8 }
  ]),
  blueprint('phy12-qt19', ['equation', 'text'], [
    { id: 'phy12-qt19-st-binding', name: 'Độ hụt khối và năng lượng liên kết riêng', example: 'Tính $\\Delta m, E_{\\text{lk}}, \\varepsilon = E_{\\text{lk}}/A$ và so sánh độ bền.', targetQuestionCount: 8 },
    { id: 'phy12-qt19-st-reaction', name: 'Cân bằng và năng lượng phản ứng hạt nhân', example: 'Tìm hạt còn thiếu và tính $\\Delta E = (m_{\\text{tr}} - m_{\\text{s}})c^2$.', targetQuestionCount: 8 }
  ]),
  blueprint('phy12-qt20', ['equation', 'graph'], [
    { id: 'phy12-qt20-st-rays', name: 'Bản chất các tia phóng xạ $\\alpha, \\beta, \\gamma$', example: 'So sánh điện tích, khả năng đâm xuyên và lệch trong điện/từ trường.', targetQuestionCount: 8 },
    { id: 'phy12-qt20-st-decay-law', name: 'Định luật phóng xạ và định tuổi cổ vật', example: 'Áp dụng $N = N_0 2^{-t/T}$, $H = \\lambda N$ và $^{14}\\text{C}$.', targetQuestionCount: 8 }
  ]),
  blueprint('phy12-qt21', ['text', 'equation'], [
    { id: 'phy12-qt21-st-fission-fusion', name: 'Phản ứng phân hạch, nhiệt hạch và lò phản ứng', example: 'Phân biệt vai trò thanh điều khiển, chất làm chậm và tính năng lượng.', targetQuestionCount: 8 },
    { id: 'phy12-qt21-st-safety', name: 'Ứng dụng y học, công nghiệp và an toàn bức xạ', example: 'Nêu nguyên tắc thời gian – khoảng cách – che chắn và ứng dụng xạ trị.', targetQuestionCount: 8 }
  ])
];
