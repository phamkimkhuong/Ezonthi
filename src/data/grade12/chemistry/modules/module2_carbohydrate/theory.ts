import type { TheoryBlock } from '@/data/schema';

export const chem12Module2Theory: TheoryBlock[] = [
  {
    id: 'tb-chem12-m2-01',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m2',
    lessonIds: ['chem12-kntt-l3'],
    outcomeIds: ['out-chem12-m2-01'],
    questionTypeIds: ['chem12-qt03'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Glucose và fructose',
    objectives: ['Phân loại đúng monosaccharide, disaccharide, polysaccharide.', 'Giải thích vì sao fructose tráng bạc được nhưng không làm mất màu nước bromine.'],
    content: [
      'Carbohydrate là hợp chất hữu cơ tạp chức thường có công thức chung $\\text{C}_n(\\text{H}_2\\text{O})_m$, chia 3 nhóm: *monosaccharide* (glucose, fructose), *disaccharide* (saccharose, maltose) và *polysaccharide* (tinh bột, cellulose).',
      'Glucose và fructose là đồng phân có cùng công thức $\\text{C}_6\\text{H}_{12}\\text{O}_6$, tồn tại chủ yếu ở dạng mạch vòng (nhưng có cân bằng với dạng mạch hở trong dung dịch). Ở nhiệt độ thường, cả hai hòa tan $\\text{Cu(OH)}_2$ tạo dung dịch xanh lam thẫm (tính chất polyalcohol). Khi đun nóng với thuốc thử Tollens, cả hai đều tạo kết tủa bạc ($2\\text{ Ag}$). Riêng nước $\\text{Br}_2$ chỉ oxi hoá glucose thành gluconic acid nên dùng phân biệt hai chất.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m2-01-1',
        label: 'Phản ứng tráng bạc (Tollens)',
        expression: '\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{[\\text{Ag(NH}_3)_2]\\text{OH},\\,t^\\circ} 2\\text{Ag}\\downarrow',
        variables: [{ symbol: 'n_{\\text{Ag}}', meaning: 'Gấp $2$ lần số mol glucose hoặc fructose' }],
        conditions: ['Môi trường kiềm giúp fructose chuyển thành glucose']
      },
      {
        id: 'form-chem12-m2-01-2',
        label: 'Phản ứng lên men rượu của glucose',
        expression: '\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{enzyme}} 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2\\uparrow',
        variables: [{ symbol: 'M_{\\text{glucose}}', meaning: '$180\\text{ g/mol}$' }],
        conditions: ['Hiệu suất $H < 100\\%$ trong thực tế']
      }
    ],
    keyPoints: [
      'Glucose có nhiều trong nho chín (đường nho) và máu người (~0,1%); fructose ngọt nhất, có nhiều trong mật ong.',
      'Trong dung dịch, fructose không làm mất màu nước $\\text{Br}_2$, còn glucose làm mất màu.',
      'Đun nóng glucose với $\\text{Cu(OH)}_2$ trong kiềm tạo kết tủa đỏ gạch $\\text{Cu}_2\\text{O}$.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m2-01-a',
        title: 'Tính khối lượng Ag tạo thành từ glucose',
        problem: 'Cho $18\\text{ g}$ glucose phản ứng hoàn toàn với thuốc thử Tollens dư. Tính khối lượng Ag.',
        steps: ['$n_{\\text{glucose}} = 18/180 = 0{,}1\\text{ mol}$.', '$n_{\\text{Ag}} = 2\\times 0{,}1 = 0{,}2\\text{ mol} \\Rightarrow m_{\\text{Ag}} = 0{,}2\\times 108 = 21{,}6\\text{ g}$.'],
        answer: '$21{,}6\\text{ g}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m2-01-a',
        question: 'Thuốc thử nào phân biệt được dung dịch glucose và fructose?',
        options: ['Dung dịch $\\text{AgNO}_3/\\text{NH}_3$', '$\\text{Cu(OH)}_2$ ở nhiệt độ thường', 'Nước bromine ($\\text{Br}_2$)', 'Quỳ tím'],
        correctAnswer: 'C',
        explanation: 'Glucose làm mất màu nước $\\text{Br}_2$, còn fructose không phản ứng.'
      },
      {
        id: 'cp-chem12-m2-01-b',
        question: 'Chất nào sau đây thuộc loại monosaccharide?',
        options: ['Saccharose', 'Fructose', 'Tinh bột', 'Cellulose'],
        correctAnswer: 'B',
        explanation: 'Glucose và fructose là hai monosaccharide quan trọng nhất.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-chem12-m2-02',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m2',
    lessonIds: ['chem12-kntt-l4'],
    outcomeIds: ['out-chem12-m2-02'],
    questionTypeIds: ['chem12-qt04'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Saccharose và maltose',
    objectives: ['Phân biệt cấu tạo hai disaccharide đồng phân $\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$.', 'Giải thích sự khác nhau về tính khử và phản ứng thủy phân giữa saccharose và maltose.'],
    content: [
      'Saccharose (đường mía) và maltose (đường mạch nha) là hai disaccharide có cùng công thức phân tử $\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$. Phân tử saccharose gồm 1 gốc $\\alpha$-glucose và 1 gốc $\\beta$-fructose liên kết qua $\\text{C}_1$–$\\text{C}_2$ nên **không** còn nhóm $-\\text{OH}$ hemiacetal tự do (không mở vòng, không có tính khử).',
      'Phân tử maltose gồm 2 gốc $\\alpha$-glucose liên kết qua $\\text{C}_1$–$\\text{C}_4$, vẫn còn nhóm $-\\text{OH}$ hemiacetal tự do nên mở vòng được, có phản ứng tráng bạc và làm mất màu nước $\\text{Br}_2$. Cả hai đều hòa tan $\\text{Cu(OH)}_2$ tạo dung dịch xanh lam thẫm ở nhiệt độ thường.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m2-02-1',
        label: 'Thủy phân saccharose',
        expression: '\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+\\text{ hoặc enzyme}} \\text{C}_6\\text{H}_{12}\\text{O}_6\\,(\\text{glu}) + \\text{C}_6\\text{H}_{12}\\text{O}_6\\,(\\text{fru})',
        variables: [{ symbol: 'M_{\\text{sac}}', meaning: '$342\\text{ g/mol}$' }],
        conditions: ['Hỗn hợp sản phẩm tạo tối đa $4\\text{ mol Ag}$ từ $1\\text{ mol}$ saccharose']
      }
    ],
    keyPoints: [
      'Thủy phân hoàn toàn saccharose thu được 1 glucose + 1 fructose; thủy phân maltose thu được 2 glucose.',
      'Không có phản ứng tráng bạc: saccharose. Có tráng bạc: glucose, fructose, maltose.',
      'Thuốc thử nhận biết saccharose vs maltose: thuốc thử Tollens hoặc nước $\\text{Br}_2$.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m2-02-a',
        title: 'Tráng bạc sau khi thủy phân hoàn toàn saccharose',
        problem: 'Thủy phân hoàn toàn $34{,}2\\text{ g}$ saccharose rồi trung hòa và cho tác dụng Tollens dư. Tính $m_{\\text{Ag}}$.',
        steps: ['$n_{\\text{sac}} = 34{,}2/342 = 0{,}1\\text{ mol} \\to 0{,}1\\text{ mol Glu} + 0{,}1\\text{ mol Fru}$.', '$n_{\\text{Ag}} = 2(0{,}1 + 0{,}1) = 0{,}4\\text{ mol} \\Rightarrow m_{\\text{Ag}} = 0{,}4\\times 108 = 43{,}2\\text{ g}$.'],
        answer: '$43{,}2\\text{ g}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m2-02-a',
        question: 'Thủy phân hoàn toàn $1$ phân tử saccharose tạo thành:',
        options: ['2 phân tử glucose', '2 phân tử fructose', '1 glucose và 1 fructose', '1 glucose và 1 galactose'],
        correctAnswer: 'C',
        explanation: 'Saccharose cấu tạo từ 1 $\\alpha$-glucose và 1 $\\beta$-fructose.'
      },
      {
        id: 'cp-chem12-m2-02-b',
        question: 'Phát biểu đúng về maltose là:',
        options: ['Không tráng bạc được', 'Thuộc loại monosaccharide', 'Có tính khử và tráng bạc được', 'Không tan trong nước'],
        correctAnswer: 'C',
        explanation: 'Maltose còn nhóm $-\\text{OH}$ hemiacetal tự do nên mở vòng tạo $-\\text{CHO}$.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-chem12-m2-03',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m2',
    lessonIds: ['chem12-kntt-l5'],
    outcomeIds: ['out-chem12-m2-03'],
    questionTypeIds: ['chem12-qt05'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Tinh bột và cellulose',
    objectives: ['Phân biệt cấu trúc mạch không phân nhánh, phân nhánh và sợi thẳng của polysaccharide.', 'Thực hiện thành thạo tính toán thủy phân tinh bột và nitrate hoá cellulose.'],
    content: [
      'Tinh bột gồm hai thành phần: *amylose* (mạch không phân nhánh, xoắn, liên kết $\\alpha$-1,4-glycoside) và *amylopectin* (mạch phân nhánh, liên kết $\\alpha$-1,4 và $\\alpha$-1,6). Cấu trúc xoắn của amylose hấp phụ $\\text{I}_2$ tạo hợp chất màu xanh tím đặc trưng.',
      'Cellulose được cấu tạo từ các gốc $\\beta$-glucose nối với nhau bằng liên kết $\\beta$-1,4-glycoside thành mạch thẳng dài, tạo các bó sợi rất bền (bông, gỗ, tre). Mỗi mắt xích có 3 nhóm $-\\text{OH}$ tự do, viết dưới dạng $[\\text{C}_6\\text{H}_7\\text{O}_2(\\text{OH})_3]_n$.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m2-03-1',
        label: 'Thủy phân polysaccharide',
        expression: '(\\text{C}_6\\text{H}_{10}\\text{O}_5)_n + n\\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+\\text{ hoặc enzyme}} n\\text{C}_6\\text{H}_{12}\\text{O}_6',
        variables: [{ symbol: 'M_{\\text{mắt xích}}', meaning: '$162\\text{ g/mol}$' }],
        conditions: ['Chỉ tạo duy nhất glucose']
      },
      {
        id: 'form-chem12-m2-03-2',
        label: 'Phản ứng tạo cellulose trinitrate',
        expression: '[\\text{C}_6\\text{H}_7\\text{O}_2(\\text{OH})_3]_n + 3n\\text{HNO}_3 \\xrightarrow{\\text{H}_2\\text{SO}_4\\text{ đặc}, t^\\circ} [\\text{C}_6\\text{H}_7\\text{O}_2(\\text{ONO}_2)_3]_n + 3n\\text{H}_2\\text{O}',
        variables: [{ symbol: 'M_{\\text{sản phẩm}}', meaning: '$297\\text{ g/mol}$ mỗi mắt xích' }],
        conditions: ['Thuốc súng không khói']
      }
    ],
    keyPoints: [
      'Cơ thể người có enzyme amylase thủy phân tinh bột nhưng không có enzyme cellulase để tiêu hoá cellulose.',
      'Cellulose không tan trong nước và các dung môi thông thường, nhưng tan được trong nước Schweizer ($[\\text{Cu(NH}_3)_4](\\text{OH})_2$).',
      'Thủy phân tinh bột hoặc cellulose hoàn toàn đều chỉ tạo glucose.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m2-03-a',
        title: 'Tính khối lượng cellulose trinitrate',
        problem: 'Từ $16{,}2\\text{ kg}$ cellulose tác dụng $\\text{HNO}_3$ đặc dư (hiệu suất $80\\%$). Tính $m$ sản phẩm.',
        steps: ['$n_{\\text{mắt xích}} = 16{,}2/162 = 0{,}1\\text{ kmol}$.', '$m = 0{,}1\\times 297\\times 0{,}8 = 23{,}76\\text{ kg}$.'],
        answer: '$23{,}76\\text{ kg}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m2-03-a',
        question: 'Thành phần có mạch phân nhánh trong tinh bột là:',
        options: ['Amylose', 'Amylopectin', 'Cellulose', 'Maltose'],
        correctAnswer: 'B',
        explanation: 'Amylopectin có nhánh tại liên kết $\\alpha$-1,6-glycoside.'
      },
      {
        id: 'cp-chem12-m2-03-b',
        question: 'Mắt xích của cellulose có khối lượng mol bằng:',
        options: ['$180\\text{ g/mol}$', '$162\\text{ g/mol}$', '$342\\text{ g/mol}$', '$297\\text{ g/mol}$'],
        correctAnswer: 'B',
        explanation: '$\\text{C}_6\\text{H}_{10}\\text{O}_5$ có $M = 162$.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];
