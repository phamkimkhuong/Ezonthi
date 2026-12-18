import type { CourseQuestionType } from '@/data/schema';

export const g12MathModule3QuestionTypes: CourseQuestionType[] = [
  {
    id: 'math12-qt09',
    topicId: 'math12-t03',
    courseId: 'grade12:math',
    moduleId: 'math12-m3',
    lessonIds: ['math12-kntt-l9'],
    outcomeIds: ['out-math12-m3-01'],
    name: 'Dạng 9: Khoảng biến thiên và khoảng tứ phân vị',
    slug: 'khoang-bien-thien-va-khoang-tu-phan-vi',
    description: 'Tính khoảng biến thiên $R$, xác định $Q_1, Q_3$, tính khoảng tứ phân vị $\\Delta_Q$ và nhận diện giá trị ngoại lệ.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho bảng tần số ghép nhóm các khoảng $[a_i; a_{i+1})$ hỏi khoảng biến thiên $R$ hoặc khoảng tứ phân vị $\\Delta_Q$.',
      'Đề hỏi ngưỡng kiểm tra giá trị bất thường (ngoại lệ) theo $Q_1, Q_3$ và $\\Delta_Q$.'
    ],
    solvingSteps: [
      'Kiểm tra xem hai nhóm ngoài cùng có tần số dương hay bằng $0$ trước khi lấy hiệu $R = a_{k+1} - a_1$.',
      'Lập cột tần số tích lũy $cf_i$ và xác định nhóm đầu tiên có $cf_i \\ge \\frac{n}{4}$ (ứng với $Q_1$) và $\\frac{3n}{4}$ (ứng với $Q_3$).',
      'Áp dụng công thức nội suy cho $Q_1, Q_3$, rồi tính $\\Delta_Q = Q_3 - Q_1$.'
    ],
    commonMistakes: [
      'Tính $R$ bằng đầu mút nhóm có tần số $0$ ở đầu hoặc cuối bảng.',
      'Lấy tần số tích lũy của chính nhóm chứa $Q_p$ thay vì tần số tích lũy của nhóm liền trước ($cf_{i-1}$).'
    ],
    subTypes: [
      {
        id: 'math12-qt09-st-range',
        name: 'Khoảng biến thiên của mẫu ghép nhóm',
        example: 'Tính khoảng biến thiên $R$ (tránh bẫy nhóm biên tần số $0$) và so sánh với mẫu số liệu gốc.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt09-st-iqr',
        name: 'Tứ phân vị, khoảng tứ phân vị và ngoại lệ',
        example: 'Xác định $Q_1, Q_3$, tính khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$ và kiểm tra giá trị ngoại lệ.',
        targetQuestionCount: 8
      }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['table', 'text'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'math12-qt10',
    topicId: 'math12-t03',
    courseId: 'grade12:math',
    moduleId: 'math12-m3',
    lessonIds: ['math12-kntt-l10'],
    outcomeIds: ['out-math12-m3-02'],
    name: 'Dạng 10: Phương sai và độ lệch chuẩn ghép nhóm',
    slug: 'phuong-sai-va-do-lech-chuan-ghep-nhom',
    description: 'Tính giá trị đại diện, số trung bình, phương sai $s^2$, độ lệch chuẩn $s$ và so sánh mức độ ổn định giữa các tập dữ liệu.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho bảng ghép nhóm yêu cầu tính phương sai $s^2$ hoặc độ lệch chuẩn $s$.',
      'Đề yêu cầu so sánh mức độ đồng đều/rủi ro của hai mẫu có cùng trung bình hoặc xét biến đổi tuyến tính dữ liệu.'
    ],
    solvingSteps: [
      'Tính giá trị đại diện $x_i = \\frac{a_i + a_{i+1}}{2}$ cho từng nhóm và cỡ mẫu $n = \\sum m_i$.',
      'Tính số trung bình $\\overline{x}$, sau đó tính $s^2 = \\frac{1}{n}\\sum m_i(x_i - \\overline{x})^2$ (hoặc $\\frac{1}{n}\\sum m_i x_i^2 - \\overline{x}^2$).',
      'Lấy căn $s = \\sqrt{s^2}$ khi cần tìm độ lệch chuẩn; giá trị $s$ càng nhỏ thì số liệu càng tập trung đồng đều.'
    ],
    commonMistakes: [
      'Nhầm lẫn giữa phương sai $s^2$ và độ lệch chuẩn $s$ (quên lấy căn hoặc quên bình phương khi suy ngược).',
      'Chia cho $n - 1$ thay vì chia cho cỡ mẫu $n$ theo quy ước SGK Toán 12, hoặc tưởng phép cộng hằng số làm thay đổi $s^2$.'
    ],
    subTypes: [
      {
        id: 'math12-qt10-st-variance-std',
        name: 'Tính phương sai và độ lệch chuẩn ghép nhóm',
        example: 'Tính giá trị đại diện $x_i$, số trung bình $\\overline{x}$, phương sai $s^2$ và độ lệch chuẩn $s$.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt10-st-compare-meaning',
        name: 'Ý nghĩa thực tiễn và biến đổi tuyến tính',
        example: 'So sánh độ ổn định/rủi ro giữa hai mẫu số liệu và xét sự thay đổi $s^2$ khi biến đổi dữ liệu.',
        targetQuestionCount: 8
      }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['table', 'text'],
      masteryHoldoutCount: 2
    }
  }
];
