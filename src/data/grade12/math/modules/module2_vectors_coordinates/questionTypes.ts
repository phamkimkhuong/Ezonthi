import type { CourseQuestionType } from '@/data/schema';

export const g12MathModule2QuestionTypes: CourseQuestionType[] = [
  {
    id: 'math12-qt06',
    topicId: 'math12-t02',
    courseId: 'grade12:math',
    moduleId: 'math12-m2',
    lessonIds: ['math12-kntt-l6'],
    outcomeIds: ['out-math12-m2-01'],
    name: 'Dạng 6: Vectơ và tích vô hướng trong không gian',
    slug: 'vecto-va-tich-vo-huong-trong-khong-gian',
    description: 'Vận dụng quy tắc ba điểm, quy tắc hình hộp, tính chất trọng tâm và công thức góc, tích vô hướng của hai vectơ.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho hình hộp, tứ diện, hình lập phương hoặc hình chóp đều yêu cầu thu gọn tổng vectơ.',
      'Đề yêu cầu tính góc $(\\vec{a}, \\vec{b})$ hoặc tích vô hướng $\\vec{a}\\cdot\\vec{b}$ không cho sẵn tọa độ.'
    ],
    solvingSteps: [
      'Phân tích hình học để chuyển các vectơ về cùng điểm gốc hoặc tách theo ba vectơ không đồng phẳng tại một đỉnh.',
      'Áp dụng quy tắc ba điểm, trung điểm, trọng tâm hoặc quy tắc hình hộp để thu gọn biểu thức.',
      'Với tích vô hướng, khai triển thành tích từng cặp cạnh đã biết độ dài và góc kẹp.'
    ],
    commonMistakes: [
      'Lấy trực tiếp góc trong tam giác $\\widehat{ABC}$ làm góc của hai vectơ nối tiếp $(\\overrightarrow{AB}, \\overrightarrow{BC})$ thay vì lấy góc bù $180^\\circ - \\widehat{ABC}$.',
      'Nhầm hai vectơ có độ dài bằng nhau trong không gian là hai vectơ bằng nhau mà bỏ qua hướng.'
    ],
    subTypes: [
      {
        id: 'math12-qt06-st-operations',
        name: 'Tổng, hiệu và quy tắc hình hộp',
        example: 'Rút gọn biểu thức vectơ bằng quy tắc ba điểm, quy tắc hình hộp hoặc tính chất trung điểm, trọng tâm.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt06-st-dot-product',
        name: 'Góc và tích vô hướng trong không gian',
        example: 'Tính góc giữa hai vectơ, tích vô hướng trong hình chóp/lăng trụ và tính công cơ học.',
        targetQuestionCount: 8
      }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['diagram', 'equation'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'math12-qt07',
    topicId: 'math12-t02',
    courseId: 'grade12:math',
    moduleId: 'math12-m2',
    lessonIds: ['math12-kntt-l7'],
    outcomeIds: ['out-math12-m2-02'],
    name: 'Dạng 7: Hệ trục tọa độ trong không gian Oxyz',
    slug: 'he-truc-toa-do-oxzy',
    description: 'Xác định tọa độ điểm, vectơ qua hệ $(\\vec{i},\\vec{j},\\vec{k})$, hình chiếu vuông góc, điểm đối xứng và mô hình thực tế.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho điểm hoặc vectơ dưới dạng tổ hợp của $\\vec{i}, \\vec{j}, \\vec{k}$ hoặc tọa độ hai đầu mút.',
      'Đề hỏi hình chiếu vuông góc, điểm đối xứng qua trục hoặc mặt phẳng tọa độ.'
    ],
    solvingSteps: [
      'Kiểm tra đúng thứ tự ba trục $x$ (ứng với $\\vec{i}$), $y$ (ứng với $\\vec{j}$), $z$ (ứng với $\\vec{k}$).',
      'Với hình chiếu: thành phần nào có mặt trên trục/mặt chiếu thì giữ nguyên, thành phần thiếu cho bằng $0$.',
      'Với đối xứng: thành phần nằm trên trục/mặt đối xứng giữ nguyên, thành phần còn lại đổi dấu.'
    ],
    commonMistakes: [
      'Viết nhầm thứ tự hoành độ, tung độ, cao độ khi đề đảo vị trí $\\vec{k}$ lên trước $\\vec{j}$.',
      'Tính tọa độ $\\overrightarrow{AB}$ bằng $A - B$ thay vì lấy điểm cuối trừ điểm đầu ($B - A$).'
    ],
    subTypes: [
      {
        id: 'math12-qt07-st-point-coord',
        name: 'Hình chiếu, đối xứng và đỉnh đa diện trong Oxyz',
        example: 'Tìm tọa độ hình chiếu, điểm đối xứng qua trục/mặt tọa độ và đỉnh hình bình hành, hình hộp.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt07-st-vector-coord',
        name: 'Tọa độ vectơ theo đơn vị và cặp điểm',
        example: 'Biểu diễn vectơ qua $\\vec{i},\\vec{j},\\vec{k}$ và tính tọa độ $\\overrightarrow{AB}$ từ hai điểm.',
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
    id: 'math12-qt08',
    topicId: 'math12-t02',
    courseId: 'grade12:math',
    moduleId: 'math12-m2',
    lessonIds: ['math12-kntt-l8'],
    outcomeIds: ['out-math12-m2-03'],
    name: 'Dạng 8: Biểu thức tọa độ của các phép toán vectơ',
    slug: 'bieu-thuc-toa-do-cac-phep-toan-vecto',
    description: 'Tính tổ hợp tuyến tính, cùng phương, trung điểm, trọng tâm, độ dài, góc và ứng dụng Oxyz vào bài toán thực tế.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho tọa độ các vectơ hoặc các điểm trong $Oxyz$ rồi yêu cầu tính độ dài, góc hoặc điều kiện vuông góc/cùng phương.',
      'Đề gắn bài toán thực tế hợp lực, radar hoặc tìm điểm tối ưu tổng quãng đường vào hệ trục $Oxyz$.'
    ],
    solvingSteps: [
      'Tính tọa độ các vectơ liên quan trước khi áp dụng phép toán.',
      'Áp dụng công thức cộng/trừ từng thành phần, tích vô hướng $x_1x_2+y_1y_2+z_1z_2$ hoặc độ dài $\\sqrt{x^2+y^2+z^2}$.',
      'Với bài toán khoảng cách tối ưu có phản xạ qua mặt tọa độ, kiểm tra hai điểm có nằm cùng phía hay khác phía mặt phẳng.'
    ],
    commonMistakes: [
      'Nhầm điều kiện vuông góc ($\\vec{a}\\cdot\\vec{b}=0$) với điều kiện cùng phương ($\\vec{a}=k\\vec{b}$).',
      'Quên đổi dấu một tọa độ khi lấy điểm đối xứng qua mặt phẳng tọa độ trong bài toán $MA + MB$ nhỏ nhất.'
    ],
    subTypes: [
      {
        id: 'math12-qt08-st-linear-midpoint',
        name: 'Phép toán tuyến tính, trung điểm và trọng tâm',
        example: 'Tính tọa độ $k\\vec{a}+m\\vec{b}$, kiểm tra cùng phương, tìm trung điểm, trọng tâm và điểm chia đoạn.',
        targetQuestionCount: 8
      },
      {
        id: 'math12-qt08-st-metric-dot',
        name: 'Độ dài, tích vô hướng và ứng dụng Oxyz',
        example: 'Tính độ dài đoạn thẳng, điều kiện vuông góc, góc giữa hai vectơ và bài toán khoảng cách thực tế.',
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
  }
];
