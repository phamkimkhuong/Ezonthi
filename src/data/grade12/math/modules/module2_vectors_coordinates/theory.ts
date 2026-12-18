import type { TheoryBlock } from '@/data/schema';

export const math12Module2Theory: TheoryBlock[] = [
  {
    id: 'tb-math12-m2-01',
    courseId: 'grade12:math',
    moduleId: 'math12-m2',
    lessonIds: ['math12-kntt-l6'],
    outcomeIds: ['out-math12-m2-01'],
    questionTypeIds: ['math12-qt06'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-1'],
    title: 'Vectơ và các phép toán trong không gian',
    objectives: [
      'Áp dụng thành thạo quy tắc ba điểm, quy tắc hình bình hành, quy tắc hình hộp và hệ thức trung điểm/trọng tâm.',
      'Tính đúng góc giữa hai vectơ (khi đưa về cùng gốc) và tích vô hướng của hai vectơ trong không gian.'
    ],
    content: [
      'Vectơ trong không gian giữ nguyên toàn bộ các tính chất tổng, hiệu và tích với một số thực như trong mặt phẳng. Điểm mới đặc trưng nhất của không gian là quy tắc hình hộp: từ ba cạnh xuất phát cùng đỉnh của một hình hộp, tổng ba vectơ cạnh chính bằng vectơ đường chéo xuất phát từ đỉnh đó.',
      'Muốn xác định góc giữa hai vectơ $\\vec{u}$ và $\\vec{v}$ khác $\\vec{0}$, ta bắt buộc phải vẽ từ cùng một điểm $O$ hai vectơ $\\overrightarrow{OA}=\\vec{u}$ và $\\overrightarrow{OB}=\\vec{v}$, khi đó $(\\vec{u},\\vec{v}) = \\widehat{AOB} \\in [0^\\circ; 180^\\circ]$. Vì vậy góc của hai vectơ nối tiếp $(\\overrightarrow{AB}, \\overrightarrow{BC})$ bằng $180^\\circ - \\widehat{ABC}$.',
      'Tích vô hướng $\\vec{u}\\cdot\\vec{v} = |\\vec{u}|\\cdot|\\vec{v}|\\cos(\\vec{u},\\vec{v})$ là một số thực và bằng $0$ khi hai vectơ vuông góc (hoặc có một vectơ bằng $\\vec{0}$). Trong vật lí, công của lực không đổi $\\vec{F}$ tạo độ dịch chuyển $\\vec{d}$ là $A = \\vec{F}\\cdot\\vec{d}$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m2-01-box',
        label: 'Quy tắc hình hộp',
        expression: '\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA^{\\prime}} = \\overrightarrow{AC^{\\prime}}',
        variables: [
          { symbol: 'ABCD.A^{\\prime}B^{\\prime}C^{\\prime}D^{\\prime}', meaning: 'Hình hộp có ba cạnh chung đỉnh $A$ là $AB, AD, AA^{\\prime}$' },
          { symbol: '\\overrightarrow{AC^{\\prime}}', meaning: 'Vectơ đường chéo lớn xuất phát từ $A$ đến đỉnh đối $C^{\\prime}$' }
        ],
        conditions: ['Áp dụng cho mọi hình hộp bất kì (không cần vuông)']
      },
      {
        id: 'form-math12-m2-01-centroid',
        label: 'Trọng tâm tứ diện $ABCD$',
        expression: '\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = 4\\overrightarrow{OG}',
        variables: [
          { symbol: 'G', meaning: 'Trọng tâm của tứ diện thỏa $\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}+\\overrightarrow{GD}=\\vec{0}$' },
          { symbol: 'O', meaning: 'Điểm bất kì trong không gian' }
        ],
        conditions: ['$A, B, C, D$ không đồng phẳng; $G$ cũng là trung điểm mỗi đoạn nối hai trung điểm cặp cạnh đối']
      },
      {
        id: 'form-math12-m2-01-dot',
        label: 'Tích vô hướng hai vectơ',
        expression: '\\vec{u}\\cdot\\vec{v} = |\\vec{u}|\\cdot|\\vec{v}|\\cos(\\vec{u},\\vec{v})',
        variables: [
          { symbol: '(\\vec{u},\\vec{v})', meaning: 'Góc giữa hai vectơ nhận giá trị từ $0^\\circ$ đến $180^\\circ$' }
        ],
        conditions: ['$\\vec{u}, \\vec{v}$ khác $\\vec{0}$; hai vectơ vuông góc khi $\\vec{u}\\cdot\\vec{v}=0$']
      }
    ],
    keyPoints: [
      'Hai vectơ bằng nhau phải có cùng độ dài và cùng hướng (chỉ cùng độ dài là chưa đủ).',
      'Luôn dời hai vectơ về cùng điểm gốc trước khi đọc số đo góc.',
      'Khai triển một vectơ theo ba vectơ cạnh chung đỉnh của hình chóp/hình hộp giúp tính nhanh tích vô hướng.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m2-01-a',
        title: 'Biểu diễn vectơ theo ba cạnh hình hộp',
        problem: 'Cho hình hộp $ABCD.A^{\\prime}B^{\\prime}C^{\\prime}D^{\\prime}$. Gọi $M$ là tâm hình bình hành $CDD^{\\prime}C^{\\prime}$. Hãy biểu diễn $\\overrightarrow{AM}$ theo $\\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AA^{\\prime}}$.',
        steps: [
          'Vì $M$ là trung điểm đường chéo $CD^{\\prime}$ của hình bình hành $CDD^{\\prime}C^{\\prime}$ nên $\\overrightarrow{AM} = \\frac{1}{2}(\\overrightarrow{AC} + \\overrightarrow{AD^{\\prime}})$.',
          'Mà $\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{AD}$ và $\\overrightarrow{AD^{\\prime}} = \\overrightarrow{AD} + \\overrightarrow{AA^{\\prime}}$. Cộng lại chia đôi: $\\overrightarrow{AM} = \\frac{1}{2}\\overrightarrow{AB} + \\overrightarrow{AD} + \\frac{1}{2}\\overrightarrow{AA^{\\prime}}$.'
        ],
        answer: '$\\overrightarrow{AM} = \\frac{1}{2}\\overrightarrow{AB} + \\overrightarrow{AD} + \\frac{1}{2}\\overrightarrow{AA^{\\prime}}$.'
      },
      {
        id: 'ex-math12-m2-01-b',
        title: 'Tính tích vô hướng bằng phân tích vectơ',
        problem: 'Cho hình chóp $S.ABC$ có $SA = SB = SC = a$ và $\\widehat{ASB} = \\widehat{BSC} = 90^\\circ$, $\\widehat{CSA} = 60^\\circ$. Tính $\\overrightarrow{SA}\\cdot\\overrightarrow{BC}$.',
        steps: [
          'Phân tích $\\overrightarrow{BC} = \\overrightarrow{SC} - \\overrightarrow{SB}$, suy ra $\\overrightarrow{SA}\\cdot\\overrightarrow{BC} = \\overrightarrow{SA}\\cdot\\overrightarrow{SC} - \\overrightarrow{SA}\\cdot\\overrightarrow{SB}$.',
          'Thay số: $\\overrightarrow{SA}\\cdot\\overrightarrow{SC} = a^2\\cos 60^\\circ = \\frac{a^2}{2}$ và $\\overrightarrow{SA}\\cdot\\overrightarrow{SB} = a^2\\cos 90^\\circ = 0$.'
        ],
        answer: '$\\overrightarrow{SA}\\cdot\\overrightarrow{BC} = \\frac{a^2}{2}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m2-01-a',
        question: 'Tam giác $ABC$ vuông cân tại $A$. Góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{BC}$ bằng bao nhiêu độ?',
        options: ['$45^\\circ$', '$90^\\circ$', '$135^\\circ$', '$180^\\circ$'],
        correctAnswer: 'C',
        explanation: 'Dời $\\overrightarrow{AB}$ lên gốc $B$ bằng $\\overrightarrow{BD}$, góc kẹp giữa hai vectơ là $180^\\circ - \\widehat{ABC} = 180^\\circ - 45^\\circ = 135^\\circ$.'
      },
      {
        id: 'cp-math12-m2-01-b',
        question: 'Cho hình hộp $ABCD.A^{\\prime}B^{\\prime}C^{\\prime}D^{\\prime}$. Vectơ $\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB^{\\prime}}$ bằng vectơ nào?',
        options: ['$\\overrightarrow{BD}$', '$\\overrightarrow{BD^{\\prime}}$', '$\\overrightarrow{B^{\\prime}D}$', '$\\overrightarrow{CA^{\\prime}}$'],
        correctAnswer: 'B',
        explanation: 'Ba cạnh xuất phát cùng đỉnh $B$ cộng lại theo quy tắc hình hộp cho vectơ đường chéo $\\overrightarrow{BD^{\\prime}}$.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-math12-m2-02',
    courseId: 'grade12:math',
    moduleId: 'math12-m2',
    lessonIds: ['math12-kntt-l7'],
    outcomeIds: ['out-math12-m2-02'],
    questionTypeIds: ['math12-qt07'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-1'],
    title: 'Hệ trục tọa độ trong không gian Oxyz',
    objectives: [
      'Đọc và chuyển đổi chính xác giữa biểu diễn tổ hợp $x\\vec{i}+y\\vec{j}+z\\vec{k}$ và bộ tọa độ $(x;y;z)$.',
      'Xác định nhanh hình chiếu vuông góc, điểm đối xứng và tọa độ $\\overrightarrow{AB}$ trong $Oxyz$.'
    ],
    content: [
      'Hệ trục tọa độ $Oxyz$ gồm ba trục đôi một vuông góc với ba vectơ đơn vị $\\vec{i}, \\vec{j}, \\vec{k}$ có độ dài bằng $1$. Một vectơ $\\vec{u}$ có tọa độ $(x; y; z)$ khi và chỉ khi $\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k}$. Điểm $M$ có tọa độ $(x; y; z)$ chính là tọa độ của vectơ vị trí $\\overrightarrow{OM}$.',
      'Quy tắc tìm nhanh hình chiếu vuông góc: điểm $M(x_0; y_0; z_0)$ chiếu lên mặt phẳng hoặc trục nào thì giữ nguyên các thành phần có tên trên trục/mặt đó, các thành phần khuyết cho bằng $0$ (ví dụ lên $(Oyz)$ là $(0; y_0; z_0)$, lên $Ox$ là $(x_0; 0; 0)$).',
      'Quy tắc tìm nhanh điểm đối xứng: thành phần nằm trên trục hoặc mặt đối xứng giữ nguyên, tất cả các thành phần còn lại đổi dấu (ví dụ đối xứng qua $Oy$ thành $(-x_0; y_0; -z_0)$, đối xứng qua $(Oxy)$ thành $(x_0; y_0; -z_0)$).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m2-02-unit',
        label: 'Tọa độ vectơ theo $(\\vec{i}, \\vec{j}, \\vec{k})$ và cặp điểm',
        expression: '\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k} \\Leftrightarrow \\vec{u}=(x;y;z), \\qquad \\overrightarrow{AB} = (x_B - x_A; y_B - y_A; z_B - z_A)',
        variables: [
          { symbol: 'A, B', meaning: 'Hai điểm có tọa độ $(x_A; y_A; z_A)$ và $(x_B; y_B; z_B)$' }
        ],
        conditions: ['Luôn xếp đúng thứ tự $\\vec{i} \\to \\vec{j} \\to \\vec{k}$ và lấy tọa độ điểm cuối trừ điểm đầu']
      },
      {
        id: 'form-math12-m2-02-sym',
        label: 'Hình chiếu và điểm đối xứng của $M(x_0; y_0; z_0)$',
        expression: '\\text{Chiếu lên } (Oxy): (x_0; y_0; 0), \\qquad \\text{Đối xứng qua } (Oxy): (x_0; y_0; -z_0)',
        variables: [
          { symbol: 'x_0, y_0, z_0', meaning: 'Hoành độ, tung độ và cao độ của điểm $M$' }
        ],
        conditions: ['Áp dụng tương tự theo nguyên tắc: tên thành phần có mặt thì giữ nguyên']
      }
    ],
    keyPoints: [
      'Cẩn thận thứ tự viết trong đề bài (nhiều câu viết $\\vec{k}$ trước $\\vec{j}$ để bẫy học sinh).',
      'Không nhầm $\\overrightarrow{AB} = B - A$ thành $A - B$.',
      'Trong hình bình hành $ABCD$, luôn dùng $\\overrightarrow{AB} = \\overrightarrow{DC} \\Leftrightarrow D = A + C - B$.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m2-02-a',
        title: 'Chiếu và lấy đối xứng điểm trong Oxyz',
        problem: 'Cho $M(-2; 5; 3)$. Tìm tọa độ hình chiếu của $M$ lên trục $Oy$ và điểm đối xứng của $M$ qua mặt phẳng $(Oyz)$.',
        steps: [
          'Hình chiếu lên trục $Oy$ chỉ giữ lại tung độ $y$: $M_1(0; 5; 0)$.',
          'Điểm đối xứng qua mặt $(Oyz)$ giữ nguyên $y, z$ và đổi dấu $x$: $M_2(2; 5; 3)$.'
        ],
        answer: 'Hình chiếu là $(0; 5; 0)$, điểm đối xứng là $(2; 5; 3)$.'
      },
      {
        id: 'ex-math12-m2-02-b',
        title: 'Đọc tọa độ khi thứ tự bị đảo',
        problem: 'Cho vectơ $\\vec{v} = 5\\vec{k} - 2\\vec{i}$. Tìm tọa độ của $\\vec{v}$.',
        steps: [
          'Sắp xếp đúng thứ tự $\\vec{i}, \\vec{j}, \\vec{k}$: $\\vec{v} = -2\\vec{i} + 0\\vec{j} + 5\\vec{k}$.',
          'Đọc ba hệ số lần lượt: hoành độ $-2$, tung độ $0$, cao độ $5$.'
        ],
        answer: '$\\vec{v} = (-2; 0; 5)$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m2-02-a',
        question: 'Hình chiếu vuông góc của điểm $N(4; -1; 6)$ lên mặt phẳng $(Oxz)$ là:',
        options: ['$(4; 0; 6)$', '$(0; -1; 0)$', '$(4; 1; 6)$', '$(0; -1; 6)$'],
        correctAnswer: 'A',
        explanation: 'Mặt phẳng $(Oxz)$ thiếu trục $Oy$, nên giữ $x = 4, z = 6$ và cho $y = 0$, được $(4; 0; 6)$.'
      },
      {
        id: 'cp-math12-m2-02-b',
        question: 'Cho $\\vec{w} = 3\\vec{j} - \\vec{k}$. Tọa độ của $\\vec{w}$ là:',
        options: ['$(3; -1; 0)$', '$(0; 3; -1)$', '$(3; 0; -1)$', '$(0; -1; 3)$'],
        correctAnswer: 'B',
        explanation: 'Hệ số của $\\vec{i}$ bằng $0$, của $\\vec{j}$ là $3$, của $\\vec{k}$ là $-1$, nên $\\vec{w} = (0; 3; -1)$.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-math12-m2-03',
    courseId: 'grade12:math',
    moduleId: 'math12-m2',
    lessonIds: ['math12-kntt-l8'],
    outcomeIds: ['out-math12-m2-03'],
    questionTypeIds: ['math12-qt08'],
    sourceIds: ['math12-source-official-program', 'math12-source-kntt-textbook-1'],
    title: 'Biểu thức tọa độ của các phép toán vectơ',
    objectives: [
      'Thực hiện được các phép toán cộng, trừ, nhân với số thực, tìm trung điểm, trọng tâm và xét tính cùng phương.',
      'Tính chính xác độ dài đoạn thẳng, tích vô hướng, góc giữa hai vectơ và giải bài toán thực tế trong $Oxyz$.'
    ],
    content: [
      'Khi có tọa độ của hai vectơ $\\vec{a} = (x_1; y_1; z_1)$ và $\\vec{b} = (x_2; y_2; z_2)$, mọi phép toán cộng, trừ, nhân vô hướng hay độ dài đều quy về tính trực tiếp theo từng hoành độ, tung độ và cao độ. Điều kiện hai vectơ vuông góc rất gọn: $\\vec{a}\\cdot\\vec{b} = x_1x_2 + y_1y_2 + z_1z_2 = 0$.',
      'Hai vectơ $\\vec{a}$ và $\\vec{b}$ ($\\vec{b} \\ne \\vec{0}$) cùng phương khi tồn tại số thực $k$ sao cho $\\vec{a} = k\\vec{b}$. Nhờ tính chất này, ta giải nhanh các bài toán ba điểm thẳng hàng hoặc điểm chia đoạn theo tỉ số cho trước.',
      'Trong các bài toán tối ưu tổng khoảng cách $MA + MB$ với $M$ chạy trên một mặt phẳng tọa độ (chẳng hạn $(Oxy)$), cần kiểm tra dấu cao độ $z_A$ và $z_B$: nếu cùng dấu ($A, B$ cùng phía mặt phẳng), lấy $B^{\\prime}$ đối xứng qua mặt phẳng đó rồi tính đoạn thẳng $AB^{\\prime}$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-math12-m2-03-mid-cent',
        label: 'Trung điểm và trọng tâm tam giác',
        expression: 'I = \\frac{A+B}{2}, \\qquad G = \\frac{A+B+C}{3}',
        variables: [
          { symbol: 'I', meaning: 'Trung điểm của đoạn thẳng $AB$' },
          { symbol: 'G', meaning: 'Trọng tâm tam giác $ABC$' }
        ],
        conditions: ['Áp dụng độc lập cho từng tọa độ $x, y, z$; trọng tâm tứ diện $ABCD$ thì chia cho $4$']
      },
      {
        id: 'form-math12-m2-03-dot-cos',
        label: 'Tích vô hướng, độ dài và cosin góc',
        expression: '\\vec{a}\\cdot\\vec{b} = x_1x_2 + y_1y_2 + z_1z_2, \\qquad \\cos(\\vec{a},\\vec{b}) = \\frac{x_1x_2 + y_1y_2 + z_1z_2}{\\sqrt{x_1^2+y_1^2+z_1^2}\\sqrt{x_2^2+y_2^2+z_2^2}}',
        variables: [
          { symbol: '\\vec{a}, \\vec{b}', meaning: 'Hai vectơ khác $\\vec{0}$ có tọa độ tương ứng' }
        ],
        conditions: ['Hai vectơ vuông góc khi và chỉ khi tử số $x_1x_2+y_1y_2+z_1z_2 = 0$']
      }
    ],
    keyPoints: [
      'Không viết mẫu số $0$ khi dùng tỉ lệ cùng phương; luôn ưu tiên viết $\\vec{a} = k\\vec{b}$ theo từng tọa độ.',
      'Tính góc $\\widehat{ABC}$ trong tam giác $ABC$ phải lấy góc giữa hai vectơ chung gốc $\\overrightarrow{BA}$ và $\\overrightarrow{BC}$, không dùng $\\overrightarrow{AB}$ và $\\overrightarrow{BC}$.',
      'Khi $A, B$ cùng phía mặt phẳng $(Oxy)$, $\\min (MA + MB) = AB^{\\prime}$ với $B^{\\prime}$ đối xứng $B$ qua $(Oxy)$.'
    ],
    workedExamples: [
      {
        id: 'ex-math12-m2-03-a',
        title: 'Xét hai vectơ vuông góc và góc giữa hai vectơ',
        problem: 'Cho $\\vec{u} = (2; -1; 3)$ và $\\vec{v} = (1; m; -1)$. Tìm $m$ để $\\vec{u} \\perp \\vec{v}$.',
        steps: [
          'Điều kiện vuông góc là tích vô hướng $\\vec{u}\\cdot\\vec{v} = 0$.',
          'Tính $2\\cdot 1 + (-1)\\cdot m + 3\\cdot(-1) = 0 \\Leftrightarrow 2 - m - 3 = 0 \\Leftrightarrow m = -1$.'
        ],
        answer: '$m = -1$.'
      },
      {
        id: 'ex-math12-m2-03-b',
        title: 'Tìm điểm cách đều hai điểm nằm trên trục tọa độ',
        problem: 'Cho $A(2; 0; 1)$ và $B(0; 4; 3)$. Tìm điểm $N$ trên trục $Ox$ sao cho $NA = NB$.',
        steps: [
          'Gọi $N(x; 0; 0) \\in Ox$. Ta có $NA^2 = (x - 2)^2 + 0 + 1 = x^2 - 4x + 5$.',
          'Và $NB^2 = x^2 + 16 + 9 = x^2 + 25$. Cho $NA^2 = NB^2 \\Leftrightarrow -4x + 5 = 25 \\Leftrightarrow x = -5$.'
        ],
        answer: 'Điểm cần tìm là $N(-5; 0; 0)$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-math12-m2-03-a',
        question: 'Trong $Oxyz$, để tính góc tại đỉnh $B$ của tam giác $ABC$, cần tính góc giữa cặp vectơ nào sau đây?',
        options: [
          '$\\overrightarrow{AB}$ và $\\overrightarrow{BC}$',
          '$\\overrightarrow{BA}$ và $\\overrightarrow{BC}$',
          '$\\overrightarrow{AB}$ và $\\overrightarrow{AC}$',
          '$\\overrightarrow{CA}$ và $\\overrightarrow{CB}$'
        ],
        correctAnswer: 'B',
        explanation: 'Góc trong $\\widehat{ABC}$ là góc tạo bởi hai tia xuất phát từ đỉnh $B$, tức là cặp vectơ chung gốc $\\overrightarrow{BA}$ và $\\overrightarrow{BC}$.'
      },
      {
        id: 'cp-math12-m2-03-b',
        question: 'Hai vectơ $\\vec{a} = (1; -2; 3)$ và $\\vec{b} = (-2; 4; k)$ cùng phương khi $k$ bằng:',
        options: ['$6$', '$-6$', '$\\frac{4}{3}$', '$0$'],
        correctAnswer: 'B',
        explanation: 'Vì $-2 = -2\\cdot 1$ và $4 = -2\\cdot(-2)$ nên hệ số tỉ lệ $k_0 = -2$, suy ra $k = -2\\cdot 3 = -6$.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];
