import type { CourseQuestionType } from '@/data/schema';

export const g12PhysicsModule1QuestionTypes: CourseQuestionType[] = [
  {
    id: 'phy12-qt01',
    topicId: 'phy12-t01',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m1',
    lessonIds: ['phy12-kntt-l1'],
    outcomeIds: ['out-phy12-m1-01'],
    name: 'Dạng 1: Cấu trúc của chất và sự chuyển thể',
    slug: 'cau-truc-chat-su-chuyen-the',
    description: 'Nhận biết cấu trúc phân tử của chất rắn, lỏng, khí và giải thích các quá trình chuyển thể.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề hỏi về khoảng cách, lực tương tác, dao động nhiệt của phân tử ở các thể rắn, lỏng, khí.',
      'Đề mô tả hiện tượng nóng chảy, đông đặc, bay hơi, sôi, ngưng tụ hoặc thăng hoa.'
    ],
    solvingSteps: [
      'Xác định thể ban đầu và thể lúc sau của chất để gọi đúng tên quá trình chuyển thể.',
      'So sánh khoảng cách phân tử và lực tương tác giữa hai thể để suy ra sự biến đổi chuyển động nhiệt.',
      'Kết luận quá trình thu nhiệt (nóng chảy, bay hơi, sôi, thăng hoa) hay tỏa nhiệt (đông đặc, ngưng tụ).'
    ],
    commonMistakes: [
      'Nhầm sự bay hơi với sự sôi.',
      'Cho rằng chất rắn vô định hình có nhiệt độ nóng chảy xác định như chất rắn kết tinh.'
    ],
    subTypes: [
      { id: 'phy12-qt01-st-structure', name: 'Mô hình động học phân tử và 3 thể của chất', example: 'So sánh khoảng cách và lực liên kết giữa chất rắn, lỏng, khí.', targetQuestionCount: 8 },
      { id: 'phy12-qt01-st-phase-change', name: 'Các quá trình chuyển thể thực tiễn', example: 'Phân biệt bay hơi với sôi và chất rắn kết tinh với vô định hình.', targetQuestionCount: 8 }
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
    id: 'phy12-qt02',
    topicId: 'phy12-t01',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m1',
    lessonIds: ['phy12-kntt-l2'],
    outcomeIds: ['out-phy12-m1-02'],
    name: 'Dạng 2: Nội năng và định luật I nhiệt động lực học',
    slug: 'noi-nang-dinh-luat-i-nhiet-dong-luc-hoc',
    description: 'Phân biệt thực hiện công với truyền nhiệt và vận dụng $\\Delta U = A + Q$ kèm quy ước dấu chuẩn.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho công $A$, nhiệt lượng $Q$ và hỏi độ biến thiên nội năng $\\Delta U$ (hoặc ngược lại).',
      'Đề mô tả khí dãn nở đẩy pit-tông, nén khí, cọ xát hoặc nung nóng.'
    ],
    solvingSteps: [
      'Xác định rõ hệ nhận hay thực hiện công ($A>0$ nhận công, $A<0$ thực hiện công).',
      'Xác định hệ nhận hay tỏa nhiệt ($Q>0$ nhận nhiệt, $Q<0$ tỏa nhiệt).',
      'Thay đúng dấu vào biểu thức $\\Delta U = A + Q$ và kiểm tra ý nghĩa vật lí của dấu $\\Delta U$.'
    ],
    commonMistakes: [
      'Quên đổi dấu âm khi khí thực hiện công hoặc khi hệ tỏa nhiệt.',
      'Nhầm nội năng chỉ gồm động năng mà bỏ qua thế năng tương tác phân tử.'
    ],
    subTypes: [
      { id: 'phy12-qt02-st-internal-energy', name: 'Nội năng và các cách làm biến đổi nội năng', example: 'Phân biệt thực hiện công và truyền nhiệt.', targetQuestionCount: 8 },
      { id: 'phy12-qt02-st-first-law', name: 'Tính toán với định luật I nhiệt động lực học', example: 'Dùng $\\Delta U = A + Q$ tính công, nhiệt lượng hoặc $\\Delta U$.', targetQuestionCount: 8 }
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
    id: 'phy12-qt03',
    topicId: 'phy12-t01',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m1',
    lessonIds: ['phy12-kntt-l3'],
    outcomeIds: ['out-phy12-m1-03'],
    name: 'Dạng 3: Nhiệt độ, thang nhiệt độ và nhiệt kế',
    slug: 'nhiet-do-thang-nhiet-do-nhiet-ke',
    description: 'Giải thích cân bằng nhiệt, độ không tuyệt đối và chuyển đổi giữa Celsius, Kelvin, Fahrenheit.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề yêu cầu đổi nhiệt độ giữa $^\\circ\\text{C}$, $\\text{K}$, $^\\circ\\text{F}$ hoặc xác định độ chênh lệch nhiệt độ $\\Delta T$.',
      'Đề hỏi về thang nhiệt kế tự tạo hoặc điều kiện cân bằng nhiệt.'
    ],
    solvingSteps: [
      'Phân biệt đề bài yêu cầu đổi giá trị nhiệt độ hay độ biến thiên nhiệt độ ($\\Delta T$).',
      'Áp dụng $T(\\text{K}) = t(^\\circ\\text{C}) + 273$ (hoặc $273{,}15$) và $t_F = 1{,}8t + 32$ cho giá trị nhiệt độ.',
      'Với độ biến thiên nhiệt độ, dùng $\\Delta T\\text{ (K)} = \\Delta t\\text{ }(^\\circ\\text{C})$ và $\\Delta t_F = 1{,}8\\Delta t$.'
    ],
    commonMistakes: [
      'Cộng thêm $273$ khi tính hiệu hai nhiệt độ $\\Delta T$.',
      'Nhầm $0\\text{ K}$ tương ứng $0^\\circ\\text{C}$ thay vì $-273{,}15^\\circ\\text{C}$.'
    ],
    subTypes: [
      { id: 'phy12-qt03-st-concept', name: 'Cân bằng nhiệt và nguyên lí nhiệt kế', example: 'Điều kiện truyền nhiệt và nhiệt kế tự chế.', targetQuestionCount: 8 },
      { id: 'phy12-qt03-st-conversion', name: 'Chuyển đổi giữa thang Celsius, Kelvin và Fahrenheit', example: 'Chuyển đổi nhanh giá trị và độ tăng nhiệt độ.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation', 'table'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'phy12-qt04',
    topicId: 'phy12-t01',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m1',
    lessonIds: ['phy12-kntt-l4'],
    outcomeIds: ['out-phy12-m1-04'],
    name: 'Dạng 4: Nhiệt dung riêng',
    slug: 'nhiet-dung-rieng',
    description: 'Vận dụng $Q = mc\\Delta T$, phương trình cân bằng nhiệt, hiệu suất đun nóng và thí nghiệm đo $c$.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho khối lượng, nhiệt dung riêng $c$, độ tăng/giảm nhiệt độ hoặc thả kim loại nóng vào nước.',
      'Đề cho bảng số liệu oát kế – nhiệt độ – thời gian để tính $c$.'
    ],
    solvingSteps: [
      'Đổi thống nhất đơn vị khối lượng (kg), nhiệt lượng (J) và thời gian (s).',
      'Xác định vật nào thu nhiệt, vật nào tỏa nhiệt và viết $Q = mc\\Delta T$ với độ lớn $\\Delta T > 0$.',
      'Giải phương trình cân bằng $Q_{\\text{thu}} = Q_{\\text{tỏa}}$ hoặc kết hợp hiệu suất $H = \\frac{Q_{\\text{ích}}}{Q_{\\text{tp}}}$.'
    ],
    commonMistakes: [
      'Quên đổi gam sang kg hoặc kJ sang J.',
      'Lấy sai hiệu nhiệt độ $(t_{\\text{cb}} - t_{\\text{cao}})$ âm thay vì độ lớn dương.'
    ],
    subTypes: [
      { id: 'phy12-qt04-st-heat-formula', name: 'Tính nhiệt lượng $Q = mc\\Delta T$ và thực hành đo $c$', example: 'Tính nhiệt lượng và xử lí số liệu công suất điện.', targetQuestionCount: 8 },
      { id: 'phy12-qt04-st-balance', name: 'Phương trình cân bằng nhiệt và hiệu suất đun', example: 'Tìm nhiệt độ cân bằng và hiệu suất ấm điện.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation', 'table'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'phy12-qt05',
    topicId: 'phy12-t01',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m1',
    lessonIds: ['phy12-kntt-l5'],
    outcomeIds: ['out-phy12-m1-05'],
    name: 'Dạng 5: Nhiệt nóng chảy riêng',
    slug: 'nhiet-nong-chay-rieng',
    description: 'Vận dụng $Q = \\lambda m$, đọc đồ thị nóng chảy – đông đặc và giải bài toán thả nước đá vào nước.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nhắc đến chất rắn đang nóng chảy/đông đặc, nước đá $0^\\circ\\text{C}$ hoặc đoạn nằm ngang trên đồ thị $T(t)$.',
      'Đề yêu cầu tính khối lượng đá tan, nhiệt độ cuối hoặc nhiệt nóng chảy riêng $\\lambda$.'
    ],
    solvingSteps: [
      'Tách riêng giai đoạn tăng nhiệt độ ($Q = mc\\Delta T$) và giai đoạn chuyển thể ở nhiệt độ không đổi ($Q = \\lambda m$).',
      'Với bài toán cân bằng có nước đá: tính nhiệt tỏa tối đa của nước nóng khi hạ về $0^\\circ\\text{C}$ và so sánh với nhiệt cần để đá tan hết.',
      'Kết luận nhiệt độ cuối cùng ($0^\\circ\\text{C}$ nếu đá chưa tan hết; giải cân bằng nhiệt nếu đá tan hoàn toàn).'
    ],
    commonMistakes: [
      'Cho rằng nhiệt độ cuối luôn lớn hơn $0^\\circ\\text{C}$ dù đá chưa tan hết.',
      'Quên giai đoạn tăng nhiệt của nước vừa tan từ $0^\\circ\\text{C}$ lên $t_{\\text{cb}}$.'
    ],
    subTypes: [
      { id: 'phy12-qt05-st-formula', name: 'Tính nhiệt nóng chảy riêng và năng lượng chuyển pha', example: 'Nung nóng đá từ âm độ rồi làm tan hoàn toàn.', targetQuestionCount: 8 },
      { id: 'phy12-qt05-st-graph', name: 'Đồ thị nhiệt độ – thời gian và cân bằng nhiệt có đá tan', example: 'Đọc đoạn nằm ngang trên đồ thị để suy ra $\\lambda$.', targetQuestionCount: 8 }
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
    id: 'phy12-qt06',
    topicId: 'phy12-t01',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m1',
    lessonIds: ['phy12-kntt-l6'],
    outcomeIds: ['out-phy12-m1-06'],
    name: 'Dạng 6: Nhiệt hóa hơi riêng',
    slug: 'nhiet-hoa-hoi-rieng',
    description: 'Vận dụng $Q = Lm$, bài toán hơi nước ngưng tụ và xử lí số liệu đo nhiệt hóa hơi riêng bằng cân điện tử.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nhắc đến chất lỏng sôi, hóa hơi ở $100^\\circ\\text{C}$, hơi nước ngưng tụ hoặc khối lượng trên cân giảm theo thời gian.',
      'Đề yêu cầu tính nhiệt hóa hơi riêng $L$ hoặc lượng nước hóa hơi.'
    ],
    solvingSteps: [
      'Xác định độ giảm khối lượng $\\Delta m$ do bay hơi trong khoảng thời gian $\\Delta t$ kể từ khi nước sôi ổn định.',
      'Kiểm tra xem có giai đoạn đun nóng lên nhiệt độ sôi ($mc\\Delta T$) hoặc hiệu suất $H$ hay không.',
      'Áp dụng $P\\cdot\\Delta t\\cdot H = L\\cdot\\Delta m$ (hoặc cộng thêm $mc\\Delta T$) để suy ra đại lượng cần tìm.'
    ],
    commonMistakes: [
      'Tính cả thời gian đun nóng từ nhiệt độ phòng vào giai đoạn hóa hơi $L\\Delta m$.',
      'Bỏ sót nhiệt lượng hơi nước tỏa ra khi ngưng tụ trước khi nguội xuống $t_{\\text{cb}}$.'
    ],
    subTypes: [
      { id: 'phy12-qt06-st-formula', name: 'Tính nhiệt hóa hơi riêng và công suất đun sôi', example: 'Tính tổng nhiệt lượng để nước từ $25^\\circ\\text{C}$ hóa hơi.', targetQuestionCount: 8 },
      { id: 'phy12-qt06-st-experiment', name: 'Thí nghiệm đo $L$ và ngưng tụ hơi nước', example: 'Xử lí số liệu cân điện tử khi đun nước sôi.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation', 'table'],
      masteryHoldoutCount: 2
    }
  }
];
