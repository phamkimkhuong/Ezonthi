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

export const g12PhysicsModule1PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('phy12-qt01', ['text', 'diagram'], [
    {
      id: 'phy12-qt01-st-structure',
      name: 'Mô hình động học phân tử và 3 thể của chất',
      example: 'So sánh khoảng cách, lực tương tác và chuyển động phân tử giữa chất rắn, lỏng, khí.',
      targetQuestionCount: 8
    },
    {
      id: 'phy12-qt01-st-phase-change',
      name: 'Các quá trình chuyển thể thực tiễn',
      example: 'Phân biệt bay hơi với sôi, nóng chảy chất rắn kết tinh và vô định hình.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('phy12-qt02', ['equation', 'text'], [
    {
      id: 'phy12-qt02-st-internal-energy',
      name: 'Nội năng và các cách làm biến đổi nội năng',
      example: 'Phân biệt thực hiện công và truyền nhiệt trong các hiện tượng đời sống.',
      targetQuestionCount: 8
    },
    {
      id: 'phy12-qt02-st-first-law',
      name: 'Tính toán với định luật I nhiệt động lực học',
      example: 'Áp dụng $\\Delta U = A + Q$ kèm đúng quy ước dấu để tính độ biến thiên nội năng hoặc công.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('phy12-qt03', ['equation', 'table'], [
    {
      id: 'phy12-qt03-st-concept',
      name: 'Cân bằng nhiệt và nguyên lí nhiệt kế',
      example: 'Giải thích điều kiện cân bằng nhiệt, độ không tuyệt đối và nguyên lí đo của nhiệt kế.',
      targetQuestionCount: 8
    },
    {
      id: 'phy12-qt03-st-conversion',
      name: 'Chuyển đổi giữa thang Celsius, Kelvin và Fahrenheit',
      example: 'Đổi nhiệt độ $t\\,(^\\circ\\text{C}) \\leftrightarrow T\\,(\\text{K}) \\leftrightarrow t_F\\,(^\\circ\\text{F})$ và tính $\\Delta T$.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('phy12-qt04', ['equation', 'table'], [
    {
      id: 'phy12-qt04-st-heat-formula',
      name: 'Tính nhiệt lượng $Q = mc\\Delta T$ và thực hành đo $c$',
      example: 'Tính nhiệt lượng cần cung cấp hoặc xử lí dữ liệu công suất điện – thời gian để tìm $c$.',
      targetQuestionCount: 8
    },
    {
      id: 'phy12-qt04-st-balance',
      name: 'Phương trình cân bằng nhiệt và hiệu suất đun',
      example: 'Tìm nhiệt độ cân bằng khi thả vật rắn nóng vào chất lỏng hoặc hiệu suất bếp đun.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('phy12-qt05', ['equation', 'graph'], [
    {
      id: 'phy12-qt05-st-formula',
      name: 'Tính nhiệt nóng chảy riêng và năng lượng chuyển pha',
      example: 'Áp dụng $Q = \\lambda m$ và kết hợp đun nóng đá lên $0^\\circ\\text{C}$ rồi mới nóng chảy.',
      targetQuestionCount: 8
    },
    {
      id: 'phy12-qt05-st-graph',
      name: 'Đồ thị nhiệt độ – thời gian và cân bằng nhiệt có đá tan',
      example: 'Xác định thời gian nóng chảy trên đồ thị nằm ngang và khối lượng đá tan hoàn toàn.',
      targetQuestionCount: 8
    }
  ]),
  blueprint('phy12-qt06', ['equation', 'table'], [
    {
      id: 'phy12-qt06-st-formula',
      name: 'Tính nhiệt hóa hơi riêng và công suất đun sôi',
      example: 'Dùng $Q = Lm$ và $P\\cdot t = mc\\Delta T + Lm$ để tính lượng nước bay hơi.',
      targetQuestionCount: 8
    },
    {
      id: 'phy12-qt06-st-experiment',
      name: 'Thí nghiệm đo $L$ và ngưng tụ hơi nước',
      example: 'Tính nhiệt hóa hơi riêng từ độ giảm khối lượng trên cân điện tử và bài toán ngưng tụ.',
      targetQuestionCount: 8
    }
  ])
];
