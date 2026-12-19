import type { CourseQuestionType } from '@/data/schema';

export const g12PhysicsModule4QuestionTypes: CourseQuestionType[] = [
  {
    id: 'phy12-qt18',
    topicId: 'phy12-t04',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m4',
    lessonIds: ['phy12-kntt-l18'],
    outcomeIds: ['out-phy12-m4-01'],
    name: 'Dạng 18: Cấu trúc hạt nhân',
    slug: 'cau-truc-hat-nhan',
    description: 'Đọc kí hiệu ${}_Z^A X$, phân biệt proton, neutron, đồng vị, đơn vị amu và bán kính hạt nhân.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: ['Đề cho kí hiệu ${}_Z^A X$, hỏi số proton/neutron, đồng vị hoặc bán kính hạt nhân $R$.'],
    solvingSteps: [
      'Đọc đúng $Z$ (số proton), $A$ (tổng số nucleon) từ kí hiệu ${}_Z^A X$ và tính $N = A - Z$ (số neutron).',
      'Kiểm tra điều kiện đồng vị (cùng $Z$, khác $A$) nếu đề yêu cầu phân loại các hạt nhân.',
      'Đổi năng lượng nghỉ theo $1\\text{ amu} \\approx 931{,}5\\text{ MeV}/c^2$ và tính bán kính $R \\approx 1{,}2\\times 10^{-15}A^{1/3}\\text{ m}$.'
    ],
    commonMistakes: ['Nhầm $A$ là số neutron.', 'Nhầm hai hạt cùng số khối $A$ là đồng vị (đồng vị phải cùng $Z$, khác $A$).'],
    subTypes: [
      { id: 'phy12-qt18-st-composition', name: 'Kí hiệu hạt nhân, đồng vị và số hạt', example: 'Tìm số proton, neutron và nhận diện đồng vị.', targetQuestionCount: 8 },
      { id: 'phy12-qt18-st-size-amu', name: 'Đơn vị amu, kích thước và năng lượng nghỉ', example: 'Tính bán kính hạt nhân và đổi khối lượng sang MeV.', targetQuestionCount: 8 }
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
    id: 'phy12-qt19',
    topicId: 'phy12-t04',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m4',
    lessonIds: ['phy12-kntt-l19'],
    outcomeIds: ['out-phy12-m4-02'],
    name: 'Dạng 19: Phản ứng hạt nhân và năng lượng liên kết',
    slug: 'phan-ung-hat-nhan-nang-luong-lien-ket',
    description: 'Tính độ hụt khối, năng lượng liên kết riêng, cân bằng phương trình và năng lượng tỏa/thu.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: ['Đề cho khối lượng hạt nhân/nucleon theo amu, hỏi độ hụt khối, $E_{\\text{lk}}$, độ bền vững hoặc $\\Delta E$ phản ứng.'],
    solvingSteps: [
      'Bảo toàn điện tích $Z$ và số khối $A$ để xác định kí hiệu hạt chưa biết trong phản ứng.',
      'Tính độ hụt khối $\\Delta m$, năng lượng liên kết $E_{\\text{lk}} = \\Delta m c^2$ và liên kết riêng $\\varepsilon = E_{\\text{lk}}/A$.',
      'Tính $\\Delta E = (m_{\\text{tr}} - m_{\\text{s}})c^2$ (dương: tỏa năng lượng; âm: thu năng lượng).'
    ],
    commonMistakes: ['So sánh độ bền bằng $E_{\\text{lk}}$ tổng thay vì $E_{\\text{lk}}/A$.', 'Trừ ngược $m_{\\text{s}} - m_{\\text{tr}}$ rồi kết luận sai tỏa/thu.'],
    subTypes: [
      { id: 'phy12-qt19-st-binding', name: 'Độ hụt khối và năng lượng liên kết riêng', example: 'Tính $E_{\\text{lk}}/A$ và so sánh độ bền hạt nhân.', targetQuestionCount: 8 },
      { id: 'phy12-qt19-st-reaction', name: 'Cân bằng và năng lượng phản ứng hạt nhân', example: 'Tìm hạt $X$ và xác định phản ứng tỏa hay thu năng lượng.', targetQuestionCount: 8 }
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
    id: 'phy12-qt20',
    topicId: 'phy12-t04',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m4',
    lessonIds: ['phy12-kntt-l20'],
    outcomeIds: ['out-phy12-m4-03'],
    name: 'Dạng 20: Hiện tượng phóng xạ',
    slug: 'hien-tuong-phong-xa',
    description: 'Phân biệt các tia phóng xạ, vận dụng định luật phóng xạ, độ phóng xạ $H$ và định tuổi cổ vật.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: ['Đề nhắc tới chu kì bán rã $T$, độ phóng xạ Bq/Ci, tia $\\alpha, \\beta, \\gamma$ hoặc mẫu gỗ cổ chứa $^{14}\\text{C}$.'],
    solvingSteps: [
      'Xác định loại tia phóng xạ ($\\alpha, \\beta^-, \\beta^+, \\gamma$) dựa vào điện tích, độ lệch và khả năng đâm xuyên.',
      'Phân biệt số hạt còn lại $N = N_0 2^{-t/T}$ với số hạt đã phân rã $\\Delta N = N_0(1 - 2^{-t/T})$.',
      'Dùng $H = \\lambda N = \\frac{\\ln 2}{T}N$ (đổi $T$ sang giây để ra Bq) hoặc lập tỉ số $H/H_0 = 2^{-t/T}$ để định tuổi.'
    ],
    commonMistakes: ['Quên đổi chu kì bán rã $T$ sang giây khi tính Bq.', 'Nhầm phần còn lại với phần đã phân rã.'],
    subTypes: [
      { id: 'phy12-qt20-st-rays', name: 'Bản chất các tia phóng xạ $\\alpha, \\beta, \\gamma$', example: 'Khả năng đâm xuyên và độ lệch trong điện/từ trường.', targetQuestionCount: 8 },
      { id: 'phy12-qt20-st-decay-law', name: 'Định luật phóng xạ và định tuổi cổ vật', example: 'Tính khối lượng còn lại, độ phóng xạ và tuổi gỗ cổ.', targetQuestionCount: 8 }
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
    id: 'phy12-qt21',
    topicId: 'phy12-t04',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m4',
    lessonIds: ['phy12-kntt-l21'],
    outcomeIds: ['out-phy12-m4-04'],
    name: 'Dạng 21: Công nghiệp hạt nhân',
    slug: 'cong-nghiep-hat-nhan',
    description: 'Phân biệt phân hạch – nhiệt hạch, cấu tạo nhà máy điện hạt nhân, ứng dụng y học và an toàn bức xạ.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: ['Đề hỏi về $^{235}\\text{U}$, năng lượng Mặt Trời, thanh điều khiển, xạ trị, chụp PET hoặc quy tắc an toàn bức xạ.'],
    solvingSteps: [
      'Phân biệt rõ phân hạch (vỡ hạt nhân nặng) và nhiệt hạch (tổng hợp hạt nhân nhẹ ở nhiệt độ rất cao).',
      'Đổi năng lượng tỏa ra từ $\\text{MeV}$ sang $\\text{J}$ theo $1\\text{ MeV} = 1{,}6\\times 10^{-13}\\text{ J}$.',
      'Áp dụng $P = \\eta\\cdot N_{\\text{phân hạch}}\\cdot\\Delta E / t$ khi tính công suất hoặc hiệu suất nhà máy điện hạt nhân.'
    ],
    commonMistakes: ['Nhầm năng lượng Mặt Trời do phân hạch thay vì nhiệt hạch.', 'Quên đổi MeV sang jun ($1\\text{ MeV} = 1{,}6\\times 10^{-13}\\text{ J}$).'],
    subTypes: [
      { id: 'phy12-qt21-st-fission-fusion', name: 'Phản ứng phân hạch, nhiệt hạch và lò phản ứng', example: 'Cơ chế dây chuyền $k=1$ và năng lượng lò điện.', targetQuestionCount: 8 },
      { id: 'phy12-qt21-st-safety', name: 'Ứng dụng y học, công nghiệp và an toàn bức xạ', example: 'Ba nguyên tắc an toàn bức xạ ion hóa.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'equation'],
      masteryHoldoutCount: 2
    }
  }
];
