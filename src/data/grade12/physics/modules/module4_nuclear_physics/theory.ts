import type { TheoryBlock } from '@/data/schema';

export const phy12Module4Theory: TheoryBlock[] = [
  {
    id: 'tb-phy12-m4-01',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m4',
    lessonIds: ['phy12-kntt-l18'],
    outcomeIds: ['out-phy12-m4-01'],
    questionTypeIds: ['phy12-qt18'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Cấu trúc hạt nhân',
    objectives: [
      'Xác định đúng số proton, neutron, nucleon và nhận biết đồng vị từ kí hiệu ${}_Z^A X$.',
      'Sử dụng đơn vị khối lượng nguyên tử amu và công thức bán kính hạt nhân $R \\approx 1{,}2 \\times 10^{-15}A^{1/3}\\text{ m}$.'
    ],
    content: [
      'Hạt nhân nguyên tử được cấu tạo từ hai loại hạt nucleon: proton (mang điện tích $+e$) và neutron (không mang điện). Hạt nhân kí hiệu ${}_Z^A X$ có $Z$ proton, tổng số nucleon $A$ (số khối) và số neutron $N = A - Z$. Các hạt nhân có cùng số proton $Z$ nhưng khác số neutron $N$ gọi là các đồng vị.',
      'Vì kích thước hạt nhân rất nhỏ (cỡ $10^{-15}\\text{ m}$), người ta dùng đơn vị khối lượng nguyên tử $1\\text{ amu} \\approx 1{,}66055 \\times 10^{-27}\\text{ kg} \\approx 931{,}5\\text{ MeV}/c^2$ và công thức gần đúng bán kính hạt nhân $R \\approx 1{,}2 \\times 10^{-15} A^{1/3}\\text{ m}$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m4-01-comp',
        label: 'Thành phần & bán kính hạt nhân',
        expression: 'N = A - Z;\\quad R \\approx 1{,}2 \\times 10^{-15} A^{1/3}\\text{ (m)}',
        variables: [
          { symbol: 'Z', meaning: 'Số hiệu nguyên tử (số proton)' },
          { symbol: 'A', meaning: 'Số khối (tổng số nucleon)' }
        ],
        conditions: ['$1\\text{ fm} = 10^{-15}\\text{ m}$; thể tích hạt nhân tỉ lệ thuận với số khối $A$']
      }
    ],
    keyPoints: [
      'Hai hạt nhân đồng vị có cùng tính chất hóa học (cùng $Z$) nhưng khác khối lượng ($A$).',
      'Tỉ số bán kính: $R_1 / R_2 = (A_1 / A_2)^{1/3}$, nên khối lượng riêng mọi hạt nhân gần như bằng nhau.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m4-01-a',
        title: 'Đọc số hạt của uranium-235',
        problem: 'Xác định số proton, neutron và nucleon trong hạt nhân ${}_{92}^{235}\\text{U}$.',
        steps: [
          'Proton: $Z = 92$; Nucleon: $A = 235$.',
          'Neutron: $N = A - Z = 235 - 92 = 143$.'
        ],
        answer: '$92$ proton, $143$ neutron và $235$ nucleon.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m4-01-a',
        question: 'Hạt nhân ${}_6^{14}\\text{C}$ có bao nhiêu neutron?',
        options: ['$6$', '$8$', '$14$', '$20$'],
        correctAnswer: 'B',
        explanation: '$N = A - Z = 14 - 6 = 8$ neutron.'
      },
      {
        id: 'cp-phy12-m4-01-b',
        question: 'Các hạt nhân đồng vị là những hạt nhân có:',
        options: ['Cùng số neutron, khác proton', 'Cùng số khối $A$, khác $Z$', 'Cùng số proton $Z$, khác số neutron $N$', 'Cùng khối lượng nghỉ'],
        correctAnswer: 'C',
        explanation: 'Đồng vị = cùng vị trí trong bảng tuần hoàn (cùng $Z$), khác $N$ (và $A$).'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m4-02',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m4',
    lessonIds: ['phy12-kntt-l19'],
    outcomeIds: ['out-phy12-m4-02'],
    questionTypeIds: ['phy12-qt19'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Phản ứng hạt nhân và năng lượng liên kết',
    objectives: [
      'Tính chính xác độ hụt khối, năng lượng liên kết và năng lượng liên kết riêng.',
      'Cân bằng phản ứng hạt nhân và xác định năng lượng tỏa/thu qua độ chênh khối lượng.'
    ],
    content: [
      'Khối lượng của một hạt nhân luôn nhỏ hơn tổng khối lượng các nucleon riêng rẽ tạo nên nó. Độ chênh lệch đó gọi là độ hụt khối $\\Delta m$, chuyển hóa thành năng lượng liên kết $E_{\\text{lk}} = \\Delta m c^2$. Đặc trưng đúng cho độ bền vững của hạt nhân là năng lượng liên kết riêng $\\varepsilon = E_{\\text{lk}} / A$ (đạt cực đại ở nhóm sắt – niken, $A \\approx 56$).',
      'Mọi phản ứng hạt nhân tuân theo $4$ định luật bảo toàn: điện tích ($Z$), số nucleon ($A$), động lượng và năng lượng toàn phần. Khi tổng khối lượng trước lớn hơn sau ($m_{\\text{tr}} > m_{\\text{s}}$), phản ứng tỏa năng lượng $\\Delta E = (m_{\\text{tr}} - m_{\\text{s}})c^2 > 0$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m4-02-binding',
        label: 'Độ hụt khối, liên kết riêng & năng lượng phản ứng',
        expression: '\\Delta m = [Zm_p + (A-Z)m_n] - m_X;\\quad \\Delta E = (m_{\\text{tr}} - m_{\\text{s}})c^2',
        variables: [
          { symbol: 'm_p, m_n, m_X', meaning: 'Khối lượng proton, neutron và hạt nhân $X$ ($\\text{amu}$)' },
          { symbol: '\\varepsilon', meaning: 'Năng lượng liên kết riêng $E_{\\text{lk}}/A$ ($\\text{MeV/nucleon}$)' }
        ],
        conditions: ['Quy đổi chuẩn: $1\\text{ amu}\\cdot c^2 = 931{,}5\\text{ MeV}$']
      }
    ],
    keyPoints: [
      'Hạt nhân có $E_{\\text{lk}}/A$ càng lớn càng bền vững (sắt $^{56}\\text{Fe}$ bền hơn uranium $^{235}\\text{U}$ dù $E_{\\text{lk}}$ tổng nhỏ hơn).',
      'Cũng có thể tính năng lượng tỏa: $\\Delta E = \\sum E_{\\text{lk sau}} - \\sum E_{\\text{lk trước}}$.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m4-02-a',
        title: 'Tính năng lượng liên kết riêng của Heli-4',
        problem: 'Hạt nhân ${}_2^4\\text{He}$ có độ hụt khối $\\Delta m = 0{,}0304\\text{ amu}$. Tính $E_{\\text{lk}}$ và $\\varepsilon$.',
        steps: [
          '$E_{\\text{lk}} = 0{,}0304 \\times 931{,}5 \\approx 28{,}3\\text{ MeV}$.',
          '$\\varepsilon = \\frac{E_{\\text{lk}}}{4} \\approx 7{,}08\\text{ MeV/nucleon}$.'
        ],
        answer: '$E_{\\text{lk}} \\approx 28{,}3\\text{ MeV}$ và $\\varepsilon \\approx 7{,}08\\text{ MeV/nucleon}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m4-02-a',
        question: 'Đại lượng nào đặc trưng đúng nhất cho độ bền vững của hạt nhân?',
        options: ['Số khối $A$', 'Độ hụt khối $\\Delta m$', 'Năng lượng liên kết $E_{\\text{lk}}$', 'Năng lượng liên kết riêng $E_{\\text{lk}}/A$'],
        correctAnswer: 'D',
        explanation: 'Hạt nhân có năng lượng liên kết trung bình trên mỗi nucleon càng lớn thì càng khó bị phá vỡ.'
      },
      {
        id: 'cp-phy12-m4-02-b',
        question: 'Phản ứng hạt nhân tỏa năng lượng khi:',
        options: ['$m_{\\text{trước}} > m_{\\text{sau}}$', '$m_{\\text{trước}} < m_{\\text{sau}}$', '$m_{\\text{trước}} = m_{\\text{sau}}$', 'Không cần so sánh khối lượng'],
        correctAnswer: 'A',
        explanation: 'Phần khối lượng bị hụt đi ($m_{\\text{tr}} - m_{\\text{s}} > 0$) chuyển thành động năng các hạt và bức xạ.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m4-03',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m4',
    lessonIds: ['phy12-kntt-l20'],
    outcomeIds: ['out-phy12-m4-03'],
    questionTypeIds: ['phy12-qt20'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Hiện tượng phóng xạ',
    objectives: [
      'Phân biệt bản chất, điện tích và khả năng đâm xuyên của các tia $\\alpha, \\beta^-, \\beta^+, \\gamma$.',
      'Vận dụng định luật phóng xạ $N(t) = N_0 2^{-t/T}$, độ phóng xạ $H = \\lambda N$ và định tuổi cổ vật.'
    ],
    content: [
      'Phóng xạ là quá trình tự phát và ngẫu nhiên của hạt nhân không bền vững, phát ra các tia: $\\alpha$ (hạt nhân ${}_2^4\\text{He}$, đâm xuyên yếu), $\\beta^-$ (electron ${}_{-1}^0 e$), $\\beta^+$ (positron ${}_{+1}^0 e$) và tia $\\gamma$ (sóng điện từ năng lượng cao, không lệch trong điện/từ trường, đâm xuyên mạnh nhất).',
      'Số hạt nhân mẹ còn lại giảm theo quy luật hàm mũ theo chu kì bán rã $T$ (không phụ thuộc nhiệt độ hay áp suất ngoài). Độ phóng xạ $H(t) = \\lambda N(t) = H_0 2^{-t/T}$ đo số phân rã trong $1$ giây (đơn vị becquerel, $\\text{Bq}$).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m4-03-decay',
        label: 'Định luật phóng xạ & độ phóng xạ',
        expression: 'N(t) = N_0 2^{-t/T};\\quad H(t) = \\lambda N(t);\\quad \\lambda = \\frac{\\ln 2}{T}',
        variables: [
          { symbol: 'T', meaning: 'Chu kì bán rã ($\\text{s}$ khi tính $H$ theo Bq)' },
          { symbol: '\\lambda', meaning: 'Hằng số phóng xạ ($\\text{s}^{-1}$)' }
        ],
        conditions: ['Số hạt đã phân rã: $\\Delta N = N_0(1 - 2^{-t/T})$', 'Khối lượng còn lại cũng tuân theo $m(t) = m_0 2^{-t/T}$']
      }
    ],
    keyPoints: [
      'Tia $\\gamma$ không mang điện nên đi thẳng qua điện trường và từ trường.',
      'Phóng xạ không phụ thuộc vào phản ứng hóa học, áp suất hay nhiệt độ môi trường.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m4-03-a',
        title: 'Tìm phần trăm chất phóng xạ đã phân rã',
        problem: 'Một đồng vị có chu kì bán rã $T = 8$ ngày. Sau $24$ ngày, còn lại bao nhiêu phần trăm khối lượng ban đầu và đã phân rã bao nhiêu phần trăm?',
        steps: [
          'Tỉ số $t/T = 24/8 = 3$.',
          'Phần còn lại: $2^{-3} = \\frac{1}{8} = 12{,}5\\%$. Phần đã phân rã: $100\\% - 12{,}5\\% = 87{,}5\\%$.'
        ],
        answer: 'Còn lại $12{,}5\\%$, đã phân rã $87{,}5\\%$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m4-03-a',
        question: 'Tia phóng xạ nào KHÔNG bị lệch khi đi qua điện trường đều?',
        options: ['Tia $\\alpha$', 'Tia $\\beta^-$', 'Tia $\\beta^+$', 'Tia $\\gamma$'],
        correctAnswer: 'D',
        explanation: 'Tia $\\gamma$ là bức xạ điện từ không mang điện tích.'
      },
      {
        id: 'cp-phy12-m4-03-b',
        question: 'Sau khoảng thời gian $t = 2T$, tỉ số hạt nhân phóng xạ CÒN LẠI so với ban đầu là:',
        options: ['$50\\%$', '$25\\%$', '$75\\%$', '$0\\%$'],
        correctAnswer: 'B',
        explanation: '$N/N_0 = 2^{-2} = 1/4 = 25\\%$.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m4-04',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m4',
    lessonIds: ['phy12-kntt-l21'],
    outcomeIds: ['out-phy12-m4-04'],
    questionTypeIds: ['phy12-qt21'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Công nghiệp hạt nhân',
    objectives: [
      'Phân biệt phản ứng phân hạch (lò phản ứng hạt nhân) với phản ứng nhiệt hạch (năng lượng Mặt Trời).',
      'Nêu các ứng dụng thiết thực trong y học, nông nghiệp, khảo cổ và $3$ nguyên tắc an toàn bức xạ.'
    ],
    content: [
      'Phân hạch là quá trình một hạt nhân nặng (như ${}^{235}\\text{U}$) hấp thụ neutron chậm rồi vỡ thành hai hạt nhân trung bình kèm $2$–$3$ neutron mới và tỏa năng lượng lớn (~$200\\text{ MeV}$/phân hạch). Trong nhà máy điện hạt nhân, thanh điều khiển (Bo, Cadmi) hấp thụ bớt neutron để duy trì hệ số nhân neutron $k = 1$ ổn định.',
      'Nhiệt hạch là phản ứng tổng hợp hai hạt nhân rất nhẹ (như đơteri ${}_1^2\\text{H}$ và triti ${}_1^3\\text{H}$) tạo thành hạt nhân nặng hơn ở nhiệt độ rất cao (nguồn năng lượng của Mặt Trời và các ngôi sao). Bên cạnh phát điện, đồng vị phóng xạ giúp xạ trị ung thư, chụp cắt lớp PET, tiệt trùng thực phẩm và dò khuyết tật kim loại.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m4-04-power',
        label: 'Công suất lò phản ứng hạt nhân',
        expression: 'P = \\eta\\,\\frac{N_{\\text{phân hạch}}\\cdot\\Delta E}{t}',
        variables: [
          { symbol: '\\eta', meaning: 'Hiệu suất chuyển hóa nhiệt năng thành điện năng' },
          { symbol: '\\Delta E', meaning: 'Năng lượng tỏa ra của $1$ phân hạch ($1\\text{ MeV} = 1{,}6\\times 10^{-13}\\text{ J}$)' }
        ],
        conditions: ['Đổi đồng nhất năng lượng về jun ($\\text{J}$) và thời gian về giây ($\\text{s}$)']
      }
    ],
    keyPoints: [
      'Ba nguyên tắc an toàn bức xạ: giảm thời gian tiếp xúc, tăng khoảng cách tới nguồn, sử dụng vật che chắn phù hợp (chì, bê tông dày).',
      'Phản ứng nhiệt hạch giải phóng năng lượng trên một đơn vị khối lượng nhiên liệu cao hơn nhiều so với phân hạch và ít chất thải phóng xạ dài hạn hơn.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m4-04-a',
        title: 'Năng lượng của $1$ phân hạch uranium ra jun',
        problem: 'Mỗi phân hạch ${}^{235}\\text{U}$ tỏa khoảng $200\\text{ MeV}$. Quy đổi ra đơn vị jun ($\\text{J}$).',
        steps: [
          'Sử dụng hệ số quy đổi $1\\text{ MeV} = 1{,}6 \\times 10^{-13}\\text{ J}$.',
          'Tính $\\Delta E = 200 \\times 1{,}6 \\times 10^{-13} = 3{,}2 \\times 10^{-11}\\text{ J}$.'
        ],
        answer: '$3{,}2 \\times 10^{-11}\\text{ J}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m4-04-a',
        question: 'Trong lò phản ứng hạt nhân, bộ phận dùng để hấp thụ bớt neutron nhằm giữ hệ số nhân $k = 1$ ổn định là:',
        options: ['Tuabin hơi nước', 'Thanh điều khiển chứa Bo hoặc Cadmi', 'Máy phát điện', 'Bình ngưng tụ'],
        correctAnswer: 'B',
        explanation: 'Thanh điều khiển nâng/hạ để điều tiết số neutron tự do duy trì phản ứng dây chuyền an toàn.'
      },
      {
        id: 'cp-phy12-m4-04-b',
        question: 'Nguồn năng lượng khổng lồ duy trì sự chiếu sáng của Mặt Trời bắt nguồn chủ yếu từ:',
        options: ['Phản ứng cháy hóa học', 'Phản ứng phân hạch uranium', 'Phản ứng nhiệt hạch tổng hợp hạt nhân nhẹ', 'Sự ma sát khí quyển'],
        correctAnswer: 'C',
        explanation: 'Trong lõi Mặt Trời xảy ra phản ứng nhiệt hạch tổng hợp hạt nhân hiđrô thành heli.'
      }
    ],
    orderIndex: 4,
    reviewStatus: 'source_checked'
  }
];
