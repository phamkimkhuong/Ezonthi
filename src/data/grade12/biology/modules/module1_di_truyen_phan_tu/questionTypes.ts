import type { CourseQuestionType } from '@/data/schema';

export const g12BiologyModule1QuestionTypes: CourseQuestionType[] = [
  {
    id: 'bio12-qt01',
    topicId: 'bio12-t01',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m1',
    lessonIds: ['bio12-kntt-l1'],
    outcomeIds: ['out-bio12-m1-01'],
    name: 'Dạng 1: DNA và cơ chế tái bản DNA',
    slug: 'dna-va-co-che-tai-ban',
    description: 'Nhận diện cấu trúc xoắn kép DNA, vai trò từng enzyme tái bản và giải bài toán chiều dài, số nucleotide, liên kết hydrogen, số DNA con.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Bài hỏi về nguyên tắc bổ sung (A=T, G=C), liên kết hydrogen (H = 2A + 3G), chiều tổng hợp mạch mới.',
      'Bài toán cho 1 phân tử DNA tái bản k lần và hỏi số DNA con, số nucleotide môi trường cung cấp.'
    ],
    solvingSteps: [
      'Xác định đại lượng đã cho (A, G, N, L, H hay số lần tái bản k).',
      'Áp dụng công thức bổ sung và nhân đôi tương ứng.',
      'Kiểm tra đơn vị (Å hay nm; tổng cả hai mạch hay một mạch) trước khi chọn đáp án.'
    ],
    commonMistakes: [
      'Quên trừ 1 khi tính nucleotide môi trường cung cấp: N_mt = N × (2^k - 1).',
      'Đếm sai số DNA con có mang mạch cũ (luôn bằng 2, không phụ thuộc k).'
    ],
    subTypes: [
      { id: 'bio12-qt01-st-co-che', name: 'Cấu trúc DNA & cơ chế tái bản', example: 'Enzyme nào nối các đoạn Okazaki trên mạch tổng hợp gián đoạn?', targetQuestionCount: 8 },
      { id: 'bio12-qt01-st-tinh-toan', name: 'Tính toán nucleotide & nhân đôi DNA', example: 'Một DNA có N = 2400 tái bản 3 lần cần môi trường cung cấp bao nhiêu nucleotide?', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'equation'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'bio12-qt02',
    topicId: 'bio12-t01',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m1',
    lessonIds: ['bio12-kntt-l2'],
    outcomeIds: ['out-bio12-m1-02'],
    name: 'Dạng 2: Gene, truyền đạt thông tin di truyền & hệ gene',
    slug: 'gene-phien-ma-dich-ma',
    description: 'Phân biệt cấu trúc gene nhân sơ/nhân thực, đọc trình tự mRNA từ DNA, nắm tính chất mã di truyền và tính nhanh số codon, amino acid.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho mạch mã gốc 3\'→5\' hoặc mạch bổ sung 5\'→3\' yêu cầu viết mRNA hoặc anticodon.',
      'Bài hỏi đặc điểm mã di truyền (thoái hóa, phổ biến, đặc hiệu) hoặc tính số amino acid.'
    ],
    solvingSteps: [
      'Kiểm tra chiều và vai trò mạch DNA (khuôn 3\'→5\' hay mã hóa 5\'→3\').',
      'Chuyển sang mRNA chiều 5\'→3\' (chú ý U thay T).',
      'Nếu tính số amino acid, loại bỏ codon kết thúc (UAA, UAG, UGA).'
    ],
    commonMistakes: [
      'Phiên mã nhầm từ mạch mã hóa thay vì mạch khuôn 3\'→5\'.',
      'Quên trừ 1 codon kết thúc không mã hóa amino acid.'
    ],
    subTypes: [
      { id: 'bio12-qt02-st-co-che', name: 'Cấu trúc gene, mã di truyền & hệ gene', example: 'Đặc điểm nào cho thấy mã di truyền có tính thoái hóa?', targetQuestionCount: 8 },
      { id: 'bio12-qt02-st-trinh-tu', name: 'Phiên mã, dịch mã & tính số amino acid', example: 'mRNA dài 1500 nucleotide tổng hợp được chuỗi polypeptide gồm bao nhiêu amino acid?', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'equation'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'bio12-qt03',
    topicId: 'bio12-t01',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m1',
    lessonIds: ['bio12-kntt-l3'],
    outcomeIds: ['out-bio12-m1-03'],
    name: 'Dạng 3: Điều hoà biểu hiện gene (Operon lac)',
    slug: 'dieu-hoa-bieu-hien-gene-operon-lac',
    description: 'Hiểu rõ cấu tạo operon lac (P, O, Z, Y, A), vai trò gene điều hòa lacI và cơ chế đóng/mở phiên mã theo nồng độ lactose.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Câu hỏi nêu điều kiện môi trường "có lactose" / "không có lactose" ở vi khuẩn E. coli.',
      'Bài hỏi hậu quả khi đột biến mất/hỏng ở vùng P, vùng O, gene lacI hoặc gene cấu trúc Z, Y, A.'
    ],
    solvingSteps: [
      'Xác định vị trí đột biến hoặc trạng thái môi trường (có/không có lactose).',
      'Kiểm tra xem protein ức chế có bám được vào vùng vận hành O hay không.',
      'Kiểm tra RNA polymerase có bám được vào P và đi qua O để phiên mã Z–Y–A hay không.'
    ],
    commonMistakes: [
      'Nghĩ rằng đột biến ở vùng P vẫn phiên mã bình thường khi có lactose.',
      'Nhầm đột biến ở gene Z làm ngừng phiên mã gene Y và A.'
    ],
    subTypes: [
      { id: 'bio12-qt03-st-co-che-lac', name: 'Cấu tạo & cơ chế đóng/mở operon lac', example: 'Khi môi trường có lactose, chất cảm ứng allolactose gắn vào thành phần nào?', targetQuestionCount: 8 },
      { id: 'bio12-qt03-st-dot-bien-lac', name: 'Dự đoán hậu quả đột biến operon lac', example: 'Nếu vùng vận hành O bị đột biến không bám được protein ức chế thì điều gì xảy ra?', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'bio12-qt04',
    topicId: 'bio12-t01',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m1',
    lessonIds: ['bio12-kntt-l4'],
    outcomeIds: ['out-bio12-m1-04'],
    name: 'Dạng 4: Đột biến gene',
    slug: 'dot-bien-gene',
    description: 'Nhận biết dạng đột biến thay thế, mất, thêm 1 cặp nucleotide; phân tích cơ chế 5-BU, tia UV và tính biến đổi H, chiều dài, amino acid.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề cho sự thay đổi chiều dài DNA hoặc số liên kết hydrogen sau đột biến điểm.',
      'Đề hỏi hậu quả của đột biến thay thế so với mất/thêm (dịch khung) đối với protein.'
    ],
    solvingSteps: [
      'So sánh chiều dài ($L$) và số liên kết $H$ trước–sau đột biến.',
      'Nếu $L$ không đổi ⇒ thay thế; nếu $L$ giảm $3{,}4\\text{ Å}$ ⇒ mất 1 cặp; tăng $3{,}4\\text{ Å}$ ⇒ thêm 1 cặp.',
      'Đối chiếu $\\Delta H$ để kết luận cặp nào thay cặp nào.'
    ],
    commonMistakes: [
      'Nhầm thay thế A–T bằng T–A làm đổi số liên kết H (thực tế $\\Delta H = 0$).',
      'Cho rằng mọi đột biến gene đều có hại đối với thể đột biến.'
    ],
    subTypes: [
      { id: 'bio12-qt04-st-co-che-db', name: 'Phân loại, cơ chế phát sinh & hậu quả đột biến', example: 'Tác nhân 5-BU gây dạng đột biến thay thế nào?', targetQuestionCount: 8 },
      { id: 'bio12-qt04-st-bien-doi-so-lieu', name: 'Tính biến đổi chiều dài & liên kết H', example: 'Đột biến làm gene không đổi chiều dài nhưng tăng 1 liên kết H là dạng gì?', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'equation'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'bio12-qt05',
    topicId: 'bio12-t01',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m1',
    lessonIds: ['bio12-kntt-l5'],
    outcomeIds: ['out-bio12-m1-05'],
    name: 'Dạng 5: Công nghệ di truyền & ứng dụng',
    slug: 'cong-nghe-di-truyen',
    description: 'Nhận biết các bước tạo DNA tái tổ hợp, chức năng enzyme cắt/nối, thể truyền, PCR và ứng dụng y học – nông nghiệp.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Câu hỏi nêu thứ tự các bước tạo DNA tái tổ hợp hoặc tên enzyme cắt giới hạn/nối.',
      'Câu hỏi về sinh vật biến đổi gene (GMO), sản xuất insulin người ở E. coli, giống lúa giàu β-carotene.'
    ],
    solvingSteps: [
      'Xác định kỹ thuật đang hỏi (tạo DNA tái tổ hợp, PCR, chỉnh sửa gene hay tạo sinh vật biến đổi gene).',
      'Đối chiếu đúng vai trò công cụ sinh học (restriction enzyme, DNA ligase, plasmid, Taq polymerase).',
      'Loại bỏ các khẳng định sai bản chất (ví dụ cắt ngẫu nhiên hoặc bỏ qua thể truyền).'
    ],
    commonMistakes: [
      'Nhầm DNA ligase (nối) với enzyme cắt giới hạn (cắt).',
      'Nhầm tạo DNA tái tổ hợp với lai hữu tính truyền thống.'
    ],
    subTypes: [
      { id: 'bio12-qt05-st-quy-trinh', name: 'Nguyên lí tạo DNA tái tổ hợp & PCR', example: 'Enzyme cắt giới hạn và DNA ligase thực hiện vai trò gì?', targetQuestionCount: 8 },
      { id: 'bio12-qt05-st-ung-dung', name: 'Ứng dụng sinh vật biến đổi gene & đạo đức', example: 'Sản xuất insulin người nhờ vi khuẩn E. coli thuộc ứng dụng công nghệ nào?', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text'],
      masteryHoldoutCount: 2
    }
  }
];
