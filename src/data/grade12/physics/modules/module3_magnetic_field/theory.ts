import type { TheoryBlock } from '@/data/schema';

export const phy12Module3Theory: TheoryBlock[] = [
  {
    id: 'tb-phy12-m3-01',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m3',
    lessonIds: ['phy12-kntt-l12'],
    outcomeIds: ['out-phy12-m3-01'],
    questionTypeIds: ['phy12-qt12'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Từ trường và đường sức từ',
    objectives: [
      'Trình bày được tính chất đường sức từ và định nghĩa từ trường đều.',
      'Vận dụng quy tắc nắm tay phải xác định chiều đường sức từ của dòng điện.'
    ],
    content: [
      'Từ trường là môi trường vật chất tồn tại xung quanh nam châm và dòng điện, gây lực từ tác dụng lên nam châm hoặc dòng điện khác đặt trong nó. Đường sức từ là những đường cong khép kín, không bao giờ cắt nhau; ở bên ngoài nam châm đi ra từ cực Bắc (N) và đi vào cực Nam (S), còn trong lòng nam châm đi từ S sang N.',
      'Nơi nào từ trường mạnh thì đường sức dày, nơi yếu thì thưa. Từ trường đều có các đường sức là những đường thẳng song song và cách đều nhau (như giữa hai nhánh của nam châm chữ U hoặc bên trong lòng ống dây điện dài).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m3-01-solenoid',
        label: 'Từ trường trong lòng ống dây dài',
        expression: 'B = 4\\pi \\times 10^{-7}\\,\\frac{N}{L}I',
        variables: [
          { symbol: 'N/L', meaning: 'Số vòng dây trên một mét chiều dài ống dây ($\\text{vòng/m}$)' },
          { symbol: 'I', meaning: 'Cường độ dòng điện ($\\text{A}$)' }
        ],
        conditions: ['Ống dây đặt trong không khí/chân không, chiều dài lớn hơn nhiều đường kính']
      }
    ],
    keyPoints: [
      'Quy tắc nắm tay phải (dòng điện thẳng): ngón cái chỉ chiều $I$, bốn ngón khum chỉ chiều đường sức từ.',
      'Quy tắc nắm tay phải (ống dây): bốn ngón khum theo chiều $I$, ngón cái chỉ chiều cực Bắc (chiều $\\vec{B}$ trong lòng ống).'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m3-01-a',
        title: 'Xác định cực ống dây có dòng điện',
        problem: 'Đứng nhìn thẳng vào một đầu ống dây thấy dòng điện chạy ngược chiều kim đồng hồ. Đầu đó là cực gì của nam châm điện?',
        steps: [
          'Khum bốn ngón tay phải ngược chiều kim đồng hồ theo chiều dòng điện.',
          'Ngón cái duỗi thẳng hướng về phía người quan sát, tức đường sức đi ra khỏi đầu này → đó là cực Bắc (N).'
        ],
        answer: 'Cực Bắc (N).'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m3-01-a',
        question: 'Bên ngoài thanh nam châm thẳng, đường sức từ có chiều như thế nào?',
        options: ['Từ cực Nam sang cực Bắc', 'Từ cực Bắc sang cực Nam', 'Vuông góc với trục nam châm hướng ra xa', 'Tròn quanh trục nam châm'],
        correctAnswer: 'B',
        explanation: 'Quy ước đường sức từ đi ra ở cực Bắc (N) và đi vào ở cực Nam (S).'
      },
      {
        id: 'cp-phy12-m3-01-b',
        question: 'Phát biểu nào đúng về các đường sức từ?',
        options: ['Luôn có điểm bắt đầu và điểm kết thúc', 'Có thể cắt nhau tại vùng từ trường mạnh', 'Là những đường cong khép kín và không cắt nhau', 'Luôn thẳng song song với mọi nam châm'],
        correctAnswer: 'C',
        explanation: 'Đường sức từ là đường cong kín (không có đơn cực từ) và không bao giờ cắt nhau.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m3-02',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m3',
    lessonIds: ['phy12-kntt-l13'],
    outcomeIds: ['out-phy12-m3-02'],
    questionTypeIds: ['phy12-qt13'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Lực từ và cảm ứng từ',
    objectives: [
      'Xác định phương, chiều lực từ bằng quy tắc bàn tay trái.',
      'Vận dụng $F = BIL\\sin\\alpha$ tính lực từ và cảm ứng từ $B$ (tesla).'
    ],
    content: [
      'Một đoạn dây dẫn thẳng chiều dài $L$ mang dòng điện $I$ đặt trong từ trường đều $\\vec{B}$ chịu tác dụng của lực từ vuông góc với cả dây dẫn và vectơ cảm ứng từ $\\vec{B}$.',
      'Độ lớn cảm ứng từ tại một điểm đặc trưng cho độ mạnh yếu của từ trường: $B = \\frac{F}{IL}$ khi dây đặt vuông góc $\\vec{B}$. Đơn vị cảm ứng từ trong SI là tesla ($\\text{T}$).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m3-02-f',
        label: 'Lực từ tác dụng lên đoạn dây dẫn',
        expression: 'F = B I L \\sin\\alpha',
        variables: [
          { symbol: 'B', meaning: 'Cảm ứng từ ($\\text{T}$)' },
          { symbol: 'I', meaning: 'Cường độ dòng điện ($\\text{A}$)' },
          { symbol: 'L', meaning: 'Chiều dài đoạn dây nằm trong từ trường ($\\text{m}$)' },
          { symbol: '\\alpha', meaning: 'Góc hợp bởi dòng điện và vectơ $\\vec{B}$' }
        ],
        conditions: ['Đặt dây song song $\\vec{B}$ ($\\alpha=0^\\circ$ hoặc $180^\\circ$): $F = 0$']
      }
    ],
    keyPoints: [
      'Quy tắc bàn tay trái: đường sức từ xuyên vào lòng bàn tay, chiều cổ tay → ngón tay giữa là chiều dòng điện $I$, ngón cái choãi $90^\\circ$ chỉ chiều lực từ $\\vec{F}$.',
      'Thanh dây nằm ngang lơ lửng khi lực từ hướng lên cân bằng trọng lực: $BIL = mg$.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m3-02-a',
        title: 'Tính lực từ tác dụng lên đoạn dây nghiêng góc $30^\\circ$',
        problem: 'Đoạn dây dài $0{,}4\\text{ m}$ mang dòng điện $5\\text{ A}$ đặt trong từ trường đều $B = 0{,}2\\text{ T}$, hợp với $\\vec{B}$ góc $30^\\circ$. Tính lực từ.',
        steps: [
          'Xác định các đại lượng chuẩn SI: $B = 0{,}2\\text{ T}$, $I = 5\\text{ A}$, $L = 0{,}4\\text{ m}$ và $\\alpha = 30^\\circ$ ($\\sin 30^\\circ = 0{,}5$).',
          'Áp dụng công thức lực từ: $F = BIL\\sin 30^\\circ = 0{,}2 \\times 5 \\times 0{,}4 \\times 0{,}5 = 0{,}2\\text{ N}$.'
        ],
        answer: '$0{,}2\\text{ N}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m3-02-a',
        question: 'Khi đặt đoạn dây dẫn mang dòng điện song song với các đường sức của từ trường đều, lực từ tác dụng lên dây:',
        options: ['Đạt cực đại', 'Bằng $0$', 'Bằng $\\frac{1}{2}BIL$', 'Đổi chiều liên tục'],
        correctAnswer: 'B',
        explanation: '$\\alpha = 0^\\circ$ hoặc $180^\\circ \\Rightarrow \\sin\\alpha = 0 \\Rightarrow F = 0$.'
      },
      {
        id: 'cp-phy12-m3-02-b',
        question: 'Đơn vị của cảm ứng từ $B$ trong hệ SI là:',
        options: ['Weber (Wb)', 'Tesla (T)', 'Volt (V)', 'Henry (H)'],
        correctAnswer: 'B',
        explanation: '$1\\text{ T} = 1\\text{ N/(A}\\cdot\\text{m)}$.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m3-03',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m3',
    lessonIds: ['phy12-kntt-l14'],
    outcomeIds: ['out-phy12-m3-03'],
    questionTypeIds: ['phy12-qt14'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Từ thông và hiện tượng cảm ứng điện từ',
    objectives: [
      'Tính đúng từ thông $\\Phi = NBS\\cos\\alpha$ với góc $\\alpha$ tạo bởi pháp tuyến $\\vec{n}$ và $\\vec{B}$.',
      'Vận dụng định luật Lenz và định luật Faraday để xác định chiều và độ lớn dòng điện cảm ứng.'
    ],
    content: [
      'Từ thông qua khung dây $N$ vòng diện tích $S$ đặc trưng cho số lượng đường sức từ xuyên qua khung: $\\Phi = NBS\\cos\\alpha$, đơn vị là weber ($\\text{Wb}$). Mỗi khi từ thông qua mạch kín biến thiên (do $B$, $S$ hoặc $\\alpha$ thay đổi), trong mạch xuất hiện dòng điện cảm ứng.',
      'Định luật Lenz khẳng định dòng điện cảm ứng có chiều sao cho từ trường của nó chống lại nguyên nhân sinh ra nó (tức chống lại sự tăng hoặc giảm của từ thông). Độ lớn suất điện động cảm ứng tỉ lệ với tốc độ biến thiên từ thông (định luật Faraday).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m3-03-flux',
        label: 'Từ thông & định luật Faraday',
        expression: '\\Phi = NBS\\cos\\alpha;\\quad e_{\\text{c}} = -N\\frac{\\Delta\\Phi_{\\text{1 vòng}}}{\\Delta t}',
        variables: [
          { symbol: '\\alpha', meaning: 'Góc giữa vectơ pháp tuyến $\\vec{n}$ của khung dây và $\\vec{B}$' },
          { symbol: 'S', meaning: 'Diện tích mặt khung ($\\text{m}^2$)' }
        ],
        conditions: ['Nếu đề cho góc $\\beta$ giữa mặt phẳng khung và $\\vec{B}$ thì $\\alpha = 90^\\circ - \\beta$']
      }
    ],
    keyPoints: [
      'Nếu từ thông qua mạch tăng thì từ trường cảm ứng ngược chiều $\\vec{B}$; nếu từ thông giảm thì cùng chiều $\\vec{B}$.',
      'Khi từ thông biến thiên từ $\\Phi_1$ đến $\\Phi_2$ trong $\\Delta t$, nhớ nhân tổng số vòng $N$ đúng một lần.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m3-03-a',
        title: 'Tính suất điện động cảm ứng khi từ trường giảm đều',
        problem: 'Khung dây $100$ vòng, diện tích mỗi vòng $20\\text{ cm}^2$, mặt phẳng khung vuông góc $\\vec{B}$. Trong $0{,}1\\text{ s}$, $B$ giảm đều từ $0{,}5\\text{ T}$ về $0$. Tính $|e_{\\text{c}}|$.',
        steps: [
          '$S = 20 \\times 10^{-4} = 2 \\times 10^{-3}\\text{ m}^2$, $\\alpha = 0^\\circ \\Rightarrow \\cos\\alpha = 1$.',
          '$|e_{\\text{c}}| = N\\cdot S\\cdot\\frac{|\\Delta B|}{\\Delta t} = 100 \\times 2\\times 10^{-3} \\times \\frac{0{,}5}{0{,}1} = 1\\text{ V}$.'
        ],
        answer: '$1\\text{ V}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m3-03-a',
        question: 'Đơn vị của từ thông $\\Phi$ trong hệ SI là:',
        options: ['Tesla (T)', 'Weber (Wb)', 'Ampe (A)', 'Volt (V)'],
        correctAnswer: 'B',
        explanation: '$1\\text{ Wb} = 1\\text{ T}\\cdot\\text{m}^2$.'
      },
      {
        id: 'cp-phy12-m3-03-b',
        question: 'Mặt phẳng khung dây đặt song song với các đường sức từ thì từ thông qua khung bằng:',
        options: ['$NBS$', '$0$', '$\\frac{1}{2}NBS$', '$\\frac{\\sqrt{2}}{2}NBS$'],
        correctAnswer: 'B',
        explanation: 'Pháp tuyến $\\vec{n}$ vuông góc với $\\vec{B}$ nên $\\alpha = 90^\\circ \\Rightarrow \\cos 90^\\circ = 0$.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m3-04',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m3',
    lessonIds: ['phy12-kntt-l15'],
    outcomeIds: ['out-phy12-m3-04'],
    questionTypeIds: ['phy12-qt15'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Máy phát điện xoay chiều',
    objectives: [
      'Mô tả nguyên tắc tạo suất điện động xoay chiều khi khung dây quay đều trong từ trường.',
      'Tính tần số $f = np$, các giá trị cực đại $E_0, U_0, I_0$ và hiệu dụng $E, U, I$.'
    ],
    content: [
      'Máy phát điện xoay chiều hoạt động dựa trên hiện tượng cảm ứng điện từ: phần cảm (nam châm) tạo từ trường, phần ứng (các cuộn dây) tạo suất điện động xoay chiều. Một trong hai phần quay (roto), phần còn lại đứng yên (stato).',
      'Khi khung $N$ vòng diện tích $S$ quay với tốc độ góc $\\omega = 2\\pi f$, suất điện động cảm ứng biến thiên điều hòa với biên độ $E_0 = NBS\\omega$. Giá trị hiệu dụng là $U = U_0/\\sqrt{2}$, $I = I_0/\\sqrt{2}$, là giá trị cho cùng công suất tỏa nhiệt trung bình trên điện trở $R$ giống dòng không đổi.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m3-04-ac',
        label: 'Tần số & giá trị hiệu dụng',
        expression: 'f = np;\\quad E_0 = NBS\\omega;\\quad I = \\frac{I_0}{\\sqrt{2}};\\quad U = \\frac{U_0}{\\sqrt{2}}',
        variables: [
          { symbol: 'n', meaning: 'Tốc độ quay roto ($\\text{vòng/giây}$)' },
          { symbol: 'p', meaning: 'Số cặp cực từ của máy phát' }
        ],
        conditions: ['Nếu $n$ cho theo vòng/phút thì dùng $f = \\frac{np}{60}$']
      }
    ],
    keyPoints: [
      'Lưới điện sinh hoạt Việt Nam có điện áp hiệu dụng $U = 220\\text{ V}$, điện áp cực đại $U_0 = 220\\sqrt{2} \\approx 311\\text{ V}$, tần số $f = 50\\text{ Hz}$.',
      'Công suất tỏa nhiệt trên điện trở thuần: $P = I^2 R = \\frac{U^2}{R}$ (dùng giá trị hiệu dụng!).'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m3-04-a',
        title: 'Tính tần số máy phát điện nhiều cặp cực',
        problem: 'Một máy phát điện xoay chiều có $4$ cặp cực từ, roto quay với tốc độ $750$ vòng/phút. Tính tần số dòng điện phát ra.',
        steps: [
          'Đọc đúng thông số: số cặp cực $p = 4$, tốc độ quay $n = 750\\text{ vòng/phút}$ (cần chia $60$ để đổi sang vòng/giây).',
          'Áp dụng $f = \\frac{np}{60} = \\frac{750 \\times 4}{60} = 50\\text{ Hz}$.'
        ],
        answer: '$50\\text{ Hz}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m3-04-a',
        question: 'Điện áp xoay chiều $u = 220\\sqrt{2}\\cos(100\\pi t)\\text{ (V)}$ có giá trị hiệu dụng và tần số là:',
        options: ['$220\\sqrt{2}\\text{ V}$ và $100\\text{ Hz}$', '$220\\text{ V}$ và $50\\text{ Hz}$', '$110\\text{ V}$ và $50\\text{ Hz}$', '$220\\text{ V}$ và $100\\pi\\text{ Hz}$'],
        correctAnswer: 'B',
        explanation: '$U = U_0/\\sqrt{2} = 220\\text{ V}$ và $f = \\omega/(2\\pi) = 100\\pi/(2\\pi) = 50\\text{ Hz}$.'
      },
      {
        id: 'cp-phy12-m3-04-b',
        question: 'Bộ phận tạo ra từ trường trong máy phát điện xoay chiều gọi là:',
        options: ['Phần ứng', 'Phần cảm', 'Cổ góp điện', 'Bàn chải quét'],
        correctAnswer: 'B',
        explanation: 'Phần cảm là nam châm tạo từ trường, phần ứng là các cuộn dây sinh dòng điện.'
      }
    ],
    orderIndex: 4,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m3-05',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m3',
    lessonIds: ['phy12-kntt-l16'],
    outcomeIds: ['out-phy12-m3-05'],
    questionTypeIds: ['phy12-qt16'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Ứng dụng hiện tượng cảm ứng điện từ',
    objectives: [
      'Vận dụng hệ thức máy biến áp lí tưởng và bài toán giảm hao phí truyền tải điện.',
      'Giải thích đúng nguyên lí của bếp từ, sạc không dây, đàn ghi ta điện và dòng điện Foucault.'
    ],
    content: [
      'Máy biến áp gồm hai cuộn dây (sơ cấp $N_1$ vòng, thứ cấp $N_2$ vòng) quấn trên cùng lõi thép kĩ thuật lá mỏng ghép cách điện (để giảm hao phí do dòng điện Foucault). Máy biến áp chỉ hoạt động với dòng điện xoay chiều và không làm thay đổi tần số.',
      'Trong đời sống, hiện tượng cảm ứng điện từ được ứng dụng rộng rãi: bếp từ (tạo dòng điện Foucault làm nóng trực tiếp đáy nồi nhiễm từ), sạc không dây (hai cuộn dây ghép cảm ứng từ trường biến thiên), đàn ghi ta điện (dây sắt từ dao động biến đổi từ thông qua cuộn thu) và phanh điện từ trên tàu cao tốc.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m3-05-transformer',
        label: 'Máy biến áp lí tưởng & hao phí đường dây',
        expression: '\\frac{U_1}{U_2} = \\frac{N_1}{N_2} = \\frac{I_2}{I_1};\\quad \\Delta P = R\\frac{P^2}{U^2}',
        variables: [
          { symbol: 'N_1, N_2', meaning: 'Số vòng cuộn sơ cấp và thứ cấp' },
          { symbol: '\\Delta P', meaning: 'Công suất hao phí trên đường dây có điện trở $R$' }
        ],
        conditions: ['Chỉ dùng cho điện áp xoay chiều; máy lí tưởng có $U_1 I_1 = U_2 I_2$']
      }
    ],
    keyPoints: [
      'Máy tăng áp: $N_2 > N_1 \\Rightarrow U_2 > U_1$ nhưng $I_2 < I_1$.',
      'Tăng điện áp truyền tải lên $k$ lần giúp giảm hao phí $\\Delta P$ đi $k^2$ lần.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m3-05-a',
        title: 'Tính điện áp thứ cấp máy hạ áp',
        problem: 'Một máy biến áp lí tưởng có $N_1 = 2000$ vòng, $N_2 = 100$ vòng, mắc vào nguồn $220\\text{ V}$. Tính điện áp hiệu dụng cuộn thứ cấp.',
        steps: [
          'Áp dụng hệ thức máy biến áp lí tưởng: $\\frac{U_1}{U_2} = \\frac{N_1}{N_2}$.',
          'Suy ra $U_2 = U_1 \\cdot \\frac{N_2}{N_1} = 220 \\times \\frac{100}{2000} = 11\\text{ V}$.'
        ],
        answer: '$11\\text{ V}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m3-05-a',
        question: 'Lõi thép của máy biến áp được ghép từ nhiều lá thép mỏng cách điện nhằm mục đích chính là:',
        options: ['Giảm khối lượng máy', 'Hạn chế dòng điện Foucault gây nóng và hao phí', 'Tăng tần số dòng điện', 'Biến dòng xoay chiều thành một chiều'],
        correctAnswer: 'B',
        explanation: 'Lá mỏng phủ sơn cách điện tăng điện trở đường đi dòng Foucault, giảm hao phí tỏa nhiệt.'
      },
      {
        id: 'cp-phy12-m3-05-b',
        question: 'Khi tăng điện áp truyền tải điện năng lên $10$ lần (giữ nguyên công suất phát $P$), công suất hao phí trên đường dây giảm bao nhiêu lần?',
        options: ['$10$ lần', '$20$ lần', '$100$ lần', '$1000$ lần'],
        correctAnswer: 'C',
        explanation: '$\\Delta P = R P^2 / U^2$ tỉ lệ nghịch với $U^2$ nên giảm $10^2 = 100$ lần.'
      }
    ],
    orderIndex: 5,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m3-06',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m3',
    lessonIds: ['phy12-kntt-l17'],
    outcomeIds: ['out-phy12-m3-06'],
    questionTypeIds: ['phy12-qt17'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Điện từ trường và mô hình sóng điện từ',
    objectives: [
      'Mô tả được sự hình thành điện từ trường và đặc điểm sóng ngang của sóng điện từ.',
      'Vận dụng $\\lambda = c/f = cT$ và sắp xếp đúng các miền trong thang sóng điện từ.'
    ],
    content: [
      'Một từ trường biến thiên theo thời gian sinh ra một điện trường xoáy biến thiên, và ngược lại một điện trường biến thiên theo thời gian sinh ra một từ trường biến thiên. Hai trường hợp nhất thành điện từ trường lan truyền trong không gian gọi là sóng điện từ.',
      'Sóng điện từ là sóng ngang, truyền được trong chân không với tốc độ ánh sáng $c \\approx 3 \\times 10^8\\text{ m/s}$. Tại mỗi điểm, ba vectơ $(\\vec{E}, \\vec{B}, \\vec{v})$ luôn đôi một vuông góc tạo thành tam diện thuận và $\\vec{E}, \\vec{B}$ luôn dao động cùng pha.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m3-06-lambda',
        label: 'Bước sóng điện từ trong chân không',
        expression: '\\lambda = \\frac{c}{f} = cT',
        variables: [
          { symbol: 'c', meaning: 'Tốc độ ánh sáng trong chân không ($3 \\times 10^8\\text{ m/s}$)' },
          { symbol: 'f', meaning: 'Tần số sóng ($\\text{Hz}$)' }
        ],
        conditions: ['Tần số sóng không đổi khi truyền từ môi trường này sang môi trường khác']
      }
    ],
    keyPoints: [
      'Thang sóng điện từ theo bước sóng GIẢM dần (tần số TĂNG dần): Vô tuyến $\\to$ Hồng ngoại $\\to$ Ánh sáng nhìn thấy $\\to$ Tử ngoại $\\to$ Tia X $\\to$ Tia gamma.',
      'Sóng điện từ không phải là sóng cơ nên vẫn truyền tốt trong chân không vũ trụ.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m3-06-a',
        title: 'Tính bước sóng của đài phát thanh FM',
        problem: 'Đài phát thanh phát sóng FM tần số $f = 100\\text{ MHz}$. Tính bước sóng trong không khí.',
        steps: [
          'Đổi $f = 100 \\times 10^6 = 10^8\\text{ Hz}$.',
          '$\\lambda = \\frac{c}{f} = \\frac{3 \\times 10^8}{10^8} = 3\\text{ m}$.'
        ],
        answer: '$3\\text{ m}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m3-06-a',
        question: 'Tại một điểm trong sóng điện từ đang truyền, dao động của $\\vec{E}$ và $\\vec{B}$ như thế nào?',
        options: ['Cùng phương và cùng pha', 'Vuông góc và cùng pha', 'Vuông góc và ngược pha', 'Vuông góc và vuông pha'],
        correctAnswer: 'B',
        explanation: 'Hai vectơ $\\vec{E}$ và $\\vec{B}$ luôn vuông góc nhau và luôn dao động cùng pha.'
      },
      {
        id: 'cp-phy12-m3-06-b',
        question: 'Loại sóng nào dưới đây có bước sóng ngắn nhất?',
        options: ['Sóng vô tuyến', 'Tia hồng ngoại', 'Tia tử ngoại', 'Tia gamma ($\\gamma$)'],
        correctAnswer: 'D',
        explanation: 'Tia gamma có tần số lớn nhất và bước sóng ngắn nhất trong thang sóng điện từ.'
      }
    ],
    orderIndex: 6,
    reviewStatus: 'source_checked'
  }
];
