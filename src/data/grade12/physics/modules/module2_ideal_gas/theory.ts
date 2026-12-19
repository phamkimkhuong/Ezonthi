import type { TheoryBlock } from '@/data/schema';

export const phy12Module2Theory: TheoryBlock[] = [
  {
    id: 'tb-phy12-m2-01',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m2',
    lessonIds: ['phy12-kntt-l7'],
    outcomeIds: ['out-phy12-m2-01'],
    questionTypeIds: ['phy12-qt07'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Mô hình động học phân tử chất khí',
    objectives: [
      'Trình bày được các giả thuyết cơ bản của mô hình động học phân tử và định nghĩa khí lí tưởng.',
      'Giải thích được chuyển động Brown và nguồn gốc áp suất khí tác dụng lên thành bình.'
    ],
    content: [
      'Chất khí gồm số lượng rất lớn các phân tử có kích thước rất nhỏ so với khoảng cách trung bình giữa chúng. Các phân tử chuyển động hỗn loạn không ngừng theo mọi phương; nhiệt độ càng cao thì chuyển động nhiệt càng nhanh.',
      'Khí lí tưởng là mô hình trong đó các phân tử được xem như chất điểm, không tương tác với nhau khi ở xa và chỉ tương tác khi va chạm đàn hồi với nhau hoặc với thành bình. Áp suất chất khí lên thành bình chính là kết quả của vô số va chạm liên tiếp của các phân tử lên một đơn vị diện tích thành bình.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m2-01-mu',
        label: 'Mật độ phân tử khí',
        expression: '\\mu = \\frac{N}{V}',
        variables: [
          { symbol: 'N', meaning: 'Tổng số phân tử khí trong bình' },
          { symbol: 'V', meaning: 'Thể tích bình chứa ($\\text{m}^3$)' }
        ],
        conditions: ['Số phân tử tính từ số mol: $N = n N_A$ với $N_A = 6{,}02 \\times 10^{23}\\text{ mol}^{-1}$']
      }
    ],
    keyPoints: [
      'Chuyển động Brown là chuyển động hỗn loạn không ngừng của các hạt khói/phấn hoa rất nhỏ do va chạm không cân bằng từ các phân tử chất lỏng/khí.',
      'Tăng nhiệt độ ở thể tích không đổi làm phân tử va chạm mạnh hơn và thường xuyên hơn nên áp suất tăng.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m2-01-a',
        title: 'Giải thích áp suất khi nén pit-tông ở nhiệt độ không đổi',
        problem: 'Vì sao ấn pit-tông xuống chậm (giữ nhiệt độ không đổi) lại làm áp suất khí tăng?',
        steps: [
          'Thể tích giảm làm mật độ phân tử $\\mu = N/V$ tăng lên.',
          'Tốc độ trung bình không đổi nhưng số lần va chạm trong $1$ giây lên $1\\text{ m}^2$ thành bình tăng, nên áp suất tăng.'
        ],
        answer: 'Do mật độ phân tử tăng làm tần suất va chạm lên thành bình tăng.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m2-01-a',
        question: 'Giả thiết nào sau đây thuộc mô hình khí lí tưởng?',
        options: ['Các phân tử hút nhau mạnh ở mọi khoảng cách', 'Các phân tử khí được coi như chất điểm và chỉ tương tác khi va chạm', 'Kích thước phân tử lớn hơn khoảng cách trung bình giữa chúng', 'Các phân tử đứng yên khi nhiệt độ phòng ổn định'],
        correctAnswer: 'B',
        explanation: 'Khí lí tưởng bỏ qua thể tích riêng và tương tác tầm xa của phân tử.'
      },
      {
        id: 'cp-phy12-m2-01-b',
        question: 'Chuyển động Brown chứng tỏ điều gì về phân tử chất khí?',
        options: ['Phân tử có khối lượng rất lớn', 'Phân tử chuyển động hỗn loạn không ngừng', 'Phân tử luôn chuyển động theo đường thẳng song song', 'Phân tử không va chạm với hạt khói'],
        correctAnswer: 'B',
        explanation: 'Sự đổi hướng liên tục của hạt khói phản ánh va chạm ngẫu nhiên từ các phân tử khí chuyển động nhiệt.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m2-02',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m2',
    lessonIds: ['phy12-kntt-l8'],
    outcomeIds: ['out-phy12-m2-02'],
    questionTypeIds: ['phy12-qt08'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Định luật Boyle (Quá trình đẳng nhiệt)',
    objectives: [
      'Phát biểu và vận dụng đúng $p_1V_1 = p_2V_2$ cho các bài toán nén/giãn khí đẳng nhiệt.',
      'Nhận dạng đường đẳng nhiệt hypebol trong $(p, V)$ và đường thẳng trong $(p, 1/V)$.'
    ],
    content: [
      'Trong quá trình đẳng nhiệt (nhiệt độ $T$ giữ không đổi) của một lượng khí lí tưởng xác định, áp suất tỉ lệ nghịch với thể tích. Trong hệ tọa độ $(p, V)$, đường đẳng nhiệt có dạng là một nhánh đường hypebol; đường nằm phía trên (xa gốc tọa độ hơn) ứng với nhiệt độ cao hơn.',
      'Trong các hệ tọa độ $(p, T)$ và $(V, T)$, đường đẳng nhiệt là đoạn thẳng vuông góc với trục nhiệt độ $T$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m2-02-boyle',
        label: 'Định luật Boyle',
        expression: 'p_1 V_1 = p_2 V_2 = \\text{const}',
        variables: [
          { symbol: 'p_1, p_2', meaning: 'Áp suất khí ở trạng thái 1 và 2 (cùng đơn vị)' },
          { symbol: 'V_1, V_2', meaning: 'Thể tích khí ở trạng thái 1 và 2 (cùng đơn vị)' }
        ],
        conditions: ['Khối lượng khí không đổi và nhiệt độ $T$ giữ không đổi']
      }
    ],
    keyPoints: [
      'Có thể dùng bất kì đơn vị nào ($\\text{atm}, \\text{Pa}, \\text{mmHg}$; $\\text{L}, \\text{cm}^3, \\text{m}^3$) miễn hai vế giống nhau.',
      'Với bọt khí dưới mặt nước sâu $h$: $p_1 = p_0 + \\rho g h$ (hoặc $p_0 + h/10\\text{ atm}$ nếu cứ $10\\text{ m}$ nước tương ứng $1\\text{ atm}$).'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m2-02-a',
        title: 'Nén khí đẳng nhiệt trong xi-lanh',
        problem: 'Một lượng khí ở $1\\text{ atm}$ có thể tích $6\\text{ L}$. Nén đẳng nhiệt để thể tích giảm xuống còn $2\\text{ L}$ thì áp suất bằng bao nhiêu?',
        steps: [
          'Áp dụng định luật Boyle: $p_1V_1 = p_2V_2 \\Rightarrow 1 \\cdot 6 = p_2 \\cdot 2$.',
          'Giải ra $p_2 = 3\\text{ atm}$.'
        ],
        answer: '$3\\text{ atm}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m2-02-a',
        question: 'Trong hệ tọa độ $(p, V)$, đường đẳng nhiệt của một lượng khí lí tưởng xác định có dạng:',
        options: ['Đường thẳng qua gốc tọa độ', 'Đường tròn tâm $O$', 'Một nhánh hypebol', 'Đường thẳng song song trục $p$'],
        correctAnswer: 'C',
        explanation: '$p = \\frac{\\text{const}}{V}$ là đồ thị hàm phân thức dạng một nhánh hypebol ở góc phần tư thứ nhất.'
      },
      {
        id: 'cp-phy12-m2-02-b',
        question: 'Nén đẳng nhiệt khối khí từ $8\\text{ L}$ xuống $2\\text{ L}$, áp suất của khí sẽ thay đổi thế nào?',
        options: ['Giảm $4$ lần', 'Tăng $4$ lần', 'Tăng $2$ lần', 'Không đổi'],
        correctAnswer: 'B',
        explanation: 'Thể tích giảm $4$ lần thì áp suất tỉ lệ nghịch nên tăng $4$ lần.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m2-03',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m2',
    lessonIds: ['phy12-kntt-l9'],
    outcomeIds: ['out-phy12-m2-03'],
    questionTypeIds: ['phy12-qt09'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Định luật Charles (Quá trình đẳng áp)',
    objectives: [
      'Phát biểu và vận dụng định luật Charles $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ với nhiệt độ tuyệt đối kelvin.',
      'Đọc và so sánh các đường đẳng áp trên đồ thị $(V, T)$ và $(V, t)$.'
    ],
    content: [
      'Trong quá trình đẳng áp (áp suất $p$ không đổi) của một lượng khí lí tưởng xác định, thể tích tỉ lệ thuận với nhiệt độ tuyệt đối $T$ (tính bằng kelvin).',
      'Trong hệ tọa độ $(V, T)$, đường đẳng áp là đường thẳng kéo dài đi qua gốc tọa độ $O$; đường có độ dốc càng lớn ứng với áp suất càng nhỏ. Trong hệ tọa độ $(V, t)$ (Celsius), đường kéo dài cắt trục hoành tại $t = -273^\\circ\\text{C}$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m2-03-charles',
        label: 'Định luật Charles',
        expression: '\\frac{V_1}{T_1} = \\frac{V_2}{T_2} = \\text{const}',
        variables: [
          { symbol: 'V_1, V_2', meaning: 'Thể tích khí ở trạng thái 1 và 2 (cùng đơn vị)' },
          { symbol: 'T_1, T_2', meaning: 'Nhiệt độ tuyệt đối ($\\text{K}$)' }
        ],
        conditions: ['Khối lượng khí và áp suất $p$ không đổi', 'Bắt buộc đổi $T = t(^\\circ\\text{C}) + 273$']
      }
    ],
    keyPoints: [
      'Không bao giờ thay trực tiếp nhiệt độ $^\\circ\\text{C}$ vào công thức $V/T$.',
      'Ở cùng một nhiệt độ $T$, áp suất càng cao thì thể tích càng nhỏ nên đường đẳng áp nằm thấp hơn.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m2-03-a',
        title: 'Đun nóng đẳng áp một khối khí',
        problem: 'Một lượng khí ở $27^\\circ\\text{C}$ có thể tích $3\\text{ L}$. Nung nóng đẳng áp tới $127^\\circ\\text{C}$ thì thể tích bằng bao nhiêu?',
        steps: [
          'Đổi sang kelvin: $T_1 = 27 + 273 = 300\\text{ K}$, $T_2 = 127 + 273 = 400\\text{ K}$.',
          'Áp dụng $\\frac{V_1}{T_1} = \\frac{V_2}{T_2} \\Rightarrow V_2 = 3 \\cdot \\frac{400}{300} = 4\\text{ L}$.'
        ],
        answer: '$4\\text{ L}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m2-03-a',
        question: 'Trong hệ tọa độ $(V, T)$, đường kéo dài của đường đẳng áp đi qua điểm nào?',
        options: ['$(0; 273)$', '$(-273; 0)$', 'Gốc tọa độ $(0; 0)$', '$(1; 1)$'],
        correctAnswer: 'C',
        explanation: 'Với nhiệt độ tuyệt đối $T$ (K), $V$ tỉ lệ thuận với $T$ nên đi qua gốc tọa độ $(0; 0)$.'
      },
      {
        id: 'cp-phy12-m2-03-b',
        question: 'Đun nóng đẳng áp để nhiệt độ tuyệt đối tăng từ $300\\text{ K}$ lên $600\\text{ K}$ thì thể tích khí:',
        options: ['Giảm một nửa', 'Tăng gấp đôi', 'Tăng thêm $300\\text{ L}$', 'Không thay đổi'],
        correctAnswer: 'B',
        explanation: '$V$ tỉ lệ thuận với $T$ nên $T$ tăng $2$ lần thì $V$ tăng $2$ lần.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m2-04',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m2',
    lessonIds: ['phy12-kntt-l10'],
    outcomeIds: ['out-phy12-m2-04'],
    questionTypeIds: ['phy12-qt10'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Phương trình trạng thái của khí lí tưởng',
    objectives: [
      'Áp dụng thành thạo phương trình trạng thái $\\frac{pV}{T} = \\text{const}$ và trường hợp riêng đẳng tích $\\frac{p}{T} = \\text{const}$.',
      'Sử dụng đúng đơn vị SI trong phương trình Clapeyron $pV = nRT$.'
    ],
    content: [
      'Phương trình trạng thái hợp nhất cả ba thông số $p, V, T$ của một lượng khí lí tưởng xác định thành hệ thức $\\frac{pV}{T} = \\text{const}$. Khi giữ $V$ không đổi (quá trình đẳng tích), áp suất tỉ lệ thuận với nhiệt độ tuyệt đối: $\\frac{p_1}{T_1} = \\frac{p_2}{T_2}$.',
      'Với lượng khí bất kì chứa $n = \\frac{m}{M}$ mol, phương trình Clapeyron biểu diễn $pV = nRT$ với hằng số khí lí tưởng $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$ (hoặc $0{,}082\\text{ L}\\cdot\\text{atm/(mol}\\cdot\\text{K)}$).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m2-04-state',
        label: 'Phương trình trạng thái',
        expression: '\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}',
        variables: [
          { symbol: 'p, V', meaning: 'Áp suất và thể tích (đồng nhất đơn vị hai vế)' },
          { symbol: 'T', meaning: 'Nhiệt độ tuyệt đối ($\\text{K}$)' }
        ],
        conditions: ['Áp dụng cho cùng một lượng khí kín không rò rỉ']
      },
      {
        id: 'form-phy12-m2-04-clapeyron',
        label: 'Phương trình Clapeyron',
        expression: 'pV = nRT = \\frac{m}{M}RT',
        variables: [
          { symbol: 'n', meaning: 'Số mol khí ($\\text{mol}$)' },
          { symbol: 'R', meaning: '$8{,}31\\text{ J/(mol}\\cdot\\text{K)}$' }
        ],
        conditions: ['Với $R = 8{,}31$: bắt buộc $p$ theo $\\text{Pa}$ và $V$ theo $\\text{m}^3$']
      }
    ],
    keyPoints: [
      'Khối lượng riêng của khí lí tưởng: $\\rho = \\frac{m}{V} = \\frac{pM}{RT}$ (dùng $M$ theo $\\text{kg/mol}$).',
      'Trong hệ $(p, T)$, đường đẳng tích đi qua gốc tọa độ; độ dốc càng lớn ứng với thể tích càng nhỏ.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m2-04-a',
        title: 'Tính số mol khí trong bình',
        problem: 'Bình thép thể tích $10\\text{ L}$ chứa khí ở áp suất $2{,}493 \\times 10^5\\text{ Pa}$ và nhiệt độ $27^\\circ\\text{C}$. Lấy $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$, tính số mol khí.',
        steps: [
          'Đổi $V = 0{,}01\\text{ m}^3$, $T = 300\\text{ K}$.',
          '$n = \\frac{pV}{RT} = \\frac{2{,}493 \\times 10^5 \\times 0{,}01}{8{,}31 \\times 300} = 1\\text{ mol}$.'
        ],
        answer: '$1\\text{ mol}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m2-04-a',
        question: 'Trong bình kín thể tích không đổi, đun nóng khí từ $300\\text{ K}$ lên $450\\text{ K}$. Áp suất khí sẽ:',
        options: ['Giảm $1{,}5$ lần', 'Tăng $1{,}5$ lần', 'Tăng $2{,}25$ lần', 'Không đổi'],
        correctAnswer: 'B',
        explanation: 'Quá trình đẳng tích nên $p$ tỉ lệ thuận với $T$: $450/300 = 1{,}5$ lần.'
      },
      {
        id: 'cp-phy12-m2-04-b',
        question: 'Khi dùng $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$ trong $pV = nRT$, cặp đơn vị đúng của $(p, V)$ là:',
        options: ['($\\text{atm}$, $\\text{L}$)', '($\\text{Pa}$, $\\text{m}^3$)', '($\\text{mmHg}$, $\\text{cm}^3$)', '($\\text{kPa}$, $\\text{m}^3$)'],
        correctAnswer: 'B',
        explanation: 'Trong hệ SI, $\\text{Pa} \\cdot \\text{m}^3 = \\text{J}$ khớp đúng đơn vị của $R$.'
      }
    ],
    orderIndex: 4,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m2-05',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m2',
    lessonIds: ['phy12-kntt-l11'],
    outcomeIds: ['out-phy12-m2-05'],
    questionTypeIds: ['phy12-qt11'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Áp suất khí theo mô hình động học phân tử và động năng phân tử',
    objectives: [
      'Vận dụng được liên hệ $p = \\frac{1}{3}\\mu m\\overline{v^2} = \\mu kT$ giữa đại lượng vĩ mô và vi mô.',
      'Tính được động năng tịnh tiến trung bình $\\overline{E_{\\text{đ}}} = \\frac{3}{2}kT$ và tốc độ căn quân phương $v_{\\text{rms}}$.'
    ],
    content: [
      'Từ mô hình va chạm đàn hồi lên thành bình, áp suất khí lí tưởng được biểu diễn theo mật độ phân tử $\\mu$, khối lượng một phân tử $m$ và trung bình bình phương tốc độ $\\overline{v^2}$: $p = \\frac{1}{3}\\mu m\\overline{v^2} = \\frac{2}{3}\\mu\\overline{E_{\\text{đ}}}$.',
      'So sánh với phương trình Clapeyron thu được định luật cốt lõi của vật lí nhiệt: động năng tịnh tiến trung bình của một phân tử khí lí tưởng chỉ phụ thuộc vào nhiệt độ tuyệt đối $T$: $\\overline{E_{\\text{đ}}} = \\frac{3}{2}kT$, với hằng số Boltzmann $k = \\frac{R}{N_A} \\approx 1{,}38 \\times 10^{-23}\\text{ J/K}$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m2-05-p',
        label: 'Áp suất động học & động năng phân tử',
        expression: 'p = \\frac{1}{3}\\mu m\\overline{v^2} = \\mu kT;\\quad \\overline{E_{\\text{đ}}} = \\frac{3}{2}kT',
        variables: [
          { symbol: '\\mu', meaning: 'Mật độ phân tử ($\\text{m}^{-3}$)' },
          { symbol: 'k', meaning: 'Hằng số Boltzmann ($1{,}38 \\times 10^{-23}\\text{ J/K}$)' }
        ],
        conditions: ['Nội năng khí lí tưởng đơn nguyên tử: $U = \\frac{3}{2}nRT$']
      },
      {
        id: 'form-phy12-m2-05-vrms',
        label: 'Tốc độ căn quân phương',
        expression: 'v_{\\text{rms}} = \\sqrt{\\overline{v^2}} = \\sqrt{\\frac{3RT}{M}}',
        variables: [
          { symbol: 'M', meaning: 'Khối lượng mol của khí ($\\text{kg/mol}$)' }
        ],
        conditions: ['Bắt buộc đổi $M$ từ $\\text{g/mol}$ sang $\\text{kg/mol}$']
      }
    ],
    keyPoints: [
      'Ở cùng một nhiệt độ, mọi khí lí tưởng đều có cùng $\\overline{E_{\\text{đ}}}$, nhưng khí nhẹ hơn ($M$ nhỏ hơn) chuyển động nhanh hơn.',
      'Tốc độ căn quân phương tỉ lệ thuận với $\\sqrt{T}$ và tỉ lệ nghịch với $\\sqrt{M}$.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m2-05-a',
        title: 'So sánh tốc độ căn quân phương của $\\text{H}_2$ và $\\text{O}_2$',
        problem: 'Ở cùng nhiệt độ $27^\\circ\\text{C}$, tốc độ căn quân phương của phân tử $\\text{H}_2$ ($M = 2\\text{ g/mol}$) gấp mấy lần phân tử $\\text{O}_2$ ($M = 32\\text{ g/mol}$)?',
        steps: [
          'Vì hai khí ở cùng nhiệt độ $T$, áp dụng $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$ suy ra $v_{\\text{rms}}$ tỉ lệ nghịch với $\\sqrt{M}$.',
          'Lập tỉ số: $\\frac{v_{\\text{H}_2}}{v_{\\text{O}_2}} = \\sqrt{\\frac{M_{\\text{O}_2}}{M_{\\text{H}_2}}} = \\sqrt{\\frac{32}{2}} = \\sqrt{16} = 4$.'
        ],
        answer: 'Gấp $4$ lần.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m2-05-a',
        question: 'Nếu tăng nhiệt độ tuyệt đối của khí lí tưởng lên $4$ lần thì tốc độ căn quân phương của các phân tử tăng:',
        options: ['$2$ lần', '$4$ lần', '$8$ lần', '$16$ lần'],
        correctAnswer: 'A',
        explanation: '$v_{\\text{rms}} \\propto \\sqrt{T}$ nên $T$ tăng $4$ lần thì $v_{\\text{rms}}$ tăng $\\sqrt{4} = 2$ lần.'
      },
      {
        id: 'cp-phy12-m2-05-b',
        question: 'Động năng tịnh tiến trung bình của phân tử khí lí tưởng tỉ lệ thuận với:',
        options: ['Áp suất $p$', 'Thể tích $V$', 'Nhiệt độ tuyệt đối $T$', 'Căn bậc hai của $T$'],
        correctAnswer: 'C',
        explanation: '$\\overline{E_{\\text{đ}}} = \\frac{3}{2}kT$ tỉ lệ thuận trực tiếp với $T$.'
      }
    ],
    orderIndex: 5,
    reviewStatus: 'source_checked'
  }
];
