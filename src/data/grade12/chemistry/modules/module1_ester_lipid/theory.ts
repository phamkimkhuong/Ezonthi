import type { TheoryBlock } from '@/data/schema';

export const chem12Module1Theory: TheoryBlock[] = [
  {
    id: 'tb-chem12-m1-01',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m1',
    lessonIds: ['chem12-kntt-l1'],
    outcomeIds: ['out-chem12-m1-01'],
    questionTypeIds: ['chem12-qt01'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Ester – Lipid',
    objectives: ['Gọi tên và phân biệt đúng ester với các hợp chất đơn chức khác.', 'Hiểu bản chất phản ứng thủy phân ester và phản ứng xà phòng hoá chất béo.'],
    content: [
      'Khi thay nhóm $-\\text{OH}$ ở nhóm carboxyl của carboxylic acid bằng nhóm $-\\text{OR}\'$ thì được ester (công thức tổng quát $\\text{RCOOR}\'$ với $\\text{R}\' \\neq \\text{H}$). Tên ester gồm: *tên gốc hydrocarbon $\\text{R}\'$ + tên gốc carboxylic acid (đuôi -ate)*, ví dụ $\\text{CH}_3\\text{COOC}_2\\text{H}_5$ là ethyl acetate.',
      'Ester thường là chất lỏng nhẹ hơn nước, ít tan trong nước và có mùi thơm dễ chịu (do không tạo liên kết hydrogen giữa các phân tử). Ester bị thủy phân thuận nghịch trong môi trường acid và thủy phân một chiều (xà phòng hoá) trong dung dịch kiềm.',
      'Chất béo (triglyceride) là triester của glycerol với các acid béo (monocarboxylic acid mạch dài, không phân nhánh, thường chẵn carbon như palmitic $\\text{C}_{15}\\text{H}_{31}\\text{COOH}$, stearic $\\text{C}_{17}\\text{H}_{35}\\text{COOH}$, oleic $\\text{C}_{17}\\text{H}_{33}\\text{COOH}$, linoleic $\\text{C}_{17}\\text{H}_{31}\\text{COOH}$).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m1-01-1',
        label: 'Phản ứng xà phòng hoá ester đơn chức',
        expression: '\\text{RCOOR}\' + \\text{NaOH} \\xrightarrow{t^\\circ} \\text{RCOONa} + \\text{R}\'\\text{OH}',
        variables: [{ symbol: '\\text{R}\'\\text{OH}', meaning: 'Alcohol tạo thành (hoặc muối nếu ester của phenol)' }],
        conditions: ['Phản ứng xảy ra một chiều']
      },
      {
        id: 'form-chem12-m1-01-2',
        label: 'Bảo toàn khối lượng khi xà phòng hoá chất béo',
        expression: 'm_{\\text{chất béo}} + m_{\\text{NaOH}} = m_{\\text{muối}} + m_{\\text{glycerol}}',
        variables: [{ symbol: 'n_{\\text{glycerol}}', meaning: 'Bằng $n_{\\text{chất béo}} = \\frac{1}{3} n_{\\text{NaOH}}$' }],
        conditions: ['Phản ứng vừa đủ, hoàn toàn']
      }
    ],
    keyPoints: [
      'Ester no, đơn chức, mạch hở có công thức $\\text{C}_n\\text{H}_{2n}\\text{O}_2$ ($n \\ge 2$).',
      'Chất béo chứa nhiều gốc acid béo không no thường ở thể lỏng (dầu thực vật); gốc no thường ở thể rắn (mỡ động vật).',
      'Acid béo omega-3 (như EPA, DHA) có liên kết đôi đầu tiên ở vị trí C số 3 tính từ nhóm $-\\text{CH}_3$; omega-6 ở vị trí số 6.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m1-01-a',
        title: 'Tính khối lượng muối khi xà phòng hoá ethyl acetate',
        problem: 'Đun nóng $8{,}8\\text{ g}$ ethyl acetate với dung dịch $\\text{NaOH}$ vừa đủ. Tính khối lượng muối thu được.',
        steps: ['Tính $n_{\\text{CH}_3\\text{COOC}_2\\text{H}_5} = 8{,}8 / 88 = 0{,}1\\text{ mol}$.', 'Theo phương trình, $n_{\\text{CH}_3\\text{COONa}} = 0{,}1\\text{ mol} \\Rightarrow m = 0{,}1 \\times 82 = 8{,}2\\text{ g}$.'],
        answer: '$8{,}2\\text{ g}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m1-01-a',
        question: 'Tên gọi đúng của ester $\\text{HCOOC}_2\\text{H}_5$ là:',
        options: ['Methyl acetate', 'Ethyl formate', 'Methyl formate', 'Ethyl acetate'],
        correctAnswer: 'B',
        explanation: 'Gốc $\\text{C}_2\\text{H}_5$ là ethyl, gốc $\\text{HCOO}-$ là formate.'
      },
      {
        id: 'cp-chem12-m1-01-b',
        question: 'Thủy phân hoàn toàn triolein trong dung dịch $\\text{NaOH}$ đun nóng thu được muối sodium oleate và:',
        options: ['Ethylene glycol', 'Methanol', 'Glycerol', 'Ethanol'],
        correctAnswer: 'C',
        explanation: 'Mọi chất béo đều là triester của glycerol $\\text{C}_3\\text{H}_5(\\text{OH})_3$.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-chem12-m1-02',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m1',
    lessonIds: ['chem12-kntt-l2'],
    outcomeIds: ['out-chem12-m1-02'],
    questionTypeIds: ['chem12-qt02'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Xà phòng và chất giặt rửa',
    objectives: ['Mô tả cấu tạo hai phần đối lập của xà phòng và chất giặt rửa.', 'Phân biệt xà phòng với chất giặt rửa tổng hợp, tự nhiên và giải thích ảnh hưởng của nước cứng.'],
    content: [
      'Xà phòng là hỗn hợp muối sodium hoặc potassium của các acid béo (như $\\text{C}_{15}\\text{H}_{31}\\text{COONa}$, $\\text{C}_{17}\\text{H}_{35}\\text{COOK}$). Chất giặt rửa tổng hợp thường là muối sodium alkylsulfate ($\\text{R}-\\text{OSO}_3\\text{Na}$) hoặc alkylbenzenesulfonate ($\\text{R}-\\text{C}_6\\text{H}_4-\\text{SO}_3\\text{Na}$).',
      'Cả xà phòng và chất giặt rửa đều có hai phần: *đuôi kị nước (ưa dầu)* là gốc hydrocarbon mạch dài và *đầu ưa nước* là nhóm phân cực ion ($-\\text{COO}^-\\text{Na}^+$, $-\\text{OSO}_3^-\\text{Na}^+$, $-\\text{SO}_3^-\\text{Na}^+$). Khi giặt, đuôi kị nước quay vào vết dầu mỡ, đầu ưa nước hướng ra nước, kéo vết bẩn tách khỏi bề mặt vải thành các hạt nhỏ lơ lửng (nhũ tương).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m1-02-1',
        label: 'Cấu trúc tổng quát của phân tử xà phòng',
        expression: '\\underbrace{\\text{C}_{17}\\text{H}_{35}-}_{\\text{đuôi kị nước}}\\underbrace{\\text{COO}^-\\text{Na}^+}_{\\text{đầu ưa nước}}',
        variables: [{ symbol: '-\\text{COO}^-', meaning: 'Phần phân cực gắn chặt vào nước' }],
        conditions: ['Bị kết tủa bởi ion $\\text{Ca}^{2+}, \\text{Mg}^{2+}$ trong nước cứng']
      }
    ],
    keyPoints: [
      'Xà phòng dễ phân hủy sinh học nhưng bị mất tác dụng trong nước cứng do tạo kết tủa $(\\text{RCOO})_2\\text{Ca}$ và $(\\text{RCOO})_2\\text{Mg}$.',
      'Chất giặt rửa tổng hợp dùng được cả trong nước cứng nhưng gốc phân nhánh khó bị phân hủy sinh học, dễ gây ô nhiễm nguồn nước.',
      'Chất giặt rửa tự nhiên (saponin trong quả bồ hòn, bồ kết) thân thiện môi trường.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m1-02-a',
        title: 'Giải thích vì sao không nên giặt xà phòng bằng nước giếng khoan cứng',
        problem: 'Nước giếng khoan chứa nhiều $\\text{Ca}^{2+}$ và $\\text{Mg}^{2+}$. Hiện tượng gì xảy ra khi dùng xà phòng?',
        steps: ['Ion $\\text{RCOO}^-$ kết hợp $\\text{Ca}^{2+}, \\text{Mg}^{2+}$ tạo kết tủa trắng $(\\text{RCOO})_2\\text{Ca}$, $(\\text{RCOO})_2\\text{Mg}$.', 'Lượng xà phòng tự do giảm nên ít bọt, giảm sạch và làm cứng ố sợi vải.'],
        answer: 'Tạo kết tủa cặn trắng, giảm hiệu quả giặt rửa.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m1-02-a',
        question: 'Thành phần chính của xà phòng là:',
        options: ['Sodium chloride', 'Muối Na hoặc K của acid béo', 'Muối Na alkylsulfate', 'Glycerol nguyên chất'],
        correctAnswer: 'B',
        explanation: 'Xà phòng là muối sodium/potassium của acid béo.'
      },
      {
        id: 'cp-chem12-m1-02-b',
        question: 'Trong nước cứng, sản phẩm nào vẫn giữ nguyên khả năng giặt rửa tốt?',
        options: ['Xà phòng bánh truyền thống', 'Dầu thực vật nguyên chất', 'Chất giặt rửa tổng hợp', 'Nước cốt chanh'],
        correctAnswer: 'C',
        explanation: 'Muối calcium/magnesium của alkylsulfate hay sulfonate vẫn tan được trong nước.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  }
];
