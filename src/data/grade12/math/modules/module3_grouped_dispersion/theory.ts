import type { TheoryBlock } from '@/data/schema';

export const math12Module3Theory: TheoryBlock[] = [
  {
    id: 'tb-math12-m3-01',
    courseId: 'grade12:math',
    moduleId: 'math12-m3',
    lessonIds: ['math12-kntt-l9'],
    outcomeIds: ['out-math12-m3-01'],
    questionTypeIds: ['math12-qt09'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-1'],
    title: 'Khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu ghép nhóm',
    objectives: [
      'Tính chính xác khoảng biến thiên $R$ sau khi loại bỏ các nhóm rỗng ở hai đầu bảng.',
      'Tính được tứ phân vị $Q_1, Q_3$, khoảng tứ phân vị $\\Delta_Q$ và nhận diện giá trị ngoại lệ.'
    ],
    content: [
      'Giả sử mẫu số liệu ghép nhóm gồm các khoảng $[a_1; a_2), [a_2; a_3), \\dots, [a_k; a_{k+1})$ với tần số $m_1, \\dots, m_k$, trong đó nhóm đầu tiên và nhóm cuối cùng đều thực sự chứa số liệu ($m_1 > 0, m_k > 0$). Khoảng biến thiên là $R = a_{k+1} - a_1$. Lưu ý rằng $R$ luôn lớn hơn hoặc bằng khoảng biến thiên của mẫu số liệu gốc ban đầu.',
      'Khoảng biến thiên rất nhạy với giá trị bất thường (quá lớn hoặc quá nhỏ). Để đo chính xác mức độ phân tán của $50\\%$ số liệu ở trung tâm, ta dùng khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$, hoàn toàn không bị chi phối bởi các giá trị ngoại lệ nằm ở hai đầu mút.',
      'Để tìm tứ phân vị thứ $p$ ($p \\in \\{1, 2, 3\\}$), lập tần số tích lũy và chọn nhóm đầu tiên $[a_i; a_{i+1})$ có tần số tích lũy lớn hơn hoặc bằng $\\frac{pn}{4}$, rồi áp dụng công thức nội suy tuyến tính. Các giá trị nhỏ hơn $Q_1 - 1{,}5\\,\\Delta_Q$ hoặc lớn hơn $Q_3 + 1{,}5\\,\\Delta_Q$ được xem là giá trị ngoại lệ.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m3-01-range',
        label: 'Khoảng biến thiên $R$',
        expression: 'R = a_{k+1} - a_1',
        variables: [
          { symbol: 'a_1', meaning: 'Đầu mút trái của nhóm đầu tiên có tần số dương' },
          { symbol: 'a_{k+1}', meaning: 'Đầu mút phải của nhóm cuối cùng có tần số dương' }
        ],
        conditions: ['Bỏ qua các nhóm đầu hoặc cuối bảng có tần số bằng $0$']
      },
      {
        id: 'form-math12-m3-01-quartile',
        label: 'Tứ phân vị $Q_p$ và khoảng tứ phân vị $\\Delta_Q$',
        expression: 'Q_p = a_i + \\frac{\\frac{pn}{4} - cf_{i-1}}{m_i}(a_{i+1} - a_i), \\qquad \\Delta_Q = Q_3 - Q_1',
        variables: [
          { symbol: 'n', meaning: 'Tổng cỡ mẫu số liệu' },
          { symbol: 'cf_{i-1}', meaning: 'Tần số tích lũy của nhóm liền trước nhóm chứa $Q_p$ (quy ước $cf_0 = 0$)' },
          { symbol: 'm_i', meaning: 'Tần số của nhóm $[a_i; a_{i+1})$ chứa $Q_p$' }
        ],
        conditions: ['$p = 1$ cho $Q_1$ ($\\frac{n}{4}$) và $p = 3$ cho $Q_3$ ($\\frac{3n}{4}$)']
      },
      {
        id: 'form-math12-m3-01-outlier',
        label: 'Ngưỡng nhận diện giá trị ngoại lệ',
        expression: 'x < Q_1 - 1{,}5\\,\\Delta_Q \\quad \\text{hoặc} \\quad x > Q_3 + 1{,}5\\,\\Delta_Q',
        variables: [
          { symbol: '\\Delta_Q', meaning: 'Khoảng tứ phân vị $Q_3 - Q_1$' }
        ],
        conditions: ['Giá trị nằm ngoài đoạn $[Q_1 - 1{,}5\\,\\Delta_Q;\\; Q_3 + 1{,}5\\,\\Delta_Q]$ là ngoại lệ']
      }
    ],
    keyPoints: [
      'Luôn kiểm tra tần số của nhóm đầu và nhóm cuối bảng trước khi tính $R$.',
      'Khi thay công thức $Q_p$, luôn lấy tần số tích lũy $cf_{i-1}$ của nhóm liền trước, không lấy của chính nhóm đó.',
      'Khoảng tứ phân vị $\\Delta_Q$ càng nhỏ thì $50\\%$ dữ liệu trung tâm càng tập trung đồng đều.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m3-01-a',
        title: 'Khoảng biến thiên khi có nhóm tần số bằng 0',
        problem: 'Một bảng ghép nhóm gồm $[0; 5): 0$, $[5; 10): 7$, $[10; 15): 11$, $[15; 20): 2$, $[20; 25): 0$. Tính khoảng biến thiên $R$.',
        steps: [
          'Hai nhóm $[0; 5)$ và $[20; 25)$ có tần số bằng $0$ nên không chứa số liệu nào.',
          'Nhóm đầu tiên chứa số liệu là $[5; 10)$ ($a_1 = 5$) và nhóm cuối cùng chứa số liệu là $[15; 20)$ ($a_{\\text{cuối}} = 20$).'
        ],
        answer: '$R = 20 - 5 = 15$.'
      },
      {
        id: 'ex-math12-m3-01-b',
        title: 'Tính $Q_1, Q_3$ và khoảng tứ phân vị $\\Delta_Q$',
        problem: 'Cho bảng tần số cỡ $n = 20$: $[0; 2): 3$, $[2; 4): 7$, $[4; 6): 6$, $[6; 8): 4$. Tính $\\Delta_Q$.',
        steps: [
          'Tìm $Q_1$: $\\frac{n}{4} = 5$. Vì $cf_1 = 3 < 5 \\le cf_2 = 10$, nên $Q_1 \\in [2; 4)$: $Q_1 = 2 + \\frac{5 - 3}{7}\\cdot 2 = \\frac{18}{7}$.',
          'Tìm $Q_3$: $\\frac{3n}{4} = 15$. Vì $cf_2 = 10 < 15 \\le cf_3 = 16$, nên $Q_3 \\in [4; 6)$: $Q_3 = 4 + \\frac{15 - 10}{6}\\cdot 2 = \\frac{17}{3}$. Do đó $\\Delta_Q = \\frac{17}{3} - \\frac{18}{7} = \\frac{65}{21}$.'
        ],
        answer: '$\\Delta_Q = \\frac{65}{21} \\approx 3{,}10$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m3-01-a',
        question: 'Cho bảng mẫu ghép nhóm: $[10; 20): 0$, $[20; 30): 8$, $[30; 40): 12$, $[40; 50): 5$. Khoảng biến thiên của mẫu này bằng:',
        options: ['$30$', '$40$', '$20$', '$25$'],
        correctAnswer: 'A',
        explanation: 'Nhóm $[10; 20)$ có tần số $0$ nên phải bắt đầu từ $20$, kết thúc ở $50$: $R = 50 - 20 = 30$.'
      },
      {
        id: 'cp-math12-m3-01-b',
        question: 'Vì sao khoảng tứ phân vị $\\Delta_Q$ phản ánh độ phân tán tốt hơn khoảng biến thiên $R$ khi dữ liệu có sai số đột biến?',
        options: [
          'Vì $\\Delta_Q$ luôn lớn hơn $R$',
          'Vì $\\Delta_Q$ chỉ phụ thuộc vào $50\\%$ số liệu ở giữa nên ít bị ảnh hưởng bởi giá trị ngoại lệ',
          'Vì $\\Delta_Q$ không cần dùng tần số tích lũy',
          'Vì $\\Delta_Q$ sử dụng toàn bộ các đầu mút ngoài cùng'
        ],
        correctAnswer: 'B',
        explanation: 'Khoảng biến thiên chỉ dựa vào hai đầu mút biên nên dễ lệch khi có giá trị ngoại lệ, còn $\\Delta_Q$ loại trừ $25\\%$ nhỏ nhất và $25\\%$ lớn nhất.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-math12-m3-02',
    courseId: 'grade12:math',
    moduleId: 'math12-m3',
    lessonIds: ['math12-kntt-l10'],
    outcomeIds: ['out-math12-m3-02'],
    questionTypeIds: ['math12-qt10'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-1'],
    title: 'Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm',
    objectives: [
      'Tính được phương sai $s^2$ và độ lệch chuẩn $s$ dựa trên giá trị đại diện và số trung bình cộng $\\overline{x}$.',
      'Vận dụng được ý nghĩa so sánh rủi ro, độ ổn định và quy luật biến đổi tuyến tính đối với $s^2$ và $s$.'
    ],
    content: [
      'Mỗi nhóm $[a_i; a_{i+1})$ được đại diện bởi trung điểm $x_i = \\frac{a_i + a_{i+1}}{2}$. Từ giá trị đại diện và tần số $m_i$, ta tính số trung bình cộng $\\overline{x} = \\frac{1}{n}\\sum_{i=1}^k m_i x_i$. Phương sai của mẫu số liệu ghép nhóm (theo SGK Kết nối tri thức Toán 12) luôn chia cho đúng cỡ mẫu $n$.',
      'Độ lệch chuẩn $s = \\sqrt{s^2}$ có ưu điểm rất lớn so với phương sai $s^2$: độ lệch chuẩn có **cùng đơn vị đo** với dữ liệu gốc, còn phương sai mang bình phương đơn vị đo. Khi hai tập dữ liệu có cùng giá trị trung bình, tập nào có $s$ (hay $s^2$) nhỏ hơn thì dữ liệu càng đồng đều và ổn định hơn.',
      'Tính chất biến đổi dữ liệu: Nếu cộng mọi đầu mút nhóm thêm một hằng số $b$, phương sai và độ lệch chuẩn **không đổi** (chỉ trung bình cộng tịnh tiến thêm $b$). Nếu nhân mọi đầu mút nhóm với hằng số $a$, độ lệch chuẩn mới nhân lên $|a|$ lần và phương sai mới nhân lên $a^2$ lần.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m3-02-variance',
        label: 'Số trung bình, phương sai $s^2$ và độ lệch chuẩn $s$',
        expression: '\\overline{x} = \\frac{1}{n}\\sum_{i=1}^k m_i x_i, \\qquad s^2 = \\frac{1}{n}\\sum_{i=1}^k m_i x_i^2 - \\overline{x}^2, \\qquad s = \\sqrt{s^2}',
        variables: [
          { symbol: 'x_i', meaning: 'Giá trị đại diện của nhóm thứ $i$: $x_i = \\frac{a_i + a_{i+1}}{2}$' },
          { symbol: 'm_i', meaning: 'Tần số của nhóm thứ $i$, với $n = \\sum_{i=1}^k m_i$' }
        ],
        conditions: ['Trong SGK Toán 12 KNTT, công thức phương sai mẫu ghép nhóm chia cho $n$']
      },
      {
        id: 'form-math12-m3-02-transform',
        label: 'Biến đổi tuyến tính $y = ax + b$',
        expression: 's_y = |a|\\,s_x, \\qquad s_y^2 = a^2\\,s_x^2',
        variables: [
          { symbol: 'a, b', meaning: 'Hệ số nhân tỉ lệ $a$ và hằng số tịnh tiến $b$' }
        ],
        conditions: ['Giữ nguyên tần số của từng nhóm tương ứng sau khi biến đổi']
      }
    ],
    keyPoints: [
      'Tính chính xác $x_i = \\frac{a_i + a_{i+1}}{2}$ trước rồi kiểm tra lại tổng tần số $n$.',
      'Khi bảng tần số đối xứng hai bên nhóm giữa, số trung bình $\\overline{x}$ chính là giá trị đại diện của nhóm ở giữa.',
      'Đừng quên lấy căn bậc hai khi đề hỏi độ lệch chuẩn $s$, hoặc bình phương khi đề cho $s$ mà hỏi $s^2$.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m3-02-a',
        title: 'Tính phương sai và độ lệch chuẩn qua bảng tần số',
        problem: 'Cho bảng ghép nhóm cỡ $n = 12$: $[0; 2): 3$, $[2; 4): 6$, $[4; 6): 3$. Tính phương sai $s^2$.',
        steps: [
          'Giá trị đại diện các nhóm là $x_1 = 1$, $x_2 = 3$, $x_3 = 5$. Vì tần số đối xứng ($3; 6; 3$), số trung bình $\\overline{x} = 3$.',
          'Tính phương sai: $s^2 = \\frac{3(1-3)^2 + 6(3-3)^2 + 3(5-3)^2}{12} = \\frac{12 + 0 + 12}{12} = 2$.'
        ],
        answer: 'Phương sai $s^2 = 2$ (và độ lệch chuẩn $s = \\sqrt{2}$).'
      },
      {
        id: 'ex-math12-m3-02-b',
        title: 'Ảnh hưởng của biến đổi tuyến tính lên phương sai',
        problem: 'Mẫu số liệu ghép nhóm có $s = 3$. Nếu cộng thêm $7$ vào tất cả đầu mút nhóm thì phương sai mới bằng bao nhiêu?',
        steps: [
          'Ban đầu phương sai là $s^2 = 3^2 = 9$.',
          'Phép tịnh tiến toàn bộ dữ liệu thêm $7$ không làm thay đổi khoảng cách $x_i - \\overline{x}$, nên độ phân tán giữ nguyên.'
        ],
        answer: 'Phương sai mới vẫn bằng $9$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m3-02-a',
        question: 'Giá trị đại diện của nhóm $[15; 25)$ là số nào?',
        options: ['$10$', '$20$', '$25$', '$40$'],
        correctAnswer: 'B',
        explanation: 'Giá trị đại diện là trung bình cộng hai đầu mút: $\\frac{15 + 25}{2} = 20$.'
      },
      {
        id: 'cp-math12-m3-02-b',
        question: 'Khi nhân mọi đầu mút nhóm của một mẫu số liệu lên $4$ lần (giữ nguyên tần số), phương sai của mẫu mới gấp mấy lần phương sai cũ?',
        options: ['$2$ lần', '$4$ lần', '$8$ lần', '$16$ lần'],
        correctAnswer: 'D',
        explanation: 'Độ lệch chuẩn nhân $4$ lần thì phương sai nhân $4^2 = 16$ lần.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  }
];
