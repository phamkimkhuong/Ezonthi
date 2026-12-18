import type { TheoryBlock } from '@/data/schema';

export const math12Module1Theory: TheoryBlock[] = [
  {
    id: 'tb-math12-m1-01',
    courseId: 'grade12:math',
    moduleId: 'math12-m1',
    lessonIds: ['math12-kntt-l1'],
    outcomeIds: ['out-math12-m1-01'],
    questionTypeIds: ['math12-qt01'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-1'],
    title: 'Tính đơn điệu và cực trị của hàm số',
    objectives: [
      'Xét được chiều biến thiên (đồng biến, nghịch biến) dựa trên dấu của đạo hàm cấp một.',
      'Phân biệt chính xác điểm cực trị của hàm số ($x_0$), giá trị cực trị ($y_0$) và điểm cực trị của đồ thị ($M(x_0; y_0)$).'
    ],
    content: [
      'Cho hàm số $y = f(x)$ có đạo hàm trên khoảng $K$. Nếu $f^{\\prime}(x) \\ge 0$ với mọi $x \\in K$ và $f^{\\prime}(x) = 0$ chỉ tại một số hữu hạn điểm thì hàm số đồng biến trên $K$. Tương tự, nếu $f^{\\prime}(x) \\le 0$ trên $K$ (bằng $0$ tại hữu hạn điểm) thì hàm số nghịch biến trên $K$.',
      'Khi kết luận khoảng đơn điệu của hàm có điểm gián đoạn (như hàm phân thức), ta tuyệt đối không ghép các khoảng rời nhau bằng dấu hợp $\\cup$, mà phải liệt kê tách riêng từng khoảng bằng từ "và" hoặc dấu phẩy.',
      'Giả sử hàm số $f$ liên tục tại $x_0$ và có đạo hàm trên các khoảng quanh $x_0$. Nếu $f^{\\prime}(x)$ đổi dấu từ dương sang âm khi qua $x_0$ thì $x_0$ là điểm cực đại; nếu đổi dấu từ âm sang dương thì $x_0$ là điểm cực tiểu. Nếu tại $x_0$ hàm số không xác định (không liên tục) thì $x_0$ không phải là điểm cực trị dù đạo hàm có đổi dấu qua đó.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m1-01-monotonic',
        label: 'Dấu hiệu nhận biết tính đơn điệu',
        expression: 'f^{\\prime}(x) > 0 \\text{ trên } K \\Rightarrow f \\text{ đồng biến trên } K',
        variables: [
          { symbol: 'K', meaning: 'Khoảng, đoạn hoặc nửa khoảng thuộc tập xác định' },
          { symbol: 'f^{\\prime}(x)', meaning: 'Đạo hàm cấp một của hàm số $f$' }
        ],
        conditions: [
          'Hàm số có đạo hàm trên khoảng $K$',
          'Trường hợp $f^{\\prime}(x) \\ge 0$ vẫn đồng biến nếu $f^{\\prime}(x)=0$ chỉ tại hữu hạn điểm'
        ]
      },
      {
        id: 'form-math12-m1-01-extrema-sign',
        label: 'Điều kiện đạt cực trị tại $x_0$',
        expression: 'f^{\\prime}(x) \\text{ đổi dấu qua } x_0 \\text{ và } f \\text{ liên tục tại } x_0',
        variables: [
          { symbol: 'x_0', meaning: 'Hoành độ điểm cực trị của hàm số' },
          { symbol: 'y_0', meaning: 'Giá trị cực trị $y_0 = f(x_0)$' }
        ],
        conditions: [
          'Điểm $x_0$ bắt buộc phải thuộc tập xác định của hàm số',
          'Nghiệm bội chẵn của $f^{\\prime}(x)=0$ không làm đổi dấu nên không tạo cực trị'
        ]
      },
      {
        id: 'form-math12-m1-01-cubic-param',
        label: 'Hàm bậc ba đơn điệu trên $\\mathbb{R}$',
        expression: 'y = ax^3+bx^2+cx+d \\text{ đồng biến trên } \\mathbb{R} \\Leftrightarrow a>0 \\text{ và } b^2-3ac\\le 0',
        variables: [
          { symbol: 'a,b,c', meaning: 'Các hệ số của đa thức bậc ba ($a \\ne 0$)' }
        ],
        conditions: [
          'Để nghịch biến trên $\\mathbb{R}$, thay điều kiện $a>0$ thành $a<0$ và vẫn giữ $b^2-3ac \\le 0$'
        ]
      }
    ],
    keyPoints: [
      'Luôn tìm tập xác định trước khi lập bảng xét dấu đạo hàm.',
      'Viết riêng từng khoảng đơn điệu bằng chữ "và", không dùng ký hiệu hợp $\\cup$.',
      'Phân biệt câu hỏi: "điểm cực đại của hàm số" ($x_{\\text{CĐ}}$), "giá trị cực đại" ($y_{\\text{CĐ}}$) và "điểm cực đại của đồ thị" ($(x_{\\text{CĐ}}; y_{\\text{CĐ}})$).'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m1-01-a',
        title: 'Xét khoảng nghịch biến của hàm bậc ba',
        problem: 'Tìm khoảng nghịch biến của hàm số $y = x^3 - 3x^2 - 9x + 2$.',
        steps: [
          'Tập xác định $D = \\mathbb{R}$. Đạo hàm $y^{\\prime} = 3x^2 - 6x - 9 = 3(x + 1)(x - 3)$.',
          'Giải $y^{\\prime} = 0$ được $x = -1$ hoặc $x = 3$. Hệ số $a = 3 > 0$ nên $y^{\\prime} < 0$ khi $-1 < x < 3$.'
        ],
        answer: 'Hàm số nghịch biến trên khoảng $(-1; 3)$.'
      },
      {
        id: 'ex-math12-m1-01-b',
        title: 'Tính đơn điệu của hàm phân thức hữu tỉ',
        problem: 'Xét tính đồng biến của hàm số $y = \\frac{x + 2}{x - 3}$.',
        steps: [
          'Tập xác định $D = \\mathbb{R} \\setminus \\{3\\}$.',
          'Tính $y^{\\prime} = \\frac{1\\cdot(-3) - 2\\cdot 1}{(x - 3)^2} = \\frac{-5}{(x - 3)^2} < 0$ với mọi $x \\ne 3$.'
        ],
        answer: 'Hàm số nghịch biến trên các khoảng $(-\\infty; 3)$ và $(3; +\\infty)$.'
      },
      {
        id: 'ex-math12-m1-01-c',
        title: 'Tìm cực trị từ đạo hàm',
        problem: 'Tìm điểm cực đại và giá trị cực đại của hàm số $y = x^4 - 2x^2 + 3$.',
        steps: [
          'Đạo hàm $y^{\\prime} = 4x^3 - 4x = 4x(x^2 - 1) = 0 \\Leftrightarrow x \\in \\{-1, 0, 1\\}$.',
          'Đạo hàm cấp hai $y^{\\prime\\prime} = 12x^2 - 4$. Tại $x = 0$: $y^{\\prime\\prime}(0) = -4 < 0$ nên hàm đạt cực đại tại $x = 0$ với $y(0) = 3$.'
        ],
        answer: 'Điểm cực đại của hàm số là $x = 0$, giá trị cực đại là $y = 3$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m1-01-a',
        question: 'Cách kết luận nào sau đây đúng khi hàm số $y = \\frac{x - 1}{x + 2}$ có $y^{\\prime} = \\frac{3}{(x+2)^2} > 0$ với mọi $x \\ne -2$?',
        options: [
          'Đồng biến trên $(-\\infty; -2) \\cup (-2; +\\infty)$',
          'Đồng biến trên $\\mathbb{R} \\setminus \\{-2\\}$',
          'Đồng biến trên các khoảng $(-\\infty; -2)$ và $(-2; +\\infty)$',
          'Đồng biến trên $\\mathbb{R}$'
        ],
        correctAnswer: 'C',
        explanation: 'Tính đơn điệu chỉ xét trên từng khoảng liên tục riêng biệt, không dùng ký hiệu hợp hoặc viết cả tập $\\mathbb{R} \\setminus \\{-2\\}$.'
      },
      {
        id: 'cp-math12-m1-01-b',
        question: 'Cho hàm số $y = f(x)$ đạt cực đại tại $x = 2$ với $f(2) = 5$. Giá trị cực đại của hàm số bằng bao nhiêu?',
        options: ['$2$', '$5$', '$(2; 5)$', '$7$'],
        correctAnswer: 'B',
        explanation: 'Giá trị cực đại là tung độ $y_{\\text{CĐ}} = f(2) = 5$, còn $x = 2$ là điểm cực đại của hàm số.'
      },
      {
        id: 'cp-math12-m1-01-c',
        question: 'Hàm số có đạo hàm $f^{\\prime}(x) = (x - 1)(x + 2)^4$ trên $\\mathbb{R}$ có bao nhiêu điểm cực trị?',
        options: ['$0$', '$1$', '$2$', '$5$'],
        correctAnswer: 'B',
        explanation: 'Nghiệm $x = -2$ có bội $4$ (bội chẵn) nên $f^{\\prime}(x)$ không đổi dấu qua $-2$, chỉ đổi dấu qua $x = 1$.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-math12-m1-02',
    courseId: 'grade12:math',
    moduleId: 'math12-m1',
    lessonIds: ['math12-kntt-l2'],
    outcomeIds: ['out-math12-m1-02'],
    questionTypeIds: ['math12-qt02'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-1'],
    title: 'Giá trị lớn nhất và giá trị nhỏ nhất của hàm số',
    objectives: [
      'Nắm vững quy trình 3 bước tìm GTLN, GTNN của hàm liên tục trên đoạn đóng $[a;b]$.',
      'Biết dùng bảng biến thiên kiểm tra sự tồn tại của GTLN, GTNN trên khoảng mở $(a;b)$ hoặc nửa khoảng.'
    ],
    content: [
      'Số $M$ được gọi là giá trị lớn nhất (GTLN) của $f(x)$ trên tập $D$ nếu $f(x) \\le M$ với mọi $x \\in D$ và tồn tại ít nhất một điểm $x_0 \\in D$ sao cho $f(x_0) = M$. Tương tự cho giá trị nhỏ nhất (GTNN) $m$.',
      'Mọi hàm số liên tục trên đoạn đóng $[a;b]$ đều luôn có cả GTLN và GTNN. Ta chỉ cần giải $f^{\\prime}(x) = 0$, lọc các nghiệm nằm trong khoảng $(a;b)$, rồi so sánh giá trị hàm số tại các điểm đó cùng hai đầu mút $f(a)$ và $f(b)$.',
      'Khi xét trên khoảng mở $(a;b)$ hoặc nửa khoảng $[a; +\\infty)$, hàm số không nhất thiết có GTLN hoặc GTNN. Học sinh bắt buộc phải lập bảng biến thiên, tính các giới hạn tại biên mở và kiểm tra xem cực đại/cực tiểu có thực sự lớn nhất hoặc nhỏ nhất trên toàn miền hay không.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m1-02-closed',
        label: 'Tìm GTLN, GTNN trên đoạn $[a;b]$',
        expression: '\\max_{[a;b]} f(x) = \\max\\{f(a), f(b), f(x_1), \\ldots, f(x_k)\\}',
        variables: [
          { symbol: 'x_1, \\ldots, x_k', meaning: 'Các điểm thuộc $(a;b)$ mà tại đó $f^{\\prime}(x)=0$ hoặc không có đạo hàm' }
        ],
        conditions: [
          'Hàm số $f$ liên tục trên đoạn đóng $[a;b]$',
          'Loại bỏ ngay các nghiệm $x_i$ nằm ngoài $(a;b)$ trước khi tính $f(x_i)$'
        ]
      },
      {
        id: 'form-math12-m1-02-open',
        label: 'Nguyên tắc kiểm tra trên khoảng mở $D$',
        expression: '\\exists x_0 \\in D : f(x_0) = M \\text{ với } f(x) \\le M \\; \\forall x \\in D',
        variables: [
          { symbol: 'D', meaning: 'Khoảng $(a;b)$ hoặc nửa khoảng như $(0; +\\infty)$' },
          { symbol: 'M', meaning: 'Giá trị lớn nhất thực sự đạt được bên trong $D$' }
        ],
        conditions: [
          'Không lấy giá trị giới hạn tại biên mở $x \\to a^+$ hay $x \\to b^-$ làm GTLN hoặc GTNN'
        ]
      }
    ],
    keyPoints: [
      'Trên đoạn $[a;b]$, nếu $f^{\\prime}(x)$ luôn cùng dấu (hàm đơn điệu) thì GTLN và GTNN nằm ngay tại hai đầu mút $a$ và $b$.',
      'Trên khoảng mở $(a;b)$, giá trị mà hàm số chỉ "tiến tới" ở đầu mút nhưng không đạt tới thì không phải GTLN/GTNN.',
      'Đọc kỹ đề xem hỏi giá trị lớn nhất ($M = y$) hay hỏi điểm $x_0$ làm cho hàm đạt giá trị lớn nhất.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m1-02-a',
        title: 'Tìm GTLN, GTNN trên đoạn đóng',
        problem: 'Tìm giá trị lớn nhất của $y = x^3 - 3x^2 - 9x + 10$ trên đoạn $[0; 4]$.',
        steps: [
          'Đạo hàm $y^{\\prime} = 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1$ (loại vì $\\notin [0;4]$) hoặc $x = 3 \\in (0; 4)$.',
          'Tính giá trị: $y(0) = 10$, $y(3) = 27 - 27 - 27 + 10 = -17$, $y(4) = 64 - 48 - 36 + 10 = -10$.'
        ],
        answer: 'Giá trị lớn nhất là $\\max_{[0;4]} y = 10$ (và GTNN là $-17$).'
      },
      {
        id: 'ex-math12-m1-02-b',
        title: 'Tìm GTNN trên khoảng $(0; +\\infty)$ bằng BBT',
        problem: 'Tìm giá trị nhỏ nhất của hàm số $y = x + \\frac{16}{x}$ trên khoảng $(0; +\\infty)$.',
        steps: [
          'Đạo hàm $y^{\\prime} = 1 - \\frac{16}{x^2} = 0 \\Leftrightarrow x = 4$ (do $x > 0$).',
          'Bảng biến thiên: trên $(0;4)$ có $y^{\\prime} < 0$, trên $(4;+\\infty)$ có $y^{\\prime} > 0$, nên $y$ đạt cực tiểu duy nhất tại $x = 4$ với $y(4) = 4 + 4 = 8$.'
        ],
        answer: 'Giá trị nhỏ nhất trên $(0; +\\infty)$ là $8$, đạt tại $x = 4$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m1-02-a',
        question: 'Khi tìm GTLN của hàm số $y = f(x)$ trên đoạn $[-1; 2]$, phát hiện $f^{\\prime}(x)=0$ tại $x = 1$ và $x = 3$. Cần tính giá trị tại những điểm nào?',
        options: [
          '$x \\in \\{-1; 1; 2; 3\\}$',
          '$x \\in \\{-1; 1; 2\\}$',
          '$x \\in \\{1; 3\\}$',
          '$x \\in \\{-1; 2\\}$'
        ],
        correctAnswer: 'B',
        explanation: 'Điểm $x = 3$ nằm ngoài đoạn $[-1; 2]$ nên phải loại bỏ, chỉ xét hai đầu mút $-1, 2$ và điểm tới hạn $1$.'
      },
      {
        id: 'cp-math12-m1-02-b',
        question: 'Hàm số $y = 2x - 1$ xét trên khoảng mở $(1; 4)$ có giá trị lớn nhất bằng bao nhiêu?',
        options: ['$1$', '$7$', '$8$', 'Không tồn tại giá trị lớn nhất'],
        correctAnswer: 'D',
        explanation: 'Hàm đồng biến trên $(1; 4)$ nên $1 < y < 7$ nhưng không có giá trị $x \\in (1; 4)$ nào làm $y = 7$.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-math12-m1-03',
    courseId: 'grade12:math',
    moduleId: 'math12-m1',
    lessonIds: ['math12-kntt-l3'],
    outcomeIds: ['out-math12-m1-03'],
    questionTypeIds: ['math12-qt03'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-1'],
    title: 'Đường tiệm cận của đồ thị hàm số',
    objectives: [
      'Xác định được tiệm cận ngang, tiệm cận đứng và tiệm cận xiên của đồ thị hàm số theo định nghĩa giới hạn.',
      'Nhận biết nhanh tiệm cận xiên của hàm phân thức hữu tỉ bằng phép chia đa thức và tránh bẫy rút gọn tử–mẫu.'
    ],
    content: [
      'Đường thẳng $y = y_0$ là tiệm cận ngang (TCN) của đồ thị hàm số $y = f(x)$ nếu $\\lim_{x\\to +\\infty} f(x) = y_0$ hoặc $\\lim_{x\\to -\\infty} f(x) = y_0$. Một đồ thị hàm số có thể có tối đa hai tiệm cận ngang (ví dụ khi chứa $\\sqrt{x^2 + k}$).',
      'Đường thẳng $x = x_0$ là tiệm cận đứng (TCĐ) nếu ít nhất một trong các giới hạn một bên $\\lim_{x\\to x_0^+} f(x)$ hoặc $\\lim_{x\\to x_0^-} f(x)$ bằng $+\\infty$ hoặc $-\\infty$. Trước khi kết luận nghiệm mẫu số là TCĐ, cần rút gọn nhân tử chung hoặc kiểm tra điều kiện xác định.',
      'Theo chương trình GDPT 2018, đường thẳng $y = ax + b$ ($a \\ne 0$) là tiệm cận xiên (TCX) nếu $\\lim_{x\\to +\\infty} [f(x) - (ax+b)] = 0$ hoặc $\\lim_{x\\to -\\infty} [f(x) - (ax+b)] = 0$. Với hàm phân thức có bậc tử bằng bậc mẫu cộng $1$, chỉ cần chia đa thức tử cho mẫu để lấy phần thương $ax + b$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m1-03-hva',
        label: 'Tiệm cận ngang và đứng của $y = \\frac{ax+b}{cx+d}$',
        expression: '\\text{TCN: } y = \\frac{a}{c}, \\qquad \\text{TCĐ: } x = -\\frac{d}{c}',
        variables: [
          { symbol: 'a,b,c,d', meaning: 'Các hệ số thực của hàm phân thức bậc nhất trên bậc nhất' }
        ],
        conditions: ['$c \\ne 0$ và $ad - bc \\ne 0$']
      },
      {
        id: 'form-math12-m1-03-oblique',
        label: 'Công thức tìm tiệm cận xiên $y = ax + b$',
        expression: 'a = \\lim_{x\\to\\pm\\infty} \\frac{f(x)}{x}, \\qquad b = \\lim_{x\\to\\pm\\infty} [f(x) - ax]',
        variables: [
          { symbol: 'a', meaning: 'Hệ số góc khác $0$ của đường tiệm cận xiên' },
          { symbol: 'b', meaning: 'Tung độ gốc của đường tiệm cận xiên' }
        ],
        conditions: [
          'Cả hai giới hạn đều hữu hạn và $a \\ne 0$ (nếu $a = 0$ thì trở thành tiệm cận ngang)'
        ]
      }
    ],
    keyPoints: [
      'Nghiệm của mẫu số nhưng đồng thời triệt tiêu nghiệm tử (và bậc tử lớn hơn hoặc bằng bậc mẫu tại nghiệm đó) không tạo thành tiệm cận đứng.',
      'Chỉ cần một giới hạn một bên tiến tới $\\pm\\infty$ tại $x_0$ đã đủ để $x = x_0$ là tiệm cận đứng.',
      'Hàm phân thức bậc hai trên bậc nhất ($ad$-không suy biến) không có tiệm cận ngang, mà có một tiệm cận đứng và một tiệm cận xiên.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m1-03-a',
        title: 'Bẫy rút gọn làm mất tiệm cận đứng',
        problem: 'Tìm số đường tiệm cận của đồ thị hàm số $y = \\frac{x - 3}{x^2 - 9}$.',
        steps: [
          'Với $x \\ne \\pm 3$, rút gọn $y = \\frac{1}{x + 3}$. Khi $x \\to 3$, giới hạn bằng $\\frac{1}{6}$ hữu hạn nên $x = 3$ không phải TCĐ.',
          'Khi $x \\to -3^+$, $y \\to +\\infty$ nên $x = -3$ là TCĐ; khi $x \\to \\pm\\infty$, $y \\to 0$ nên $y = 0$ là TCN.'
        ],
        answer: 'Đồ thị có $2$ đường tiệm cận ($x = -3$ và $y = 0$).'
      },
      {
        id: 'ex-math12-m1-03-b',
        title: 'Tìm tiệm cận xiên bằng phép chia đa thức',
        problem: 'Tìm đường tiệm cận xiên của đồ thị hàm số $y = \\frac{2x^2 - x + 5}{x + 1}$.',
        steps: [
          'Thực hiện chia đa thức: $2x^2 - x + 5 = (x + 1)(2x - 3) + 8$, suy ra $y = 2x - 3 + \\frac{8}{x + 1}$.',
          'Vì $\\lim_{x\\to\\pm\\infty} \\frac{8}{x + 1} = 0$, đường thẳng $y = 2x - 3$ là tiệm cận xiên.'
        ],
        answer: 'Tiệm cận xiên là đường thẳng $y = 2x - 3$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m1-03-a',
        question: 'Đồ thị hàm số $y = \\frac{x - 1}{x^2 - 1}$ có bao nhiêu đường tiệm cận đứng?',
        options: ['$0$', '$1$', '$2$', '$3$'],
        correctAnswer: 'B',
        explanation: 'Sau khi rút gọn $x - 1$ (với $x \\ne 1$), hàm trở thành $\\frac{1}{x + 1}$ nên chỉ còn $1$ TCĐ là $x = -1$.'
      },
      {
        id: 'cp-math12-m1-03-b',
        question: 'Cho hàm phân thức $y = x - 3 + \\frac{4}{x - 2}$. Đường tiệm cận xiên của đồ thị là đường nào?',
        options: ['$x = 2$', '$y = x - 3$', '$y = x + 4$', '$y = 1$'],
        correctAnswer: 'B',
        explanation: 'Khi $x \\to \\pm\\infty$ thì phần dư $\\frac{4}{x - 2} \\to 0$, nên phần thương $y = x - 3$ chính là tiệm cận xiên.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-math12-m1-04',
    courseId: 'grade12:math',
    moduleId: 'math12-m1',
    lessonIds: ['math12-kntt-l4'],
    outcomeIds: ['out-math12-m1-04'],
    questionTypeIds: ['math12-qt04'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-1'],
    title: 'Khảo sát sự biến thiên và vẽ đồ thị của hàm số',
    objectives: [
      'Đọc được dấu các hệ số, cực trị và tâm đối xứng từ bảng biến thiên hoặc đồ thị hàm bậc ba.',
      'Nhận dạng chính xác hàm phân thức bậc nhất trên bậc nhất và phân thức bậc hai trên bậc nhất.'
    ],
    content: [
      'Để nhận dạng hoặc khảo sát một hàm số theo chương trình GDPT 2018, ta lần lượt dựa vào ba đặc trưng hình học: dáng điệu nhánh ngoài cùng bên phải ($x \\to +\\infty$), các đường tiệm cận (nếu là phân thức) và giao điểm với các trục tọa độ.',
      'Đối với đồ thị hàm bậc ba $y = ax^3 + bx^2 + cx + d$ ($a \\ne 0$): nhánh ngoài cùng bên phải hướng lên khi $a > 0$, hướng xuống khi $a < 0$; giao trục tung tại điểm $(0; d)$; đồ thị luôn nhận điểm uốn làm tâm đối xứng với hoành độ là nghiệm của $y^{\\prime\\prime} = 0$, tức $x_I = -\\frac{b}{3a}$.',
      'Đối với đồ thị hàm phân thức $y = \\frac{ax+b}{cx+d}$ ($c \\ne 0, ad-bc \\ne 0$), tâm đối xứng là giao hai tiệm cận $I\\left(-\\frac{d}{c}; \\frac{a}{c}\\right)$. Đối với hàm phân thức bậc hai trên bậc nhất $y = ax + b + \\frac{k}{px + q}$ ($k \\ne 0$), tâm đối xứng chính là giao điểm của tiệm cận đứng và tiệm cận xiên!'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m1-04-cubic-sym',
        label: 'Tâm đối xứng của đồ thị hàm bậc ba',
        expression: 'x_I = -\\frac{b}{3a}, \\qquad y_I = f(x_I)',
        variables: [
          { symbol: 'a, b', meaning: 'Hai hệ số đầu tiên của đa thức bậc ba $ax^3 + bx^2 + cx + d$' }
        ],
        conditions: ['$a \\ne 0$, là nghiệm duy nhất của phương trình $y^{\\prime\\prime} = 6ax + 2b = 0$']
      },
      {
        id: 'form-math12-m1-04-rational-sym',
        label: 'Tâm đối xứng của hàm phân thức hữu tỉ',
        expression: 'I = \\text{TCĐ} \\cap \\text{TCN (hoặc TCĐ} \\cap \\text{TCX)}',
        variables: [
          { symbol: 'I', meaning: 'Tâm đối xứng duy nhất của hai nhánh đồ thị' }
        ],
        conditions: [
          'Hàm bậc nhất/bậc nhất thỏa $ad - bc \\ne 0$; hàm bậc hai/bậc nhất không suy biến thành đường thẳng'
        ]
      }
    ],
    keyPoints: [
      'Với hàm bậc ba có hai điểm cực trị $x_1, x_2$, dựa vào tổng $x_1 + x_2 = -\\frac{2b}{3a}$ và tích $x_1 x_2 = \\frac{c}{3a}$ để xác định nhanh dấu của $b$ và $c$.',
      'Khi hàm phân thức bậc hai trên bậc nhất có hai điểm cực trị, hoành độ trung điểm của đoạn nối hai cực trị cũng chính là hoành độ tiệm cận đứng (tâm đối xứng).',
      'Luôn đối chiếu điểm đi qua $x = 0$ hoặc $y = 0$ để loại nhanh các đồ thị sai.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m1-04-a',
        title: 'Đọc dấu hệ số và tâm đối xứng hàm bậc ba',
        problem: 'Tìm tâm đối xứng của đồ thị hàm số $y = -x^3 + 3x + 2$ và nhận xét dấu hệ số.',
        steps: [
          'Hệ số $a = -1 < 0$ nên nhánh phải hướng xuống; $b = 0$; $d = 2$ nên đồ thị cắt $Oy$ tại $(0; 2)$.',
          'Giải $y^{\\prime\\prime} = -6x = 0 \\Leftrightarrow x_I = 0 \\Rightarrow y_I = 2$. Vậy tâm đối xứng là $I(0; 2)$.'
        ],
        answer: 'Tâm đối xứng $I(0; 2)$; $a < 0$, $b = 0$, $c > 0$, $d > 0$.'
      },
      {
        id: 'ex-math12-m1-04-b',
        title: 'Tâm đối xứng hàm phân thức bậc hai trên bậc nhất',
        problem: 'Tìm tọa độ tâm đối xứng của đồ thị hàm số $y = \\frac{2x^2 - 3x + 4}{x - 1}$.',
        steps: [
          'Chia đa thức: $2x^2 - 3x + 4 = (x - 1)(2x - 1) + 3$, nên $y = 2x - 1 + \\frac{3}{x - 1}$.',
          'Đồ thị có TCĐ $x = 1$ và TCX $y = 2x - 1$. Thay $x = 1$ vào TCX được $y = 2(1) - 1 = 1$.'
        ],
        answer: 'Tâm đối xứng của đồ thị là điểm $I(1; 1)$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m1-04-a',
        question: 'Đồ thị hàm bậc ba $y = ax^3 + bx^2 + cx + d$ có hai cực trị nằm về hai phía của trục tung $Oy$ khi và chỉ khi:',
        options: ['$b^2 - 3ac > 0$', '$ac < 0$', '$ac > 0$', '$bd < 0$'],
        correctAnswer: 'B',
        explanation: 'Phương trình $y^{\\prime} = 3ax^2 + 2bx + c = 0$ có hai nghiệm trái dấu khi và chỉ khi $3ac < 0 \\Leftrightarrow ac < 0$ (khi đó tự động $\\Delta^{\\prime} > 0$).'
      },
      {
        id: 'cp-math12-m1-04-b',
        question: 'Tâm đối xứng của đồ thị hàm số $y = \\frac{3x - 5}{x + 2}$ là điểm nào?',
        options: ['$(-2; 3)$', '$(2; 3)$', '$(3; -2)$', '$(-2; -5)$'],
        correctAnswer: 'A',
        explanation: 'Giao điểm của TCĐ $x = -2$ và TCN $y = 3$ là tâm đối xứng $I(-2; 3)$.'
      }
    ],
    orderIndex: 4,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-math12-m1-05',
    courseId: 'grade12:math',
    moduleId: 'math12-m1',
    lessonIds: ['math12-kntt-l5'],
    outcomeIds: ['out-math12-m1-05'],
    questionTypeIds: ['math12-qt05'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-1'],
    title: 'Ứng dụng đạo hàm giải quyết bài toán thực tiễn',
    objectives: [
      'Thiết lập được hàm mục tiêu một biến kèm miền điều kiện thực tế chặt chẽ.',
      'Vận dụng cực trị và GTLN–GTNN giải quyết hiệu quả bài toán tối ưu hình học, kinh tế và chuyển động.'
    ],
    content: [
      'Trong chương trình GDPT 2018 và đề thi Tốt nghiệp THPT từ năm 2025, ứng dụng đạo hàm giải bài toán tối ưu thực tiễn chiếm vai trò đặc biệt quan trọng. Quy trình giải chuẩn gồm bốn bước: chọn biến và đặt điều kiện thực tế; thiết lập hàm mục tiêu theo một biến; dùng đạo hàm và bảng biến thiên tìm GTLN/GTNN; đối chiếu điều kiện và trả lời đúng đại lượng đề hỏi.',
      'Với bài toán cơ học chuyển động thẳng có phương trình li độ $s(t)$, đạo hàm bậc nhất chính là vận tốc tức thời $v(t) = s^{\\prime}(t)$ và đạo hàm của vận tốc là gia tốc tức thời $a(t) = v^{\\prime}(t) = s^{\\prime\\prime}(t)$. Vận tốc đạt cực đại tại thời điểm mà gia tốc đổi dấu từ dương sang âm (thường tại $v^{\\prime}(t) = 0$).',
      'Với bài toán kinh tế sản xuất $x$ đơn vị hàng hóa, ta cần nhớ ba hàm liên hệ: Doanh thu $R(x) = p(x)\\cdot x$, Chi phí $C(x)$ (và chi phí trung bình $\\overline{C}(x) = \\frac{C(x)}{x}$), Lợi nhuận $P(x) = R(x) - C(x)$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m1-05-motion',
        label: 'Vận tốc và gia tốc tức thời',
        expression: 'v(t) = s^{\\prime}(t), \\qquad a(t) = v^{\\prime}(t) = s^{\\prime\\prime}(t)',
        variables: [
          { symbol: 's(t)', meaning: 'Quãng đường hoặc tọa độ chuyển động theo thời gian $t$' },
          { symbol: 'v(t)', meaning: 'Vận tốc tức thời tại thời điểm $t$' },
          { symbol: 'a(t)', meaning: 'Gia tốc tức thời tại thời điểm $t$' }
        ],
        conditions: ['$t \\ge 0$ thuộc khoảng thời gian đang xét']
      },
      {
        id: 'form-math12-m1-05-profit',
        label: 'Hàm lợi nhuận và chi phí trung bình',
        expression: 'P(x) = R(x) - C(x), \\qquad \\overline{C}(x) = \\frac{C(x)}{x}',
        variables: [
          { symbol: 'R(x)', meaning: 'Tổng doanh thu khi bán $x$ sản phẩm' },
          { symbol: 'C(x)', meaning: 'Tổng chi phí sản xuất $x$ sản phẩm' },
          { symbol: 'P(x)', meaning: 'Tổng lợi nhuận thu được' }
        ],
        conditions: ['$x > 0$ (nếu là số sản phẩm cần kiểm tra điều kiện nguyên khi cần)']
      }
    ],
    keyPoints: [
      'Luôn viết rõ điều kiện thực tế của biến (ví dụ khi cắt bốn góc hình vuông cạnh $a$, phải có $0 < x < \\frac{a}{2}$).',
      'Đọc kỹ câu hỏi xem cần tìm biến $x$ (kích thước, sản lượng) hay giá trị tối ưu $f(x)$ (diện tích, giá bán, lợi nhuận).',
      'Nếu đề hỏi vận tốc lớn nhất, hãy đạo hàm hàm $v(t) = s^{\\prime}(t)$, chứ không phải giải $s^{\\prime}(t)=0$.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m1-05-a',
        title: 'Gấp hộp không nắp từ tấm bìa vuông',
        problem: 'Từ tấm bìa vuông cạnh $24\\text{ cm}$, cắt ở bốn góc bốn hình vuông cạnh $x$ rồi gấp thành hộp không nắp. Tìm $x$ để thể tích hộp lớn nhất.',
        steps: [
          'Điều kiện $0 < x < 12$. Thể tích hộp là $V(x) = x(24 - 2x)^2 = 4x(12 - x)^2$.',
          'Tính $V^{\\prime}(x) = 4[(12 - x)^2 - 2x(12 - x)] = 4(12 - x)(12 - 3x) = 0 \\Leftrightarrow x = 4 \\in (0; 12)$ (loại $x = 12$).'
        ],
        answer: 'Cắt hình vuông cạnh $x = 4\\text{ cm}$ để thể tích hộp lớn nhất.'
      },
      {
        id: 'ex-math12-m1-05-b',
        title: 'Tìm vận tốc lớn nhất trong chuyển động',
        problem: 'Chất điểm chuyển động theo phương trình $s(t) = -t^3 + 9t^2 + 4t$ ($t \\ge 0$). Tìm vận tốc lớn nhất của chất điểm.',
        steps: [
          'Biểu thức vận tốc $v(t) = s^{\\prime}(t) = -3t^2 + 18t + 4$.',
          'Giải $v^{\\prime}(t) = -6t + 18 = 0 \\Leftrightarrow t = 3\\text{ s}$. Khi đó $v(3) = -27 + 54 + 4 = 31\\text{ m/s}$.'
        ],
        answer: 'Vận tốc lớn nhất đạt $31\\text{ m/s}$ tại thời điểm $t = 3\\text{ s}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m1-05-a',
        question: 'Để tìm thời điểm vận tốc tức thời $v(t)$ đạt giá trị lớn nhất từ phương trình quãng đường $s(t)$, ta cần giải phương trình nào trước?',
        options: ['$s(t) = 0$', '$s^{\\prime}(t) = 0$', '$v^{\\prime}(t) = s^{\\prime\\prime}(t) = 0$', '$\\frac{s(t)}{t} = 0$'],
        correctAnswer: 'C',
        explanation: 'Muốn tìm cực đại của hàm $v(t) = s^{\\prime}(t)$, ta phải xét đạo hàm của $v(t)$, tức là $v^{\\prime}(t) = s^{\\prime\\prime}(t) = 0$.'
      },
      {
        id: 'cp-math12-m1-05-b',
        question: 'Cắt bốn góc của tấm tôn hình chữ nhật kích thước $20\\text{ cm} \\times 30\\text{ cm}$ các hình vuông bằng nhau cạnh $x$ để gập thành hộp. Điều kiện xác định của $x$ là:',
        options: ['$x > 0$', '$0 < x < 10$', '$0 < x < 15$', '$0 < x < 20$'],
        correctAnswer: 'B',
        explanation: 'Cạnh ngắn là $20\\text{ cm}$ nên độ dài cạnh đáy tương ứng $20 - 2x > 0 \\Leftrightarrow 0 < x < 10$.'
      }
    ],
    orderIndex: 5,
    reviewStatus: 'source_checked'
  }
];
