import type { TheoryBlock } from '@/data/schema';

export const math12Module6Theory: TheoryBlock[] = [
  {
    id: 'tb-math12-m6-01',
    courseId: 'grade12:math',
    moduleId: 'math12-m6',
    lessonIds: ['math12-kntt-l18'],
    outcomeIds: ['out-math12-m6-01'],
    questionTypeIds: ['math12-qt18'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-2'],
    title: 'Xác suất có điều kiện và công thức nhân xác suất',
    objectives: [
      'Hiểu bản chất xác suất có điều kiện $P(A \\mid B)$ như phép thu hẹp không gian mẫu về đúng biến cố điều kiện $B$.',
      'Vận dụng thành thạo công thức nhân xác suất cho hai lần thử liên tiếp và đọc đúng bảng thống kê hai chiều.'
    ],
    content: [
      'Cho hai biến cố $A$ và $B$ với $P(B) > 0$. Xác suất để biến cố $A$ xảy ra khi biết chắc chắn biến cố $B$ đã xảy ra được gọi là xác suất của $A$ với điều kiện $B$, kí hiệu $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$. Về mặt đếm, ta thu hẹp không gian mẫu từ $\\Omega$ xuống tập con $B$: $P(A \\mid B) = \\frac{n(A \\cap B)}{n(B)}$.',
      'Từ định nghĩa rút ra công thức nhân xác suất: $P(A \\cap B) = P(B)\\cdot P(A \\mid B) = P(A)\\cdot P(B \\mid A)$. Riêng khi $A$ và $B$ là hai biến cố độc lập (việc xảy ra của $B$ không ảnh hưởng đến $A$), ta có $P(A \\mid B) = P(A)$ và $P(A \\cap B) = P(A)\\cdot P(B)$.',
      'Với một biến cố điều kiện cố định $B$, quy tắc biến cố đối vẫn giữ nguyên: $P(\\overline{A} \\mid B) = 1 - P(A \\mid B)$. Lưu ý quan trọng: nói chung $P(A \\mid B) \\ne P(B \\mid A)$, không được đổi chỗ hai biến cố.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m6-01-def',
        label: 'Định nghĩa xác suất có điều kiện $P(A \\mid B)$',
        expression: 'P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{n(A \\cap B)}{n(B)} \\qquad (P(B) > 0)',
        variables: [
          { symbol: 'B', meaning: 'Biến cố điều kiện đã xảy ra (đứng sau dấu gạch đứng)' },
          { symbol: 'A \\cap B', meaning: 'Biến cố cả $A$ và $B$ cùng đồng thời xảy ra' }
        ],
        conditions: ['Mẫu số luôn là $P(B)$ của biến cố điều kiện sau dấu gạch đứng']
      },
      {
        id: 'form-math12-m6-01-mult',
        label: 'Công thức nhân xác suất và trường hợp độc lập',
        expression: 'P(A \\cap B) = P(A)\\cdot P(B \\mid A) = P(B)\\cdot P(A \\mid B), \\qquad A, B\\;\\text{độc lập} \\Leftrightarrow P(A \\mid B) = P(A)',
        variables: [
          { symbol: 'P(B \\mid A)', meaning: 'Xác suất xảy ra $B$ ở bước sau khi bước trước đã xảy ra $A$' }
        ],
        conditions: ['Rút không hoàn lại luôn dùng công thức nhân tổng quát $P(A)\\cdot P(B \\mid A)$']
      },
      {
        id: 'form-math12-m6-01-comp',
        label: 'Tính chất biến cố đối có điều kiện',
        expression: 'P(\\overline{A} \\mid B) = 1 - P(A \\mid B)',
        variables: [
          { symbol: '\\overline{A}', meaning: 'Biến cố đối của $A$' }
        ],
        conditions: ['Áp dụng khi hai xác suất giữ nguyên cùng một điều kiện $B$ phía sau']
      }
    ],
    keyPoints: [
      'Biến cố sau cụm từ "biết rằng..." đóng vai trò là $B$ (đứng ở mẫu số).',
      'Khi đọc bảng phân loại 2x2, bỏ toàn bộ các hàng/cột không thỏa điều kiện $B$ để lấy tổng thu gọn $n(B)$.',
      'Nếu không có thông tin độc lập, không tự ý nhân $P(A)\\cdot P(B)$ mà phải xét $P(B \\mid A)$ hoặc dùng cộng–trừ hợp.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m6-01-a',
        title: 'Phân biệt $P(A \\mid B)$ và $P(B \\mid A)$ qua công thức',
        problem: 'Cho hai biến cố $A, B$ có $P(A) = 0{,}5$, $P(B) = 0{,}4$ và $P(A \\cap B) = 0{,}2$. Tính $P(A \\mid B)$ và $P(B \\mid A)$.',
        steps: [
          'Tính $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0{,}2}{0{,}4} = 0{,}5$.',
          'Tính $P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0{,}2}{0{,}5} = 0{,}4$.'
        ],
        answer: '$P(A \\mid B) = 0{,}5$ và $P(B \\mid A) = 0{,}4$.'
      },
      {
        id: 'ex-math12-m6-01-b',
        title: 'Tính xác suất có điều kiện từ thống kê hai nhóm',
        problem: 'Một lớp gồm $40$ học sinh: $24$ bạn nam (trong đó $18$ bạn thích thể thao) và $16$ bạn nữ (trong đó $8$ bạn thích thể thao). Chọn ngẫu nhiên $1$ học sinh; biết em đó thích thể thao, tính xác suất em đó là nữ.',
        steps: [
          'Không gian mẫu thu gọn về nhóm "thích thể thao": tổng số học sinh thích thể thao là $n(B) = 18 + 8 = 26$.',
          'Số học sinh nữ thích thể thao là $n(A \\cap B) = 8$.'
        ],
        answer: '$P(A \\mid B) = \\frac{8}{26} = \\frac{4}{13}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m6-01-a',
        question: 'Cho hai biến cố $A, B$ thỏa $P(B) = 0{,}6$ và $P(A \\cap B) = 0{,}18$. Giá trị của $P(A \\mid B)$ là:',
        options: ['$0{,}3$', '$0{,}108$', '$0{,}42$', '$0{,}78$'],
        correctAnswer: 'A',
        explanation: '$P(A \\mid B) = \\frac{0{,}18}{0{,}6} = 0{,}3$.'
      },
      {
        id: 'cp-math12-m6-01-b',
        question: 'Nếu $A$ và $B$ là hai biến cố độc lập có $P(A) = 0{,}7$ và $P(B) = 0{,}5$ thì $P(A \\mid B)$ bằng:',
        options: ['$0{,}35$', '$0{,}5$', '$0{,}7$', '$0{,}2$'],
        correctAnswer: 'C',
        explanation: 'Vì $A$ và $B$ độc lập nên việc $B$ xảy ra không làm thay đổi xác suất của $A$: $P(A \\mid B) = P(A) = 0{,}7$.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-math12-m6-02',
    courseId: 'grade12:math',
    moduleId: 'math12-m6',
    lessonIds: ['math12-kntt-l19'],
    outcomeIds: ['out-math12-m6-02'],
    questionTypeIds: ['math12-qt19'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-2'],
    title: 'Công thức xác suất toàn phần và công thức Bayes',
    objectives: [
      'Phân hoạch đúng bài toán nhiều giai đoạn bằng sơ đồ hình cây để tính xác suất toàn phần $P(B)$.',
      'Áp dụng công thức Bayes cập nhật xác suất nguyên nhân sau khi đã quan sát được kết quả ở giai đoạn sau.'
    ],
    content: [
      'Khi một phép thử diễn ra qua hai bước nối tiếp — bước 1 chia thành hai biến cố đối lập $A$ và $\\overline{A}$ (hoặc nhiều nhánh rời nhau bao phủ toàn bộ không gian mẫu), bước 2 xét sự xảy ra của biến cố $B$ trên từng nhánh — ta tính xác suất tổng hợp $P(B)$ theo công thức xác suất toàn phần: $P(B) = P(A)\\cdot P(B \\mid A) + P(\\overline{A})\\cdot P(B \\mid \\overline{A})$.',
      'Chiều ngược lại là bài toán hậu nghiệm (công thức Bayes): giả sử ta đã quan sát thấy $B$ xảy ra ở bước 2 (ví dụ: sản phẩm kiểm tra bị lỗi, xét nghiệm cho dương tính), ta muốn biết khả năng biến cố $A$ ở bước 1 là nguyên nhân gây ra $B$. Khi đó $P(A \\mid B) = \\frac{P(A)\\cdot P(B \\mid A)}{P(B)}$.',
      'Cách tư duy trực quan nhất là vẽ sơ đồ hình cây hai tầng: mỗi lá nhận tích xác suất dọc theo đường đi từ gốc đến lá đó; tổng các lá mang nhãn $B$ cho $P(B)$, còn công thức Bayes chính là tỉ số giữa nhánh $(A \\to B)$ và tổng các nhánh dẫn tới $B$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m6-02-total',
        label: 'Công thức xác suất toàn phần',
        expression: 'P(B) = P(A)\\cdot P(B \\mid A) + P(\\overline{A})\\cdot P(B \\mid \\overline{A})',
        variables: [
          { symbol: 'P(A), P(\\overline{A})', meaning: 'Trọng số xác suất ban đầu của hai nhóm phân hoạch ($P(A) + P(\\overline{A}) = 1$)' },
          { symbol: 'P(B \\mid A), P(B \\mid \\overline{A})', meaning: 'Xác suất xảy ra $B$ trong mỗi nhánh' }
        ],
        conditions: ['Tổng quát cho $n$ nhánh xung khắc đầy đủ: $P(B) = \\sum_{i=1}^n P(A_i)P(B \\mid A_i)$']
      },
      {
        id: 'form-math12-m6-02-bayes',
        label: 'Công thức Bayes (suy ngược nguyên nhân)',
        expression: 'P(A \\mid B) = \\frac{P(A)\\cdot P(B \\mid A)}{P(B)} = \\frac{P(A)\\cdot P(B \\mid A)}{P(A)\\cdot P(B \\mid A) + P(\\overline{A})\\cdot P(B \\mid \\overline{A})}',
        variables: [
          { symbol: 'P(A \\mid B)', meaning: 'Xác suất hậu nghiệm cần tìm sau khi biết $B$ xảy ra' }
        ],
        conditions: ['Mẫu số chính là xác suất toàn phần $P(B) > 0$']
      }
    ],
    keyPoints: [
      'Không được cộng trực tiếp $P(B \\mid A) + P(B \\mid \\overline{A})$ vì hai xác suất này thuộc hai không gian mẫu con khác nhau.',
      'Trong sàng lọc y tế, cần phân biệt "dương tính khi bị bệnh" $P(+ \\mid \\text{Bệnh})$ với "bị bệnh khi dương tính" $P(\\text{Bệnh} \\mid +)$ — hai giá trị này chênh lệch rất lớn nếu tỉ lệ bệnh hiếm thấp.',
      'Luôn kiểm tra tổng hai xác suất hậu nghiệm cùng một điều kiện: $P(A \\mid B) + P(\\overline{A} \\mid B) = 1$.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m6-02-a',
        title: 'Tính xác suất toàn phần cho hai dây chuyền sản xuất',
        problem: 'Hai máy $M_1, M_2$ sản xuất lần lượt $70\\%$ và $30\\%$ tổng sản lượng của một xưởng; tỉ lệ phế phẩm tương ứng là $1\\%$ và $4\\%$. Chọn ngẫu nhiên $1$ sản phẩm, tính xác suất chọn được phế phẩm.',
        steps: [
          'Gọi $A$ là biến cố sản phẩm do $M_1$ làm ($P(A) = 0{,}7$, $P(\\overline{A}) = 0{,}3$) và $H$ là biến cố sản phẩm bị hỏng ($P(H \\mid A) = 0{,}01$, $P(H \\mid \\overline{A}) = 0{,}04$).',
          'Áp dụng công thức toàn phần: $P(H) = 0{,}7\\cdot 0{,}01 + 0{,}3\\cdot 0{,}04 = 0{,}007 + 0{,}012 = 0{,}019$.'
        ],
        answer: '$P(H) = 0{,}019$ (hay $1{,}9\\%$).'
      },
      {
        id: 'ex-math12-m6-02-b',
        title: 'Áp dụng công thức Bayes tìm nguồn gây phế phẩm',
        problem: 'Với dữ kiện ở ví dụ trên, nếu kiểm tra thấy sản phẩm lấy ra bị hỏng, tính xác suất sản phẩm đó do máy $M_2$ sản xuất.',
        steps: [
          'Cần tìm $P(\\overline{A} \\mid H)$. Tử số là nhánh qua $M_2$: $P(\\overline{A})\\cdot P(H \\mid \\overline{A}) = 0{,}3\\cdot 0{,}04 = 0{,}012$.',
          'Mẫu số là kết quả toàn phần $P(H) = 0{,}019$ vừa tính.'
        ],
        answer: '$P(\\overline{A} \\mid H) = \\frac{0{,}012}{0{,}019} = \\frac{12}{19} \\approx 0{,}632$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m6-02-a',
        question: 'Cho $P(A) = 0{,}3$, $P(B \\mid A) = 0{,}6$ và $P(B \\mid \\overline{A}) = 0{,}4$. Giá trị xác suất toàn phần $P(B)$ bằng:',
        options: ['$0{,}46$', '$0{,}50$', '$1{,}00$', '$0{,}18$'],
        correctAnswer: 'A',
        explanation: '$P(B) = 0{,}3\\cdot 0{,}6 + (1 - 0{,}3)\\cdot 0{,}4 = 0{,}18 + 0{,}28 = 0{,}46$.'
      },
      {
        id: 'cp-math12-m6-02-b',
        question: 'Biết hai biến cố $A$ và $H$ có $P(H) = 0{,}05$ và $P(A \\cap H) = 0{,}03$. Xác suất hậu nghiệm $P(A \\mid H)$ bằng:',
        options: ['$0{,}08$', '$0{,}20$', '$0{,}60$', '$0{,}80$'],
        correctAnswer: 'C',
        explanation: '$P(A \\mid H) = \\frac{P(A \\cap H)}{P(H)} = \\frac{0{,}03}{0{,}05} = 0{,}60$.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  }
];
