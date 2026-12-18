import type { TheoryBlock } from '@/data/schema';

export const math12Module5Theory: TheoryBlock[] = [
  {
    id: 'tb-math12-m5-01',
    courseId: 'grade12:math',
    moduleId: 'math12-m5',
    lessonIds: ['math12-kntt-l14'],
    outcomeIds: ['out-math12-m5-01'],
    questionTypeIds: ['math12-qt14'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-2'],
    title: 'Phương trình mặt phẳng và khoảng cách trong không gian Oxyz',
    objectives: [
      'Lập phương trình tổng quát mặt phẳng khi biết điểm đi qua và vectơ pháp tuyến hoặc hai vectơ chỉ phương.',
      'Nhận diện hai mặt phẳng song song, trùng, cắt hay vuông góc và tính khoảng cách từ điểm đến mặt phẳng.'
    ],
    content: [
      'Mỗi mặt phẳng $(P)$ trong không gian $Oxyz$ đều xác định duy nhất bởi một điểm $M_0(x_0; y_0; z_0) \\in (P)$ và một vectơ pháp tuyến $\\vec{n} = (A; B; C) \\ne \\vec{0}$ có giá vuông góc với $(P)$. Nếu biết cặp vectơ chỉ phương $\\vec{a}, \\vec{b}$ không cùng phương có giá song song hoặc nằm trên $(P)$, ta lấy tích có hướng $\\vec{n} = [\\vec{a}, \\vec{b}]$.',
      'Khi mặt phẳng cắt ba trục $Ox, Oy, Oz$ tại $A(a; 0; 0), B(0; b; 0), C(0; 0; c)$ với $abc \\ne 0$, ta có phương trình theo đoạn chắn $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$ (lưu ý vế phải bằng $1$).',
      'Để tính khoảng cách giữa hai mặt phẳng song song $(P)$ và $(Q)$, ta chọn một điểm $M \\in (P)$ bất kì rồi tính $d(M, (Q))$, hoặc đưa hai phương trình về cùng bộ hệ số $(A; B; C)$ rồi áp dụng $d((P), (Q)) = \\frac{|D_1 - D_2|}{\\sqrt{A^2 + B^2 + C^2}}$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m5-01-plane',
        label: 'Phương trình tổng quát và phương trình đoạn chắn',
        expression: 'A(x - x_0) + B(y - y_0) + C(z - z_0) = 0, \\qquad \\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1',
        variables: [
          { symbol: '\\vec{n} = (A; B; C)', meaning: 'Vectơ pháp tuyến của mặt phẳng ($A^2 + B^2 + C^2 > 0$)' },
          { symbol: 'a, b, c', meaning: 'Hoành độ, tung độ, cao độ các giao điểm trên ba trục tọa độ ($abc \\ne 0$)' }
        ],
        conditions: ['Hệ số $A, B, C$ không đồng thời bằng $0$']
      },
      {
        id: 'form-math12-m5-01-perp',
        label: 'Điều kiện vuông góc và song song của hai mặt phẳng',
        expression: '(P) \\perp (Q) \\Leftrightarrow A_1 A_2 + B_1 B_2 + C_1 C_2 = 0, \\qquad (P) \\parallel (Q) \\Leftrightarrow \\vec{n}_1 = k\\vec{n}_2 \\;\\text{và}\\; D_1 \\ne kD_2',
        variables: [
          { symbol: '\\vec{n}_1, \\vec{n}_2', meaning: 'Hai vectơ pháp tuyến của $(P)$ và $(Q)$' }
        ],
        conditions: ['Nếu $D_1 = kD_2$ cùng tỉ lệ thì hai mặt phẳng trùng nhau']
      },
      {
        id: 'form-math12-m5-01-dist',
        label: 'Khoảng cách từ điểm $M(x_M; y_M; z_M)$ đến mặt phẳng $(P)$',
        expression: 'd(M, (P)) = \\frac{|Ax_M + By_M + Cz_M + D|}{\\sqrt{A^2 + B^2 + C^2}}',
        variables: [
          { symbol: 'M(x_M; y_M; z_M)', meaning: 'Điểm cần tính khoảng cách' }
        ],
        conditions: ['Tử số luôn có dấu giá trị tuyệt đối và mẫu số là độ dài VTPT']
      }
    ],
    keyPoints: [
      'Khi viết vectơ pháp tuyến từ phương trình tổng quát bị khuyết ẩn nào (chẳng hạn thiếu $y$), tọa độ tương ứng bằng $0$.',
      'Hai mặt phẳng song song có thể chọn chung vectơ pháp tuyến, chỉ khác hằng số tự do $D$.',
      'Không quên điều kiện $D_1 \\ne kD_2$ khi xét bài toán hai mặt phẳng song song có tham số.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m5-01-a',
        title: 'Viết phương trình mặt phẳng qua một điểm và biết VTPT',
        problem: 'Lập phương trình mặt phẳng $(P)$ đi qua $M(2; -1; 3)$ và nhận $\\vec{n} = (1; 3; -2)$ làm vectơ pháp tuyến.',
        steps: [
          'Áp dụng công thức $1(x - 2) + 3(y - (-1)) - 2(z - 3) = 0$.',
          'Khai triển và rút gọn: $x - 2 + 3y + 3 - 2z + 6 = 0 \\Leftrightarrow x + 3y - 2z + 7 = 0$.'
        ],
        answer: '$(P): x + 3y - 2z + 7 = 0$.'
      },
      {
        id: 'ex-math12-m5-01-b',
        title: 'Tính khoảng cách từ điểm đến mặt phẳng',
        problem: 'Tính khoảng cách từ điểm $N(1; -2; 4)$ tới mặt phẳng $(P): 2x - 2y + z + 5 = 0$.',
        steps: [
          'Thay tọa độ điểm $N$ vào vế trái của $(P)$: $|2(1) - 2(-2) + 4 + 5| = |2 + 4 + 4 + 5| = 15$.',
          'Chia cho độ dài VTPT $\\sqrt{2^2 + (-2)^2 + 1^2} = \\sqrt{9} = 3$.'
        ],
        answer: '$d(N, (P)) = \\frac{15}{3} = 5$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m5-01-a',
        question: 'Mặt phẳng $(P): 3x - 4z + 5 = 0$ nhận vectơ nào dưới đây làm vectơ pháp tuyến?',
        options: ['$(3; 0; -4)$', '$(3; -4; 5)$', '$(3; -4; 0)$', '$(0; 3; -4)$'],
        correctAnswer: 'A',
        explanation: 'Hệ số của $x, y, z$ lần lượt là $3, 0, -4$ nên một VTPT là $(3; 0; -4)$.'
      },
      {
        id: 'cp-math12-m5-01-b',
        question: 'Khoảng cách giữa hai mặt phẳng song song $(P): x - 2y + 2z - 1 = 0$ và $(Q): x - 2y + 2z + 8 = 0$ là:',
        options: ['$7$', '$3$', '$9$', '$\\frac{7}{3}$'],
        correctAnswer: 'B',
        explanation: 'Áp dụng $\\frac{|-1 - 8|}{\\sqrt{1 + 4 + 4}} = \\frac{9}{3} = 3$.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-math12-m5-02',
    courseId: 'grade12:math',
    moduleId: 'math12-m5',
    lessonIds: ['math12-kntt-l15'],
    outcomeIds: ['out-math12-m5-02'],
    questionTypeIds: ['math12-qt15'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-2'],
    title: 'Phương trình đường thẳng và vị trí tương đối trong Oxyz',
    objectives: [
      'Thiết lập thành thạo phương trình tham số và phương trình chính tắc của đường thẳng trong không gian.',
      'Phân loại 4 vị trí tương đối của hai đường thẳng, tìm giao điểm với mặt phẳng và hình chiếu vuông góc.'
    ],
    content: [
      'Đường thẳng $\\Delta$ đi qua điểm $M_0(x_0; y_0; z_0)$ và có vectơ chỉ phương $\\vec{u} = (a; b; c) \\ne \\vec{0}$ có phương trình tham số $x = x_0 + at,\\; y = y_0 + bt,\\; z = z_0 + ct$ ($t \\in \\mathbb{R}$). Nếu đồng thời $a \\ne 0, b \\ne 0, c \\ne 0$, ta mới được viết phương trình chính tắc $\\frac{x - x_0}{a} = \\frac{y - y_0}{b} = \\frac{z - z_0}{c}$.',
      'Khi đường thẳng nằm song song hoặc vuông góc với các mặt phẳng đặc biệt (chẳng hạn chứa một tọa độ của VTCP bằng $0$), tuyệt đối không đặt số $0$ ở mẫu phương trình chính tắc mà chuyển hẳn sang phương trình tham số.',
      'Để xét vị trí tương đối giữa $d_1$ (qua $M_1$, VTCP $\\vec{u}_1$) và $d_2$ (qua $M_2$, VTCP $\\vec{u}_2$): nếu $\\vec{u}_1, \\vec{u}_2$ cùng phương thì chỉ có thể trùng nhau ($M_1 \\in d_2$) hoặc song song ($M_1 \\notin d_2$); nếu không cùng phương thì giải hệ tọa độ chung theo hai tham số $(t, s)$ để phân biệt cắt nhau (hệ có đúng 1 nghiệm) và chéo nhau (hệ vô nghiệm).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m5-02-param',
        label: 'Phương trình tham số đường thẳng $\\Delta$',
        expression: 'x = x_0 + at,\\quad y = y_0 + bt,\\quad z = z_0 + ct \\quad (t \\in \\mathbb{R})',
        variables: [
          { symbol: 'M_0(x_0; y_0; z_0)', meaning: 'Một điểm cố định thuộc đường thẳng' },
          { symbol: '\\vec{u} = (a; b; c)', meaning: 'Vectơ chỉ phương khác $\\vec{0}$' }
        ],
        conditions: ['Dùng được cho mọi đường thẳng kể cả khi có thành phần $a, b$ hoặc $c$ bằng $0$']
      },
      {
        id: 'form-math12-m5-02-canon',
        label: 'Phương trình chính tắc đường thẳng $\\Delta$',
        expression: '\\frac{x - x_0}{a} = \\frac{y - y_0}{b} = \\frac{z - z_0}{c}',
        variables: [
          { symbol: 'a, b, c', meaning: 'Ba tọa độ đều khác $0$ của vectơ chỉ phương' }
        ],
        conditions: ['Điều kiện bắt buộc: $abc \\ne 0$ (không chia cho $0$)']
      },
      {
        id: 'form-math12-m5-02-proj',
        label: 'Điều kiện tìm hình chiếu vuông góc $H$ của $A$ lên $d$',
        expression: 'H(x_0 + at;\\; y_0 + bt;\\; z_0 + ct) \\in d \\quad \\text{và} \\quad \\overrightarrow{AH}\\cdot\\vec{u}_d = 0',
        variables: [
          { symbol: 't', meaning: 'Tham số xác định duy nhất chân đường vuông góc $H$' }
        ],
        conditions: ['Áp dụng tương tự để tìm giao điểm $d \\cap (P)$ bằng cách thế PTTS của $d$ vào $(P)$']
      }
    ],
    keyPoints: [
      'Một đường thẳng vuông góc với mặt phẳng $(P)$ thì nhận vectơ pháp tuyến $\\vec{n}_P$ làm vectơ chỉ phương.',
      'Để kiểm tra điểm $A$ có thuộc đường thẳng dạng chính tắc hay không, thay tọa độ $A$ vào 3 tỉ số xem chúng có bằng nhau cả ba không.',
      'Khi giải hệ giao điểm $d_1 \\cap d_2$, giải từ 2 phương trình đầu tìm $(t, s)$ rồi bắt buộc thay lại vào phương trình thứ 3 để kiểm chứng cắt hay chéo.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m5-02-a',
        title: 'Lập phương trình tham số đường thẳng đi qua hai điểm',
        problem: 'Viết phương trình tham số đường thẳng $AB$ biết $A(1; -2; 3)$ và $B(3; 0; -1)$.',
        steps: [
          'Tính vectơ chỉ phương: $\\overrightarrow{AB} = (2; 2; -4)$, rút gọn bằng cách chia cho $2$ được $\\vec{u} = (1; 1; -2)$.',
          'Chọn điểm đi qua $A(1; -2; 3)$ để viết phương trình tham số.'
        ],
        answer: '$x = 1 + t,\\; y = -2 + t,\\; z = 3 - 2t\\;(t \\in \\mathbb{R})$.'
      },
      {
        id: 'ex-math12-m5-02-b',
        title: 'Xét vị trí tương đối giữa hai đường thẳng',
        problem: 'Xét vị trí tương đối của $d_1: \\frac{x - 1}{2} = \\frac{y}{1} = \\frac{z + 2}{-1}$ và $d_2: x = 3 + 4t,\\; y = 1 + 2t,\\; z = -3 - 2t$.',
        steps: [
          'So sánh hai VTCP: $\\vec{u}_1 = (2; 1; -1)$ và $\\vec{u}_2 = (4; 2; -2) = 2\\vec{u}_1$, nên hai vectơ cùng phương.',
          'Kiểm tra điểm $M_1(1; 0; -2) \\in d_1$ thay vào $d_2$: $3 + 4t = 1 \\Rightarrow t = -\\frac{1}{2}$, khi đó $y = 1 + 2(-\\frac{1}{2}) = 0$ và $z = -3 - 2(-\\frac{1}{2}) = -2$ khớp cả ba tọa độ.'
        ],
        answer: 'Do $M_1 \\in d_2$ và cùng phương nên $d_1$ và $d_2$ trùng nhau.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m5-02-a',
        question: 'Điểm nào thuộc đường thẳng $d: x = 2 - t,\\; y = 1 + 3t,\\; z = 4t$ ứng với tham số $t = 1$?',
        options: ['$(1; 4; 4)$', '$(2; 1; 4)$', '$(-1; 3; 4)$', '$(3; -2; -4)$'],
        correctAnswer: 'A',
        explanation: 'Thay $t = 1$ vào $d$: $x = 2 - 1 = 1$, $y = 1 + 3 = 4$, $z = 4$.'
      },
      {
        id: 'cp-math12-m5-02-b',
        question: 'Đường thẳng $d: \\frac{x + 2}{3} = \\frac{y - 1}{-1} = \\frac{z}{2}$ nhận vectơ nào làm vectơ chỉ phương?',
        options: ['$(-2; 1; 0)$', '$(3; -1; 2)$', '$(2; -1; 0)$', '$(3; 1; 2)$'],
        correctAnswer: 'B',
        explanation: 'Bộ ba số ở mẫu lần lượt là $(3; -1; 2)$ chính là một vectơ chỉ phương của $d$.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-math12-m5-03',
    courseId: 'grade12:math',
    moduleId: 'math12-m5',
    lessonIds: ['math12-kntt-l16'],
    outcomeIds: ['out-math12-m5-03'],
    questionTypeIds: ['math12-qt16'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-2'],
    title: 'Công thức tính góc trong không gian Oxyz',
    objectives: [
      'Ghi nhớ chính xác khi nào dùng hàm $\\cos$ (hai đường thẳng hoặc hai mặt phẳng) và khi nào dùng hàm $\\sin$ (đường thẳng với mặt phẳng).',
      'Tính được số đo góc hoặc tìm tham số thỏa góc cho trước mà không nhầm dấu trị tuyệt đối.'
    ],
    content: [
      'Góc giữa hai đường thẳng, giữa đường thẳng với mặt phẳng và giữa hai mặt phẳng trong hình học không gian luôn nhận giá trị trong đoạn $[0^\\circ; 90^\\circ]$, vì vậy tỉ số lượng giác $\\cos$ hoặc $\\sin$ ở vế phải luôn phải không âm (có dấu giá trị tuyệt đối ở tử số).',
      'Quy tắc nhớ nhanh tránh nhầm lẫn: cùng bản chất đối tượng (đường–đường dùng hai VTCP $\\vec{u}_1, \\vec{u}_2$; mặt–mặt dùng hai VTPT $\\vec{n}_1, \\vec{n}_2$) thì tính theo $\\cos$. Khi khác bản chất (đường thẳng dùng $\\vec{u}$ và mặt phẳng dùng $\\vec{n}$ vuông góc mặt phẳng), hai góc phụ nhau nên công thức góc $\\alpha$ chuyển sang $\\sin\\alpha = |\\cos(\\vec{u}, \\vec{n})|$.',
      'Trong bài toán thực tế (độ dốc mái nhà, góc nghiêng trụ tháp so với mặt đất), mặt phẳng nằm ngang chính là $(Oxy): z = 0$ có vectơ pháp tuyến chuẩn $\\vec{k} = (0; 0; 1)$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m5-03-lines',
        label: 'Góc giữa hai đường thẳng $d_1, d_2$',
        expression: '\\cos(d_1, d_2) = \\frac{|\\vec{u}_1\\cdot\\vec{u}_2|}{|\\vec{u}_1|\\cdot|\\vec{u}_2|}',
        variables: [
          { symbol: '\\vec{u}_1, \\vec{u}_2', meaning: 'Vectơ chỉ phương của $d_1$ và $d_2$' }
        ],
        conditions: ['$0^\\circ \\le (d_1, d_2) \\le 90^\\circ$']
      },
      {
        id: 'form-math12-m5-03-lineplane',
        label: 'Góc giữa đường thẳng $d$ và mặt phẳng $(P)$',
        expression: '\\sin(d, (P)) = \\frac{|\\vec{u}_d\\cdot\\vec{n}_P|}{|\\vec{u}_d|\\cdot|\\vec{n}_P|}',
        variables: [
          { symbol: '\\vec{u}_d', meaning: 'Vectơ chỉ phương của đường thẳng $d$' },
          { symbol: '\\vec{n}_P', meaning: 'Vectơ pháp tuyến của mặt phẳng $(P)$' }
        ],
        conditions: ['Dùng $\\sin$, không dùng $\\cos$; $0^\\circ \\le (d, (P)) \\le 90^\\circ$']
      },
      {
        id: 'form-math12-m5-03-planes',
        label: 'Góc giữa hai mặt phẳng $(P)$ và $(Q)$',
        expression: '\\cos((P), (Q)) = \\frac{|\\vec{n}_P\\cdot\\vec{n}_Q|}{|\\vec{n}_P|\\cdot|\\vec{n}_Q|}',
        variables: [
          { symbol: '\\vec{n}_P, \\vec{n}_Q', meaning: 'Vectơ pháp tuyến của hai mặt phẳng' }
        ],
        conditions: ['Nếu $\\vec{n}_P\\cdot\\vec{n}_Q = 0$ thì góc bằng $90^\\circ$ (vuông góc)']
      }
    ],
    keyPoints: [
      'Đường với mặt luôn dùng $\\sin$, đường với đường và mặt với mặt dùng $\\cos$.',
      'Luôn bọc dấu trị tuyệt đối $|\\vec{a}\\cdot\\vec{b}|$ trên tử để góc luôn nhọn hoặc vuông.',
      'Ba mặt phẳng tọa độ $(Oxy), (Oyz), (Ozx)$ có VTPT đơn giản lần lượt là $\\vec{k}=(0;0;1)$, $\\vec{i}=(1;0;0)$, $\\vec{j}=(0;1;0)$.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m5-03-a',
        title: 'Tính góc giữa đường thẳng và mặt phẳng',
        problem: 'Tính góc giữa đường thẳng $d$ có vectơ chỉ phương $\\vec{u} = (1; 1; 0)$ và mặt phẳng $(P): x + z - 2 = 0$.',
        steps: [
          'Lấy VTPT của mặt phẳng là $\\vec{n} = (1; 0; 1)$. Tính độ dài $|\\vec{u}| = \\sqrt{2}$ và $|\\vec{n}| = \\sqrt{2}$.',
          'Áp dụng công thức $\\sin(d, (P)) = \\frac{|1\\cdot 1 + 1\\cdot 0 + 0\\cdot 1|}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2}$.'
        ],
        answer: 'Góc giữa $d$ và $(P)$ bằng $30^\\circ$.'
      },
      {
        id: 'ex-math12-m5-03-b',
        title: 'Tính góc giữa hai mặt phẳng',
        problem: 'Tính góc giữa hai mặt phẳng $(P): x + \\sqrt{3}z - 1 = 0$ và mặt phẳng tọa độ $(Oxy): z = 0$.',
        steps: [
          'Vectơ pháp tuyến của $(P)$ là $\\vec{n}_P = (1; 0; \\sqrt{3})$ ($|\\vec{n}_P| = 2$); của $(Oxy)$ là $\\vec{k} = (0; 0; 1)$.',
          'Áp dụng $\\cos\\varphi = \\frac{|0 + 0 + \\sqrt{3}|}{2\\cdot 1} = \\frac{\\sqrt{3}}{2}$.'
        ],
        answer: 'Góc giữa hai mặt phẳng bằng $30^\\circ$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m5-03-a',
        question: 'Góc giữa hai đường thẳng có vectơ chỉ phương $\\vec{u}_1 = (1; -1; 0)$ và $\\vec{u}_2 = (1; 1; 2)$ bằng:',
        options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
        correctAnswer: 'D',
        explanation: 'Tích vô hướng $\\vec{u}_1\\cdot\\vec{u}_2 = 1 - 1 + 0 = 0$, nên hai đường thẳng vuông góc ($90^\\circ$).'
      },
      {
        id: 'cp-math12-m5-03-b',
        question: 'Góc giữa mặt phẳng $(P): 3x - 4y + 1 = 0$ và mặt phẳng $(Oxy)$ bằng:',
        options: ['$0^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
        correctAnswer: 'D',
        explanation: '$\\vec{n}_P = (3; -4; 0)$ vuông góc với $\\vec{k} = (0; 0; 1)$, do đó $(P) \\perp (Oxy)$ và góc bằng $90^\\circ$.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-math12-m5-04',
    courseId: 'grade12:math',
    moduleId: 'math12-m5',
    lessonIds: ['math12-kntt-l17'],
    outcomeIds: ['out-math12-m5-04'],
    questionTypeIds: ['math12-qt17'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-2'],
    title: 'Phương trình mặt cầu và các bài toán hình học liên quan',
    objectives: [
      'Xác định đúng tâm, bán kính từ hai dạng phương trình mặt cầu và kiểm tra điều kiện tồn tại mặt cầu.',
      'Lập phương trình mặt cầu qua các điều kiện đi qua điểm, đường kính $AB$, tiếp xúc mặt phẳng hay mặt cầu ngoại tiếp.'
    ],
    content: [
      'Trong không gian $Oxyz$, mặt cầu $(S)$ tâm $I(a; b; c)$, bán kính $R > 0$ có phương trình chính tắc $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$. Khi khai triển, ta thu được dạng tổng quát $x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0$ với điều kiện bắt buộc $a^2 + b^2 + c^2 - d > 0$ và $R = \\sqrt{a^2 + b^2 + c^2 - d}$.',
      'Xét vị trí tương đối giữa điểm $M$ và mặt cầu $(S)$: so sánh khoảng cách $IM$ với $R$ ($IM < R$: nằm trong, $IM = R$: thuộc mặt cầu, $IM > R$: nằm ngoài). Khi $M$ nằm ngoài $(S)$, mọi điểm $N \\in (S)$ có $IM - R \\le MN \\le IM + R$.',
      'Khi mặt phẳng $(P)$ cắt mặt cầu $(S)$ với khoảng cách $d = d(I, (P)) < R$, giao tuyến là đường tròn tâm $H$ (hình chiếu của $I$ lên $(P)$) và bán kính $r = \\sqrt{R^2 - d^2}$. Nếu $d = R$ thì $(P)$ tiếp xúc với mặt cầu $(S)$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m5-04-std',
        label: 'Hai dạng phương trình mặt cầu tâm $I(a; b; c)$, bán kính $R$',
        expression: '(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2, \\qquad x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0',
        variables: [
          { symbol: '(a; b; c)', meaning: 'Tọa độ tâm $I$ (bằng hệ số bậc nhất chia cho $-2$)' },
          { symbol: 'R', meaning: 'Bán kính $R = \\sqrt{a^2 + b^2 + c^2 - d}$' }
        ],
        conditions: ['Điều kiện tồn tại mặt cầu ở dạng khai triển là $a^2 + b^2 + c^2 - d > 0$']
      },
      {
        id: 'form-math12-m5-04-sec',
        label: 'Đường tròn giao tuyến và tiếp xúc mặt phẳng',
        expression: 'r = \\sqrt{R^2 - d^2}\\;\\text{khi}\\; d < R, \\qquad \\text{tiếp xúc} \\Leftrightarrow d(I, (P)) = R',
        variables: [
          { symbol: 'd', meaning: 'Khoảng cách từ tâm $I$ tới mặt phẳng $(P)$' },
          { symbol: 'r', meaning: 'Bán kính đường tròn giao tuyến' }
        ],
        conditions: ['Khoảng cách từ tâm $I(a;b;c)$ tới $(Oxy), (Oyz), (Ozx)$ lần lượt là $|c|, |a|, |b|$']
      },
      {
        id: 'form-math12-m5-04-meas',
        label: 'Diện tích mặt cầu và thể tích khối cầu',
        expression: 'S = 4\\pi R^2, \\qquad V = \\frac{4}{3}\\pi R^3',
        variables: [
          { symbol: 'R', meaning: 'Bán kính mặt cầu' }
        ],
        conditions: ['Diện tích mặt cầu lớn gấp $4$ lần diện tích hình tròn lớn $\\pi R^2$']
      }
    ],
    keyPoints: [
      'Ở phương trình khai triển, chia hệ số $x, y, z$ cho $-2$ (đổi dấu rồi chia $2$), đừng quên kiểm tra vế phải trước khi đọc $a, b, c$.',
      'Mặt cầu nhận $AB$ làm đường kính có tâm là trung điểm $I$ của $AB$ và $R^2 = IA^2 = \\frac{AB^2}{4}$.',
      'Bốn điểm $O(0;0;0), A(a;0;0), B(0;b;0), C(0;0;c)$ tạo mặt cầu ngoại tiếp có $d = 0$ và tâm $I\\left(\\frac{a}{2}; \\frac{b}{2}; \\frac{c}{2}\\right)$.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m5-04-a',
        title: 'Xác định tâm và bán kính từ phương trình khai triển',
        problem: 'Tìm tâm $I$ và bán kính $R$ của mặt cầu $(S): x^2 + y^2 + z^2 + 6x - 2y + 4z - 2 = 0$.',
        steps: [
          'Chia các hệ số của $x, y, z$ cho $-2$: $a = -3$, $b = 1$, $c = -2$, nên tâm $I(-3; 1; -2)$ và $d = -2$.',
          'Tính $R = \\sqrt{(-3)^2 + 1^2 + (-2)^2 - (-2)} = \\sqrt{9 + 1 + 4 + 2} = \\sqrt{16} = 4$.'
        ],
        answer: 'Tâm $I(-3; 1; -2)$ và bán kính $R = 4$.'
      },
      {
        id: 'ex-math12-m5-04-b',
        title: 'Lập phương trình mặt cầu biết tâm và một điểm đi qua',
        problem: 'Viết phương trình mặt cầu tâm $I(1; 0; -2)$ đi qua điểm $A(4; 4; -2)$.',
        steps: [
          'Bán kính bằng khoảng cách $IA$: $R^2 = (4 - 1)^2 + (4 - 0)^2 + (-2 + 2)^2 = 9 + 16 + 0 = 25$.',
          'Thay tâm và $R^2$ vào dạng chính tắc.'
        ],
        answer: '$(x - 1)^2 + y^2 + (z + 2)^2 = 25$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m5-04-a',
        question: 'Mặt cầu $(x + 1)^2 + (y - 4)^2 + z^2 = 9$ có tâm và bán kính lần lượt là:',
        options: ['$I(-1; 4; 0),\\; R = 3$', '$I(1; -4; 0),\\; R = 3$', '$I(-1; 4; 0),\\; R = 9$', '$I(1; -4; 0),\\; R = 9$'],
        correctAnswer: 'A',
        explanation: 'Đổi dấu trong bình phương được $I(-1; 4; 0)$ và $R = \\sqrt{9} = 3$.'
      },
      {
        id: 'cp-math12-m5-04-b',
        question: 'Bán kính của mặt cầu tâm $I(2; 1; -3)$ tiếp xúc với mặt phẳng tọa độ $(Oyz)$ bằng:',
        options: ['$1$', '$2$', '$3$', '$\\sqrt{14}$'],
        correctAnswer: 'B',
        explanation: 'Mặt phẳng $(Oyz)$ có phương trình $x = 0$, nên $R = d(I, (Oyz)) = |x_I| = 2$.'
      }
    ],
    orderIndex: 4,
    reviewStatus: 'source_checked'
  }
];
