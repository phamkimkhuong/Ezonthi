import type { TheoryBlock } from '@/data/schema';

export const bio12Module5Theory: TheoryBlock[] = [
  {
    id: 'tb-bio12-m5-01',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m5',
    lessonIds: ['bio12-kntt-l15'],
    outcomeIds: ['out-bio12-m5-01'],
    questionTypeIds: ['bio12-qt15'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Các bằng chứng tiến hoá',
    objectives: ['Phân biệt chính xác bằng chứng tiến hóa trực tiếp (hóa thạch) và các bằng chứng gián tiếp.', 'Phân biệt cơ quan tương đồng, cơ quan tương tự, cơ quan thoái hóa và ý nghĩa so sánh trình tự DNA/protein.'],
    content: [
      'Hóa thạch là bằng chứng tiến hóa TRỰC TIẾP duy nhất ghi lại hình thái và lịch sử tồn tại của sinh vật cổ đại. Trong nhóm bằng chứng gián tiếp, giải phẫu so sánh phân biệt: cơ quan tương đồng (cùng nguồn gốc, phản ánh tiến hóa phân li), cơ quan tương tự (khác nguồn gốc nhưng cùng chức năng, phản ánh tiến hóa đồng quy) và cơ quan thoái hóa (di tích cơ quan tổ tiên bị tiêu giảm).',
      'Bằng chứng tế bào học (mọi sinh vật đều cấu tạo từ tế bào) và sinh học phân tử (chung mã di truyền, so sánh trình tự DNA và amino acid) là bằng chứng mạnh và chính xác nhất về nguồn gốc chung và mức độ họ hàng giữa các loài.'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'Gai xương rồng (lá biến dạng) ↔ tua cuốn đậu Hà Lan (lá biến dạng) = tương đồng.',
      'Gai xương rồng (lá) ↔ gai hoa hồng (biểu bì) = tương tự.',
      'Số sai khác amino acid/DNA càng ít ⇒ thời điểm phân li tổ tiên chung càng gần.'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m5-01-a',
        title: 'Phân tích bằng chứng sinh học phân tử',
        problem: 'So sánh chuỗi β-hemoglobin: người khác tinh tinh 0 aa, khác khỉ Rhesus 8 aa, khác chó 15 aa. Loài nào gần gũi nhất với người?',
        steps: ['Mức độ sai khác càng ít chứng tỏ tổ tiên chung càng gần.', '0 < 8 < 15 nên tinh tinh có họ hàng gần nhất với người.'],
        answer: 'Tinh tinh'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m5-01-a',
        question: 'Bằng chứng tiến hóa nào sau đây là bằng chứng TRỰC TIẾP?',
        options: ['Hóa thạch sinh vật cổ đại', 'Cơ quan tương đồng', 'Trình tự DNA', 'Tế bào học'],
        correctAnswer: 'A',
        explanation: 'Chỉ hóa thạch mới là bằng chứng trực tiếp phản ánh lịch sử sinh giới.'
      },
      {
        id: 'cp-bio12-m5-01-b',
        question: 'Tay người, vây ngực cá voi và cánh dơi được xếp vào nhóm cơ quan nào?',
        options: ['Cơ quan tương đồng', 'Cơ quan tương tự', 'Cơ quan thoái hóa', 'Cơ quan dị dạng'],
        correctAnswer: 'A',
        explanation: 'Cả ba cùng bắt nguồn từ chi trước của động vật có xương sống tổ tiên (tiến hóa phân li).'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-bio12-m5-02',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m5',
    lessonIds: ['bio12-kntt-l16'],
    outcomeIds: ['out-bio12-m5-02'],
    questionTypeIds: ['bio12-qt16'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Quan niệm của Darwin về chọn lọc tự nhiên',
    objectives: ['Trình bày đúng vai trò biến dị cá thể, CLTN và chọn lọc nhân tạo theo Darwin.', 'Giải thích hiện tượng thích nghi (VD: cổ hươu, bướm bạch dương) và nêu hạn chế thời đại của Darwin.'],
    content: [
      'Theo Darwin, mọi sinh vật có xu hướng sinh ra nhiều con hơn khả năng nâng đỡ của môi trường dẫn đến đấu tranh sinh tồn. Các cá thể mang biến dị cá thể ngẫu nhiên thích nghi hơn với môi trường sẽ có cơ hội sống sót và sinh sản nhiều hơn, truyền đặc điểm có lợi cho thế hệ sau.',
      'Chọn lọc tự nhiên tác động gián tiếp lên sự phân hóa sống sót và sinh sản; tích lũy dần qua nhiều thế hệ hình thành đặc điểm thích nghi và loài mới theo con đường phân li tính trạng. Hạn chế chính của Darwin là chưa giải thích được nguyên nhân phát sinh và cơ chế di truyền biến dị (do thời đó chưa biết đến DNA và di truyền Mendel).'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'Nguyên liệu tiến hóa theo Darwin = biến dị cá thể (phát sinh ngẫu nhiên trong sinh sản).',
      'Lamarck: môi trường gây đổi chủ động → di truyền tập tính. Darwin: biến dị có sẵn → CLTN sàng lọc.',
      'Chọn lọc nhân tạo do con người tiến hành vì lợi ích con người; CLTN do môi trường quy định sự sống sót.'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m5-02-a',
        title: 'Giải thích cổ hươu cao cổ theo Darwin',
        problem: 'Vì sao hươu cao cổ ngày nay đều có cổ dài theo quan niệm Darwin?',
        steps: ['Trong quần thể tổ tiên vốn có biến dị cá thể (con cổ ngắn, con cổ dài).', 'Khi lá cây tầng thấp cạn kiệt, cá thể cổ dài kiếm ăn tốt hơn, sống sót và sinh sản nhiều hơn nên ngày càng chiếm ưu thế.'],
        answer: 'Do CLTN giữ lại và tích lũy các biến dị cổ dài có sẵn qua nhiều thế hệ.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m5-02-a',
        question: 'Theo Darwin, thực chất của chọn lọc tự nhiên là:',
        options: ['Sự phân hóa khả năng sống sót và sinh sản của các cá thể có biến dị khác nhau', 'Sự cố gắng thích nghi của từng cá thể', 'Việc tạo ra đồng loạt một kiểu đột biến có lợi', 'Hoạt động thuần hóa động vật của con người'],
        correctAnswer: 'A',
        explanation: 'CLTN giữ lại cá thể mang biến dị phù hợp hơn nhờ sinh sản vượt trội.'
      },
      {
        id: 'cp-bio12-m5-02-b',
        question: 'Đâu là hạn chế chính trong học thuyết tiến hóa của Darwin?',
        options: ['Chưa hiểu rõ nguyên nhân phát sinh và cơ chế di truyền các biến dị', 'Không nhận ra vai trò của đấu tranh sinh tồn', 'Không biết đến chọn lọc nhân tạo', 'Phủ nhận sự tồn tại của hóa thạch'],
        correctAnswer: 'A',
        explanation: 'Vào năm 1859, Darwin chưa biết quy luật Mendel hay bản chất hóa học của gene/DNA.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-bio12-m5-03',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m5',
    lessonIds: ['bio12-kntt-l17'],
    outcomeIds: ['out-bio12-m5-03'],
    questionTypeIds: ['bio12-qt17'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Thuyết tiến hoá tổng hợp hiện đại & tiến hoá lớn',
    objectives: ['Phân biệt chính xác tác động lên tần số allele, kiểu gene và tính đa dạng của 5 nhân tố tiến hóa.', 'Trình bày cơ chế cách li sinh sản (trước/sau hợp tử), con đường hình thành loài và khái niệm tiến hóa lớn.'],
    content: [
      'Theo thuyết tiến hóa tổng hợp hiện đại, quần thể là đơn vị tiến hóa cơ sở. Năm nhân tố tiến hóa gồm: (1) Đột biến (tạo nguyên liệu sơ cấp, vô hướng), (2) Dòng gene/Di–nhập gene (có thể thêm allele mới, vô hướng), (3) Chọn lọc tự nhiên (nhân tố duy nhất CÓ HƯỚNG, làm giảm đa dạng di truyền theo hướng thích nghi), (4) Phiêu bạt di truyền (yếu tố ngẫu nhiên — đặc biệt mạnh ở quần thể nhỏ, gây hiệu ứng cổ chai/sáng lập), (5) Giao phối không ngẫu nhiên (KHÔNG đổi tần số allele, nhưng tăng đồng hợp và giảm dị hợp).',
      'Hình thành loài mới hoàn tất khi xuất hiện CÁCH LI SINH SẢN (trước hợp tử: nơi ở, thời gian, tập tính, cơ học; sau hợp tử: hợp tử chết, con lai bất thụ như con la). Tiến hóa lớn là quá trình tiến hóa ở cấp độ trên loài tạo nên các nhóm phân loại lớn (chi, họ, bộ, lớp, ngành) biểu diễn trên cây phát sinh chủng loại.'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'Đột biến là nguyên liệu SƠ CẤP; biến dị tổ hợp là nguyên liệu THỨ CẤP.',
      'Nhân tố duy nhất KHÔNG làm đổi tần số allele: Giao phối không ngẫu nhiên.',
      'Nhân tố duy nhất CÓ HƯỚNG: Chọn lọc tự nhiên.'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m5-03-a',
        title: 'Phân loại tác động hiệu ứng cổ chai',
        problem: 'Một trận cháy rừng quét qua làm quần thể hươu từ 500 con chỉ còn 15 con sống sót ngẫu nhiên, khiến tần số allele thay đổi đột ngột. Nhân tố nào đã tác động?',
        steps: ['Cháy rừng loại bỏ ngẫu nhiên cá thể không phân biệt kiểu hình.', 'Kích thước quần thể tụt xuống rất nhỏ → phiêu bạt di truyền (hiệu ứng cổ chai).'],
        answer: 'Phiêu bạt di truyền (các yếu tố ngẫu nhiên)'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m5-03-a',
        question: 'Nhân tố tiến hóa nào KHÔNG làm thay đổi tần số allele của quần thể?',
        options: ['Giao phối không ngẫu nhiên', 'Chọn lọc tự nhiên', 'Phiêu bạt di truyền', 'Dòng gene (di–nhập gene)'],
        correctAnswer: 'A',
        explanation: 'Giao phối không ngẫu nhiên chỉ làm tăng đồng hợp, giảm dị hợp mà giữ nguyên tần số allele.'
      },
      {
        id: 'cp-bio12-m5-03-b',
        question: 'Cặp cá thể ngựa và lừa giao phối sinh ra con la khỏe mạnh nhưng bị bất thụ. Đây là ví dụ của:',
        options: ['Cách li sau hợp tử', 'Cách li tập tính', 'Cách li địa lí', 'Cách li mùa vụ'],
        correctAnswer: 'A',
        explanation: 'Con lai đã được tạo thành (qua thụ tinh) nhưng bất thụ nên là cách li sau hợp tử.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];
