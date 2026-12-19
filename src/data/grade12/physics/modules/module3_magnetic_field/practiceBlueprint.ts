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

export const g12PhysicsModule3PracticeBlueprints: QuestionTypePracticeBlueprint[] = [
  blueprint('phy12-qt12', ['text', 'diagram'], [
    { id: 'phy12-qt12-st-properties', name: 'Tính chất từ trường và đường sức từ', example: 'Nhận biết cực từ, chiều đường sức từ ngoài/trong nam châm.', targetQuestionCount: 8 },
    { id: 'phy12-qt12-st-current-field', name: 'Từ trường của dòng điện thẳng, tròn, ống dây', example: 'Dùng quy tắc nắm tay phải xác định chiều đường sức từ.', targetQuestionCount: 8 }
  ]),
  blueprint('phy12-qt13', ['equation', 'diagram'], [
    { id: 'phy12-qt13-st-force-calc', name: 'Độ lớn lực từ và cảm ứng từ $F = BIL\\sin\\alpha$', example: 'Tính lực từ khi dây nghiêng góc $\\alpha$ và thí nghiệm cân điện tử.', targetQuestionCount: 8 },
    { id: 'phy12-qt13-st-direction', name: 'Quy tắc bàn tay trái và cân bằng dây dẫn', example: 'Xác định chiều lực từ và điều kiện cân bằng thanh dây trong từ trường.', targetQuestionCount: 8 }
  ]),
  blueprint('phy12-qt14', ['equation', 'diagram'], [
    { id: 'phy12-qt14-st-flux', name: 'Từ thông $\\Phi = NBS\\cos\\alpha$ và định luật Lenz', example: 'Tính từ thông và dự đoán chiều dòng cảm ứng chống lại sự biến thiên.', targetQuestionCount: 8 },
    { id: 'phy12-qt14-st-faraday', name: 'Định luật Faraday $e_{\\text{c}} = -N\\frac{\\Delta\\Phi}{\\Delta t}$', example: 'Tính suất điện động cảm ứng và cường độ dòng điện trong khung dây.', targetQuestionCount: 8 }
  ]),
  blueprint('phy12-qt15', ['equation', 'text'], [
    { id: 'phy12-qt15-st-generator', name: 'Nguyên lí máy phát điện và tần số $f = np$', example: 'Tính $E_0 = NBS\\omega$, tần số quay và cấu tạo roto/stato.', targetQuestionCount: 8 },
    { id: 'phy12-qt15-st-ac-values', name: 'Giá trị cực đại, hiệu dụng và biểu thức xoay chiều', example: 'Đổi $U_0 \\leftrightarrow U$, $I_0 \\leftrightarrow I$, đọc biểu thức $u, i$ và công suất nhiệt.', targetQuestionCount: 8 }
  ]),
  blueprint('phy12-qt16', ['equation', 'text'], [
    { id: 'phy12-qt16-st-transformer', name: 'Máy biến áp và truyền tải điện năng', example: 'Vận dụng $\\frac{U_1}{U_2} = \\frac{N_1}{N_2} = \\frac{I_2}{I_1}$ và hao phí đường dây.', targetQuestionCount: 8 },
    { id: 'phy12-qt16-st-modern-apps', name: 'Bếp từ, sạc không dây, ghi ta điện và dòng Foucault', example: 'Giải thích cơ chế cảm ứng điện từ trong thiết bị đời sống.', targetQuestionCount: 8 }
  ]),
  blueprint('phy12-qt17', ['equation', 'text'], [
    { id: 'phy12-qt17-st-em-properties', name: 'Điện từ trường và tính chất sóng điện từ', example: 'Tam diện thuận $(\\vec{E}, \\vec{B}, \\vec{v})$, truyền được trong chân không.', targetQuestionCount: 8 },
    { id: 'phy12-qt17-st-wavelength', name: 'Thang sóng điện từ và công thức $\\lambda = c/f$', example: 'Tính bước sóng, tần số và nhận biết ứng dụng các miền sóng.', targetQuestionCount: 8 }
  ])
];
