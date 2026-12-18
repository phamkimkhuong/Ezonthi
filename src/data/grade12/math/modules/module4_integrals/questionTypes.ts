import type { CourseQuestionType } from '@/data/schema';

export const g12MathModule4QuestionTypes: CourseQuestionType[] = [
  {
    id: 'math12-qt11',
    topicId: 'math12-t04',
    courseId: 'grade12:math',
    moduleId: 'math12-m4',
    lessonIds: ['math12-kntt-l11'],
    outcomeIds: ['out-math12-m4-01'],
    name: 'Dạng 11: Nguyên hàm của hàm số sơ cấp',
    slug: 'nguyen-ham-ham-so-cap',
    description: 'Sử dụng bảng nguyên hàm cơ bản, tính chất tuyến tính, hàm hợp bậc nhất $ax+b$ và tìm nguyên hàm qua điều kiện ban đầu.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề yêu cầu tìm họ nguyên hàm $\\int f(x)\\,dx$ hoặc tìm một nguyên hàm cụ thể thỏa $F(x_0) = y_0$.',
      'Đề cho gia tốc $a(t)$ và vận tốc ban đầu yêu cầu tìm hàm vận tốc $v(t)$.'
    ],
    solvingSteps: [
      'Biến đổi biểu thức dưới dấu tích phân về tổng/hiệu của các hàm sơ cấp cơ bản.',
      'Áp dụng công thức nguyên hàm chuẩn (nhớ hệ số $\\frac{1}{a}$ nếu chứa $ax+b$) và cộng hằng số $C$.',
      'Nếu có điều kiện $F(x_0) = y_0$, thay giá trị vào để giải chính xác $C$ rồi tính giá trị cần tìm.'
    ],
    commonMistakes: [
      'Nhầm dấu nguyên hàm $\\int \\sin x\\,dx = -\\cos x + C$ với đạo hàm $(\\sin x)^{\\prime} = \\cos x$.',
      'Quên chia cho hệ số $a$ khi lấy nguyên hàm của $e^{ax+b}$ hay $(ax+b)^n$.'
    ],
    subTypes: [
      {
        id: 'math12-qt11-st-basic',
        name: 'Bảng nguyên hàm và tính chất cơ bản',
        example: 'Tìm nguyên hàm hàm đa thức, phân thức, căn thức, mũ và lượng giác.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt11-st-condition',
        name: 'Nguyên hàm thỏa điều kiện ban đầu và ứng dụng',
        example: 'Tìm hằng số $C$ qua $F(x_0) = y_0$ hoặc tìm vận tốc từ gia tốc.',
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
    id: 'math12-qt12',
    topicId: 'math12-t04',
    courseId: 'grade12:math',
    moduleId: 'math12-m4',
    lessonIds: ['math12-kntt-l12'],
    outcomeIds: ['out-math12-m4-02'],
    name: 'Dạng 12: Tích phân xác định và ứng dụng thực tiễn',
    slug: 'tich-phan-xac-dinh',
    description: 'Tính tích phân bằng công thức Newton–Leibniz, chèn cận, tách dấu giá trị tuyệt đối và giải bài toán vận tốc, lưu lượng.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho tích phân các đoạn $[a; c], [c; b]$ hoặc cho hàm phân nhánh, hàm có $|f(x)|$.',
      'Đề cho tốc độ biến thiên đại lượng (vận tốc $v(t)$, tốc độ chảy $r(t)$) hỏi tổng biến thiên từ $t_1$ đến $t_2$.'
    ],
    solvingSteps: [
      'Xác định xem cần tách cận (nếu chứa dấu trị tuyệt đối hoặc hàm cho bởi nhiều công thức) hay biến đổi tuyến tính.',
      'Tìm một nguyên hàm $F(x)$ của hàm dưới dấu tích phân.',
      'Tính $F(b) - F(a)$ (thay cận trên trừ cận dưới) và kiểm tra lại dấu.'
    ],
    commonMistakes: [
      'Quên đổi dấu khi đảo cận $\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx$.',
      'Quên thay cận dưới $a$ đối với $e^0 = 1$ hoặc $\\cos 0 = 1$ (tưởng bằng $0$ như đa thức).'
    ],
    subTypes: [
      {
        id: 'math12-qt12-st-properties',
        name: 'Tính chất tích phân và tách cận',
        example: 'Vận dụng tính tuyến tính, đổi cận, tách tích phân hàm trị tuyệt đối hoặc hàm phân nhánh.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt12-st-compute',
        name: 'Tính tích phân Newton–Leibniz và thực tiễn',
        example: 'Tính giá trị tích phân hữu tỉ, mũ, lượng giác và quãng đường/lưu lượng thực tế.',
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
    id: 'math12-qt13',
    topicId: 'math12-t04',
    courseId: 'grade12:math',
    moduleId: 'math12-m4',
    lessonIds: ['math12-kntt-l13'],
    outcomeIds: ['out-math12-m4-03'],
    name: 'Dạng 13: Ứng dụng hình học của tích phân',
    slug: 'ung-dung-hinh-hoc-tich-phan',
    description: 'Tính diện tích hình phẳng giới hạn bởi các đường và tính thể tích vật thể theo thiết diện hoặc khối tròn xoay.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề yêu cầu tính diện tích hình phẳng giới hạn bởi đồ thị $y = f(x)$, $y = g(x)$ và $x = a, x = b$.',
      'Đề yêu cầu tính thể tích vật thể biết diện tích thiết diện $S(x)$ hoặc thể tích khối tròn xoay quay quanh $Ox$.'
    ],
    solvingSteps: [
      'Nếu đề chưa cho sẵn đủ hai cận $[a; b]$, giải phương trình hoành độ giao điểm $f(x) = g(x)$ để tìm cận.',
      'Viết đúng công thức: $S = \\int_a^b |f(x) - g(x)|\\,dx$; với vật thể có thiết diện $V = \\int_a^b S(x)\\,dx$; với tròn xoay quanh $Ox$ có $V = \\pi \\int_a^b f^2(x)\\,dx$.',
      'Khử dấu giá trị tuyệt đối trên từng khoảng con rồi tính chính xác giá trị tích phân.'
    ],
    commonMistakes: [
      'Thiếu dấu trị tuyệt đối khi tính diện tích miền nằm phía dưới trục hoành dẫn đến kết quả âm hoặc triệt tiêu bằng $0$.',
      'Quên hệ số $\\pi$ hoặc bình phương sai thành $[f(x) - g(x)]^2$ thay vì $f^2(x) - g^2(x)$.'
    ],
    subTypes: [
      {
        id: 'math12-qt13-st-area',
        name: 'Diện tích hình phẳng giới hạn bởi đường cong',
        example: 'Tính diện tích miền phẳng tạo bởi một hoặc hai đồ thị hàm số.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt13-st-volume',
        name: 'Thể tích vật thể và khối tròn xoay',
        example: 'Tính thể tích vật thể theo thiết diện $S(x)$ và thể tích khối tròn xoay quanh $Ox$.',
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
