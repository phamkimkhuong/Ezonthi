import type { TheoryBlock } from '@/data/schema';

export const chem12Module5Theory: TheoryBlock[] = [
  {
    id: 'tb-chem12-m5-01',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m5',
    lessonIds: ['chem12-kntt-l11'],
    outcomeIds: ['out-chem12-m5-01'],
    questionTypeIds: ['chem12-qt11'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Thế điện cực và nguồn điện hoá học',
    objectives: ['Dùng giá trị $E^\\circ$ để so sánh tính oxi hoá/khử và dự đoán chiều phản ứng.', 'Mô tả hoạt động pin Galvani, pin nhiên liệu và tính sức điện động chuẩn $E^\\circ_{\\text{pin}}$.'],
    content: [
      'Mỗi cặp oxi hoá – khử $\\text{M}^{n+}/\\text{M}$ có một *thế điện cực chuẩn* $E^\\circ$ (đo ở $25^\\circ\\text{C}$, nồng độ ion $1\\text{ M}$, áp suất khí $1\\text{ bar}$ so với điện cực hydrogen chuẩn $E^\\circ_{2\\text{H}^+/\\text{H}_2} = 0{,}00\\text{ V}$). Giá trị $E^\\circ$ càng lớn thì **tính oxi hoá** của dạng oxi hoá càng mạnh và **tính khử** của dạng khử càng yếu.',
      'Pin Galvani chuyển hoá trực tiếp hoá năng thành điện năng nhờ hai bán phản ứng tách biệt nối qua dây dẫn ngoài và cầu muối. Trong pin điện hoá: **anode là cực âm (−)**, nơi xảy ra sự oxi hoá kim loại mạnh hơn; **cathode là cực dương (+)**, nơi xảy ra sự khử ion kim loại yếu hơn. Dòng electron chạy từ anode sang cathode qua mạch ngoài.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m5-01-1',
        label: 'Sức điện động chuẩn của pin Galvani',
        expression: 'E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = E^\\circ_{\\text{lớn}} - E^\\circ_{\\text{nhỏ}}',
        variables: [{ symbol: 'E^\\circ_{\\text{cathode}}', meaning: 'Thế điện cực chuẩn của cặp có tính oxi hoá mạnh hơn (V)' }, { symbol: 'E^\\circ_{\\text{anode}}', meaning: 'Thế điện cực chuẩn của cặp có tính khử mạnh hơn (V)' }],
        conditions: ['Điều kiện chuẩn: $25^\\circ\\text{C}$, $C = 1\\text{ M}$, $P = 1\\text{ bar}$']
      }
    ],
    keyPoints: [
      'Phản ứng tự xảy ra khi chất oxi hoá mạnh (cặp $E^\\circ$ lớn) tác dụng với chất khử mạnh (cặp $E^\\circ$ nhỏ).',
      'Không bao giờ nhân $E^\\circ$ với hệ số cân bằng.',
      'Pin nhiên liệu hydrogen–oxygen tạo điện năng liên tục, sản phẩm thân thiện môi trường là $\\text{H}_2\\text{O}$.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m5-01-a',
        title: 'Tính sức điện động chuẩn của pin Zn–Ag',
        problem: 'Cho $E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0{,}76\\text{ V}$ và $E^\\circ_{\\text{Ag}^+/\\text{Ag}} = +0{,}80\\text{ V}$. Xác định các cực và tính $E^\\circ_{\\text{pin}}$.',
        steps: ['Vì $+0{,}80 > -0{,}76$ nên cặp $\\text{Ag}^+/\\text{Ag}$ làm cathode (+), cặp $\\text{Zn}^{2+}/\\text{Zn}$ làm anode (−).', 'Áp dụng công thức: $E^\\circ_{\\text{pin}} = 0{,}80 - (-0{,}76) = 1{,}56\\text{ V}$.'],
        answer: 'Anode: Zn (−), Cathode: Ag (+), $E^\\circ_{\\text{pin}} = 1{,}56\\text{ V}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m5-01-a',
        question: 'Trong pin điện hoá Zn–Cu, quá trình xảy ra tại anode (−) là:',
        options: ['$\\text{Zn} \\to \\text{Zn}^{2+} + 2e$', '$\\text{Zn}^{2+} + 2e \\to \\text{Zn}$', '$\\text{Cu}^{2+} + 2e \\to \\text{Cu}$', '$\\text{Cu} \\to \\text{Cu}^{2+} + 2e$'],
        correctAnswer: 'A',
        explanation: 'Anode luôn xảy ra sự oxi hoá; Zn có $E^\\circ$ nhỏ hơn nên bị oxi hoá thành $\\text{Zn}^{2+}$.'
      },
      {
        id: 'cp-chem12-m5-01-b',
        question: 'Biết $E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0{,}44\\text{ V}$ và $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0{,}34\\text{ V}$. Giá trị $E^\\circ_{\\text{pin}}$ của pin Fe–Cu là:',
        options: ['$0{,}10\\text{ V}$', '$0{,}78\\text{ V}$', '$-0{,}78\\text{ V}$', '$0{,}44\\text{ V}$'],
        correctAnswer: 'B',
        explanation: '$E^\\circ_{\\text{pin}} = 0{,}34 - (-0{,}44) = 0{,}78\\text{ V}$.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-chem12-m5-02',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m5',
    lessonIds: ['chem12-kntt-l12'],
    outcomeIds: ['out-chem12-m5-02'],
    questionTypeIds: ['chem12-qt12'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Điện phân',
    objectives: ['Phân biệt cực anode (+)/cathode (−) trong điện phân và viết bán phản ứng đúng.', 'Giải thành thạo bài toán điện phân bằng công thức Faraday và bảo toàn electron.'],
    content: [
      'Điện phân là quá trình oxi hoá – khử cưỡng bức xảy ra trên bề mặt điện cực khi cho dòng điện một chiều đi qua chất điện li nóng chảy hoặc dung dịch. Luôn nhớ: tại **anode (+) xảy ra sự oxi hoá**, tại **cathode (−) xảy ra sự khử** (ngược dấu điện tích so với pin Galvani).',
      'Trong dung dịch nước với điện cực trơ: ở cathode (−), ion kim loại từ sau Al ($\\text{Zn}^{2+}, \\text{Fe}^{2+}, \\text{Cu}^{2+}, \\text{Ag}^+$...) bị khử trước $\\text{H}_2\\text{O}$; ion $\\text{K}^+, \\text{Na}^+, \\text{Ca}^{2+}, \\text{Mg}^{2+}, \\text{Al}^{3+}$ không bị khử mà nước bị khử tạo $\\text{H}_2$ và $\\text{OH}^-$. Ở anode (+), ion $\\text{Cl}^-, \\text{Br}^-, \\text{I}^-$ bị oxi hoá trước nước; ion $\\text{SO}_4^{2-}, \\text{NO}_3^-$ không bị oxi hoá mà nước bị oxi hoá tạo $\\text{O}_2$ và $\\text{H}^+$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m5-02-1',
        label: 'Định luật Faraday',
        expression: 'n_e = \\frac{I\\cdot t}{F}, \\qquad m = \\frac{A\\cdot I\\cdot t}{n\\cdot F}',
        variables: [{ symbol: 'I', meaning: 'Cường độ dòng điện (A)' }, { symbol: 't', meaning: 'Thời gian điện phân (s)' }, { symbol: 'F', meaning: 'Hằng số Faraday ($96500\\text{ C/mol}$)' }, { symbol: 'A, n', meaning: 'Khối lượng mol nguyên tử và số electron trao đổi' }],
        conditions: ['Hiệu suất dòng điện $100\\%$, phản ứng duy nhất']
      }
    ],
    keyPoints: [
      'Điện phân nóng chảy dùng để điều chế kim loại mạnh (K, Na, Ca, Mg, Al).',
      'Khi điện phân $\\text{CuSO}_4$ với anode bằng Cu (anode tan), cực Cu tan dần và bám sang cathode nên nồng độ $\\text{Cu}^{2+}$ không đổi (ứng dụng tinh luyện đồng).',
      'Ở đkc ($25^\\circ\\text{C}, 1\\text{ bar}$), $1\\text{ mol}$ khí có thể tích $24{,}79\\text{ L}$.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m5-02-a',
        title: 'Tính khối lượng Cu bám vào cathode',
        problem: 'Điện phân dung dịch $\\text{CuSO}_4$ dư với $I = 5\\text{ A}$ trong $1930\\text{ s}$. Tính khối lượng Cu thu được.',
        steps: ['Tính số mol electron: $n_e = \\frac{5\\times 1930}{96500} = 0{,}1\\text{ mol}$.', 'Tại cathode: $\\text{Cu}^{2+} + 2e \\to \\text{Cu} \\Rightarrow n_{\\text{Cu}} = 0{,}05\\text{ mol} \\Rightarrow m_{\\text{Cu}} = 0{,}05\\times 64 = 3{,}2\\text{ g}$.'],
        answer: '$3{,}2\\text{ g}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m5-02-a',
        question: 'Khi điện phân dung dịch $\\text{NaCl}$ có màng ngăn bằng điện cực trơ, khí thoát ra ở cathode (−) là:',
        options: ['$\\text{Cl}_2$', '$\\text{H}_2$', '$\\text{O}_2$', '$\\text{HCl}$'],
        correctAnswer: 'B',
        explanation: 'Ion $\\text{Na}^+$ không bị khử trong nước nên $\\text{H}_2\\text{O}$ bị khử tạo $\\text{H}_2$ và $\\text{OH}^-$ tại cathode.'
      },
      {
        id: 'cp-chem12-m5-02-b',
        question: 'Số mol electron chạy qua bình điện phân khi $I = 2\\text{ A}$, $t = 965\\text{ s}$ là:',
        options: ['$0{,}01\\text{ mol}$', '$0{,}02\\text{ mol}$', '$0{,}20\\text{ mol}$', '$0{,}50\\text{ mol}$'],
        correctAnswer: 'B',
        explanation: '$n_e = (2 \\times 965) / 96500 = 0{,}02\\text{ mol}$.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  }
];
