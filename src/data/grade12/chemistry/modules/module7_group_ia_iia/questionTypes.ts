import type { CourseQuestionType } from '@/data/schema';

export const g12ChemistryModule7QuestionTypes: CourseQuestionType[] = [
  {
    id: 'chem12-qt18',
    topicId: 'chem12-t07',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m7',
    lessonIds: ['chem12-kntt-l18'],
    outcomeIds: ['out-chem12-m7-01'],
    name: 'Dạng 18: Nguyên tố nhóm IA',
    slug: 'nguyen-to-nhom-ia',
    description: 'Nắm tính chất vật lí/hoá học của kim loại kiềm, cách bảo quản, nhận biết ngọn lửa và hợp chất quan trọng (NaOH, $\\text{Na}_2\\text{CO}_3$, $\\text{NaHCO}_3$, quy trình Solvay).',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu Li, Na, K, Rb, Cs, bảo quản trong dầu hỏa, thử màu ngọn lửa, điện phân $\\text{NaCl}$ có màng ngăn, soda, baking soda hay quy trình Solvay.'
    ],
    solvingSteps: [
      'Xác định đặc điểm nhóm IA: cấu hình $ns^1$, tính khử tăng dần từ Li đến Cs, mềm, $t^\\circ_{\\text{nc}}$ thấp.',
      'Ghi nhớ màu ngọn lửa (Li đỏ tía, Na vàng, K tím nhạt) và ứng dụng của $\\text{NaHCO}_3$ (baking soda) với $\\text{Na}_2\\text{CO}_3$ (soda).',
      'Chú ý $\\text{Na}_2\\text{CO}_3$ bền nhiệt không phân hủy; chỉ $\\text{NaHCO}_3$ bị nhiệt phân tạo $\\text{Na}_2\\text{CO}_3, \\text{CO}_2, \\text{H}_2\\text{O}$.'
    ],
    commonMistakes: [
      'Cho rằng $\\text{Na}_2\\text{CO}_3$ cũng bị nhiệt phân khi đun nóng nhẹ.',
      'Nhầm màu ngọn lửa của Na (vàng) và K (tím nhạt).'
    ],
    subTypes: [
      { id: 'chem12-qt18-st-alkali-metals', name: 'Tính chất, bảo quản và thử màu ngọn lửa kim loại kiềm', example: 'Xu hướng $t^\\circ_{\\text{nc}}$, bảo quản trong dầu hỏa, Na + $\\text{H}_2\\text{O}$.', targetQuestionCount: 8 },
      { id: 'chem12-qt18-st-ia-compounds-solvay', name: 'Hợp chất NaOH, $\\text{NaHCO}_3$, $\\text{Na}_2\\text{CO}_3$ và quy trình Solvay', example: 'Nhiệt phân $\\text{NaHCO}_3$ và sản xuất soda theo Solvay.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'equation'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'chem12-qt19',
    topicId: 'chem12-t07',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m7',
    lessonIds: ['chem12-kntt-l19'],
    outcomeIds: ['out-chem12-m7-02'],
    name: 'Dạng 19: Nguyên tố nhóm IIA',
    slug: 'nguyen-to-nhom-iia',
    description: 'Hiểu tính chất kim loại kiềm thổ, quy luật độ tan hydroxide/sulfate, độ bền nhiệt carbonate/nitrate và phân loại/làm mềm nước cứng.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu Be, Mg, Ca, Sr, Ba, độ tan $\\text{M(OH)}_2$ / $\\text{MSO}_4$, màu ngọn lửa, nước cứng tạm thời/vĩnh cửu/toàn phần hoặc thạch cao.'
    ],
    solvingSteps: [
      'Nắm xu hướng ngược chiều độ tan: hydroxide $\\text{M(OH)}_2$ **tăng** từ Mg đến Ba; sulfate $\\text{MSO}_4$ **giảm** từ Mg đến Ba.',
      'Xác định loại nước cứng theo anion: tạm thời ($\\text{HCO}_3^-$), vĩnh cửu ($\\text{Cl}^-, \\text{SO}_4^{2-}$), toàn phần (cả hai).',
      'Chọn chất làm mềm: chỉ nước cứng tạm thời mới mềm được bằng đun sôi hoặc $\\text{Ca(OH)}_2$ vừa đủ; mọi loại đều mềm được bằng $\\text{Na}_2\\text{CO}_3$, $\\text{Na}_3\\text{PO}_4$ hoặc trao đổi ion.'
    ],
    commonMistakes: [
      'Dùng phương pháp đun sôi để làm mềm nước cứng vĩnh cửu.',
      'Nhầm xu hướng độ tan giữa $\\text{MSO}_4$ và $\\text{M(OH)}_2$.'
    ],
    subTypes: [
      { id: 'chem12-qt19-st-iia-trends', name: 'Tính chất kim loại kiềm thổ và hợp chất nhóm IIA', example: 'Xu hướng độ tan hydroxide/sulfate, màu ngọn lửa, nhiệt phân $\\text{CaCO}_3$, thạch cao.', targetQuestionCount: 8 },
      { id: 'chem12-qt19-st-hard-water', name: 'Phân loại, tác hại và cách làm mềm nước cứng', example: 'Tạm thời vs vĩnh cửu; dùng đun sôi, $\\text{Na}_2\\text{CO}_3$, $\\text{Na}_3\\text{PO}_4$, nhựa trao đổi ion.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'table'],
      masteryHoldoutCount: 2
    }
  }
];
