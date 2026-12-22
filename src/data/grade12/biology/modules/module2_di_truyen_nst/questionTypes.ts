import type { CourseQuestionType } from '@/data/schema';

export const g12BiologyModule2QuestionTypes: CourseQuestionType[] = [
  {
    id: 'bio12-qt06',
    topicId: 'bio12-t02',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m2',
    lessonIds: ['bio12-kntt-l6'],
    outcomeIds: ['out-bio12-m2-01'],
    name: 'Dạng 6: Cấu trúc và chức năng của nhiễm sắc thể',
    slug: 'cau-truc-chuc-nang-nst',
    description: 'Nắm vững các bậc xoắn NST, thành phần nucleosome, vùng tâm động – đầu mút và vị trí quan sát rõ nhất hình thái NST.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Câu hỏi về số phân tử histone trong nucleosome, chiều dài đoạn DNA quấn hoặc các mức độ cuộn xoắn.',
      'Câu hỏi về vai trò tâm động, trình tự đầu mút (telomere) và kì phân bào quan sát NST rõ nhất.'
    ],
    solvingSteps: [
      'Xác định đúng bậc cấu trúc NST (sợi cơ bản 10 nm, sợi nhiễm sắc 30 nm, chromatid 700 nm...).',
      'Đối chiếu chức năng từng vùng đặc hiệu trên NST (ori, tâm động, telomere).',
      'Loại bỏ nhầm lẫn với DNA dạng vòng trần của sinh vật nhân sơ.'
    ],
    commonMistakes: [
      'Nhầm đường kính sợi cơ bản (10–11 nm) với sợi nhiễm sắc (30 nm).',
      'Nhầm vị trí quan sát hình thái NST đặc trưng nhất (kì giữa, KHÔNG phải kì trung gian).'
    ],
    subTypes: [
      { id: 'bio12-qt06-st-cau-truc-nst', name: 'Cấu trúc siêu hiển vi & nucleosome', example: 'Mỗi nucleosome gồm lõi có bao nhiêu phân tử histone?', targetQuestionCount: 8 },
      { id: 'bio12-qt06-st-chuc-nang-nst', name: 'Vùng chức năng & ý nghĩa cuộn xoắn', example: 'Vùng nào trên NST gắn với thoi phân bào để kéo chromatid về hai cực?', targetQuestionCount: 8 }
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
    id: 'bio12-qt07',
    topicId: 'bio12-t02',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m2',
    lessonIds: ['bio12-kntt-l7'],
    outcomeIds: ['out-bio12-m2-02'],
    name: 'Dạng 7: Học thuyết di truyền của Mendel',
    slug: 'hoc-thuyet-di-truyen-mendel',
    description: 'Giải nhanh các bài toán lai một và nhiều cặp tính trạng phân li độc lập bằng phương pháp tách từng cặp gene và quy tắc nhân xác suất.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu rõ "mỗi gene quy định một tính trạng, trội hoàn toàn, các cặp gene phân li độc lập".',
      'Yêu cầu tìm số loại giao tử, tỉ lệ kiểu gene/kiểu hình hoặc xác suất sinh cá thể mang kiểu hình cụ thể.'
    ],
    solvingSteps: [
      'Tách phép lai thành từng cặp gene độc lập (Aa × Aa, Bb × bb, ...).',
      'Tính riêng số loại và tỉ lệ kiểu gene/kiểu hình cho từng cặp.',
      'Nhân các kết quả riêng lại với nhau theo quy tắc phân li độc lập.'
    ],
    commonMistakes: [
      'Quên tính xác suất cặp kiểu gene dị hợp (VD: Aa×Aa cho AA=1/4, Aa=2/4, aa=1/4).',
      'Lập bảng Punnett 16 ô chậm và dễ sai thay vì tách cặp gene.'
    ],
    subTypes: [
      { id: 'bio12-qt07-st-phan-li', name: 'Quy luật phân li & cơ sở tế bào học', example: 'Lai Aa × Aa thu được tỉ lệ kiểu hình và kiểu gene thế nào?', targetQuestionCount: 8 },
      { id: 'bio12-qt07-st-phan-li-doc-lap', name: 'Lai nhiều cặp gene phân li độc lập', example: 'Phép lai AaBb × aaBb cho tỉ lệ kiểu hình A-B- là bao nhiêu?', targetQuestionCount: 8 }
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
    id: 'bio12-qt08',
    topicId: 'bio12-t02',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m2',
    lessonIds: ['bio12-kntt-l8'],
    outcomeIds: ['out-bio12-m2-03'],
    name: 'Dạng 8: Mở rộng học thuyết Mendel',
    slug: 'mo-rong-hoc-thuyet-mendel',
    description: 'Nhận diện trội không hoàn toàn (1:2:1), đồng trội (nhóm máu ABO), gene đa hiệu, tương tác bổ sung (9:7, 9:6:1) và cộng gộp.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Lai 1 cặp cho tỉ lệ KH 1:2:1 hoặc cá thể dị hợp biểu hiện đồng thời cả hai đặc điểm bố mẹ.',
      'Lai 2 cặp dị hợp ($AaBb \\times AaBb$) cho biến thể tỉ lệ 9:7, 9:6:1, 9:3:4 hoặc đường cong cộng gộp.'
    ],
    solvingSteps: [
      'Cộng tổng số tổ hợp tỉ lệ KH (4 → 1 cặp; 16 → 2 cặp).',
      'Nhận diện quy luật từ tỉ lệ (9:7 bổ sung; 15:1 hoặc phân bố liên tục cộng gộp; 1:2:1 trội không hoàn toàn).',
      'Áp dụng công thức tách cặp hoặc tổ hợp allele trội tương ứng.'
    ],
    commonMistakes: [
      'Nhầm nhóm máu AB là trội không hoàn toàn (đúng là ĐỒNG TRỘI).',
      'Nghĩ hai cặp gene tương tác luôn nằm trên cùng 1 NST.'
    ],
    subTypes: [
      { id: 'bio12-qt08-st-khong-ht-dong-troi', name: 'Trội không hoàn toàn, đồng trội & gene đa hiệu', example: 'Nhóm máu AB ở người là ví dụ điển hình của hiện tượng nào?', targetQuestionCount: 8 },
      { id: 'bio12-qt08-st-tuong-tac-gene', name: 'Tương tác bổ sung & tương tác cộng gộp', example: 'Phép lai AaBb × AaBb cho 9 đỏ : 7 trắng phản ánh quy luật nào?', targetQuestionCount: 8 }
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
    id: 'bio12-qt09',
    topicId: 'bio12-t02',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m2',
    lessonIds: ['bio12-kntt-l9'],
    outcomeIds: ['out-bio12-m2-04'],
    name: 'Dạng 9: Di truyền giới tính và liên kết với giới tính',
    slug: 'di-truyen-lien-ket-gioi-tinh',
    description: 'Hiểu đặc điểm di truyền chéo (gene trên X), di truyền thẳng (gene trên Y) và tính xác suất sinh con trai/gái mắc bệnh liên kết X.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đề nêu rõ gene nằm trên vùng không tương đồng của NST X hoặc Y.',
      'Bài hỏi đặc điểm phép lai thuận nghịch khác nhau hoặc loài chim/bướm (ZZ/ZW).'
    ],
    solvingSteps: [
      'Xác định hệ giới tính của loài (XX/XY hay ZZ/ZW).',
      'Viết đúng kiểu gene theo giới ($X^A X^a$, $X^a Y$ hoặc $Z^A Z^a$, $Z^a W$).',
      'Tính riêng tỉ lệ trong TOÀN BỘ đời con hay trong riêng từng giới (con trai/con gái).'
    ],
    commonMistakes: [
      'Nhầm "50% số con trai bị bệnh" với "50% tổng số con bị bệnh".',
      'Nghĩ bố bị bệnh lặn trên X sẽ truyền bệnh trực tiếp cho con trai (thực tế bố truyền Y cho con trai!).'
    ],
    subTypes: [
      { id: 'bio12-qt09-st-co-che-gt', name: 'Cơ chế xác định giới tính & di truyền chéo/thẳng', example: 'Ở chim và bướm, giới dị giao tử là giới nào?', targetQuestionCount: 8 },
      { id: 'bio12-qt09-st-xac-suat-x', name: 'Tính xác suất gene trên NST X', example: 'Mẹ $X^A X^a \\times$ bố $X^A Y$: xác suất sinh con trai mắc bệnh $X^a Y$ là bao nhiêu?', targetQuestionCount: 8 }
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
    id: 'bio12-qt10',
    topicId: 'bio12-t02',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m2',
    lessonIds: ['bio12-kntt-l10'],
    outcomeIds: ['out-bio12-m2-05'],
    name: 'Dạng 10: Liên kết gene và hoán vị gene',
    slug: 'lien-ket-gene-va-hoan-vi-gene',
    description: 'Giải bài toán giao tử liên kết/hoán vị, xác định tần số hoán vị từ phép lai phân tích và tính tỉ lệ kiểu hình $F_2$ khi hoán vị hai bên.',
    difficulty: 'hard',
    examFrequency: 'high',
    recognitionSigns: [
      'Kiểu gene viết dạng $\\frac{AB}{ab}$ hoặc $\\frac{Ab}{aB}$, kèm tần số hoán vị $f$ hoặc số lượng cá thể đời con lai phân tích.',
      'Kết quả lai cho 4 kiểu hình không theo tỉ lệ 1:1:1:1 (có 2 lớp lớn, 2 lớp nhỏ).'
    ],
    solvingSteps: [
      'Xác định giao tử liên kết (bằng nhau, chiếm $(1-f)/2$) và giao tử hoán vị (bằng nhau, chiếm $f/2$).',
      'Với phép lai hai bên có hoán vị, tính riêng $ab/ab$ trước rồi suy ra $A\\text{-}B\\text{-} = 0{,}5 + ab/ab$.',
      'Kiểm tra lại $0 < f \\le 50\\%$.'
    ],
    commonMistakes: [
      'Quên chia 2 cho $f$ khi viết tỉ lệ từng giao tử hoán vị.',
      'Áp nhầm công thức $A\\text{-}B\\text{-} = 0{,}5 + ab/ab$ khi phép lai không phải là dị hợp 2 cặp × dị hợp 2 cặp.'
    ],
    subTypes: [
      { id: 'bio12-qt10-st-lien-ket', name: 'Liên kết gene hoàn toàn & cơ sở tế bào học', example: 'Phép lai $\\frac{AB}{ab} \\times \\frac{ab}{ab}$ liên kết hoàn toàn cho tỉ lệ nào?', targetQuestionCount: 8 },
      { id: 'bio12-qt10-st-hoan-vi', name: 'Tính tần số & tỉ lệ kiểu hình hoán vị gene', example: 'Cá thể $\\frac{AB}{ab}$ có $f = 20\\%$ tạo ra giao tử $Ab$ tỉ lệ bao nhiêu?', targetQuestionCount: 8 }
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
    id: 'bio12-qt11',
    topicId: 'bio12-t02',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m2',
    lessonIds: ['bio12-kntt-l11'],
    outcomeIds: ['out-bio12-m2-06'],
    name: 'Dạng 11: Đột biến NST & di truyền y học người',
    slug: 'dot-bien-nst-va-pha-he',
    description: 'Nhận biết 4 dạng đột biến cấu trúc, thể lệch bội/đa bội tiêu biểu ở người và đọc sơ đồ phả hệ xác định quy luật di truyền.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Bài nêu biến đổi trình tự đoạn NST (ABCDE → ABDE) hoặc công thức $2n+1, 2n-1, 3n, 4n$.',
      'Bài cho mô tả gia đình nhiều thế hệ yêu cầu kết luận gene trội/lặn, NST thường/X.'
    ],
    solvingSteps: [
      'Với đột biến NST: đếm số lượng đoạn/cặp NST để phân loại cấu trúc hay số lượng.',
      'Với phả hệ: tìm cặp bố mẹ GIỐNG nhau sinh con KHÁC họ (quy luật: khác bố mẹ ⇒ tính trạng lặn).',
      'Loại trừ giới tính bằng con gái bệnh (nếu bố bình thường mà con gái bệnh ⇒ chắc chắn NST thường).'
    ],
    commonMistakes: [
      'Nhầm hội chứng Turner ($XO$, 45 NST) với Down ($3$ NST 21, 47 NST).',
      'Cho rằng thể tam bội ($3n$) hữu thụ sinh sản hữu tính bình thường.'
    ],
    subTypes: [
      { id: 'bio12-qt11-st-dot-bien-nst', name: 'Đột biến cấu trúc & số lượng NST', example: 'Hội chứng Down ở người thuộc dạng đột biến nào?', targetQuestionCount: 8 },
      { id: 'bio12-qt11-st-pha-he', name: 'Phân tích phả hệ di truyền y học người', example: 'Bố mẹ bình thường sinh con gái mắc bệnh ⇒ quy luật di truyền nào?', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'table'],
      masteryHoldoutCount: 2
    }
  }
];
