import type { TheoryBlock } from '@/data/schema';

export const math12Module4Theory: TheoryBlock[] = [
  {
    id: 'tb-math12-m4-01',
    courseId: 'grade12:math',
    moduleId: 'math12-m4',
    lessonIds: ['math12-kntt-l11'],
    outcomeIds: ['out-math12-m4-01'],
    questionTypeIds: ['math12-qt11'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-2'],
    title: 'Nguyên hàm của hàm số sơ cấp và điều kiện ban đầu',
    objectives: [
      'Ghi nhớ chính xác bảng nguyên hàm của hàm lũy thừa, phân thức, mũ và lượng giác cơ bản.',
      'Vận dụng tính chất tuyến tính, công thức hàm hợp bậc nhất $ax + b$ và tìm hằng số $C$ từ điều kiện $F(x_0) = y_0$.'
    ],
    content: [
      'Cho hàm số $f(x)$ xác định trên khoảng $K$. Hàm số $F(x)$ được gọi là một nguyên hàm của $f(x)$ trên $K$ nếu $F\'(x) = f(x)$ với mọi $x \\in K$. Nếu $F(x)$ là một nguyên hàm thì mọi nguyên hàm khác đều có dạng $F(x) + C$ ($C \\in \\mathbb{R}$), gọi chung là họ nguyên hàm $\\int f(x)\\,dx$.',
      'Khi lấy nguyên hàm của biểu thức phức tạp, trước hết ta khai triển hoặc tách phân thức thành tổng hiệu các hàm sơ cấp, sau đó mới áp dụng bảng nguyên hàm. Đặc biệt chú ý dấu lượng giác ($\\int \\sin x\\,dx = -\\cos x + C$) và nhớ chia cho hệ số $a$ khi gặp biến $ax + b$.',
      'Trong bài toán có điều kiện ban đầu (như biết $F(x_0) = y_0$, hoặc biết gia tốc $a(t)$ và vận tốc lúc $t = 0$), ta tìm họ nguyên hàm chứa $C$ rồi thế $x_0, y_0$ để xác định duy nhất hằng số $C$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m4-01-basic',
        label: 'Nguyên hàm hàm lũy thừa, phân thức và hàm mũ',
        expression: '\\int x^\\alpha\\,dx = \\frac{x^{\\alpha + 1}}{\\alpha + 1} + C\\;(\\alpha \\ne -1), \\qquad \\int \\frac{1}{x}\\,dx = \\ln|x| + C, \\qquad \\int e^x\\,dx = e^x + C',
        variables: [
          { symbol: '\\alpha', meaning: 'Số mũ thực khác $-1$' },
          { symbol: 'C', meaning: 'Hằng số tùy ý thuộc $\\mathbb{R}$' }
        ],
        conditions: ['Xét trên khoảng xác định của hàm số (ví dụ $x \\ne 0$ với $\\frac{1}{x}$)']
      },
      {
        id: 'form-math12-m4-01-trig',
        label: 'Nguyên hàm lượng giác và hàm mũ cơ số $a$',
        expression: '\\int \\sin x\\,dx = -\\cos x + C, \\qquad \\int \\cos x\\,dx = \\sin x + C, \\qquad \\int a^x\\,dx = \\frac{a^x}{\\ln a} + C',
        variables: [
          { symbol: 'a', meaning: 'Cơ số dương khác $1$' }
        ],
        conditions: ['$0 < a \\ne 1$; với $\\int \\frac{1}{\\cos^2 x}\\,dx = \\tan x + C$ và $\\int \\frac{1}{\\sin^2 x}\\,dx = -\\cot x + C$']
      },
      {
        id: 'form-math12-m4-01-linear',
        label: 'Công thức nguyên hàm hàm hợp bậc nhất $ax + b$',
        expression: '\\int f(ax + b)\\,dx = \\frac{1}{a}F(ax + b) + C \\qquad (a \\ne 0)',
        variables: [
          { symbol: 'F', meaning: 'Một nguyên hàm của $f$' },
          { symbol: 'a', meaning: 'Hệ số của $x$ khác $0$' }
        ],
        conditions: ['Luôn chia thêm cho $a$ để bù hệ số đạo hàm trong']
      }
    ],
    keyPoints: [
      'Đạo hàm $\\sin x$ ra $+\\cos x$, nhưng nguyên hàm $\\sin x$ ra $-\\cos x$ (tránh ngược dấu).',
      'Với căn thức như $x\\sqrt{x}$ hay $\\frac{1}{\\sqrt{x}}$, viết về lũy thừa $x^\\alpha$ trước khi dùng công thức.',
      'Thay điều kiện $F(x_0) = y_0$ chú ý các giá trị đặc biệt $e^0 = 1$, $\\cos 0 = 1$, $\\ln 1 = 0$.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m4-01-a',
        title: 'Tìm họ nguyên hàm của tổng đa thức và hàm mũ hợp',
        problem: 'Tìm họ nguyên hàm của hàm số $f(x) = 4x^3 - 6x + e^{3x}$.',
        steps: [
          'Tách thành tổng hiệu các nguyên hàm sơ cấp: $\\int (4x^3 - 6x + e^{3x})\\,dx = 4\\int x^3\\,dx - 6\\int x\\,dx + \\int e^{3x}\\,dx$.',
          'Tính từng hạng tử và áp dụng hệ số $\\frac{1}{3}$ cho $e^{3x}$: $4\\cdot\\frac{x^4}{4} - 6\\cdot\\frac{x^2}{2} + \\frac{1}{3}e^{3x} + C$.'
        ],
        answer: '$\\int f(x)\\,dx = x^4 - 3x^2 + \\frac{1}{3}e^{3x} + C$.'
      },
      {
        id: 'ex-math12-m4-01-b',
        title: 'Tìm nguyên hàm thỏa mãn điều kiện ban đầu',
        problem: 'Trên $(-\\frac{\\pi}{2}; \\frac{\\pi}{2})$, tìm nguyên hàm $F(x)$ của $f(x) = \\frac{2}{\\cos^2 x} + 1$ biết $F(0) = 5$. Tính $F(\\frac{\\pi}{4})$.',
        steps: [
          'Tìm họ nguyên hàm: $F(x) = 2\\tan x + x + C$.',
          'Thay $x = 0$: $F(0) = 2\\tan 0 + 0 + C = 5 \\Rightarrow C = 5$, nên $F(x) = 2\\tan x + x + 5$.'
        ],
        answer: '$F(\\frac{\\pi}{4}) = 2\\cdot 1 + \\frac{\\pi}{4} + 5 = 7 + \\frac{\\pi}{4}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m4-01-a',
        question: 'Họ nguyên hàm của hàm số $f(x) = 5x^4 - 2\\sin x$ trên $\\mathbb{R}$ là:',
        options: ['$x^5 + 2\\cos x + C$', '$x^5 - 2\\cos x + C$', '$20x^3 - 2\\cos x + C$', '$5x^5 + 2\\cos x + C$'],
        correctAnswer: 'A',
        explanation: 'Ta có $\\int 5x^4\\,dx = x^5$ và $\\int (-2\\sin x)\\,dx = +2\\cos x$, do đó kết quả là $x^5 + 2\\cos x + C$.'
      },
      {
        id: 'cp-math12-m4-01-b',
        question: 'Cho $F(x)$ là nguyên hàm của $f(x) = 3e^{3x}$ thỏa $F(0) = 2$. Giá trị $F(1)$ bằng:',
        options: ['$e^3$', '$e^3 + 1$', '$e^3 + 2$', '$3e^3 - 1$'],
        correctAnswer: 'B',
        explanation: '$F(x) = e^{3x} + C$. Vì $F(0) = e^0 + C = 1 + C = 2$ nên $C = 1$, suy ra $F(1) = e^3 + 1$.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-math12-m4-02',
    courseId: 'grade12:math',
    moduleId: 'math12-m4',
    lessonIds: ['math12-kntt-l12'],
    outcomeIds: ['out-math12-m4-02'],
    questionTypeIds: ['math12-qt12'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-2'],
    title: 'Tích phân xác định, tách cận và ý nghĩa thực tiễn',
    objectives: [
      'Tính chính xác tích phân bằng định lí Newton–Leibniz và vận dụng các tính chất chèn cận, đổi cận.',
      'Giải quyết bài toán tích phân hàm chứa trị tuyệt đối, hàm phân nhánh và tính quãng đường, lưu lượng.'
    ],
    content: [
      'Cho hàm số $f(x)$ liên tục trên đoạn $[a; b]$ và $F(x)$ là một nguyên hàm của $f(x)$ trên $[a; b]$. Khi đó tích phân từ $a$ đến $b$ được xác định bởi công thức Newton–Leibniz: $\\int_a^b f(x)\\,dx = F(b) - F(a)$.',
      'Khi gặp dấu giá trị tuyệt đối $\\int_a^b |g(x)|\\,dx$ hoặc hàm số cho bởi nhiều công thức, ta tuyệt đối không đưa dấu $|\\cdot|$ ra ngoài mà phải tìm nghiệm đổi dấu $g(x) = 0$ trên $(a; b)$ để chia nhỏ đoạn tích phân thành các khoảng mà biểu thức giữ nguyên một dấu.',
      'Theo ý nghĩa thực tiễn, nếu $v(t)$ là vận tốc (hay tốc độ thay đổi tức thời của một đại lượng $Q\'(t)$), thì tích phân $\\int_{t_1}^{t_2} v(t)\\,dt$ cho độ biến thiên tổng cộng của đại lượng đó trong khoảng thời gian $[t_1; t_2]$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m4-02-newton',
        label: 'Công thức Newton–Leibniz',
        expression: '\\int_a^b f(x)\\,dx = \\left.F(x)\\right|_a^b = F(b) - F(a)',
        variables: [
          { symbol: 'a, b', meaning: 'Cận dưới và cận trên của tích phân' },
          { symbol: 'F(x)', meaning: 'Một nguyên hàm bất kì của $f(x)$ trên $[a; b]$' }
        ],
        conditions: ['$f(x)$ liên tục trên $[a; b]$']
      },
      {
        id: 'form-math12-m4-02-props',
        label: 'Đảo cận và chèn cận tích phân',
        expression: '\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx, \\qquad \\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx',
        variables: [
          { symbol: 'c', meaning: 'Điểm trung gian chia đoạn tích phân' }
        ],
        conditions: ['Tính chất tuyến tính cho phép tách tổng, hiệu và đưa hằng số ra ngoài dấu tích phân']
      },
      {
        id: 'form-math12-m4-02-motion',
        label: 'Ý nghĩa quãng đường và tổng lượng biến thiên',
        expression: 'S = \\int_{t_1}^{t_2} |v(t)|\\,dt, \\qquad \\Delta Q = \\int_{t_1}^{t_2} Q\'(t)\\,dt',
        variables: [
          { symbol: 'v(t)', meaning: 'Vận tốc tức thời tại thời điểm $t$' },
          { symbol: 'Q\'(t)', meaning: 'Tốc độ thay đổi của đại lượng $Q$ theo thời gian' }
        ],
        conditions: ['Khi vật chuyển động theo một chiều ($v(t) \\ge 0$) thì $S = \\int_{t_1}^{t_2} v(t)\\,dt$']
      }
    ],
    keyPoints: [
      'Đảo ngược hai cận tích phân thì giá trị tích phân đổi dấu.',
      'Với hàm trị tuyệt đối hay hàm ghép nhánh, luôn tìm mốc chuyển công thức nằm giữa hai cận để tách tích phân.',
      'Khi thế cận dưới $x = 0$, nhớ kiểm tra các số hạng $e^0 = 1$, $\\cos 0 = 1$ thay vì bỏ qua như đa thức.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m4-02-a',
        title: 'Tách cận khử giá trị tuyệt đối',
        problem: 'Tính giá trị tích phân $I = \\int_0^4 |x - 2|\\,dx$.',
        steps: [
          'Giải $x - 2 = 0 \\Leftrightarrow x = 2 \\in (0; 4)$. Trên $[0; 2]$ thì $x - 2 \\le 0$; trên $[2; 4]$ thì $x - 2 \\ge 0$.',
          'Tách thành $I = \\int_0^2 (2 - x)\\,dx + \\int_2^4 (x - 2)\\,dx = \\left.\\left(2x - \\frac{x^2}{2}\\right)\\right|_0^2 + \\left.\\left(\\frac{x^2}{2} - 2x\\right)\\right|_2^4 = 2 + 2 = 4$.'
        ],
        answer: '$I = 4$.'
      },
      {
        id: 'ex-math12-m4-02-b',
        title: 'Tính quãng đường từ hàm vận tốc',
        problem: 'Một vật chuyển động thẳng với vận tốc $v(t) = 6 + 2t\\;(\\text{m/s})$. Tính quãng đường đi được trong khoảng thời gian từ $t = 1\\text{ s}$ đến $t = 4\\text{ s}$.',
        steps: [
          'Trên $[1; 4]$, $v(t) > 0$ nên $S = \\int_1^4 (6 + 2t)\\,dt$.',
          'Tính Newton–Leibniz: $S = \\left.(6t + t^2)\\right|_1^4 = (24 + 16) - (6 + 1) = 40 - 7 = 33\\text{ m}$.'
        ],
        answer: 'Quãng đường đi được là $33\\text{ m}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m4-02-a',
        question: 'Biết $\\int_0^2 f(x)\\,dx = 5$ và $\\int_2^5 f(x)\\,dx = -1$. Giá trị của $\\int_0^5 f(x)\\,dx$ là:',
        options: ['$4$', '$6$', '$-4$', '$-5$'],
        correctAnswer: 'A',
        explanation: 'Theo tính chất chèn cận: $\\int_0^5 f(x)\\,dx = \\int_0^2 f(x)\\,dx + \\int_2^5 f(x)\\,dx = 5 + (-1) = 4$.'
      },
      {
        id: 'cp-math12-m4-02-b',
        question: 'Giá trị của tích phân $\\int_0^1 (4x^3 + 1)\\,dx$ bằng:',
        options: ['$1$', '$2$', '$4$', '$5$'],
        correctAnswer: 'B',
        explanation: '$\\left.(x^4 + x)\\right|_0^1 = (1 + 1) - 0 = 2$.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-math12-m4-03',
    courseId: 'grade12:math',
    moduleId: 'math12-m4',
    lessonIds: ['math12-kntt-l13'],
    outcomeIds: ['out-math12-m4-03'],
    questionTypeIds: ['math12-qt13'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-2'],
    title: 'Diện tích hình phẳng và thể tích vật thể tròn xoay',
    objectives: [
      'Thiết lập đúng biểu thức tích phân tính diện tích miền phẳng giới hạn bởi một hoặc hai đồ thị hàm số.',
      'Tính được thể tích vật thể theo hàm diện tích thiết diện $S(x)$ và thể tích khối tròn xoay quay quanh trục $Ox$.'
    ],
    content: [
      'Hình phẳng giới hạn bởi đồ thị $y = f(x)$, $y = g(x)$ liên tục trên $[a; b]$ và hai đường thẳng $x = a, x = b$ có diện tích $S = \\int_a^b |f(x) - g(x)|\\,dx$. Nếu đề chưa cho sẵn hai cận, ta giải phương trình hoành độ giao điểm $f(x) = g(x)$ để lấy nghiệm nhỏ nhất làm $a$ và nghiệm lớn nhất làm $b$.',
      'Khi tính thể tích vật thể nằm giữa hai mặt phẳng $x = a, x = b$ có diện tích thiết diện vuông góc với trục $Ox$ là $S(x)$, ta lấy tích phân $V = \\int_a^b S(x)\\,dx$ (lưu ý không nhân thêm $\\pi$ nếu $S(x)$ đã là diện tích thật).',
      'Riêng với khối tròn xoay sinh ra khi quay hình thang cong $y = f(x), y = 0, x = a, x = b$ quanh trục $Ox$, thiết diện là hình tròn bán kính $|f(x)|$ nên $S(x) = \\pi f^2(x)$, suy ra $V = \\pi \\int_a^b f^2(x)\\,dx$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m4-03-area',
        label: 'Diện tích hình phẳng giới hạn bởi hai đường',
        expression: 'S = \\int_a^b |f(x) - g(x)|\\,dx',
        variables: [
          { symbol: 'a, b', meaning: 'Hai cận dọc hoặc nghiệm nhỏ nhất, lớn nhất của $f(x) = g(x)$' }
        ],
        conditions: ['Luôn xét dấu hiệu $f(x) - g(x)$ trên $[a; b]$ trước khi bỏ dấu giá trị tuyệt đối']
      },
      {
        id: 'form-math12-m4-03-section',
        label: 'Thể tích vật thể theo thiết diện $S(x)$',
        expression: 'V = \\int_a^b S(x)\\,dx',
        variables: [
          { symbol: 'S(x)', meaning: 'Diện tích thiết diện cắt bởi mặt phẳng vuông góc trục $Ox$ tại $x$' }
        ],
        conditions: ['$S(x)$ liên tục trên $[a; b]$']
      },
      {
        id: 'form-math12-m4-03-rot',
        label: 'Thể tích khối tròn xoay quanh trục $Ox$',
        expression: 'V = \\pi \\int_a^b f^2(x)\\,dx, \\qquad V_{\\text{vành}} = \\pi \\int_a^b |f^2(x) - g^2(x)|\\,dx',
        variables: [
          { symbol: 'f(x), g(x)', meaning: 'Các hàm số nằm cùng phía đối với trục $Ox$ trên $[a; b]$' }
        ],
        conditions: ['Cẩn thận phân biệt $\\left|f^2(x) - g^2(x)\\right|$ với $[f(x) - g(x)]^2$']
      }
    ],
    keyPoints: [
      'Với hai đồ thị cắt nhau tạo vùng khép kín, giải $f(x) = g(x)$ để tìm đủ hai cận tích phân.',
      'Thể tích hình khối bất kì theo thiết diện không tự động nhân $\\pi$; chỉ khối tròn xoay mới có hệ số $\\pi$.',
      'Khi quay miền kẹp giữa hai đường $y = f(x)$ và $y = g(x)$ cùng phía $Ox$, lấy hiệu bình phương $f^2(x) - g^2(x)$, không bình phương hiệu.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m4-03-a',
        title: 'Diện tích hình phẳng kẹp giữa parabol và đường thẳng',
        problem: 'Tính diện tích hình phẳng giới hạn bởi parabol $y = x^2$ và đường thẳng $y = 3x$.',
        steps: [
          'Tìm cận từ phương trình hoành độ giao điểm $x^2 = 3x \\Leftrightarrow x = 0$ hoặc $x = 3$.',
          'Trên $[0; 3]$ có $3x \\ge x^2$, nên $S = \\int_0^3 (3x - x^2)\\,dx = \\left.\\left(\\frac{3x^2}{2} - \\frac{x^3}{3}\\right)\\right|_0^3 = \\frac{27}{2} - 9 = \\frac{9}{2}$.'
        ],
        answer: '$S = \\frac{9}{2}$.'
      },
      {
        id: 'ex-math12-m4-03-b',
        title: 'Thể tích khối tròn xoay quay quanh $Ox$',
        problem: 'Quay hình phẳng giới hạn bởi $y = \\sqrt{x + 1}$, trục $Ox$, $x = 0$ và $x = 2$ quanh trục $Ox$. Tính thể tích thu được.',
        steps: [
          'Áp dụng công thức tròn xoay quanh $Ox$: $V = \\pi \\int_0^2 (\\sqrt{x + 1})^2\\,dx = \\pi \\int_0^2 (x + 1)\\,dx$.',
          'Tính tích phân: $V = \\pi\\left.\\left(\\frac{x^2}{2} + x\\right)\\right|_0^2 = \\pi(2 + 2) = 4\\pi$.'
        ],
        answer: '$V = 4\\pi$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m4-03-a',
        question: 'Diện tích hình phẳng giới hạn bởi $y = x^3$, trục hoành và $x = 0, x = 2$ là:',
        options: ['$2$', '$4$', '$8$', '$4\\pi$'],
        correctAnswer: 'B',
        explanation: 'Vì $x^3 \\ge 0$ trên $[0; 2]$ nên $S = \\int_0^2 x^3\\,dx = \\left.\\frac{x^4}{4}\\right|_0^2 = 4$.'
      },
      {
        id: 'cp-math12-m4-03-b',
        question: 'Quay hình chữ nhật giới hạn bởi $y = 2$, $y = 0$, $x = 1$ và $x = 4$ quanh trục $Ox$ tạo ra khối trụ có thể tích:',
        options: ['$6\\pi$', '$8\\pi$', '$12\\pi$', '$16\\pi$'],
        correctAnswer: 'C',
        explanation: '$V = \\pi \\int_1^4 2^2\\,dx = 4\\pi(4 - 1) = 12\\pi$.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];
