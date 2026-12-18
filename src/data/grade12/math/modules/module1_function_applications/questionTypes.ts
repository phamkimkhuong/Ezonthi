import type { CourseQuestionType } from '@/data/schema';

export const g12MathModule1QuestionTypes: CourseQuestionType[] = [
  {
    id: 'math12-qt01',
    topicId: 'math12-t01',
    courseId: 'grade12:math',
    moduleId: 'math12-m1',
    lessonIds: ['math12-kntt-l1'],
    outcomeIds: ['out-math12-m1-01'],
    name: 'Dạng 1: Tính đơn điệu và cực trị của hàm số',
    slug: 'tinh-don-dieu-va-cuc-tri',
    description: 'Xét dấu đạo hàm cấp một để tìm khoảng đồng biến, nghịch biến, điểm cực đại, cực tiểu và điều kiện tham số.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề hỏi khoảng đồng biến, nghịch biến của hàm số từ công thức, bảng biến thiên hoặc dấu $f^{\\prime}(x)$.',
      'Đề yêu cầu tìm điểm cực đại, điểm cực tiểu, giá trị cực trị hoặc số cực trị của hàm số.'
    ],
    solvingSteps: [
      'Tìm tập xác định $D$ của hàm số trước khi tính đạo hàm.',
      'Tính $y^{\\prime}$, tìm các điểm làm $y^{\\prime}=0$ hoặc không xác định và lập bảng xét dấu $y^{\\prime}$.',
      'Kết luận riêng từng khoảng đồng biến, nghịch biến và đọc đúng tọa độ cực trị.'
    ],
    commonMistakes: [
      'Dùng ký hiệu hợp $\\cup$ để nối các khoảng đồng biến của hàm phân thức.',
      'Nhầm lẫn giữa điểm cực đại của hàm số ($x_{\\text{CĐ}}$), giá trị cực đại ($y_{\\text{CĐ}}$) và điểm cực đại của đồ thị.'
    ],
    subTypes: [
      {
        id: 'math12-qt01-st-monotonicity',
        name: 'Tính đơn điệu của hàm số',
        example: 'Xác định các khoảng đồng biến, nghịch biến của hàm bậc ba hoặc hàm phân thức dựa vào đạo hàm.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt01-st-extrema',
        name: 'Cực trị và điều kiện tham số',
        example: 'Tìm điểm cực trị, giá trị cực trị của hàm số hoặc tìm tham số $m$ thỏa điều kiện cực trị.',
        targetQuestionCount: 8
      }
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
    id: 'math12-qt02',
    topicId: 'math12-t01',
    courseId: 'grade12:math',
    moduleId: 'math12-m1',
    lessonIds: ['math12-kntt-l2'],
    outcomeIds: ['out-math12-m1-02'],
    name: 'Dạng 2: Giá trị lớn nhất và giá trị nhỏ nhất của hàm số',
    slug: 'gia-tri-lon-nhat-gia-tri-nho-nhat',
    description: 'Tìm GTLN, GTNN của hàm số trên đoạn đóng $[a;b]$ và trên khoảng mở bằng bảng biến thiên.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề yêu cầu tìm $\\max$, $\\min$ của hàm số trên đoạn $[a;b]$ hoặc khoảng $(a;b)$, $[a;+\\infty)$.',
      'Đề cho bài toán tìm tham số để giá trị lớn nhất hoặc nhỏ nhất đạt một mức cho trước.'
    ],
    solvingSteps: [
      'Xác định miền xét và kiểm tra tính liên tục của hàm số trên miền đó.',
      'Giải $f^{\\prime}(x)=0$, chỉ giữ lại các điểm tới hạn nằm bên trong miền đang xét.',
      'So sánh giá trị tại các điểm tới hạn và hai đầu mút (nếu đóng) hoặc lập bảng biến thiên (nếu mở).'
    ],
    commonMistakes: [
      'Lấy nghiệm ngoài đoạn $[a;b]$ thay vào tính giá trị hoặc quên kiểm tra hai đầu mút đoạn.',
      'Ngộ nhận giá trị giới hạn ở đầu mút khoảng mở $(a;b)$ là giá trị lớn nhất hoặc nhỏ nhất.'
    ],
    subTypes: [
      {
        id: 'math12-qt02-st-interval',
        name: 'GTLN, GTNN trên đoạn đóng',
        example: 'Tính giá trị lớn nhất và nhỏ nhất của hàm số liên tục trên đoạn $[a;b]$.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt02-st-open-domain',
        name: 'GTLN, GTNN trên khoảng bằng bảng biến thiên',
        example: 'Dùng bảng biến thiên xét cực trị và giới hạn để kết luận GTLN, GTNN trên $(a;b)$ hoặc $[a;+\\infty)$.',
        targetQuestionCount: 8
      }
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
    id: 'math12-qt03',
    topicId: 'math12-t01',
    courseId: 'grade12:math',
    moduleId: 'math12-m1',
    lessonIds: ['math12-kntt-l3'],
    outcomeIds: ['out-math12-m1-03'],
    name: 'Dạng 3: Đường tiệm cận của đồ thị hàm số',
    slug: 'duong-tiem-can-cua-do-thi',
    description: 'Xác định đường tiệm cận đứng, tiệm cận ngang và tiệm cận xiên của đồ thị hàm số.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề hỏi phương trình hoặc tổng số đường tiệm cận đứng, ngang, xiên của đồ thị.',
      'Hàm phân thức có bậc tử bằng bậc mẫu cộng $1$ gợi ý trực tiếp sự xuất hiện của tiệm cận xiên.'
    ],
    solvingSteps: [
      'Tìm tập xác định và các điểm nghi ngờ tiệm cận đứng tại biên miền xác định hoặc nghiệm mẫu.',
      'Tính giới hạn khi $x\\to\\pm\\infty$ để tìm tiệm cận ngang; nếu vô cực và tử lớn hơn mẫu 1 bậc thì chia đa thức tìm tiệm cận xiên.',
      'Kiểm tra lại tử số xem có nhân tử triệt tiêu làm mất tiệm cận đứng hay không.'
    ],
    commonMistakes: [
      'Kết luận mọi nghiệm của mẫu số đều là tiệm cận đứng mà quên rút gọn nhân tử chung với tử.',
      'Bỏ sót trường hợp hàm chứa căn bậc hai có hai tiệm cận ngang khác nhau khi $x\\to+\\infty$ và $x\\to-\\infty$.'
    ],
    subTypes: [
      {
        id: 'math12-qt03-st-hv-asymptotes',
        name: 'Tiệm cận đứng và tiệm cận ngang',
        example: 'Tìm phương trình hoặc số lượng đường tiệm cận đứng, tiệm cận ngang qua công thức và giới hạn.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt03-st-oblique',
        name: 'Tiệm cận xiên của đồ thị hàm số',
        example: 'Xác định phương trình đường tiệm cận xiên $y=ax+b$ và khai thác tính chất hình học của nó.',
        targetQuestionCount: 8
      }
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
    id: 'math12-qt04',
    topicId: 'math12-t01',
    courseId: 'grade12:math',
    moduleId: 'math12-m1',
    lessonIds: ['math12-kntt-l4'],
    outcomeIds: ['out-math12-m1-04'],
    name: 'Dạng 4: Khảo sát sự biến thiên và nhận dạng đồ thị hàm số',
    slug: 'khao-sat-va-nhan-dang-do-thi',
    description: 'Nhận dạng hàm bậc ba, phân thức bậc nhất trên bậc nhất, phân thức bậc hai trên bậc nhất, tâm đối xứng và tương giao.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho bảng biến thiên, tính chất đối xứng hoặc hình dáng đồ thị để suy ra dấu hệ số và công thức hàm.',
      'Đề hỏi giao điểm với hai trục tọa độ hoặc số giao điểm của đồ thị với đường thẳng.'
    ],
    solvingSteps: [
      'Đọc chiều biến thiên của nhánh ngoài cùng bên phải và giới hạn vô cực để xác định bậc hàm và dấu hệ số đầu.',
      'Kiểm tra giao điểm với trục tung, đường tiệm cận và tâm đối xứng của đồ thị.',
      'Đối chiếu các điểm cực trị hoặc điểm đi qua cụ thể để loại phương án nhiễu.'
    ],
    commonMistakes: [
      'Nhầm hoành độ tâm đối xứng của đồ thị hàm bậc ba $x_I=-\\frac{b}{3a}$ với hoành độ đỉnh parabol.',
      'Quên loại nghiệm trùng với tiệm cận đứng khi giải phương trình hoành độ giao điểm của hàm phân thức.'
    ],
    subTypes: [
      {
        id: 'math12-qt04-st-cubic',
        name: 'Khảo sát và nhận dạng hàm bậc ba',
        example: 'Xác định dấu hệ số $a,b,c,d$, tâm đối xứng và số giao điểm của đồ thị hàm bậc ba.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt04-st-rational',
        name: 'Khảo sát và nhận dạng hàm phân thức hữu tỉ',
        example: 'Xác định hàm $\\frac{ax+b}{cx+d}$ hoặc $\\frac{ax^2+bx+c}{px+q}$ từ tiệm cận, chiều biến thiên và tâm đối xứng.',
        targetQuestionCount: 8
      }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['graph', 'equation'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'math12-qt05',
    topicId: 'math12-t01',
    courseId: 'grade12:math',
    moduleId: 'math12-m1',
    lessonIds: ['math12-kntt-l5'],
    outcomeIds: ['out-math12-m1-05'],
    name: 'Dạng 5: Ứng dụng đạo hàm vào bài toán tối ưu thực tiễn',
    slug: 'ung-dung-dao-ham-thuc-tien',
    description: 'Lập hàm mô hình hóa và tối ưu hóa các đại lượng hình học, chuyển động, sinh học và kinh tế bằng đạo hàm.',
    difficulty: 'hard',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề mô tả tình huống thực tế tìm giá trị lớn nhất hoặc nhỏ nhất (diện tích rào, thể tích hộp, lợi nhuận, chi phí, vận tốc).',
      'Đề liên hệ quãng đường, vận tốc, gia tốc hoặc hàm nồng độ thuốc theo thời gian $t$.'
    ],
    solvingSteps: [
      'Đặt một biến đại diện $x$ (hoặc $t$) và ghi rõ miền điều kiện thực tế của biến đó.',
      'Biểu diễn đại lượng cần tối ưu thành một hàm số $f(x)$ theo duy nhất biến đã chọn.',
      'Tính $f^{\\prime}(x)$, tìm điểm cực trị trong miền điều kiện, kiểm tra dấu và trả lời đúng đại lượng đề bài hỏi.'
    ],
    commonMistakes: [
      'Tìm đúng nghiệm $x$ tối ưu nhưng trả lời nhầm sang $x$ thay vì giá trị đại lượng đề hỏi (ví dụ hỏi giá thuê tối ưu nhưng lại chọn số lần tăng giá).',
      'Quên loại nghiệm $f^{\\prime}(x)=0$ nằm ngoài miền điều kiện thực tế của bài toán.'
    ],
    subTypes: [
      {
        id: 'math12-qt05-st-geometry',
        name: 'Bài toán tối ưu hình học thực tế',
        example: 'Tìm kích thước rào vườn, gấp hộp hoặc hình trụ tối ưu diện tích, thể tích.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt05-st-applied',
        name: 'Bài toán tối ưu kinh tế và chuyển động',
        example: 'Tìm lợi nhuận, doanh thu cực đại hoặc vận tốc lớn nhất bằng đạo hàm.',
        targetQuestionCount: 8
      }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'diagram'],
      masteryHoldoutCount: 2
    }
  }
];
