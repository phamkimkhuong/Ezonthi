import type { TheoryBlock } from '@/data/schema';

export const chem12Module4Theory: TheoryBlock[] = [
  {
    id: 'tb-chem12-m4-01',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m4',
    lessonIds: ['chem12-kntt-l9'],
    outcomeIds: ['out-chem12-m4-01'],
    questionTypeIds: ['chem12-qt09'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Đại cương về polymer',
    objectives: ['Phân biệt rõ phản ứng trùng hợp và trùng ngưng.', 'Nêu đúng 3 dạng cấu trúc mạch và tính hệ số polymer hoá.'],
    content: [
      'Polymer là hợp chất có phân tử khối rất lớn do nhiều đơn vị nhỏ (mắt xích) liên kết với nhau. Các phân tử nhỏ ban đầu tạo nên polymer gọi là monomer. *Trùng hợp* kết hợp nhiều phân tử nhỏ có liên kết bội hoặc vòng kém bền không tách phân tử nhỏ; *trùng ngưng* kết hợp các monomer có ít nhất 2 nhóm chức đồng thời giải phóng phân tử nhỏ (thường là $\\text{H}_2\\text{O}$).',
      'Polymer có 3 kiểu cấu trúc mạch: **không nhánh** (PE, PVC, cellulose, amylose), **phân nhánh** (amylopectin, glycogen) và **mạng không gian** (cao su lưu hóa, nhựa bakelite). Đa số polymer là chất rắn không bay hơi, không có nhiệt độ nóng chảy xác định, không tan trong nước.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m4-01-1',
        label: 'Hệ số polymer hoá trung bình',
        expression: 'n = \\frac{\\overline{M}_{\\text{polymer}}}{M_{\\text{mắt xích}}}',
        variables: [{ symbol: 'M_{\\text{PE}}', meaning: '$28$' }, { symbol: 'M_{\\text{PVC}}', meaning: '$62{,}5$' }],
        conditions: ['Chỉ là giá trị trung bình vì mạch polymer dài ngắn khác nhau']
      }
    ],
    keyPoints: [
      'Mạch không nhánh thường dẻo; mạng không gian bền cơ học và không nóng chảy mà phân hủy (nhựa nhiệt rắn).',
      'Phản ứng cắt mạch (thủy phân tinh bột, protein, nylon); phản ứng tăng mạch (lưu hóa cao su); phản ứng giữ nguyên mạch (thủy phân PVA).'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m4-01-a',
        title: 'Tính hệ số trùng hợp PVC',
        problem: 'Một đoạn mạch PVC có $M = 125000\\text{ amu}$. Tính số mắt xích trung bình.',
        steps: ['Mắt xích $-\\text{CH}_2-\\text{CHCl}-$ có $M = 62{,}5$.', '$n = 125000 / 62{,}5 = 2000$.'],
        answer: '$2000$ mắt xích.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m4-01-a',
        question: 'Polymer nào có cấu trúc mạng không gian?',
        options: ['Polyethylene', 'PVC', 'Cao su lưu hóa', 'Amylose'],
        correctAnswer: 'C',
        explanation: 'Các cầu nối disulfide $-\\text{S}-\\text{S}-$ nối chéo tạo mạng không gian 3D.'
      },
      {
        id: 'cp-chem12-m4-01-b',
        question: 'Phản ứng tổng hợp polyethylene từ ethylene là phản ứng:',
        options: ['Trùng ngưng', 'Trùng hợp', 'Thế', 'Oxi hóa'],
        correctAnswer: 'B',
        explanation: 'Ethylene có liên kết đôi $\\text{C}=\\text{C}$ nên tham gia phản ứng trùng hợp.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-chem12-m4-02',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m4',
    lessonIds: ['chem12-kntt-l10'],
    outcomeIds: ['out-chem12-m4-02'],
    questionTypeIds: ['chem12-qt10'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Vật liệu polymer',
    objectives: ['Phân loại đúng chất dẻo, tơ (3 nhóm), cao su, keo dán và composite.', 'Nắm công thức/ứng dụng các vật liệu quan trọng và ý thức bảo vệ môi trường nhựa.'],
    content: [
      'Bốn nhóm vật liệu polymer cơ bản gồm: *chất dẻo* (PE, PP, PVC, PS, PMMA, teflon, PET), *tơ* (thiên nhiên: tằm, len, bông; bán tổng hợp/nhân tạo: visco, cellulose acetate; tổng hợp: capron, nylon-6,6, nitron/olon), *cao su* (thiên nhiên: polyisoprene; tổng hợp: buna, buna-S, buna-N, chloroprene) và *keo dán* (nhựa vá săm, epoxy, poly(urea-formaldehyde)).',
      'Vật liệu **composite** gồm 2 thành phần: *vật liệu nền* (polymer) và *vật liệu cốt* (sợi thủy tinh, sợi carbon...) giúp tăng vượt trội độ bền, độ nhẹ. Vì phần lớn nhựa không tự phân hủy sinh học, cần ưu tiên 3R (Tiết giảm – Tái sử dụng – Tái chế).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m4-02-1',
        label: 'Bảo toàn khối lượng khi trùng hợp',
        expression: 'm_{\\text{polymer}} = m_{\\text{monomer pư}} = m_{\\text{monomer bđ}} \\cdot H',
        variables: [{ symbol: 'H', meaning: 'Hiệu suất phản ứng trùng hợp' }],
        conditions: ['Chỉ áp dụng cho trùng hợp (không tách phân tử nhỏ)']
      }
    ],
    keyPoints: [
      'Teflon (chống dính chảo): từ $\\text{CF}_2=\\text{CF}_2$.',
      'PMMA (thủy tinh hữu cơ): kính máy bay, đèn ô tô.',
      'Tơ nitron (olon): từ acrylonitrile ($\\text{CH}_2=\\text{CH}-\\text{CN}$), giữ ấm tốt làm áo len.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m4-02-a',
        title: 'Tính khối lượng PVC sản xuất từ vinyl chloride',
        problem: 'Trùng hợp $1{,}25$ tấn vinyl chloride với hiệu suất $80\\%$. Tính khối lượng PVC thu được.',
        steps: ['Phản ứng trùng hợp bảo toàn khối lượng.', '$m_{\\text{PVC}} = 1{,}25 \\times 0{,}8 = 1{,}0$ tấn.'],
        answer: '$1{,}0$ tấn.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m4-02-a',
        question: 'Tơ nào sau đây thuộc loại tơ bán tổng hợp (nhân tạo)?',
        options: ['Tơ tằm', 'Tơ nylon-6,6', 'Tơ visco', 'Tơ nitron'],
        correctAnswer: 'C',
        explanation: 'Tơ visco xuất phát từ cellulose thiên nhiên được xử lí hóa học.'
      },
      {
        id: 'cp-chem12-m4-02-b',
        question: 'Cao su thiên nhiên là polymer của monomer nào?',
        options: ['Buta-1,3-diene', 'Isoprene', 'Ethylene', 'Chloroprene'],
        correctAnswer: 'B',
        explanation: 'Cao su thiên nhiên có cấu trúc cis-polyisoprene.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  }
];
