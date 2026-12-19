import type { CourseQuestionType } from '@/data/schema';

export const g12ChemistryModule6QuestionTypes: CourseQuestionType[] = [
  {
    id: 'chem12-qt13',
    topicId: 'chem12-t06',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m6',
    lessonIds: ['chem12-kntt-l13'],
    outcomeIds: ['out-chem12-m6-01'],
    name: 'Dạng 13: Cấu tạo và liên kết kim loại',
    slug: 'cau-tao-va-lien-ket-kim-loai',
    description: 'Mô tả cấu hình electron lớp ngoài, kiểu mạng tinh thể kim loại và bản chất liên kết kim loại.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu số electron lớp ngoài cùng (1–3 e), cation kim loại, electron tự do, mạng lập phương tâm khối/tâm diện/lục phương chặt khít.'
    ],
    solvingSteps: [
      'Xác định đặc điểm chung của nguyên tử kim loại: bán kính tương đối lớn, ít electron hoá trị (1–3 e), dễ nhường e.',
      'Giải thích liên kết kim loại là lực hút tĩnh điện giữa các cation kim loại ở nút mạng và các electron hoá trị tự do.',
      'Phân biệt độ đặc khít của ba kiểu mạng tinh thể: BCC ($68\\%$), FCC và HCP ($74\\%$).'
    ],
    commonMistakes: [
      'Nhầm liên kết kim loại là liên kết cộng hoá trị hoặc liên kết ion.',
      'Quên rằng H, He, B không phải kim loại dù ít electron lớp ngoài.'
    ],
    subTypes: [
      { id: 'chem12-qt13-st-metal-atom-bond', name: 'Cấu tạo nguyên tử và liên kết kim loại', example: 'Nhận diện liên kết kim loại và electron tự do.', targetQuestionCount: 8 },
      { id: 'chem12-qt13-st-crystal-lattice', name: 'Các kiểu mạng tinh thể kim loại', example: 'So sánh lập phương tâm khối, lập phương tâm diện và lục phương chặt khít.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'diagram'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'chem12-qt14',
    topicId: 'chem12-t06',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m6',
    lessonIds: ['chem12-kntt-l14'],
    outcomeIds: ['out-chem12-m6-02'],
    name: 'Dạng 14: Tính chất vật lí và hoá học kim loại',
    slug: 'tinh-chat-vat-li-va-hoa-hoc-kim-loai',
    description: 'So sánh 4 tính chất vật lí chung, các kim loại có thông số cực trị và phản ứng của kim loại với phi kim, nước, acid, dung dịch muối.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề hỏi kim loại dẫn điện tốt nhất, dẻo nhất, cứng nhất, nhẹ nhất, nóng chảy cao nhất/thấp nhất.',
      'Đề yêu cầu tính lượng khí $\\text{H}_2$, muối tạo thành hoặc độ tăng/giảm khối lượng thanh kim loại nhúng vào dung dịch muối.'
    ],
    solvingSteps: [
      'Nhớ 4 tính chất vật lí chung (dẻo, dẫn điện, dẫn nhiệt, ánh kim) đều do electron tự do; các tính chất riêng (khối lượng riêng, độ cứng, $t^\\circ_{\\text{nc}}$) phụ thuộc mạng tinh thể và liên kết.',
      'Kiểm tra ngoại lệ thụ động hoá: Fe, Al, Cr thụ động trong $\\text{HNO}_3$ đặc nguội và $\\text{H}_2\\text{SO}_4$ đặc nguội.',
      'Áp dụng bảo toàn electron và tăng giảm khối lượng $\\Delta m = |m_{\\text{bám}} - m_{\\text{tan}}|$ khi giải bài toán.'
    ],
    commonMistakes: [
      'Cho rằng đồng phản ứng được với dung dịch $\\text{HCl}$ loãng.',
      'Nhầm sắt tác dụng với $\\text{Cl}_2$ tạo $\\text{FeCl}_2$ thay vì $\\text{FeCl}_3$.'
    ],
    subTypes: [
      { id: 'chem12-qt14-st-physical-extremes', name: 'Tính chất vật lí chung và các kim loại cực trị', example: 'Ag > Cu > Au > Al > Fe; W nóng chảy cao nhất; Hg lỏng; Cr cứng nhất.', targetQuestionCount: 8 },
      { id: 'chem12-qt14-st-chemical-reactions', name: 'Tính khử của kim loại và bài toán phản ứng', example: 'Fe + $\\text{Cl}_2$, Fe + $\\text{H}_2\\text{SO}_4$, tăng giảm khối lượng với $\\text{CuSO}_4$.', targetQuestionCount: 8 }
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
    id: 'chem12-qt15',
    topicId: 'chem12-t06',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m6',
    lessonIds: ['chem12-kntt-l15'],
    outcomeIds: ['out-chem12-m6-03'],
    name: 'Dạng 15: Kim loại tự nhiên và phương pháp tách',
    slug: 'kim-loai-tu-nhien-va-phuong-phap-tach',
    description: 'Nhận biết quặng kim loại phổ biến, chọn đúng phương pháp tách (nhiệt luyện, thủy luyện, điện phân nóng chảy) và lợi ích tái chế.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu quặng bauxite, hematite, magnetite, pyrite, sphalerite, cryolite hoặc 3 phương pháp điều chế kim loại.'
    ],
    solvingSteps: [
      'Xác định độ hoạt động của kim loại: mạnh (IA, IIA, Al) → điện phân nóng chảy; trung bình/yếu (Zn, Fe, Sn, Pb, Cu) → nhiệt luyện; yếu (Cu, Ag, Au) → thủy luyện.',
      'Viết phương trình tách: khử oxide bằng C/CO/Al hoặc đẩy ion bằng Fe/Zn hoặc điện phân nóng chảy.',
      'Áp dụng bảo toàn nguyên tố và hiệu suất / hàm lượng quặng khi tính toán.'
    ],
    commonMistakes: [
      'Dùng CO để khử $\\text{Al}_2\\text{O}_3$ hoặc $\\text{MgO}$ sản xuất kim loại.',
      'Nhầm công thức quặng hematite ($\\text{Fe}_2\\text{O}_3$) với magnetite ($\\text{Fe}_3\\text{O}_4$).'
    ],
    subTypes: [
      { id: 'chem12-qt15-st-ores-methods', name: 'Quặng tự nhiên và chọn phương pháp tách kim loại', example: 'Bauxite, hematite và phân biệt nhiệt luyện – thủy luyện – điện phân nóng chảy.', targetQuestionCount: 8 },
      { id: 'chem12-qt15-st-extraction-calc', name: 'Tính toán luyện kim và tái chế kim loại', example: 'Khử $\\text{Fe}_2\\text{O}_3$ bằng CO, điện phân $\\text{Al}_2\\text{O}_3$ kèm hiệu suất.', targetQuestionCount: 8 }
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
    id: 'chem12-qt16',
    topicId: 'chem12-t06',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m6',
    lessonIds: ['chem12-kntt-l16'],
    outcomeIds: ['out-chem12-m6-04'],
    name: 'Dạng 16: Hợp kim',
    slug: 'hop-kim',
    description: 'Nắm khái niệm hợp kim, sự thay đổi tính chất cơ – lí so với kim loại nguyên chất và thành phần các hợp kim quan trọng.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu gang, thép, thép không gỉ (inox), duralumin, đồng thau, đồng thanh, hỗn hống hoặc so sánh độ cứng/dẫn điện.'
    ],
    solvingSteps: [
      'Xác định nguyên tố chính và nguyên tố pha thêm trong hợp kim.',
      'Giải thích biến dạng mạng tinh thể làm cản trở sự trượt (tăng độ cứng) và tán xạ electron (giảm dẫn điện).',
      'Phân biệt hàm lượng carbon trong gang ($2$–$5\\%$) và thép ($<2\\%$).'
    ],
    commonMistakes: [
      'Nhầm thành phần đồng thau (Cu–Zn) với đồng thanh (Cu–Sn).',
      'Nghĩ hợp kim luôn dẫn điện tốt hơn kim loại nguyên chất thành phần.'
    ],
    subTypes: [
      { id: 'chem12-qt16-st-alloy-props', name: 'Khái niệm và tính chất cơ – lí của hợp kim', example: 'Độ cứng tăng, nhiệt độ nóng chảy và độ dẫn điện thường giảm.', targetQuestionCount: 8 },
      { id: 'chem12-qt16-st-common-alloys', name: 'Thành phần và ứng dụng hợp kim phổ biến', example: 'Gang, thép, inox, duralumin, đồng thau, đồng thanh.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'table'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'chem12-qt17',
    topicId: 'chem12-t06',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m6',
    lessonIds: ['chem12-kntt-l17'],
    outcomeIds: ['out-chem12-m6-05'],
    name: 'Dạng 17: Sự ăn mòn kim loại',
    slug: 'su-an-mon-kim-loai',
    description: 'Phân biệt ăn mòn hoá học với ăn mòn điện hoá, 3 điều kiện ăn mòn điện hoá và các phương pháp bảo vệ kim loại (bề mặt, điện hoá).',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu sắt thép gỉ trong không khí ẩm, gắn khối kẽm (Zn) vào vỏ tàu biển, tôn mạ kẽm bị trầy, sắt tây (mạ Sn) bị xước.'
    ],
    solvingSteps: [
      'Kiểm tra đủ 3 điều kiện ăn mòn điện hoá: (1) 2 điện cực khác bản chất, (2) tiếp xúc điện, (3) cùng nhúng trong dung dịch chất điện li.',
      'Xác định cực anode (−): kim loại hoạt động mạnh hơn sẽ bị oxi hoá (bị ăn mòn trước).',
      'Chọn phương pháp chống ăn mòn: bảo vệ bề mặt (sơn, mạ, bôi dầu) hoặc bảo vệ điện hoá (gắn kim loại mạnh hơn làm vật hi sinh).'
    ],
    commonMistakes: [
      'Nghĩ khi lớp mạ thiếc (sắt tây) bị trầy xước thì thiếc bị ăn mòn trước sắt.',
      'Cho rằng sắt gỉ ngoài trời mưa là ăn mòn hoá học thuần túy.'
    ],
    subTypes: [
      { id: 'chem12-qt17-st-chem-vs-electrochem', name: 'Phân biệt ăn mòn hoá học và ăn mòn điện hoá', example: 'Kiểm tra 3 điều kiện ăn mòn điện hoá của gang, thép, Zn–Cu.', targetQuestionCount: 8 },
      { id: 'chem12-qt17-st-protection', name: 'Phương pháp chống ăn mòn và bảo vệ điện hoá', example: 'Gắn khối Zn bảo vệ vỏ tàu biển, tôn mạ Zn vs sắt tây mạ Sn.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'diagram'],
      masteryHoldoutCount: 2
    }
  }
];
