import type { CourseQuestionType } from '@/data/schema';

export const g12MathModule5QuestionTypes: CourseQuestionType[] = [
  {
    id: 'math12-qt14',
    topicId: 'math12-t05',
    courseId: 'grade12:math',
    moduleId: 'math12-m5',
    lessonIds: ['math12-kntt-l14'],
    outcomeIds: ['out-math12-m5-01'],
    name: 'Dạng 14: Phương trình mặt phẳng, vị trí tương đối và khoảng cách',
    slug: 'phuong-trinh-mat-phang-khoang-cach',
    description: 'Viết phương trình tổng quát, phương trình đoạn chắn mặt phẳng; xét hai mặt phẳng song song, vuông góc và tính khoảng cách.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho điểm đi qua và vectơ pháp tuyến hoặc cặp vectơ chỉ phương của mặt phẳng.',
      'Đề yêu cầu tính khoảng cách từ một điểm đến mặt phẳng hoặc khoảng cách giữa hai mặt phẳng song song.'
    ],
    solvingSteps: [
      'Tìm một điểm thuộc mặt phẳng và một vectơ pháp tuyến $\\vec{n} = (A; B; C)$ (dùng tích có hướng nếu biết hai VTCP).',
      'Viết phương trình $A(x - x_0) + B(y - y_0) + C(z - z_0) = 0$ rồi rút gọn về dạng tổng quát.',
      'Tính khoảng cách theo công thức $d(M, (P)) = \\frac{|Ax_M + By_M + Cz_M + D|}{\\sqrt{A^2 + B^2 + C^2}}$.'
    ],
    commonMistakes: [
      'Nhầm vế phải của phương trình mặt chắn thành $0$ thay vì $1$.',
      'Quên chia cho độ dài vectơ pháp tuyến ở mẫu công thức khoảng cách.'
    ],
    subTypes: [
      {
        id: 'math12-qt14-st-equation',
        name: 'Lập phương trình mặt phẳng',
        example: 'Viết phương trình mặt phẳng qua điểm có VTPT, theo đoạn chắn hoặc qua ba điểm.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt14-st-dist-pos',
        name: 'Khoảng cách và vị trí tương đối của mặt phẳng',
        example: 'Tính khoảng cách điểm tới mặt phẳng, khoảng cách hai mặt phẳng song song và điều kiện vuông góc.',
        targetQuestionCount: 8
      }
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
    id: 'math12-qt15',
    topicId: 'math12-t05',
    courseId: 'grade12:math',
    moduleId: 'math12-m5',
    lessonIds: ['math12-kntt-l15'],
    outcomeIds: ['out-math12-m5-02'],
    name: 'Dạng 15: Phương trình đường thẳng và vị trí tương đối',
    slug: 'phuong-trinh-duong-thang-vi-tri-tuong-doi',
    description: 'Lập phương trình tham số và chính tắc đường thẳng trong Oxyz; xét vị trí tương đối giữa hai đường thẳng và tìm giao điểm, hình chiếu.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho hai điểm thuộc đường thẳng, hoặc đường thẳng vuông góc với mặt phẳng cho trước.',
      'Đề hỏi hai đường thẳng song song, trùng, cắt nhau hay chéo nhau trong không gian.'
    ],
    solvingSteps: [
      'Xác định điểm đi qua $M_0(x_0; y_0; z_0)$ và một vectơ chỉ phương $\\vec{u} = (a; b; c) \\ne \\vec{0}$.',
      'Viết phương trình tham số (dùng bắt buộc nếu có thành phần của $\\vec{u}$ bằng $0$) hoặc chính tắc khi $a, b, c \\ne 0$.',
      'Xét sự cùng phương của hai VTCP trước, rồi kiểm tra điểm chung hoặc hệ phương trình tham số để phân loại 4 vị trí tương đối.'
    ],
    commonMistakes: [
      'Chia cho $0$ ở mẫu phương trình chính tắc khi một tọa độ của VTCP bằng $0$.',
      'Chỉ thấy hai VTCP không cùng phương đã kết luận cắt nhau mà không kiểm tra hệ có vô nghiệm (chéo nhau) hay không.'
    ],
    subTypes: [
      {
        id: 'math12-qt15-st-equation',
        name: 'Phương trình tham số và chính tắc đường thẳng',
        example: 'Lập phương trình đường thẳng qua hai điểm, vuông góc mặt phẳng và tìm hình chiếu.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt15-st-position',
        name: 'Vị trí tương đối và giao điểm trong không gian',
        example: 'Phân biệt song song, trùng, cắt, chéo nhau giữa hai đường thẳng và tìm tham số.',
        targetQuestionCount: 8
      }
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
    id: 'math12-qt16',
    topicId: 'math12-t05',
    courseId: 'grade12:math',
    moduleId: 'math12-m5',
    lessonIds: ['math12-kntt-l16'],
    outcomeIds: ['out-math12-m5-03'],
    name: 'Dạng 16: Tính góc giữa các đối tượng trong không gian Oxyz',
    slug: 'tinh-goc-trong-khong-gian-oxyz',
    description: 'Áp dụng công thức tích vô hướng và giá trị tuyệt đối tính góc giữa hai đường thẳng, đường thẳng với mặt phẳng và hai mặt phẳng.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề yêu cầu tính số đo góc, $\\cos$ hoặc $\\sin$ của góc tạo bởi các đường thẳng và mặt phẳng trong $Oxyz$.',
      'Đề cho góc trước (như $30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$) và hỏi giá trị tham số chưa biết.'
    ],
    solvingSteps: [
      'Rút đúng vectơ đặc trưng: đường thẳng lấy VTCP $\\vec{u}$, mặt phẳng lấy VTPT $\\vec{n}$.',
      'Cùng loại (đường–đường hoặc mặt–mặt) dùng $\\cos$; khác loại (đường–mặt) dùng $\\sin$.',
      'Luôn lấy giá trị tuyệt đối của tích vô hướng trên tử số để kết quả không âm và góc thuộc $[0^\\circ; 90^\\circ]$.'
    ],
    commonMistakes: [
      'Quên đổi sang hàm $\\sin$ khi tính góc giữa đường thẳng và mặt phẳng.',
      'Bỏ quên trị tuyệt đối ở tử số khiến góc ra $120^\\circ$ hoặc $\\cos$ mang dấu âm.'
    ],
    subTypes: [
      {
        id: 'math12-qt16-st-line-plane',
        name: 'Góc giữa hai đường thẳng và giữa đường thẳng với mặt phẳng',
        example: 'Tính cosin góc hai đường thẳng và sin góc giữa đường thẳng với mặt phẳng.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt16-st-two-planes',
        name: 'Góc giữa hai mặt phẳng và ứng dụng thực tiễn',
        example: 'Tính góc tạo bởi hai mặt phẳng hoặc độ nghiêng mái nhà, mặt phẳng tọa độ.',
        targetQuestionCount: 8
      }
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
    id: 'math12-qt17',
    topicId: 'math12-t05',
    courseId: 'grade12:math',
    moduleId: 'math12-m5',
    lessonIds: ['math12-kntt-l17'],
    outcomeIds: ['out-math12-m5-04'],
    name: 'Dạng 17: Phương trình mặt cầu và các bài toán liên quan',
    slug: 'phuong-trinh-mat-cau',
    description: 'Đọc tâm và bán kính từ phương trình mặt cầu, xét điều kiện tồn tại mặt cầu, bài toán giao tuyến và lập phương trình mặt cầu.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho phương trình chính tắc hoặc phương trình bậc hai của mặt cầu hỏi tâm $I$, bán kính $R$.',
      'Đề cho tâm và điều kiện tiếp xúc với mặt phẳng, hoặc cho đường kính $AB$ hay mặt cầu ngoại tiếp tứ diện.'
    ],
    solvingSteps: [
      'Từ dạng $(x-a)^2+(y-b)^2+(z-c)^2=R^2$ suy ngay tâm $I(a; b; c)$; từ dạng tổng quát chia hệ số bậc nhất cho $-2$.',
      'Tính $R = \\sqrt{a^2 + b^2 + c^2 - d}$ (bắt buộc kiểm tra biểu thức trong căn dương).',
      'Khi lập phương trình mặt cầu tiếp xúc mặt phẳng $(P)$, bán kính chính bằng $R = d(I, (P))$.'
    ],
    commonMistakes: [
      'Quên bình phương bán kính $R^2$ ở vế phải phương trình mặt cầu.',
      'Nhầm bán kính mặt cầu đường kính $AB$ thành nguyên độ dài đoạn $AB$ thay vì $\\frac{AB}{2}$.'
    ],
    subTypes: [
      {
        id: 'math12-qt17-st-center-radius',
        name: 'Tâm, bán kính và vị trí tương đối của mặt cầu',
        example: 'Xác định tâm, bán kính, điều kiện tồn tại mặt cầu và đường tròn giao tuyến.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt17-st-construct',
        name: 'Lập phương trình mặt cầu theo điều kiện hình học',
        example: 'Lập phương trình mặt cầu biết tâm và tiếp xúc mặt phẳng hoặc nhận đoạn làm đường kính.',
        targetQuestionCount: 8
      }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['equation', 'diagram'],
      masteryHoldoutCount: 2
    }
  }
];
