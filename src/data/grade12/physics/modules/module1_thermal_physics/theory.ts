import type { TheoryBlock } from '@/data/schema';

export const phy12Module1Theory: TheoryBlock[] = [
  {
    id: 'tb-phy12-m1-01',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m1',
    lessonIds: ['phy12-kntt-l1'],
    outcomeIds: ['out-phy12-m1-01'],
    questionTypeIds: ['phy12-qt01'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Cấu trúc của chất và sự chuyển thể',
    objectives: [
      'Mô tả được sự khác nhau về khoảng cách, lực tương tác và chuyển động nhiệt của phân tử ở ba thể rắn, lỏng, khí.',
      'Giải thích đúng bản chất các quá trình nóng chảy, đông đặc, bay hơi, sôi, ngưng tụ và phân biệt rắn kết tinh với vô định hình.'
    ],
    content: [
      'Theo mô hình động học phân tử, mọi vật chất đều cấu tạo từ các hạt riêng biệt (phân tử, nguyên tử) luôn chuyển động nhiệt hỗn loạn không ngừng. Nhiệt độ càng cao thì các phân tử chuyển động nhiệt càng nhanh.',
      'Ở thể rắn, các phân tử sắp xếp gần nhau, lực liên kết mạnh nên chỉ dao động quanh vị trí cân bằng cố định (hình dạng và thể tích xác định). Ở thể lỏng, lực liên kết yếu hơn nên phân tử dao động quanh vị trí cân bằng tạm thời có thể dịch chuyển (có thể tích xác định, không có hình dạng riêng). Ở thể khí, khoảng cách phân tử rất lớn so với kích thước phân tử, lực tương tác rất yếu nên khí chiếm toàn bộ thể tích bình chứa.',
      'Khi chuyển từ thể có trật tự cao sang thấp hơn (rắn $\\to$ lỏng $\\to$ khí), chất cần thu nhiệt để thắng lực liên kết giữa các phân tử; ngược lại (khí $\\to$ lỏng $\\to$ rắn) thì tỏa nhiệt. Riêng sự bay hơi xảy ra ở mọi nhiệt độ trên mặt thoáng, còn sự sôi xảy ra tại nhiệt độ sôi xác định trong toàn bộ lòng chất lỏng.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m1-01-states',
        label: 'So sánh nhanh khoảng cách phân tử',
        expression: 'r_{\\text{rắn}} < r_{\\text{lỏng}} \\ll r_{\\text{khí}}',
        variables: [
          { symbol: 'r_{\\text{rắn}}, r_{\\text{lỏng}}, r_{\\text{khí}}', meaning: 'Khoảng cách trung bình giữa các phân tử ở từng thể' }
        ],
        conditions: ['Lực tương tác phân tử giảm mạnh khi khoảng cách tăng']
      }
    ],
    keyPoints: [
      'Rắn kết tinh có nhiệt độ nóng chảy xác định; rắn vô định hình (thủy tinh, nhựa đường) mềm dần khi đun, không có nhiệt độ nóng chảy xác định.',
      'Tốc độ bay hơi tăng khi nhiệt độ tăng, diện tích mặt thoáng lớn và gió thổi mạnh.',
      'Chuyển thể thu nhiệt: nóng chảy, hóa hơi, thăng hoa. Chuyển thể tỏa nhiệt: đông đặc, ngưng tụ, ngưng kết.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m1-01-a',
        title: 'Phân biệt sự bay hơi và sự sôi',
        problem: 'Vì sao quần áo phơi trong ngày gió nhẹ ở $30^\\circ\\text{C}$ vẫn khô nhanh dù chưa tới $100^\\circ\\text{C}$?',
        steps: [
          'Quá trình làm khô quần áo là sự bay hơi (chỉ diễn ra trên mặt thoáng, xảy ra ở mọi nhiệt độ).',
          'Gió cuốn hơi nước sát bề mặt vải đi nơi khác, hạn chế hơi nước ngưng tụ trở lại nên bay hơi nhanh hơn.'
        ],
        answer: 'Do sự bay hơi xảy ra ở mọi nhiệt độ và được gió đẩy nhanh tốc độ thoát hơi trên mặt thoáng.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m1-01-a',
        question: 'Quá trình nào sau đây tỏa nhiệt lượng ra môi trường?',
        options: ['Nóng chảy băng', 'Hóa hơi nước biển', 'Ngưng tụ hơi nước trên thành cốc lạnh', 'Thăng hoa băng khô'],
        correctAnswer: 'C',
        explanation: 'Ngưng tụ là chuyển từ thể khí sang thể lỏng, lực liên kết phân tử hình thành nên hệ tỏa nhiệt ra ngoài.'
      },
      {
        id: 'cp-phy12-m1-01-b',
        question: 'Chất nào dưới đây là chất rắn vô định hình?',
        options: ['Muối ăn', 'Thủy tinh', 'Nước đá', 'Thạch anh'],
        correctAnswer: 'B',
        explanation: 'Thủy tinh không có cấu trúc mạng tinh thể tuần hoàn và không có nhiệt độ nóng chảy xác định.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m1-02',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m1',
    lessonIds: ['phy12-kntt-l2'],
    outcomeIds: ['out-phy12-m1-02'],
    questionTypeIds: ['phy12-qt02'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Nội năng và định luật I nhiệt động lực học',
    objectives: [
      'Nêu đúng khái niệm nội năng và phân biệt hai cách làm biến đổi nội năng (thực hiện công, truyền nhiệt).',
      'Áp dụng chính xác định luật I nhiệt động lực học $\\Delta U = A + Q$ kèm quy ước dấu của SGK GDPT 2018.'
    ],
    content: [
      'Nội năng $U$ của một vật là tổng động năng và thế năng tương tác của các phân tử cấu tạo nên vật. Nội năng phụ thuộc vào nhiệt độ $T$ và thể tích $V$ của vật: $U = f(T, V)$. Riêng khí lí tưởng bỏ qua tương tác phân tử nên nội năng chỉ phụ thuộc nhiệt độ.',
      'Có hai cách làm biến đổi nội năng: thực hiện công (có sự chuyển hóa từ dạng năng lượng khác sang nội năng, ví dụ cọ xát hoặc nén khí) và truyền nhiệt (truyền trực tiếp nội năng từ vật nóng sang vật lạnh mà không có sự chuyển hóa cơ năng).',
      'Định luật I của nhiệt động lực học là dạng tổng quát của định luật bảo toàn năng lượng cho các quá trình nhiệt: độ biến thiên nội năng của hệ bằng tổng công và nhiệt lượng mà hệ nhận được.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m1-02-first-law',
        label: 'Định luật I nhiệt động lực học',
        expression: '\\Delta U = A + Q',
        variables: [
          { symbol: '\\Delta U', meaning: 'Độ biến thiên nội năng của hệ ($\\text{J}$)' },
          { symbol: 'A', meaning: 'Công hệ trao đổi ($A > 0$: nhận công; $A < 0$: thực hiện công)' },
          { symbol: 'Q', meaning: 'Nhiệt lượng hệ trao đổi ($Q > 0$: nhận nhiệt; $Q < 0$: tỏa nhiệt)' }
        ],
        conditions: [
          'Đổi đồng nhất đơn vị $A, Q, \\Delta U$ về jun ($\\text{J}$)',
          'Với quá trình đẳng tích ($\\Delta V = 0$): $A = 0 \\Rightarrow \\Delta U = Q$'
        ]
      }
    ],
    keyPoints: [
      'Quy ước vàng: "Vào dương ($+$), Ra âm ($-$)" áp dụng cho cả công $A$ và nhiệt $Q$.',
      'Khí dãn nở đẩy pit-tông là khí THỰC HIỆN công $\\Rightarrow A < 0$; khí bị nén là NHẬN công $\\Rightarrow A > 0$.',
      'Công do khí thực hiện trong quá trình đẳng áp: $|A| = p|\\Delta V|$ (với $p$ tính bằng $\\text{Pa}$, $\\Delta V$ bằng $\\text{m}^3$).'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m1-02-a',
        title: 'Khí nhận nhiệt và dãn nở đẩy pit-tông',
        problem: 'Truyền cho khối khí trong xi-lanh nhiệt lượng $150\\text{ J}$. Khí nở ra thực hiện công $90\\text{ J}$ đẩy pit-tông đi lên. Tính độ biến thiên nội năng của khối khí.',
        steps: [
          'Khí nhận nhiệt nên $Q = +150\\text{ J}$.',
          'Khí thực hiện công ra ngoài nên $A = -90\\text{ J}$.',
          'Áp dụng $\\Delta U = A + Q = -90 + 150 = +60\\text{ J}$.'
        ],
        answer: 'Nội năng của khối khí tăng $60\\text{ J}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m1-02-a',
        question: 'Một khối khí bị nén nhận công $80\\text{ J}$ và tỏa ra môi trường nhiệt lượng $30\\text{ J}$. Độ biến thiên nội năng của khí là:',
        options: ['$+110\\text{ J}$', '$+50\\text{ J}$', '$-50\\text{ J}$', '$-110\\text{ J}$'],
        correctAnswer: 'B',
        explanation: 'Nhận công: $A = +80\\text{ J}$; tỏa nhiệt: $Q = -30\\text{ J}$. Suy ra $\\Delta U = 80 + (-30) = +50\\text{ J}$.'
      },
      {
        id: 'cp-phy12-m1-02-b',
        question: 'Hoạt động nào làm biến đổi nội năng chủ yếu bằng cách truyền nhiệt?',
        options: ['Đóng đinh vào gỗ làm đinh nóng lên', 'Bơm xe đạp khiến ống bơm nóng lên', 'Hơ nóng đầu thìa kim loại trên ngọn lửa', 'Xoa hai bàn tay vào nhau cho ấm'],
        correctAnswer: 'C',
        explanation: 'Hơ nóng trên ngọn lửa là quá trình truyền nhiệt trực tiếp từ ngọn lửa sang thìa.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m1-03',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m1',
    lessonIds: ['phy12-kntt-l3'],
    outcomeIds: ['out-phy12-m1-03'],
    questionTypeIds: ['phy12-qt03'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Nhiệt độ, thang nhiệt độ và nhiệt kế',
    objectives: [
      'Giải thích được chiều truyền năng lượng nhiệt và trạng thái cân bằng nhiệt.',
      'Chuyển đổi chính xác nhiệt độ và độ chênh lệch nhiệt độ giữa các thang Celsius, Kelvin và Fahrenheit.'
    ],
    content: [
      'Nhiệt độ cho biết trạng thái cân bằng nhiệt của các vật tiếp xúc nhau và quy định chiều truyền năng lượng nhiệt: nhiệt luôn tự truyền từ vật có nhiệt độ cao hơn sang vật có nhiệt độ thấp hơn cho đến khi hai vật bằng nhiệt độ nhau.',
      'Trong hệ SI, đơn vị nhiệt độ là kelvin ($\\text{K}$). Nhiệt độ $0\\text{ K}$ gọi là độ không tuyệt đối ($-273{,}15^\\circ\\text{C}$), tại đó động năng chuyển động nhiệt của phân tử bằng không và thế năng tương tác đạt cực tiểu. Mọi nhiệt kế hoạt động dựa trên một tính chất vật lí phụ thuộc đều đặn vào nhiệt độ (giãn nở chất lỏng, điện trở kim loại, bức xạ hồng ngoại...).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m1-03-kelvin',
        label: 'Liên hệ Celsius – Kelvin',
        expression: 'T\\,(\\text{K}) = t\\,(^\\circ\\text{C}) + 273',
        variables: [
          { symbol: 'T', meaning: 'Nhiệt độ tuyệt đối (kelvin, $\\text{K}$)' },
          { symbol: 't', meaning: 'Nhiệt độ Celsius ($^\\circ\\text{C}$)' }
        ],
        conditions: ['Đề yêu cầu chính xác dùng $273{,}15$', 'Độ biến thiên nhiệt độ: $\\Delta T\\,(\\text{K}) = \\Delta t\\,(^\\circ\\text{C})$']
      },
      {
        id: 'form-phy12-m1-03-fahrenheit',
        label: 'Liên hệ Celsius – Fahrenheit',
        expression: 't_F\\,(^\\circ\\text{F}) = 1{,}8\\,t\\,(^\\circ\\text{C}) + 32',
        variables: [
          { symbol: 't_F', meaning: 'Nhiệt độ Fahrenheit ($^\\circ\\text{F}$)' }
        ],
        conditions: ['Điểm đóng băng nước: $0^\\circ\\text{C} = 32^\\circ\\text{F}$; điểm sôi: $100^\\circ\\text{C} = 212^\\circ\\text{F}$']
      }
    ],
    keyPoints: [
      'Không bao giờ có nhiệt độ tuyệt đối âm ($T \\ge 0\\text{ K}$).',
      'Khi tính ĐỘ TĂNG nhiệt độ $\\Delta T$, hai thang Celsius và Kelvin cho cùng một giá trị số.',
      'Thang Fahrenheit chia khoảng $0^\\circ\\text{C} \\to 100^\\circ\\text{C}$ thành $180$ độ nên $\\Delta t_F = 1{,}8\\Delta t_C$.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m1-03-a',
        title: 'Chuyển đổi độ tăng nhiệt độ',
        problem: 'Nhiệt độ một phòng học tăng từ $20^\\circ\\text{C}$ lên $32^\\circ\\text{C}$. Độ tăng nhiệt độ này bằng bao nhiêu kelvin và bao nhiêu độ Fahrenheit?',
        steps: [
          'Độ tăng trên thang Celsius: $\\Delta t = 32 - 20 = 12^\\circ\\text{C}$.',
          'Trên thang Kelvin: $\\Delta T = \\Delta t = 12\\text{ K}$.',
          'Trên thang Fahrenheit: $\\Delta t_F = 1{,}8 \\times 12 = 21{,}6^\\circ\\text{F}$.'
        ],
        answer: '$12\\text{ K}$ và $21{,}6^\\circ\\text{F}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m1-03-a',
        question: 'Nhiệt độ cơ thể người bình thường là $37^\\circ\\text{C}$, tương ứng bao nhiêu độ Fahrenheit?',
        options: ['$68{,}6^\\circ\\text{F}$', '$98{,}6^\\circ\\text{F}$', '$100{,}4^\\circ\\text{F}$', '$310^\\circ\\text{F}$'],
        correctAnswer: 'B',
        explanation: '$t_F = 1{,}8 \\times 37 + 32 = 66{,}6 + 32 = 98{,}6^\\circ\\text{F}$.'
      },
      {
        id: 'cp-phy12-m1-03-b',
        question: 'Khi hai vật có nhiệt độ khác nhau tiếp xúc nhiệt, nhiệt năng truyền theo chiều nào?',
        options: ['Từ vật có khối lượng lớn sang nhỏ', 'Từ vật có nội năng lớn sang nhỏ', 'Từ vật có nhiệt độ cao sang thấp', 'Từ vật rắn sang vật lỏng'],
        correctAnswer: 'C',
        explanation: 'Chiều truyền nhiệt tự nhiên chỉ do chênh lệch nhiệt độ quyết định.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m1-04',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m1',
    lessonIds: ['phy12-kntt-l4'],
    outcomeIds: ['out-phy12-m1-04'],
    questionTypeIds: ['phy12-qt04'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Nhiệt dung riêng',
    objectives: [
      'Hiểu ý nghĩa vật lí của nhiệt dung riêng $c$ và đơn vị $\\text{J/(kg}\\cdot\\text{K)}$.',
      'Vận dụng công thức $Q = mc\\Delta T$, phương trình cân bằng nhiệt và xử lí bảng số liệu thí nghiệm đo $c$.'
    ],
    content: [
      'Nhiệt dung riêng $c$ của một chất là nhiệt lượng cần truyền cho $1\\text{ kg}$ chất đó để nhiệt độ tăng thêm $1\\text{ K}$ (hoặc $1^\\circ\\text{C}$). Chất có nhiệt dung riêng càng lớn (như nước, $c \\approx 4200\\text{ J/(kg}\\cdot\\text{K)}$) thì nóng lên chậm và nguội đi cũng chậm.',
      'Trong hệ cô lập chỉ trao đổi nhiệt với nhau, tổng nhiệt lượng tỏa ra bằng tổng nhiệt lượng thu vào. Khi đun bằng bếp điện có công suất $P$ và hiệu suất $H$, nhiệt lượng có ích là $Q_{\\text{ích}} = H\\cdot P\\cdot t$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m1-04-q',
        label: 'Công thức nhiệt lượng',
        expression: 'Q = mc\\Delta T',
        variables: [
          { symbol: 'm', meaning: 'Khối lượng vật ($\\text{kg}$)' },
          { symbol: 'c', meaning: 'Nhiệt dung riêng ($\\text{J/(kg}\\cdot\\text{K)}$)' },
          { symbol: '\\Delta T', meaning: 'Độ biến thiên nhiệt độ ($\\text{K}$ hoặc $^\\circ\\text{C}$)' }
        ],
        conditions: ['Không xảy ra sự chuyển thể trong khoảng nhiệt độ xét']
      },
      {
        id: 'form-phy12-m1-04-balance',
        label: 'Phương trình cân bằng nhiệt',
        expression: 'Q_{\\text{thu}} = Q_{\\text{tỏa}}',
        variables: [
          { symbol: 'Q_{\\text{thu}}', meaning: 'Tổng nhiệt lượng các vật có nhiệt độ thấp thu vào' },
          { symbol: 'Q_{\\text{tỏa}}', meaning: 'Tổng nhiệt lượng các vật có nhiệt độ cao tỏa ra' }
        ],
        conditions: ['Hệ cô lập (bỏ qua mất mát nhiệt ra môi trường)']
      }
    ],
    keyPoints: [
      'Trong thí nghiệm đo nhiệt dung riêng bằng oát kế: $c = \\frac{\\mathcal{P}\\cdot\\tau}{m\\cdot\\Delta T}$ (lấy độ dốc đồ thị $\\Delta T - \\tau$ giúp giảm sai số).',
      'Nước có $c \\approx 4180$–$4200\\text{ J/(kg}\\cdot\\text{K)}$ nên thường dùng làm chất tải nhiệt và làm mát động cơ.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m1-04-a',
        title: 'Tìm nhiệt độ cân bằng',
        problem: 'Thả miếng nhôm $0{,}5\\text{ kg}$ ($c_1 = 880\\text{ J/(kg}\\cdot\\text{K)}$) ở $100^\\circ\\text{C}$ vào $1\\text{ kg}$ nước ($c_2 = 4200\\text{ J/(kg}\\cdot\\text{K)}$) ở $20^\\circ\\text{C}$. Bỏ qua nhiệt lượng truyền ra ngoài, tính nhiệt độ cân bằng.',
        steps: [
          'Gọi nhiệt độ cân bằng là $t$ ($20 < t < 100$).',
          'Nhôm tỏa nhiệt: $0{,}5 \\cdot 880 \\cdot (100 - t) = 440(100 - t)$.',
          'Nước thu nhiệt: $1 \\cdot 4200 \\cdot (t - 20)$. Giải phương trình cân bằng: $44000 + 84000 = 4640t \\Rightarrow t \\approx 27{,}6^\\circ\\text{C}$.'
        ],
        answer: '$t \\approx 27{,}6^\\circ\\text{C}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m1-04-a',
        question: 'Nhiệt lượng cần cung cấp để đun $2\\text{ kg}$ nước ($c = 4200\\text{ J/(kg}\\cdot\\text{K)}$) tăng từ $25^\\circ\\text{C}$ lên $75^\\circ\\text{C}$ là:',
        options: ['$210\\text{ kJ}$', '$420\\text{ kJ}$', '$630\\text{ kJ}$', '$840\\text{ kJ}$'],
        correctAnswer: 'B',
        explanation: '$Q = 2 \\times 4200 \\times (75 - 25) = 420000\\text{ J} = 420\\text{ kJ}$.'
      },
      {
        id: 'cp-phy12-m1-04-b',
        question: 'Vì sao vùng ven biển có khí hậu ôn hòa hơn vùng sâu trong đất liền?',
        options: ['Nước biển phản xạ toàn bộ ánh sáng', 'Nước có nhiệt dung riêng rất lớn', 'Gió biển không mang nhiệt lượng', 'Đất có khối lượng riêng nhỏ hơn nước'],
        correctAnswer: 'B',
        explanation: 'Nhiệt dung riêng lớn giúp nước biển hấp thụ và nhả nhiệt chậm, làm biên độ nhiệt ngày – đêm nhỏ.'
      }
    ],
    orderIndex: 4,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m1-05',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m1',
    lessonIds: ['phy12-kntt-l5'],
    outcomeIds: ['out-phy12-m1-05'],
    questionTypeIds: ['phy12-qt05'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Nhiệt nóng chảy riêng',
    objectives: [
      'Phát biểu đúng định nghĩa nhiệt nóng chảy riêng $\\lambda$ và giải thích đoạn nằm ngang trên đồ thị $T(t)$.',
      'Vận dụng thành thạo $Q = \\lambda m$ cho bài toán đun đá từ nhiệt độ âm và cân bằng nhiệt có nước đá.'
    ],
    content: [
      'Nhiệt nóng chảy riêng $\\lambda$ của một chất là nhiệt lượng cần truyền cho $1\\text{ kg}$ chất rắn đó để chuyển hoàn toàn sang thể lỏng tại nhiệt độ nóng chảy (đơn vị $\\text{J/kg}$). Với nước đá, $\\lambda \\approx 3{,}34 \\times 10^5\\text{ J/kg}$.',
      'Trên đồ thị nhiệt độ – thời gian đun nóng một chất rắn kết tinh với công suất ổn định, giai đoạn nhiệt độ giữ nguyên (đoạn nằm ngang) ứng với quá trình nóng chảy: nhiệt lượng cung cấp dùng để phá vỡ liên kết tinh thể nên thế năng phân tử và nội năng vẫn tăng.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m1-05-lambda',
        label: 'Nhiệt lượng nóng chảy / đông đặc',
        expression: 'Q = \\lambda m',
        variables: [
          { symbol: '\\lambda', meaning: 'Nhiệt nóng chảy riêng ($\\text{J/kg}$)' },
          { symbol: 'm', meaning: 'Khối lượng chất đã chuyển thể ($\\text{kg}$)' }
        ],
        conditions: ['Chỉ áp dụng khi chất đã đạt đúng nhiệt độ nóng chảy (ví dụ đá ở $0^\\circ\\text{C}$)']
      }
    ],
    keyPoints: [
      'Khi đá chưa đạt $0^\\circ\\text{C}$ phải cộng thêm nhiệt lượng làm nóng đá: $Q_1 = m c_{\\text{đá}}(0 - t_0)$.',
      'Khi thả đá vào nước nóng, luôn so sánh $Q_{\\text{nước tỏa tối đa xuống } 0^\\circ\\text{C}}$ với $Q_{\\text{tan hết đá}}$ để biết đá tan hết hay còn dư.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m1-05-a',
        title: 'Nấu chảy hoàn toàn nước đá $0^\\circ\\text{C}$',
        problem: 'Cần cung cấp nhiệt lượng bao nhiêu để làm tan chảy hoàn toàn $0{,}4\\text{ kg}$ nước đá ở $0^\\circ\\text{C}$ thành nước ở $0^\\circ\\text{C}$? Lấy $\\lambda = 3{,}34 \\times 10^5\\text{ J/kg}$.',
        steps: [
          'Nước đá đã ở đúng $0^\\circ\\text{C}$ nên chỉ cần tính nhiệt nóng chảy.',
          '$Q = \\lambda m = 3{,}34 \\times 10^5 \\times 0{,}4 = 133600\\text{ J} = 133{,}6\\text{ kJ}$.'
        ],
        answer: '$133{,}6\\text{ kJ}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m1-05-a',
        question: 'Trong suốt thời gian cục nước đá $0^\\circ\\text{C}$ đang tan chảy trong cốc nước, phát biểu nào đúng?',
        options: ['Nhiệt độ tăng đều đến $10^\\circ\\text{C}$', 'Nội năng cục đá không đổi', 'Nhiệt độ giữ ở $0^\\circ\\text{C}$ và nội năng tăng', 'Đá tỏa nhiệt lượng ra nước'],
        correctAnswer: 'C',
        explanation: 'Nhiệt độ không đổi trong quá trình chuyển pha nhưng hệ vẫn nhận nhiệt nên nội năng tăng.'
      },
      {
        id: 'cp-phy12-m1-05-b',
        question: 'Đơn vị của nhiệt nóng chảy riêng trong hệ SI là:',
        options: ['$\\text{J/(kg}\\cdot\\text{K)}$', '$\\text{J/kg}$', '$\\text{W/kg}$', '$\\text{J}\\cdot\\text{kg}$'],
        correctAnswer: 'B',
        explanation: 'Từ $\\lambda = Q/m$, đơn vị là $\\text{J/kg}$.'
      }
    ],
    orderIndex: 5,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-phy12-m1-06',
    courseId: 'grade12:physics',
    moduleId: 'phy12-m1',
    lessonIds: ['phy12-kntt-l6'],
    outcomeIds: ['out-phy12-m1-06'],
    questionTypeIds: ['phy12-qt06'],
    sourceIds: ['phy12-source-official-program', 'phy12-source-kntt-textbook'],
    title: 'Nhiệt hóa hơi riêng',
    objectives: [
      'Hiểu định nghĩa nhiệt hóa hơi riêng $L$ và lí do hơi nước gây bỏng nặng hơn nước sôi cùng nhiệt độ.',
      'Vận dụng $Q = Lm$ cho quá trình sôi, hóa hơi, ngưng tụ và bài toán đo $L$ bằng ấm đun trên cân điện tử.'
    ],
    content: [
      'Nhiệt hóa hơi riêng $L$ của một chất lỏng là nhiệt lượng cần truyền để $1\\text{ kg}$ chất lỏng đó chuyển hoàn toàn thành hơi tại nhiệt độ sôi xác định (đơn vị $\\text{J/kg}$). Với nước ở $100^\\circ\\text{C}$ và áp suất khí quyển tiêu chuẩn, $L \\approx 2{,}26 \\times 10^6\\text{ J/kg}$ — lớn gấp gần $7$ lần nhiệt nóng chảy riêng của nước đá!',
      'Trong thí nghiệm đo nhiệt hóa hơi riêng của nước bằng cân điện tử và oát kế, chỉ ghi nhận thời gian $\\Delta t$ và khối lượng nước bay hơi $\\Delta m$ kể từ khi nước đã sôi ổn định ở $100^\\circ\\text{C}$: khi đó $L = \\frac{\\mathcal{P}\\cdot\\Delta t}{\\Delta m}$ (nếu bỏ qua hao phí nhiệt).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-phy12-m1-06-l',
        label: 'Nhiệt lượng hóa hơi / ngưng tụ',
        expression: 'Q = L m',
        variables: [
          { symbol: 'L', meaning: 'Nhiệt hóa hơi riêng ($\\text{J/kg}$)' },
          { symbol: 'm', meaning: 'Khối lượng chất lỏng hóa hơi hoặc hơi ngưng tụ ($\\text{kg}$)' }
        ],
        conditions: ['Áp dụng ở đúng nhiệt độ sôi (ví dụ $100^\\circ\\text{C}$ ở $1\\text{ atm}$)']
      }
    ],
    keyPoints: [
      'Hơi nước $100^\\circ\\text{C}$ khi chạm vào da sẽ ngưng tụ thành nước $100^\\circ\\text{C}$ và tỏa thêm nhiệt lượng rất lớn $Lm$ nên gây bỏng nặng hơn nước sôi.',
      'Khi dùng ấm công suất $P$ đun nước từ $t_0$ đến khi bay hơi hết $m$, phải tách: $Q = mc(100 - t_0) + Lm$.'
    ],
    workedExamples: [
      {
        id: 'ex-phy12-m1-06-a',
        title: 'Đo nhiệt hóa hơi riêng bằng cân điện tử',
        problem: 'Đun nước đang sôi ổn định bằng bếp điện $1000\\text{ W}$ (hiệu suất $90\\%$). Sau $200\\text{ s}$, số chỉ cân điện tử giảm $80\\text{ g}$. Tính nhiệt hóa hơi riêng của nước.',
        steps: [
          'Nhiệt lượng có ích: $Q = H \\cdot P \\cdot t = 0{,}9 \\times 1000 \\times 200 = 180000\\text{ J}$.',
          'Khối lượng nước bay hơi: $\\Delta m = 0{,}08\\text{ kg}$.',
          '$L = \\frac{Q}{\\Delta m} = \\frac{180000}{0{,}08} = 2{,}25 \\times 10^6\\text{ J/kg}$.'
        ],
        answer: '$L = 2{,}25 \\times 10^6\\text{ J/kg}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-phy12-m1-06-a',
        question: 'Tại sao bỏng hơi nước ở $100^\\circ\\text{C}$ nguy hiểm hơn bỏng nước sôi ở $100^\\circ\\text{C}$?',
        options: ['Hơi nước có nhiệt độ lớn hơn $100^\\circ\\text{C}$', 'Hơi nước tỏa thêm nhiệt lượng ngưng tụ rất lớn $Lm$', 'Hơi nước có khối lượng riêng lớn hơn', 'Nước sôi không truyền nhiệt cho da'],
        correctAnswer: 'B',
        explanation: 'Ngoài nhiệt lượng nguội đi giống nước sôi, hơi nước còn giải phóng nhiệt hóa hơi $L \\approx 2{,}26\\times 10^6\\text{ J/kg}$ khi ngưng tụ.'
      },
      {
        id: 'cp-phy12-m1-06-b',
        question: 'Nhiệt lượng cần làm hóa hơi hoàn toàn $0{,}2\\text{ kg}$ nước đang sôi ở $100^\\circ\\text{C}$ ($L = 2{,}26 \\times 10^6\\text{ J/kg}$) là:',
        options: ['$226\\text{ kJ}$', '$452\\text{ kJ}$', '$113\\text{ kJ}$', '$904\\text{ kJ}$'],
        correctAnswer: 'B',
        explanation: '$Q = 2{,}26 \\times 10^6 \\times 0{,}2 = 452000\\text{ J} = 452\\text{ kJ}$.'
      }
    ],
    orderIndex: 6,
    reviewStatus: 'source_checked'
  }
];
