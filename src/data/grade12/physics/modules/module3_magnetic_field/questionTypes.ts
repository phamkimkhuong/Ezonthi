import type { CourseQuestionType } from '@/data/schema';

export const g12PhysicsModule3QuestionTypes: CourseQuestionType[] = [
  {
    id: 'phy12-qt12',
    topicId: 'phy12-t03',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m3',
    lessonIds: ['phy12-kntt-l12'],
    outcomeIds: ['out-phy12-m3-01'],
    name: 'Dạng 12: Từ trường và đường sức từ',
    slug: 'tu-truong-va-duong-suc-tu',
    description: 'Nhận biết tương tác từ, tính chất đường sức từ và chiều từ trường của dòng điện.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề hỏi về đường sức từ của nam châm chữ U, nam châm thẳng, dây dẫn thẳng, khung dây tròn hoặc ống dây.'
    ],
    solvingSteps: [
      'Nhận diện nguồn sinh từ trường (nam châm thẳng/chữ U, dây thẳng, vòng dây hay ống dây).',
      'Nhớ ngoài nam châm đường sức đi ra từ cực Bắc (N) và đi vào cực Nam (S); trong lòng ống dây là từ trường đều.',
      'Dùng quy tắc nắm tay phải xác định chiều đường sức từ hoặc vị trí hai cực Bắc – Nam.'
    ],
    commonMistakes: [
      'Cho rằng các đường sức từ có thể cắt nhau.',
      'Nhầm chiều đường sức bên trong lòng ống dây với bên ngoài ống.'
    ],
    subTypes: [
      { id: 'phy12-qt12-st-properties', name: 'Tính chất từ trường và đường sức từ', example: 'Đặc điểm đường sức từ và từ trường đều.', targetQuestionCount: 8 },
      { id: 'phy12-qt12-st-current-field', name: 'Từ trường của dòng điện thẳng, tròn, ống dây', example: 'Quy tắc nắm tay phải xác định cực ống dây.', targetQuestionCount: 8 }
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
    id: 'phy12-qt13',
    topicId: 'phy12-t03',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m3',
    lessonIds: ['phy12-kntt-l13'],
    outcomeIds: ['out-phy12-m3-02'],
    name: 'Dạng 13: Lực từ và cảm ứng từ',
    slug: 'luc-tu-va-cam-ung-tu',
    description: 'Vận dụng quy tắc bàn tay trái và $F = BIL\\sin\\alpha$ tính lực từ, cảm ứng từ $B$.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho dòng điện $I$, chiều dài dây $L$, cảm ứng từ $B$, góc $\\alpha$ và hỏi lực từ $F$ hoặc chiều lực.'
    ],
    solvingSteps: [
      'Đổi $L$ sang mét ($\\text{m}$), $B$ sang tesla ($\\text{T}$), $I$ sang ampe ($\\text{A}$).',
      'Xác định đúng góc $\\alpha$ giữa dây dẫn và vectơ $\\vec{B}$ để tính độ lớn $F = BIL\\sin\\alpha$.',
      'Áp dụng quy tắc bàn tay trái xác định chiều lực từ $\\vec{F}$ (hoặc lập điều kiện cân bằng lực nếu có).'
    ],
    commonMistakes: [
      'Dùng $\\cos\\alpha$ thay vì $\\sin\\alpha$.',
      'Nhầm quy tắc bàn tay trái (lực từ) với nắm tay phải (đường sức từ).'
    ],
    subTypes: [
      { id: 'phy12-qt13-st-force-calc', name: 'Độ lớn lực từ và cảm ứng từ $F = BIL\\sin\\alpha$', example: 'Tính lực từ và xử lí thí nghiệm đo $B$.', targetQuestionCount: 8 },
      { id: 'phy12-qt13-st-direction', name: 'Quy tắc bàn tay trái và cân bằng dây dẫn', example: 'Xác định chiều lực từ và điều kiện dây lơ lửng.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation', 'diagram'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'phy12-qt14',
    topicId: 'phy12-t03',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m3',
    lessonIds: ['phy12-kntt-l14'],
    outcomeIds: ['out-phy12-m3-03'],
    name: 'Dạng 14: Từ thông và hiện tượng cảm ứng điện từ',
    slug: 'tu-thong-cam-ung-dien-tu',
    description: 'Tính từ thông $\\Phi = NBS\\cos\\alpha$, vận dụng định luật Lenz và Faraday.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho diện tích $S$, số vòng $N$, từ trường $B$ biến thiên theo thời gian $\\Delta t$ và hỏi $\\Phi$, $e_{\\text{c}}$, $I_{\\text{c}}$.'
    ],
    solvingSteps: [
      'Đổi diện tích $S$ sang $\\text{m}^2$ và xác định góc $\\alpha$ giữa pháp tuyến $\\vec{n}$ với vectơ $\\vec{B}$.',
      'Tính biến thiên từ thông $\\Delta\\Phi = \\Phi_2 - \\Phi_1$ và dùng định luật Lenz xác định chiều dòng cảm ứng.',
      'Áp dụng định luật Faraday $|e_{\\text{c}}| = N\\left|\\frac{\\Delta\\Phi}{\\Delta t}\\right|$ và $I_{\\text{c}} = |e_{\\text{c}}|/R$.'
    ],
    commonMistakes: [
      'Nhầm góc giữa mặt phẳng khung dây và $\\vec{B}$ làm góc $\\alpha$.',
      'Quên đổi $\\text{cm}^2$ sang $\\text{m}^2$ ($1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$) hoặc quên nhân $N$.'
    ],
    subTypes: [
      { id: 'phy12-qt14-st-flux', name: 'Từ thông $\\Phi = NBS\\cos\\alpha$ và định luật Lenz', example: 'Xác định chiều dòng điện cảm ứng khi đưa nam châm lại gần.', targetQuestionCount: 8 },
      { id: 'phy12-qt14-st-faraday', name: 'Định luật Faraday $e_{\\text{c}} = -N\\frac{\\Delta\\Phi}{\\Delta t}$', example: 'Tính suất điện động cảm ứng khi $B$ thay đổi đều.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation', 'diagram'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'phy12-qt15',
    topicId: 'phy12-t03',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m3',
    lessonIds: ['phy12-kntt-l15'],
    outcomeIds: ['out-phy12-m3-04'],
    name: 'Dạng 15: Máy phát điện xoay chiều',
    slug: 'may-phat-dien-xoay-chieu',
    description: 'Hiểu cấu tạo máy phát điện xoay chiều và tính $E_0, E, U, I, f, P$ của dòng xoay chiều.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho khung dây quay đều trong từ trường, biểu thức $u = U_0\\cos(\\omega t + \\varphi)$ hoặc số cặp cực $p$ và tốc độ quay $n$.'
    ],
    solvingSteps: [
      'Tính tần số $f = np$ (nếu $n$ theo vòng/s) hoặc $f = np/60$ (nếu $n$ theo vòng/phút) và $\\omega = 2\\pi f$.',
      'Xác định biên độ suất điện động $E_0 = NBS\\omega$ hoặc đọc từ phương trình $u, i$.',
      'Chuyển đổi đúng giữa cực đại và hiệu dụng ($U = U_0/\\sqrt{2}$, $I = I_0/\\sqrt{2}$) trước khi tính công suất.'
    ],
    commonMistakes: [
      'Quên chia $60$ khi tốc độ quay tính theo vòng/phút.',
      'Nhầm giá trị hiệu dụng với giá trị cực đại.'
    ],
    subTypes: [
      { id: 'phy12-qt15-st-generator', name: 'Nguyên lí máy phát điện và tần số $f = np$', example: 'Tính suất điện động cực đại $E_0 = NBS\\omega$.', targetQuestionCount: 8 },
      { id: 'phy12-qt15-st-ac-values', name: 'Giá trị cực đại, hiệu dụng và biểu thức xoay chiều', example: 'Đọc vôn kế, ampe kế và công suất tỏa nhiệt $I^2R$.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation', 'text'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'phy12-qt16',
    topicId: 'phy12-t03',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m3',
    lessonIds: ['phy12-kntt-l16'],
    outcomeIds: ['out-phy12-m3-05'],
    name: 'Dạng 16: Ứng dụng hiện tượng cảm ứng điện từ',
    slug: 'ung-dung-cam-ung-dien-tu',
    description: 'Tính tỉ số máy biến áp và giải thích nguyên lí bếp từ, sạc không dây, ghi ta điện, dòng Foucault.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nhắc đến cuộn sơ cấp/thứ cấp $N_1, N_2$, truyền tải điện năng đi xa, bếp từ, sạc cảm ứng hoặc phanh từ.'
    ],
    solvingSteps: [
      'Phân biệt bài toán máy biến áp/truyền tải điện với bài toán nhận diện ứng dụng dòng điện Foucault.',
      'Dùng $\\frac{U_1}{U_2} = \\frac{N_1}{N_2} = \\frac{I_2}{I_1}$ cho máy biến áp lí tưởng (chỉ dùng điện áp xoay chiều).',
      'Với hao phí đường dây: áp dụng $\\Delta P = R\\frac{P^2}{U^2}$ (tăng $U$ lên $n$ lần thì $\\Delta P$ giảm $n^2$ lần).'
    ],
    commonMistakes: [
      'Nghĩ máy biến áp hoạt động được với nguồn pin một chiều không đổi.',
      'Cho rằng tăng điện áp $n$ lần chỉ giảm hao phí $n$ lần thay vì $n^2$ lần.'
    ],
    subTypes: [
      { id: 'phy12-qt16-st-transformer', name: 'Máy biến áp và truyền tải điện năng', example: 'Tính điện áp thứ cấp và công suất hao phí.', targetQuestionCount: 8 },
      { id: 'phy12-qt16-st-modern-apps', name: 'Bếp từ, sạc không dây, ghi ta điện và dòng Foucault', example: 'Nhận diện thiết bị ứng dụng dòng điện xoáy/cảm ứng.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation', 'text'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'phy12-qt17',
    topicId: 'phy12-t03',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m3',
    lessonIds: ['phy12-kntt-l17'],
    outcomeIds: ['out-phy12-m3-06'],
    name: 'Dạng 17: Điện từ trường và mô hình sóng điện từ',
    slug: 'dien-tu-truong-song-dien-tu',
    description: 'Nhận biết đặc điểm sóng điện từ, thang sóng điện từ và tính bước sóng $\\lambda = c/f$.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề hỏi hướng của $(\\vec{E}, \\vec{B}, \\vec{v})$, tính chất sóng ngang, tần số/bước sóng hoặc miền phổ điện từ.'
    ],
    solvingSteps: [
      'Đổi đơn vị tần số/bước sóng về chuẩn SI ($\\text{Hz}$, $\\text{m}$).',
      'Dùng $\\lambda = \\frac{c}{f} = cT$ với $c = 3 \\times 10^8\\text{ m/s}$ trong chân không/không khí.',
      'Đối chiếu thang bước sóng giảm dần: vô tuyến > hồng ngoại > nhìn thấy > tử ngoại > tia X > tia gamma.'
    ],
    commonMistakes: [
      'Quên đổi $\\text{MHz} = 10^6\\text{ Hz}$, $\\text{GHz} = 10^9\\text{ Hz}$, $\\text{nm} = 10^{-9}\\text{ m}$.',
      'Nhầm $\\vec{E}$ và $\\vec{B}$ lệch pha $\\pi/2$ thay vì cùng pha.'
    ],
    subTypes: [
      { id: 'phy12-qt17-st-em-properties', name: 'Điện từ trường và tính chất sóng điện từ', example: 'Quan hệ $\\vec{E}, \\vec{B}, \\vec{v}$ và môi trường truyền.', targetQuestionCount: 8 },
      { id: 'phy12-qt17-st-wavelength', name: 'Thang sóng điện từ và công thức $\\lambda = c/f$', example: 'Tính bước sóng sóng vô tuyến và phân loại tia.', targetQuestionCount: 8 }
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
