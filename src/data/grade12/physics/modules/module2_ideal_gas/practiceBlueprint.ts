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

export const g12PhysicsModule2PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('phy12-qt07', ['text', 'diagram'], [
    { id: 'phy12-qt07-st-assumptions', name: 'Giả thuyết khí lí tưởng và chuyển động Brown', example: 'Nhận diện các giả thiết cơ bản của mô hình động học phân tử.', targetQuestionCount: 8 },
    { id: 'phy12-qt07-st-pressure-origin', name: 'Nguồn gốc áp suất và các yếu tố vi mô', example: 'Giải thích áp suất khí tăng khi nén hoặc tăng nhiệt độ.', targetQuestionCount: 8 }
  ]),
  blueprint('phy12-qt08', ['equation', 'graph'], [
    { id: 'phy12-qt08-st-calc', name: 'Tính toán quá trình đẳng nhiệt $p_1V_1 = p_2V_2$', example: 'Áp dụng định luật Boyle cho xilanh, bọt khí, bơm xe.', targetQuestionCount: 8 },
    { id: 'phy12-qt08-st-graph', name: 'Đồ thị đẳng nhiệt và số liệu thí nghiệm', example: 'Nhận dạng đường hypebol $(p,V)$ và so sánh nhiệt độ hai đường đẳng nhiệt.', targetQuestionCount: 8 }
  ]),
  blueprint('phy12-qt09', ['equation', 'graph'], [
    { id: 'phy12-qt09-st-calc', name: 'Tính toán quá trình đẳng áp $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$', example: 'Đổi sang kelvin trước khi giải bài toán giãn nở đẳng áp.', targetQuestionCount: 8 },
    { id: 'phy12-qt09-st-graph', name: 'Đọc đồ thị đẳng áp trong hệ $(V,T)$ và $(V,t)$', example: 'Xác định đường kéo dài đi qua $-273^\\circ\\text{C}$ và so sánh áp suất.', targetQuestionCount: 8 }
  ]),
  blueprint('phy12-qt10', ['equation', 'graph'], [
    { id: 'phy12-qt10-st-state-eq', name: 'Phương trình trạng thái và quá trình đẳng tích', example: 'Vận dụng $\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$ và $\\frac{p_1}{T_1} = \\frac{p_2}{T_2}$.', targetQuestionCount: 8 },
    { id: 'phy12-qt10-st-clapeyron', name: 'Phương trình Clapeyron $pV = nRT$ và ứng dụng', example: 'Tính số mol, khối lượng khí, khối lượng riêng và bài toán khí cầu.', targetQuestionCount: 8 }
  ]),
  blueprint('phy12-qt11', ['equation', 'text'], [
    { id: 'phy12-qt11-st-micro-pressure', name: 'Công thức áp suất động học phân tử', example: 'Áp dụng $p = \\frac{1}{3}\\mu m\\overline{v^2} = \\mu kT$ và mật độ phân tử.', targetQuestionCount: 8 },
    { id: 'phy12-qt11-st-ke-rms', name: 'Động năng trung bình và tốc độ căn quân phương', example: 'Tính $\\overline{E_{\\text{đ}}} = \\frac{3}{2}kT$ và $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$.', targetQuestionCount: 8 }
  ])
];
