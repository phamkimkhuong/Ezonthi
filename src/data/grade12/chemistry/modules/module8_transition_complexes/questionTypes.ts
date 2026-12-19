import type { CourseQuestionType } from '@/data/schema';

export const g12ChemistryModule8QuestionTypes: CourseQuestionType[] = [
  {
    id: 'chem12-qt20',
    topicId: 'chem12-t08',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m8',
    lessonIds: ['chem12-kntt-l20'],
    outcomeIds: ['out-chem12-m8-01'],
    name: 'Dạng 20: Kim loại chuyển tiếp dãy thứ nhất',
    slug: 'kim-loai-chuyen-tiep-day-thu-nhat',
    description: 'Nắm cấu hình electron (đặc biệt Cr, Cu), tính chất chung, màu sắc ion đặc trưng và chuẩn độ dung dịch $\\text{Fe}^{2+}$ bằng $\\text{KMnO}_4$.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu dãy Sc–Cu, cấu hình bán bão hòa/bão hòa $3d^5 4s^1$, $3d^{10} 4s^1$, màu ion $\\text{Cu}^{2+}, \\text{Fe}^{2+}, \\text{Fe}^{3+}, \\text{MnO}_4^-$, chuẩn độ $\\text{KMnO}_4$.'
    ],
    solvingSteps: [
      'Ghi nhớ ngoại lệ cấu hình Cr ($[\\text{Ar}]3d^5 4s^1$) và Cu ($[\\text{Ar}]3d^{10} 4s^1$); khi tạo cation luôn bớt electron ở $4s$ trước.',
      'Tra/nhớ màu ion: $\\text{Cu}^{2+}$ xanh lam, $\\text{Fe}^{2+}$ xanh lục nhạt, $\\text{Fe}^{3+}$ vàng nâu, $\\text{MnO}_4^-$ tím, $\\text{Cr}_2\\text{O}_7^{2-}$ da cam.',
      'Chuẩn độ $\\text{Fe}^{2+}$ bằng $\\text{KMnO}_4$ trong môi trường $\\text{H}_2\\text{SO}_4$: $n_{\\text{Fe}^{2+}} = 5\\,n_{\\text{KMnO}_4}$.'
    ],
    commonMistakes: [
      'Viết sai cấu hình Cr thành $3d^4 4s^2$ và Cu thành $3d^9 4s^2$.',
      'Quên hệ số tỉ lệ $5:1$ giữa $\\text{Fe}^{2+}$ và $\\text{MnO}_4^-$.'
    ],
    subTypes: [
      { id: 'chem12-qt20-st-config-color', name: 'Cấu hình electron, đặc điểm và màu sắc ion chuyển tiếp', example: 'Ngoại lệ Cr, Cu và nhận biết màu $\\text{Cu}^{2+}, \\text{Fe}^{2+}, \\text{Fe}^{3+}, \\text{Cr}_2\\text{O}_7^{2-}$.', targetQuestionCount: 8 },
      { id: 'chem12-qt20-st-titration', name: 'Chuẩn độ dung dịch $\\text{Fe}^{2+}$ bằng $\\text{KMnO}_4$', example: 'Dấu hiệu kết thúc màu hồng nhạt và tính $C_M$ từ $n_{\\text{Fe}^{2+}} = 5n_{\\text{KMnO}_4}$.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['table', 'equation'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'chem12-qt21',
    topicId: 'chem12-t08',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m8',
    lessonIds: ['chem12-kntt-l21'],
    outcomeIds: ['out-chem12-m8-02'],
    name: 'Dạng 21: Sơ lược về phức chất',
    slug: 'so-luoc-ve-phuc-chat',
    description: 'Xác định nguyên tử trung tâm, phối tử, cầu nội/cầu ngoại, số phối trí, điện tích và dạng hình học (tuyến tính, tứ diện, vuông phẳng, bát diện).',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho công thức trong ngoặc vuông như $[\\text{Cu(NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+}$, $[\\text{Fe(CN)}_6]^{3-}$, $[\\text{Ag(NH}_3)_2]^+$ hoặc $\\text{K}_3[\\text{Fe(CN)}_6]$.'
    ],
    solvingSteps: [
      'Tách cầu nội (trong dấu ngoặc vuông `[...]`) và cầu ngoại (ngoài ngoặc vuông).',
      'Trong cầu nội: nguyên tử/ion trung tâm là kim loại (acid Lewis, nhận cặp e); các phối tử là phân tử/anion có cặp e tự do (base Lewis, cho cặp e) liên kết bằng liên kết cho – nhận.',
      'Đếm số phối trí = tổng số liên kết cho – nhận quanh nguyên tử trung tâm; suy ra dạng hình học (2: tuyến tính; 4: tứ diện/vuông phẳng; 6: bát diện).'
    ],
    commonMistakes: [
      'Đếm lẫn cả ion cầu ngoại vào số phối trí.',
      'Quên điện tích của phối tử anion ($\\text{CN}^-, \\text{Cl}^-, \\text{OH}^-$) khi tính số oxi hoá trung tâm.'
    ],
    subTypes: [
      { id: 'chem12-qt21-st-components-coord', name: 'Nguyên tử trung tâm, phối tử và số phối trí', example: 'Phân tích cầu nội/ngoại và số oxi hoá trong $\\text{K}_3[\\text{Fe(CN)}_6]$, $[\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2$.', targetQuestionCount: 8 },
      { id: 'chem12-qt21-st-geometry-bonding', name: 'Liên kết cho – nhận và dạng hình học phức chất', example: 'Tuyến tính (2), tứ diện/vuông phẳng (4), bát diện (6).', targetQuestionCount: 8 }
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
    id: 'chem12-qt22',
    topicId: 'chem12-t08',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m8',
    lessonIds: ['chem12-kntt-l22'],
    outcomeIds: ['out-chem12-m8-03'],
    name: 'Dạng 22: Tính chất và ứng dụng phức chất',
    slug: 'tinh-chat-va-ung-dung-phuc-chat',
    description: 'Giải thích phản ứng thế phối tử đổi màu, hoà tan kết tủa tạo phức và vai trò phức chất trong sinh học, y học, phân tích hoá học.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu $\\text{CuSO}_4 + \\text{NH}_3$ dư, $\\text{CuSO}_4 + \\text{HCl}$ đặc, hoà tan AgCl trong $\\text{NH}_3$, $\\text{Fe}^{3+} + \\text{SCN}^-$, hemoglobin, chlorophyll, vitamin $\\text{B}_{12}$, cisplatin.'
    ],
    solvingSteps: [
      'Nhận diện phản ứng tạo/thế phối tử dựa vào thay đổi màu sắc dung dịch hoặc sự hoà tan kết tủa.',
      'Ghi nhớ chính xác màu sắc các phức quen thuộc: $[\\text{Cu(NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+}$ xanh lam thẫm; $[\\text{CuCl}_4]^{2-}$ vàng/xanh lục vàng; $[\\text{Fe(SCN)(H}_2\\text{O})_5]^{2+}$ đỏ máu.',
      'Nối đúng phức sinh học với ion trung tâm: hemoglobin ($\\text{Fe}^{2+}$), diệp lục ($\\text{Mg}^{2+}$), vitamin $\\text{B}_{12}$ (Co), cisplatin (Pt).'
    ],
    commonMistakes: [
      'Nhầm ion trung tâm của chất diệp lục là Fe thay vì Mg.',
      'Cho rằng AgCl không tan trong dung dịch $\\text{NH}_3$ dư.'
    ],
    subTypes: [
      { id: 'chem12-qt22-st-ligand-sub', name: 'Phản ứng thế phối tử và dấu hiệu tạo phức chất', example: 'Đổi màu khi cho $\\text{NH}_3$ hoặc HCl đặc vào $\\text{CuSO}_4$; hoà tan AgCl; $\\text{Fe}^{3+}/\\text{SCN}^-$.', targetQuestionCount: 8 },
      { id: 'chem12-qt22-st-bio-med-apps', name: 'Ứng dụng phức chất trong sinh học, y học và đời sống', example: 'Hemoglobin, chlorophyll, vitamin $\\text{B}_{12}$, cisplatin, thuốc thử Tollens/Schweizer.', targetQuestionCount: 8 }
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
