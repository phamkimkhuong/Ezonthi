import type { TheoryBlock } from '@/data/schema';

export const chem12Module3Theory: TheoryBlock[] = [
  {
    id: 'tb-chem12-m3-01',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m3',
    lessonIds: ['chem12-kntt-l6'],
    outcomeIds: ['out-chem12-m3-01'],
    questionTypeIds: ['chem12-qt06'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Amine',
    objectives: ['Xác định đúng bậc, tên gọi và giải thích xu hướng lực base của amine.', 'Vận dụng phản ứng của amine với HCl, $\\text{HNO}_2$ và nước bromine.'],
    content: [
      'Amine là dẫn xuất của ammonia khi thay thế 1, 2 hoặc 3 nguyên tử H bằng gốc hydrocarbon, tương ứng là amine bậc một ($\\text{RNH}_2$), bậc hai ($\\text{R}_1\\text{NHR}_2$) và bậc ba ($\\text{R}_1\\text{R}_2\\text{R}_3\\text{N}$).',
      'Nhờ cặp electron tự do trên N, amine có tính base yếu. Nhóm alkyl đẩy electron làm tăng lực base so với $\\text{NH}_3$ (methylamine, ethylamine làm quỳ ẩm hóa xanh). Ngược lại, vòng benzene trong aniline hút cặp electron vào hệ $\\pi$ nên aniline có lực base rất yếu, **không** đổi màu quỳ tím, nhưng làm hoạt hóa vòng benzene nên tạo kết tủa trắng 2,4,6-tribromoaniline với nước $\\text{Br}_2$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m3-01-1',
        label: 'Bảo toàn khối lượng amine đơn chức + HCl',
        expression: 'm_{\\text{muối}} = m_{\\text{amine}} + 36{,}5\\cdot n_{\\text{HCl}}',
        variables: [{ symbol: 'n_{\\text{HCl}}', meaning: 'Bằng $n_{\\text{amine}}$ nếu amine đơn chức' }],
        conditions: ['Phản ứng hoàn toàn, cô cạn không phân hủy']
      }
    ],
    keyPoints: [
      'Methylamine, dimethylamine, trimethylamine, ethylamine là chất khí mùi khai khó chịu ở điều kiện thường.',
      'Aniline ít tan trong nước, dễ tan trong dung dịch $\\text{HCl}$ tạo muối phenylammonium chloride.',
      'Amine bậc một mạch hở tác dụng $\\text{HNO}_2$ ở nhiệt độ thường giải phóng khí $\\text{N}_2$.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m3-01-a',
        title: 'Tìm công thức amine đơn chức từ phản ứng HCl',
        problem: 'Cho $4{,}5\\text{ g}$ amine no, đơn chức tác dụng vừa đủ $0{,}1\\text{ mol}$ $\\text{HCl}$. Tìm amine.',
        steps: ['$n_{\\text{amine}} = 0{,}1\\text{ mol} \\Rightarrow M = 4{,}5/0{,}1 = 45\\text{ g/mol}$.', 'Suy ra công thức $\\text{C}_2\\text{H}_7\\text{N}$ (ethylamine hoặc dimethylamine).'],
        answer: '$\\text{C}_2\\text{H}_7\\text{N}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m3-01-a',
        question: 'Amine nào sau đây là amine bậc hai?',
        options: ['$\\text{CH}_3\\text{NH}_2$', '$\\text{CH}_3\\text{NHC}_2\\text{H}_5$', '$(\\text{CH}_3)_3\\text{N}$', '$\\text{C}_6\\text{H}_5\\text{NH}_2$'],
        correctAnswer: 'B',
        explanation: 'Nguyên tử N liên kết trực tiếp với 2 gốc hydrocarbon.'
      },
      {
        id: 'cp-chem12-m3-01-b',
        question: 'Dung dịch aniline trong nước làm quỳ tím:',
        options: ['Chuyển xanh', 'Chuyển đỏ', 'Không đổi màu', 'Mất màu'],
        correctAnswer: 'C',
        explanation: 'Lực base của aniline rất yếu nên không đổi màu quỳ tím.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-chem12-m3-02',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m3',
    lessonIds: ['chem12-kntt-l7'],
    outcomeIds: ['out-chem12-m3-02'],
    questionTypeIds: ['chem12-qt07'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Amino acid và peptide',
    objectives: ['Nắm chắc công thức và tính chất của Gly, Ala, Val, Glu, Lys.', 'Giải thích được hiện tượng điện di và điều kiện phản ứng màu biuret.'],
    content: [
      'Amino acid là hợp chất hữu cơ tạp chức chứa đồng thời nhóm amino ($-\\text{NH}_2$) và nhóm carboxyl ($-\\text{COOH}$). Trong nước, amino acid tồn tại chủ yếu ở dạng ion lưỡng cực ($\\text{H}_3\\text{N}^+-\\text{R}-\\text{COO}^-$) nên có tính lưỡng tính, nhiệt độ nóng chảy cao và dễ tan trong nước.',
      'Khi đặt trong điện trường ở pH khác nhau (điện di): môi trường acid mạnh (pH thấp) tạo cation di chuyển về cực âm (cathode); môi trường kiềm mạnh (pH cao) tạo anion di chuyển về cực dương (anode). Liên kết peptide ($-\\text{CO}-\\text{NH}-$) giữa các đơn vị $\\alpha$-amino acid tạo dipeptide (1 lk), tripeptide (2 lk), polypeptide...'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m3-02-1',
        label: 'Thủy phân peptide gồm $k$ gốc $\\alpha$-amino acid',
        expression: '\\text{Peptide} + (k-1)\\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} k\\text{ amino acid}',
        variables: [{ symbol: 'k - 1', meaning: 'Số liên kết peptide bị cắt' }],
        conditions: ['Chỉ từ tripeptide ($k \\ge 3$) mới cho phản ứng màu biuret (tím)']
      }
    ],
    keyPoints: [
      'Gly ($M=75$), Ala ($M=89$): không đổi màu quỳ. Glu ($M=147$, 2 $-\\text{COOH}$): quỳ hóa đỏ. Lys ($M=146$, 2 $-\\text{NH}_2$): quỳ hóa xanh.',
      'Mỗi $\\alpha$-amino acid phản ứng vừa đủ với acid ($\\text{HCl}$) theo số nhóm $-\\text{NH}_2$ và với base ($\\text{NaOH}$) theo số nhóm $-\\text{COOH}$.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m3-02-a',
        title: 'Tính khối lượng muối khi Ala phản ứng NaOH',
        problem: 'Cho $8{,}9\\text{ g}$ alanine tác dụng hết với $\\text{NaOH}$ dư. Tính khối lượng muối.',
        steps: ['$n_{\\text{Ala}} = 8{,}9/89 = 0{,}1\\text{ mol}$.', '$M_{\\text{muối Na}} = 89 + 22 = 111 \\Rightarrow m = 0{,}1\\times 111 = 11{,}1\\text{ g}$.'],
        answer: '$11{,}1\\text{ g}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m3-02-a',
        question: 'Dung dịch chất nào làm quỳ tím chuyển sang màu xanh?',
        options: ['Glycine', 'Alanine', 'Glutamic acid', 'Lysine'],
        correctAnswer: 'D',
        explanation: 'Lysine có 2 nhóm $-\\text{NH}_2$ và 1 nhóm $-\\text{COOH}$.'
      },
      {
        id: 'cp-chem12-m3-02-b',
        question: 'Số liên kết peptide trong phân tử tripeptide Gly-Ala-Val là:',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correctAnswer: 'B',
        explanation: 'Tripeptide gồm 3 gốc nối bằng $3 - 1 = 2$ liên kết peptide.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-chem12-m3-03',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m3',
    lessonIds: ['chem12-kntt-l8'],
    outcomeIds: ['out-chem12-m3-03'],
    questionTypeIds: ['chem12-qt08'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Protein và enzyme',
    objectives: ['Giải thích các hiện tượng đông tụ protein trong đời sống và thí nghiệm.', 'Trình bày đặc điểm xúc tác sinh học và tính đặc hiệu của enzyme.'],
    content: [
      'Protein là hợp chất cao phân tử cấu tạo từ một hoặc nhiều chuỗi polypeptide (gồm hàng chục đến hàng nghìn gốc $\\alpha$-amino acid). Protein hình sợi (tóc, móng, tơ tằm) không tan trong nước; protein hình cầu (albumin lòng trắng trứng, hemoglobin) tan trong nước tạo dung dịch keo.',
      'Protein bị **đông tụ** khi đun nóng hoặc cho thêm acid, base, muối kim loại nặng; bị **thủy phân** hoàn toàn tạo hỗn hợp $\\alpha$-amino acid. Ngoài phản ứng màu biuret (màu tím), protein có gốc thơm còn tạo chất rắn màu vàng với $\\text{HNO}_3$ đặc.',
      'Enzyme chủ yếu là protein đóng vai trò xúc tác sinh học: tăng tốc độ phản ứng rất mạnh ở nhiệt độ/pH êm dịu (cơ thể người ~37°C) và có **tính đặc hiệu cao** (mỗi enzyme thường chỉ xúc tác cho một loại phản ứng nhất định).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m3-03-1',
        label: 'Thủy phân protein',
        expression: '\\text{Protein} + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+,\\,\\text{OH}^-\\text{ hoặc enzyme}} \\alpha\\text{-amino acid}',
        variables: [{ symbol: '\\text{Enzyme}', meaning: 'Chất xúc tác sinh học đặc hiệu' }],
        conditions: ['Thủy phân hoàn toàn']
      }
    ],
    keyPoints: [
      'Nấu riêu cua, làm đậu phụ, luộc trứng đều dựa trên sự đông tụ protein.',
      'Biuret: tím; $\\text{HNO}_3$ đặc: vàng.',
      'Nhiệt độ quá cao hoặc pH quá khắc nghiệt làm biến tính enzyme.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m3-03-a',
        title: 'Giải thích khi nhỏ chanh vào sữa nóng',
        problem: 'Vì sao vắt chanh vào cốc sữa đậu nành nóng lại thấy kết tủa mảng trắng?',
        steps: ['Chanh cung cấp môi trường acid ($\\text{H}^+$) làm thay đổi điện tích trên bề mặt phân tử protein.', 'Các phân tử protein kết dính lại gây hiện tượng đông tụ protein.'],
        answer: 'Hiện tượng đông tụ protein bởi acid.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m3-03-a',
        question: 'Nhỏ dung dịch $\\text{HNO}_3$ đặc vào lòng trắng trứng thấy xuất hiện màu:',
        options: ['Xanh lam', 'Đỏ gạch', 'Vàng', 'Tím'],
        correctAnswer: 'C',
        explanation: 'Protein chứa vòng thơm tác dụng $\\text{HNO}_3$ đặc tạo kết tủa vàng.'
      },
      {
        id: 'cp-chem12-m3-03-b',
        question: 'Đặc điểm nổi bật của enzyme là:',
        options: ['Chỉ hoạt động ở $500^\\circ\\text{C}$', 'Có tính đặc hiệu sinh học rất cao', 'Không bị biến tính trong acid đặc', 'Cấu tạo hoàn toàn từ chất béo'],
        correctAnswer: 'B',
        explanation: 'Mỗi enzyme chỉ xúc tác cho một phản ứng hoặc nhóm cơ chất rất chọn lọc.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];
