import type { CourseQuestionType } from '@/data/schema';

export const g12PhysicsModule2QuestionTypes: CourseQuestionType[] = [
  {
    id: 'phy12-qt07',
    topicId: 'phy12-t02',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m2',
    lessonIds: ['phy12-kntt-l7'],
    outcomeIds: ['out-phy12-m2-01'],
    name: 'Dạng 7: Mô hình động học phân tử chất khí',
    slug: 'mo-hinh-dong-hoc-phan-tu-chat-khi',
    description: 'Giải thích chuyển động Brown, đặc điểm khí lí tưởng và nguyên nhân gây ra áp suất chất khí.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề hỏi về các giả thuyết của khí lí tưởng, va chạm phân tử hoặc chuyển động Brown.',
      'Đề yêu cầu giải thích định tính sự thay đổi áp suất khi thay đổi $V$ hoặc $T$.'
    ],
    solvingSteps: [
      'Xác định giả thuyết khí lí tưởng hoặc cơ chế chuyển động nhiệt liên quan đến hiện tượng trong đề.',
      'Kiểm tra sự thay đổi của mật độ phân tử ($\\mu = N/V$) và tốc độ nhiệt khi $V$ hoặc $T$ biến đổi.',
      'Liên hệ tần suất và xung lực va chạm lên thành bình để kết luận chiều biến thiên áp suất.'
    ],
    commonMistakes: [
      'Nhầm phân tử khí lí tưởng hút nhau đáng kể khi không va chạm.',
      'Quên chuyển động Brown là chuyển động của các hạt lơ lửng do va chạm với phân tử khí/lỏng.'
    ],
    subTypes: [
      { id: 'phy12-qt07-st-assumptions', name: 'Giả thuyết khí lí tưởng và chuyển động Brown', example: 'Nhận biết giả thiết cơ bản của khí lí tưởng.', targetQuestionCount: 8 },
      { id: 'phy12-qt07-st-pressure-origin', name: 'Nguồn gốc áp suất và các yếu tố vi mô', example: 'Giải thích áp suất bằng va chạm phân tử.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'diagram'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'phy12-qt08',
    topicId: 'phy12-t02',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m2',
    lessonIds: ['phy12-kntt-l8'],
    outcomeIds: ['out-phy12-m2-02'],
    name: 'Dạng 8: Định luật Boyle (Quá trình đẳng nhiệt)',
    slug: 'dinh-luat-boyle',
    description: 'Vận dụng $p_1V_1 = p_2V_2$ và nhận dạng, so sánh các đường đẳng nhiệt trên đồ thị.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho nhiệt độ không đổi ($T = \\text{const}$) và liên hệ giữa áp suất $p$ với thể tích $V$.',
      'Đề hỏi về nén pit-tông, bơm xe, bọt khí nổi lên hoặc đường hypebol $(p, V)$.'
    ],
    solvingSteps: [
      'Xác nhận bài toán xét cùng một lượng khí kín và nhiệt độ không đổi ($T = \\text{const}$).',
      'Xác định các cặp giá trị $(p_1, V_1)$ và $(p_2, V_2)$ với cùng đơn vị ở hai vế (nhớ cộng $p_0$ nếu dưới nước).',
      'Giải phương trình $p_1V_1 = p_2V_2$ và kiểm tra tính hợp lí (thể tích giảm thì áp suất tăng).'
    ],
    commonMistakes: [
      'Quên cộng áp suất khí quyển $p_0$ khi tính áp suất ở độ sâu $h$ dưới nước.',
      'Nhầm đường đẳng nhiệt càng xa gốc tọa độ có nhiệt độ càng thấp.'
    ],
    subTypes: [
      { id: 'phy12-qt08-st-calc', name: 'Tính toán quá trình đẳng nhiệt $p_1V_1 = p_2V_2$', example: 'Bài toán xilanh, bơm khí và bọt khí.', targetQuestionCount: 8 },
      { id: 'phy12-qt08-st-graph', name: 'Đồ thị đẳng nhiệt và số liệu thí nghiệm', example: 'Phân tích đường hypebol và thí nghiệm $pV$.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation', 'graph'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'phy12-qt09',
    topicId: 'phy12-t02',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m2',
    lessonIds: ['phy12-kntt-l9'],
    outcomeIds: ['out-phy12-m2-03'],
    name: 'Dạng 9: Định luật Charles (Quá trình đẳng áp)',
    slug: 'dinh-luat-charles',
    description: 'Vận dụng $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ với nhiệt độ Kelvin và phân tích đồ thị đẳng áp.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho áp suất không đổi ($p = \\text{const}$) và hỏi sự thay đổi thể tích theo nhiệt độ.',
      'Đề cho đồ thị $(V, T)$ hoặc $(V, t)$ có phần kéo dài cắt trục hoành.'
    ],
    solvingSteps: [
      'Xác nhận cùng một lượng khí và áp suất không đổi ($p = \\text{const}$).',
      'Đổi nhiệt độ từ $^\\circ\\text{C}$ sang kelvin: $T = t + 273$ (không thay trực tiếp độ Celsius).',
      'Áp dụng $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ để tìm thể tích hoặc nhiệt độ (và đổi lại $^\\circ\\text{C}$ nếu đề yêu cầu).'
    ],
    commonMistakes: [
      'Thay thẳng nhiệt độ Celsius $t$ vào tỉ số $V_1/t_1 = V_2/t_2$.',
      'Đọc nhầm độ dốc đồ thị $(V, T)$ lớn hơn ứng với áp suất lớn hơn.'
    ],
    subTypes: [
      { id: 'phy12-qt09-st-calc', name: 'Tính toán quá trình đẳng áp $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$', example: 'Đổi nhiệt độ tuyệt đối rồi tính $V_2$ hoặc $T_2$.', targetQuestionCount: 8 },
      { id: 'phy12-qt09-st-graph', name: 'Đọc đồ thị đẳng áp trong hệ $(V,T)$ và $(V,t)$', example: 'So sánh áp suất hai đường đẳng áp.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation', 'graph'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'phy12-qt10',
    topicId: 'phy12-t02',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m2',
    lessonIds: ['phy12-kntt-l10'],
    outcomeIds: ['out-phy12-m2-04'],
    name: 'Dạng 10: Phương trình trạng thái của khí lí tưởng',
    slug: 'phuong-trinh-trang-thai-khi-li-tuong',
    description: 'Vận dụng $\\frac{pV}{T} = \\text{const}$, quá trình đẳng tích và phương trình Clapeyron $pV = nRT$.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề thay đổi đồng thời cả áp suất, thể tích và nhiệt độ của một khối khí.',
      'Đề cho số mol $n$, khối lượng $m$, khối lượng mol $M$ và hằng số $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$.'
    ],
    solvingSteps: [
      'Kiểm tra lượng khí có bảo toàn hay không để chọn $\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$ hay $pV = nRT$.',
      'Đổi nhiệt độ $T$ sang kelvin; nếu dùng $R = 8{,}31$ thì bắt buộc đổi $p$ về $\\text{Pa}$ và $V$ về $\\text{m}^3$.',
      'Giải phương trình và kiểm tra lại thứ nguyên đơn vị của đại lượng vừa tính.'
    ],
    commonMistakes: [
      'Dùng $R = 8{,}31$ nhưng để thể tích theo lít hoặc áp suất theo atm.',
      'Quên đổi đơn vị khối lượng mol $M$ sang $\\text{kg/mol}$ khi tính khối lượng riêng.'
    ],
    subTypes: [
      { id: 'phy12-qt10-st-state-eq', name: 'Phương trình trạng thái và quá trình đẳng tích', example: 'Lốp xe nóng lên khi chạy, chu trình kín.', targetQuestionCount: 8 },
      { id: 'phy12-qt10-st-clapeyron', name: 'Phương trình Clapeyron $pV = nRT$ và ứng dụng', example: 'Tính số mol, khối lượng khí và lực nâng khinh khí cầu.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation', 'graph'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'phy12-qt11',
    topicId: 'phy12-t02',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m2',
    lessonIds: ['phy12-kntt-l11'],
    outcomeIds: ['out-phy12-m2-05'],
    name: 'Dạng 11: Áp suất khí và động năng phân tử',
    slug: 'ap-suat-khi-va-dong-nang-phan-tu',
    description: 'Vận dụng $p = \\frac{1}{3}\\mu m\\overline{v^2}$, $\\overline{E_{\\text{đ}}} = \\frac{3}{2}kT$ và $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$.',
    difficulty: 'hard',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nhắc đến mật độ phân tử $\\mu$, hằng số Boltzmann $k$, động năng tịnh tiến trung bình $\\overline{E_{\\text{đ}}}$ hoặc tốc độ căn quân phương $v_{\\text{rms}}$.'
    ],
    solvingSteps: [
      'Đổi nhiệt độ sang kelvin và khối lượng mol $M$ từ $\\text{g/mol}$ sang $\\text{kg/mol}$.',
      'Áp dụng $\\overline{E_{\\text{đ}}} = \\frac{3}{2}kT$ ($k = 1{,}38\\times 10^{-23}\\text{ J/K}$) và $p = \\frac{1}{3}\\mu m\\overline{v^2} = \\mu kT$.',
      'Tính tốc độ căn quân phương bằng $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$ hoặc lập tỉ số theo $\\sqrt{T/M}$.'
    ],
    commonMistakes: [
      'Quên đổi $M$ từ $\\text{g/mol}$ sang $\\text{kg/mol}$ dẫn tới kết quả lệch $\\sqrt{1000}$ lần.',
      'Nhầm $v_{\\text{rms}}$ tỉ lệ thuận với $T$ thay vì $\\sqrt{T}$.'
    ],
    subTypes: [
      { id: 'phy12-qt11-st-micro-pressure', name: 'Công thức áp suất động học phân tử', example: 'Liên hệ $p, \\mu, k, T$ và mật độ phân tử.', targetQuestionCount: 8 },
      { id: 'phy12-qt11-st-ke-rms', name: 'Động năng trung bình và tốc độ căn quân phương', example: 'So sánh tốc độ hai khí khác khối lượng mol.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation', 'text'],
      masteryHoldoutCount: 2
    }
  }
];
