import type { TheoryBlock } from '@/data/schema';

export const bio12Module1Theory: TheoryBlock[] = [
  {
    id: 'tb-bio12-m1-01',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m1',
    lessonIds: ['bio12-kntt-l1'],
    outcomeIds: ['out-bio12-m1-01'],
    questionTypeIds: ['bio12-qt01'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'DNA và cơ chế tái bản DNA',
    objectives: ['Trình bày cấu trúc mạch kép song song ngược chiều và chức năng của DNA.', 'Nắm vững cơ chế tái bản theo nguyên tắc bổ sung và bán bảo toàn; giải bài toán số liệu cơ bản.'],
    content: [
      'DNA có cấu trúc xoắn kép gồm hai mạch polynucleotide song song, ngược chiều (một mạch 3\'→5\', một mạch 5\'→3\'), liên kết với nhau bằng liên kết hydrogen theo nguyên tắc bổ sung: A liên kết T bằng 2 liên kết H; G liên kết C bằng 3 liên kết H.',
      'Tái bản DNA diễn ra theo nguyên tắc bổ sung và bán bảo toàn. Do DNA polymerase chỉ tổng hợp mạch mới theo chiều 5\'→3\', một mạch mới được tổng hợp liên tục (trên mạch khuôn 3\'→5\'), mạch còn lại tổng hợp gián đoạn thành các đoạn Okazaki rồi được enzyme ligase nối lại.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-bio12-m1-01-1',
        label: 'Quan hệ số nucleotide và liên kết hydrogen',
        expression: 'N = 2A + 2G, \\quad H = 2A + 3G, \\quad L = \\frac{N}{2} \\times 3{,}4\\text{ Å}',
        variables: [{ symbol: 'N', meaning: 'tổng số nucleotide hai mạch' }, { symbol: 'H', meaning: 'số liên kết hydrogen' }, { symbol: 'L', meaning: 'chiều dài phân tử DNA' }],
        conditions: ['Phân tử DNA mạch kép thẳng', '1 nm = 10 Å']
      },
      {
        id: 'form-bio12-m1-01-2',
        label: 'Tái bản k lần từ 1 phân tử DNA',
        expression: 'N_{\\text{mt}} = N \\cdot (2^k - 1), \\quad N_{\\text{mới hoàn toàn}} = 2^k - 2',
        variables: [{ symbol: 'k', meaning: 'số lần tái bản nguyên phân liên tiếp' }, { symbol: '2', meaning: 'số DNA con luôn giữ lại 1 mạch cũ' }],
        conditions: ['Không xảy ra đột biến trong quá trình nhân đôi']
      }
    ],
    keyPoints: [
      'DNA polymerase chỉ lắp nucleotide tự do vào đầu 3\'-OH của đoạn mồi RNA hoặc mạch mới.',
      'Đoạn mồi (RNA primer) được tổng hợp nhờ enzyme RNA primase.',
      'Nhờ nguyên tắc bán bảo toàn, sau k lần tái bản luôn có đúng 2 phân tử DNA con chứa 1 mạch cũ ban đầu.'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m1-01-a',
        title: 'Tính nucleotide môi trường khi tái bản',
        problem: 'Một đoạn DNA dài 408 nm có A = 20% tổng số nucleotide. Tái bản 2 lần liên tiếp thì môi trường cung cấp bao nhiêu nucleotide loại G?',
        steps: ['Đổi 408 nm = 4080 Å. Tổng N = (2 × 4080) / 3,4 = 2400 nucleotide.', 'Vì %A + %G = 50% nên %G = 30% ⇒ G = 0,3 × 2400 = 720.', 'Sau 2 lần tái bản: G_mt = 720 × (2^2 - 1) = 720 × 3 = 2160.'],
        answer: '2160 nucleotide loại G'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m1-01-a',
        question: 'Chiều tổng hợp mạch polynucleotide mới của enzyme DNA polymerase luôn là:',
        options: ['3\' → 5\'', '5\' → 3\'', 'Cùng chiều mạch khuôn', 'Ngẫu nhiên hai chiều'],
        correctAnswer: 'B',
        explanation: 'DNA polymerase chỉ bổ sung nucleotide vào đầu 3\'-OH tự do nên mạch mới luôn kéo dài theo chiều 5\' → 3\'.'
      },
      {
        id: 'cp-bio12-m1-01-b',
        question: 'Một phân tử DNA mẹ nhân đôi 4 lần tạo ra bao nhiêu phân tử DNA con hoàn toàn mới (không mang mạch mẹ)?',
        options: ['16', '14', '8', '2'],
        correctAnswer: 'B',
        explanation: 'Tổng DNA con = 2^4 = 16; có 2 DNA giữ mạch cũ ⇒ 16 - 2 = 14 DNA hoàn toàn mới.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-bio12-m1-02',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m1',
    lessonIds: ['bio12-kntt-l2'],
    outcomeIds: ['out-bio12-m1-02'],
    questionTypeIds: ['bio12-qt02'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Gene, truyền đạt thông tin di truyền & hệ gene',
    objectives: ['Phân biệt vùng điều hòa, vùng mã hóa (exon/intron) và vùng kết thúc của gene.', 'Viết chính xác trình tự mRNA, tRNA anticodon và tính số amino acid của chuỗi polypeptide.'],
    content: [
      'Gene là một đoạn DNA mang thông tin quy định một sản phẩm là chuỗi polypeptide hoặc phân tử RNA. Ở sinh vật nhân thực, vùng mã hóa bị gián đoạn (gồm các đoạn exon mã hóa và intron không mã hóa); sau phiên mã, tiền mRNA được cắt bỏ intron và nối exon để tạo mRNA trưởng thành.',
      'Có 64 bộ ba mã di truyền (codon) trên mRNA, gồm 61 bộ ba mã hóa amino acid (trong đó AUG là bộ ba mở đầu) và 3 bộ ba kết thúc (UAA, UAG, UGA). Quá trình dịch mã diễn ra ở ribosome với sự tham gia của tRNA (mang anticodon) và tạo chuỗi polypeptide.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-bio12-m1-02-1',
        label: 'Liên hệ chiều dài mRNA và chuỗi polypeptide',
        expression: 'rN = \\frac{N}{2}, \\quad N_{\\text{aa nhập}} = \\frac{rN}{3} - 1, \\quad N_{\\text{aa hoàn chỉnh}} = \\frac{rN}{3} - 2',
        variables: [{ symbol: 'rN', meaning: 'số ribonucleotide trên mRNA trưởng thành' }, { symbol: 'rN/3', meaning: 'tổng số codon (gồm cả codon kết thúc)' }],
        conditions: ['Tính trên vùng mã hóa của mRNA trưởng thành đã bỏ intron']
      }
    ],
    keyPoints: [
      'mRNA (5\'→3\') bổ sung với mạch khuôn (3\'→5\') và giống hệt mạch mã hóa (5\'→3\') chỉ thay T bằng U.',
      'Tính thoái hóa: nhiều codon khác nhau cùng mã hóa 1 loại amino acid (trừ AUG và UGG).',
      'Hệ gene (genome) là toàn bộ vật chất di truyền (DNA) trong tế bào của sinh vật.'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m1-02-a',
        title: 'Chuyển trình tự mạch khuôn sang mRNA',
        problem: 'Cho mạch khuôn DNA: 3\'–TAC GGA CCT ATT–5\'. Viết trình tự mRNA tương ứng.',
        steps: ['Đọc theo nguyên tắc bổ sung A–U, T–A, G–C, C–G ngược chiều 5\'→3\'.', 'Thu được 5\'–AUG CCU GGA UAA–3\' (mở đầu AUG, kết thúc UAA).'],
        answer: '5\'–AUG CCU GGA UAA–3\''
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m1-02-a',
        question: 'Ba bộ ba kết thúc không mã hóa amino acid trên mRNA là:',
        options: ['UAA, UAG, UGA', 'AUG, UAA, UGG', 'UAG, UGG, UGA', 'AUG, GUG, UAA'],
        correctAnswer: 'A',
        explanation: 'UAA, UAG, UGA là ba stop codon.'
      },
      {
        id: 'cp-bio12-m1-02-b',
        question: 'Một phân tử mRNA trưởng thành có 900 ribonucleotide sẽ cần môi trường cung cấp bao nhiêu tRNA để dịch mã một lần (1 ribosome)?',
        options: ['300', '299', '298', '900'],
        correctAnswer: 'B',
        explanation: 'Số codon = 900/3 = 300; bộ ba kết thúc không có tRNA nên số tRNA = 300 - 1 = 299.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-bio12-m1-03',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m1',
    lessonIds: ['bio12-kntt-l3'],
    outcomeIds: ['out-bio12-m1-03'],
    questionTypeIds: ['bio12-qt03'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Điều hoà biểu hiện gene (Operon lac)',
    objectives: ['Nêu chính xác cấu trúc operon lac và vị trí gene điều hòa lacI.', 'Giải thích được cơ chế biểu hiện bình thường và các trường hợp đột biến ở P, O, lacI, lacZ.'],
    content: [
      'Ở vi khuẩn E. coli, operon lac gồm: vùng khởi động P (nơi RNA polymerase bám vào), vùng vận hành O (nơi protein ức chế bám vào để chặn phiên mã), và cụm 3 gene cấu trúc lacZ, lacY, lacA (cùng được phiên mã thành một phân tử mRNA đa cistron). Gene điều hòa lacI nằm NGOÀI operon và luôn tổng hợp protein ức chế.',
      'Khi KHÔNG có lactose: protein ức chế ở dạng hoạt động bám vào vùng O, chặn RNA polymerase nên Z, Y, A không phiên mã. Khi CÓ lactose: allolactose (chất cảm ứng) liên kết làm biến đổi cấu hình protein ức chế, khiến nó rời khỏi O; RNA polymerase tiến qua phiên mã Z, Y, A tạo enzyme phân giải lactose.'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'lacI nằm ngoài operon lac và KHÔNG chịu sự điều khiển của chất cảm ứng lactose.',
      'Ba gene lacZ, lacY, lacA có chung một P và một O nên có số lần phiên mã BẰNG NHAU.',
      'Đột biến làm hỏng lacI (không tạo protein ức chế) hoặc hỏng O (không bám được protein ức chế) → phiên mã liên tục (biểu hiện cơ định).'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m1-03-a',
        title: 'Đột biến vùng khởi động P của operon lac',
        problem: 'Một chủng E. coli bị đột biến mất khả năng bám RNA polymerase ở vùng P của operon lac. Khi nuôi trong môi trường có lactose, tế bào có tạo enzyme lacZ không?',
        steps: ['Dù có lactose làm bất hoạt protein ức chế và vùng O đang mở.', 'Nhưng RNA polymerase không thể bám vào vùng P bị hỏng nên không khởi động được phiên mã.'],
        answer: 'Không tạo được enzyme lacZ (operon luôn tắt).'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m1-03-a',
        question: 'Khi môi trường không có lactose, protein ức chế bám vào vùng nào của operon lac?',
        options: ['Vùng khởi động (P)', 'Vùng vận hành (O)', 'Gene lacZ', 'Gene lacI'],
        correctAnswer: 'B',
        explanation: 'Protein ức chế bám vào vùng vận hành O để ngăn cản RNA polymerase trượt sang phiên mã.'
      },
      {
        id: 'cp-bio12-m1-03-b',
        question: 'Trong cùng một lần hoạt động của operon lac, số lần phiên mã của lacZ, lacY, lacA như thế nào?',
        options: ['lacZ nhiều nhất', 'Bằng nhau', 'lacA nhiều nhất', 'Chỉ có lacZ phiên mã'],
        correctAnswer: 'B',
        explanation: 'Ba gene dùng chung 1 promoter và được phiên mã thành 1 phân tử mRNA duy nhất.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-bio12-m1-04',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m1',
    lessonIds: ['bio12-kntt-l4'],
    outcomeIds: ['out-bio12-m1-04'],
    questionTypeIds: ['bio12-qt04'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Đột biến gene',
    objectives: ['Phân biệt các dạng đột biến điểm và hiểu vì sao mất/thêm thường nghiêm trọng hơn thay thế.', 'Tính nhanh độ biến đổi chiều dài, số nucleotide và số liên kết hydrogen sau đột biến.'],
    content: [
      'Đột biến gene là những biến đổi trong cấu trúc của gene (thường liên quan đến 1 cặp nucleotide — gọi là đột biến điểm). Đột biến điểm gồm 3 dạng: thay thế 1 cặp, thêm 1 cặp và mất 1 cặp nucleotide.',
      'Đột biến mất hoặc thêm 1 cặp nucleotide làm dịch khung đọc mã di truyền từ vị trí đột biến trở về sau (frameshift), nên thường làm thay đổi hàng loạt amino acid. Trong khi đó, đột biến thay thế chỉ ảnh hưởng nhiều nhất đến 1 codon (có thể im lặng, sai nghĩa hoặc vô nghĩa). Giá trị thích nghi của đột biến phụ thuộc vào môi trường và tổ hợp gene.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-bio12-m1-04-1',
        label: 'Chẩn đoán nhanh đột biến điểm qua ΔL và ΔH',
        expression: '\\Delta L = 0, \\Delta H = +1 \\Rightarrow \\text{A–T} \\to \\text{G–C}',
        variables: [{ symbol: 'ΔL = 0, ΔH = -1', meaning: 'thay thế G–C bằng A–T' }, { symbol: 'ΔL = -3,4 Å', meaning: 'mất 1 cặp nu (ΔH = -2 hoặc -3)' }, { symbol: 'ΔL = +3,4 Å', meaning: 'thêm 1 cặp nu (ΔH = +2 hoặc +3)' }],
        conditions: ['Áp dụng cho đột biến liên quan đến 1 cặp nucleotide']
      }
    ],
    keyPoints: [
      '5-bromouracil (5-BU) là chất đồng đẳng của T, gây thay thế cặp A–T bằng G–C.',
      'Đột biến im lặng (silent): không làm đổi loại amino acid nhờ tính thoái hóa của mã di truyền.',
      'Đột biến vô nghĩa (nonsense): biến mã hóa amino acid thành mã kết thúc sớm.'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m1-04-a',
        title: 'Chẩn đoán dạng đột biến từ số liệu',
        problem: 'Một allele đột biến có cùng chiều dài với allele bình thường nhưng giảm 1 liên kết hydrogen. Nếu allele bình thường có $A = 400$, hỏi allele đột biến có bao nhiêu nucleotide loại A?',
        steps: ['Chiều dài không đổi ⇒ đột biến thay thế 1 cặp nucleotide.', 'Giảm 1 liên kết H ⇒ thay thế 1 cặp G–C (3 H) bằng 1 cặp A–T (2 H) ⇒ A tăng 1.'],
        answer: 'A = 401'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m1-04-a',
        question: 'Chất hóa học 5-BU thường gây đột biến điểm dạng nào?',
        options: ['Thay thế cặp A–T bằng G–C', 'Mất 1 cặp G–C', 'Thêm 1 cặp A–T', 'Đảo đoạn NST'],
        correctAnswer: 'A',
        explanation: '5-BU bắt cặp nhầm với G thay vì A nên sau 3 lần tái bản chuyển A–T thành G–C.'
      },
      {
        id: 'cp-bio12-m1-04-b',
        question: 'Đột biến nào dễ gây biến đổi toàn bộ trình tự amino acid kể từ vị trí đột biến đến cuối chuỗi?',
        options: ['Thay thế 1 cặp nu im lặng', 'Mất 1 cặp nu ở đầu vùng mã hóa', 'Thay thế 1 cặp nu ở cuối intron', 'Nhân đôi DNA bình thường'],
        correctAnswer: 'B',
        explanation: 'Mất 1 cặp nucleotide gây lệch khung đọc mã từ vị trí đó trở đi.'
      }
    ],
    orderIndex: 4,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-bio12-m1-05',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m1',
    lessonIds: ['bio12-kntt-l5'],
    outcomeIds: ['out-bio12-m1-05'],
    questionTypeIds: ['bio12-qt05'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Công nghệ di truyền & ứng dụng',
    objectives: ['Trình bày 3 bước cơ bản tạo sinh vật biến đổi gene bằng DNA tái tổ hợp.', 'Nêu các ứng dụng tiêu biểu và đánh giá khách quan lợi ích – rủi ro an toàn sinh học của GMO.'],
    content: [
      'Công nghệ DNA tái tổ hợp gồm 3 bước chính: (1) Tách DNA chứa gene cần chuyển và thể truyền (plasmid); (2) Cắt cả hai bằng cùng một loại enzyme cắt giới hạn (tạo đầu dính bổ sung) rồi nối lại nhờ DNA ligase để tạo DNA tái tổ hợp; (3) Đưa DNA tái tổ hợp vào tế bào nhận (vi khuẩn E. coli, nấm men, tế bào thực vật/động vật) và phân lập dòng tế bào chứa gene mong muốn.',
      'Ứng dụng nổi bật gồm: sản xuất insulin và hormone sinh trưởng người bằng vi khuẩn chuyển gene, tạo giống lúa vàng giàu tiền vitamin A (β-carotene), cây trồng kháng sâu bệnh (lúa, ngô Bt), và kỹ thuật PCR khuếch đại nhanh một đoạn DNA đặc hiệu.'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'Phải dùng CÙNG MỘT loại enzyme cắt giới hạn cho cả thể truyền và gene cần chuyển để khớp đầu dính.',
      'Thể truyền phổ biến: plasmid vi khuẩn, virus (thể thực khuẩn), NST nhân tạo.',
      'PCR sử dụng enzyme DNA polymerase chịu nhiệt (Taq polymerase).'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m1-05-a',
        title: 'Chọn đúng cặp enzyme tạo DNA tái tổ hợp',
        problem: 'Để gắn gene tổng hợp insulin người vào plasmid vi khuẩn E. coli, người ta sử dụng lần lượt hai loại enzyme nào?',
        steps: ['Bước 1: Cắt mở vòng plasmid và tách gene insulin bằng cùng 1 enzyme cắt giới hạn (restrictase).', 'Bước 2: Nối hai phân tử DNA có đầu dính bổ sung bằng enzyme DNA ligase.'],
        answer: 'Enzyme cắt giới hạn (restrictase) và DNA ligase'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m1-05-a',
        question: 'Phân tử nào thường dùng làm thể truyền để chuyển gene người vào vi khuẩn E. coli?',
        options: ['Plasmid', 'Ribosome', 'Màng nhân', 'Ty thể'],
        correctAnswer: 'A',
        explanation: 'Plasmid là phân tử DNA vòng nhỏ ngoài NST có khả năng tự nhân đôi độc lập trong vi khuẩn.'
      },
      {
        id: 'cp-bio12-m1-05-b',
        question: 'Enzyme nào chịu nhiệt được sử dụng trong kỹ thuật PCR?',
        options: ['Taq polymerase', 'DNA ligase', 'Pepsin', 'Amylase'],
        correctAnswer: 'A',
        explanation: 'Taq polymerase tách từ vi khuẩn chịu nhiệt Thermus aquaticus không bị biến tính ở ~94°C.'
      }
    ],
    orderIndex: 5,
    reviewStatus: 'source_checked'
  }
];
