import type { TheoryBlock } from '@/data/schema';

export const bio12Module2Theory: TheoryBlock[] = [
  {
    id: 'tb-bio12-m2-01',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m2',
    lessonIds: ['bio12-kntt-l6'],
    outcomeIds: ['out-bio12-m2-01'],
    questionTypeIds: ['bio12-qt06'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Cấu trúc và chức năng của nhiễm sắc thể',
    objectives: ['Trình bày cấu tạo nucleosome và các mức độ đóng xoắn của NST sinh vật nhân thực.', 'Giải thích được chức năng của NST trong việc lưu giữ, bảo quản và truyền đạt thông tin di truyền.'],
    content: [
      'Ở sinh vật nhân thực, mỗi NST được cấu tạo từ phân tử DNA mạch kép thẳng liên kết chặt chẽ với protein histone. Đơn vị cấu tạo cơ bản là nucleosome: gồm lõi 8 phân tử histone được một đoạn DNA dài khoảng 146 cặp nucleotide quấn quanh 1¾ vòng.',
      'Sợi nhiễm sắc tiếp tục cuộn xoắn nhiều bậc giúp xếp gọn DNA rất dài vào trong nhân tế bào nhỏ bé. NST đóng xoắn cực đại ở kì giữa nguyên phân (là thời điểm quan sát rõ hình thái, số lượng NST nhất). Ba trình tự DNA thiết yếu giúp NST hoạt động bền vững gồm: điểm khởi đầu tái bản (ori), tâm động (centromere) và đầu mút (telomere).'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'Nucleosome: 8 phân tử histone + ~146 cặp nu quấn 1¾ vòng.',
      'Tâm động: vị trí gắn vi ống thoi phân bào giúp phân li đều NST về tế bào con.',
      'Đầu mút (telomere): bảo vệ NST không bị dính vào nhau và ngăn mất thông tin gene qua các lần tái bản.'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m2-01-a',
        title: 'Xác định thời điểm quan sát NST',
        problem: 'Để lập công thức bộ NST (karyotype) người nhằm phát hiện hội chứng Down, bác sĩ chọn tế bào đang ở kì nào?',
        steps: ['Cần quan sát rõ nhất hình dạng và kích thước từng cặp NST.', 'NST đóng xoắn cực đại ở kì giữa (metaphase) nên tách bạch rõ ràng nhất.'],
        answer: 'Kì giữa nguyên phân'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m2-01-a',
        question: 'Lõi của mỗi nucleosome chứa bao nhiêu phân tử protein histone?',
        options: ['4', '6', '8', '12'],
        correctAnswer: 'C',
        explanation: 'Lõi nucleosome gồm 8 phân tử histone (4 cặp H2A, H2B, H3, H4).'
      },
      {
        id: 'cp-bio12-m2-01-b',
        question: 'Cấu trúc nào nằm ở hai đầu mút giúp bảo vệ NST không bị dính nối bất thường?',
        options: ['Telomere (trình tự đầu mút)', 'Tâm động', 'Vùng mã hóa intron', 'Ribosome'],
        correctAnswer: 'A',
        explanation: 'Telomere che chắn hai đầu DNA mạch thẳng của NST nhân thực.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-bio12-m2-02',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m2',
    lessonIds: ['bio12-kntt-l7'],
    outcomeIds: ['out-bio12-m2-02'],
    questionTypeIds: ['bio12-qt07'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Học thuyết di truyền của Mendel',
    objectives: ['Giải thích được cơ sở tế bào học của quy luật phân li và phân li độc lập.', 'Thành thạo phương pháp nhân xác suất từng cặp gene cho phép lai ≥ 2 cặp tính trạng.'],
    content: [
      'Quy luật phân li phát biểu: mỗi tính trạng do một cặp allele quy định; khi giảm phân, hai allele phân li đồng đều về giao tử nên mỗi giao tử chỉ chứa 1 allele (1/2 A : 1/2 a từ cơ thể Aa).',
      'Quy luật phân li độc lập xảy ra khi các cặp gene nằm trên các cặp NST tương đồng khác nhau: sự phân li của cặp allele này không phụ thuộc vào cặp allele khác. Nhờ đó, phép lai nhiều cặp gene luôn tách được thành tích các phép lai 1 cặp độc lập.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-bio12-m2-02-1',
        label: 'Quy tắc nhân với n cặp gene phân li độc lập',
        expression: 'N_{\\text{giao tử}} = 2^n, \\quad P(\\text{tổng hợp}) = P_1 \\cdot P_2 \\cdots P_n',
        variables: [{ symbol: 'n', meaning: 'số cặp gene dị hợp' }, { symbol: 'P_i', meaning: 'tỉ lệ KH hoặc KG của cặp gene thứ i' }],
        conditions: ['Các gene nằm trên các cặp NST khác nhau, giảm phân bình thường']
      }
    ],
    keyPoints: [
      'Aa × Aa → KG: 1/4 AA : 2/4 Aa : 1/4 aa; KH (trội hoàn toàn): 3/4 trội : 1/4 lặn.',
      'Aa × aa (lai phân tích) → 1/2 Aa : 1/2 aa (tỉ lệ 1:1).',
      'Đề kiểm tra kiểu gene cá thể trội dùng phép lai phân tích (lai với đồng hợp lặn).'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m2-02-a',
        title: 'Nhân xác suất nhanh cho lai 3 cặp gene',
        problem: 'Cho phép lai $AaBbDd \\times aaBbdd$ (trội hoàn toàn, phân li độc lập). Tìm tỉ lệ đời con có kiểu hình trội cả 3 tính trạng ($A\\text{-}B\\text{-}D\\text{-}$).',
        steps: ['Tách 3 cặp: $Aa \\times aa \\to 1/2\\,A\\text{-}$; $Bb \\times Bb \\to 3/4\\,B\\text{-}$; $Dd \\times dd \\to 1/2\\,D\\text{-}$.', 'Nhân lại: $(1/2) \\times (3/4) \\times (1/2) = 3/16$.'],
        answer: '3/16'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m2-02-a',
        question: 'Cơ thể có kiểu gene $AaBBddEe$ giảm phân bình thường tạo tối đa bao nhiêu loại giao tử?',
        options: ['4', '8', '16', '2'],
        correctAnswer: 'A',
        explanation: 'Có 2 cặp dị hợp ($Aa$ và $Ee$) ⇒ $2^2 = 4$ loại giao tử.'
      },
      {
        id: 'cp-bio12-m2-02-b',
        question: 'Để kiểm tra một cá thể đậu Hà Lan hoa đỏ có thuần chủng hay không, Mendel thực hiện phép lai gì?',
        options: ['Lai phân tích với cây hoa trắng (aa)', 'Tự thụ phấn với cây khác loài', 'Lai với cây hoa đỏ đồng hợp AA', 'Chiếu tia phóng xạ'],
        correctAnswer: 'A',
        explanation: 'Lai phân tích (× aa): đồng tính đỏ ⇒ AA; phân tính 1:1 ⇒ Aa.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-bio12-m2-03',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m2',
    lessonIds: ['bio12-kntt-l8'],
    outcomeIds: ['out-bio12-m2-03'],
    questionTypeIds: ['bio12-qt08'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Mở rộng học thuyết Mendel',
    objectives: ['Phân biệt trội không hoàn toàn, đồng trội, tính đa hiệu của gene và tương tác gene.', 'Tính nhanh kết quả phép lai tương tác bổ sung (9:7, 9:6:1) và tương tác cộng gộp.'],
    content: [
      'Trội không hoàn toàn xảy ra khi cá thể dị hợp có kiểu hình trung gian giữa bố và mẹ thuần chủng (ví dụ hoa mõm chó Aa màu hồng, tỉ lệ KH 1:2:1). Đồng trội xảy ra khi cả hai allele đều biểu hiện sản phẩm rõ rệt ở thể dị hợp (ví dụ nhóm máu AB: $I^A I^B$).',
      'Tương tác giữa sản phẩm của các gene không allele gồm hai kiểu chính: tương tác bổ sung (2 hay nhiều gene cùng góp phần tạo một con đường sinh hóa → tỉ lệ 9:7, 9:6:1, 9:3:4...) và tương tác cộng gộp (mỗi allele trội đóng góp mức độ như nhau vào tính trạng số lượng như màu da, chiều cao, trọng lượng hạt).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-bio12-m2-03-1',
        label: 'Tỉ lệ có đúng k allele trội ở phép lai n cặp dị hợp',
        expression: 'P(k\\text{ trội}) = \\frac{C_{2n}^k}{2^{2n}}',
        variables: [{ symbol: 'n', meaning: 'số cặp gene dị hợp ở cả bố và mẹ' }, { symbol: 'k', meaning: 'số allele trội cần tính' }],
        conditions: ['Các cặp gene phân li độc lập, vai trò allele trội tương đương nhau']
      }
    ],
    keyPoints: [
      '9:7 = 9 A-B- : 7 (A-bb + aaB- + aabb).',
      '9:6:1 = 9 A-B- : 6 (A-bb + aaB-) : 1 aabb.',
      'Một gene chi phối nhiều tính trạng gọi là gene đa hiệu (ví dụ gene quy định β-globin đột biến gây hồng cầu hình liềm kèm nhiều rối loạn).'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m2-03-a',
        title: 'Tính xác suất trong tương tác bổ sung',
        problem: 'Một loài hoa có $A\\text{-}B\\text{-}$ đỏ, còn lại trắng. Cho $AaBb \\times Aabb$. Tìm tỉ lệ hoa đỏ ở đời con.',
        steps: ['Tách cặp: $Aa \\times Aa \\to 3/4\\,A\\text{-}$; $Bb \\times bb \\to 1/2\\,B\\text{-}$.', 'Tỉ lệ đỏ ($A\\text{-}B\\text{-}$) $= (3/4)(1/2) = 3/8$.'],
        answer: '3/8 hoa đỏ'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m2-03-a',
        question: 'Phép lai $I^A I^O \\times I^B I^O$ cho tối đa bao nhiêu loại nhóm máu ở đời con?',
        options: ['2', '3', '4', '1'],
        correctAnswer: 'C',
        explanation: 'Đời con có 4 kiểu gene ứng với đủ 4 nhóm máu: AB, A, B, O.'
      },
      {
        id: 'cp-bio12-m2-03-b',
        question: 'Tỉ lệ phân li $9:7$ ở đời con phép lai $AaBb \\times AaBb$ là đặc trưng của:',
        options: ['Tương tác bổ sung', 'Trội không hoàn toàn', 'Liên kết gene hoàn toàn', 'Hoán vị gene'],
        correctAnswer: 'A',
        explanation: 'Tổng tổ hợp bằng 16 (9 A-B- : 7 còn lại) là dấu hiệu kinh điển của tương tác bổ sung.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-bio12-m2-04',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m2',
    lessonIds: ['bio12-kntt-l9'],
    outcomeIds: ['out-bio12-m2-04'],
    questionTypeIds: ['bio12-qt09'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Di truyền giới tính và liên kết với giới tính',
    objectives: ['Phân biệt cặp NST giới tính XX/XY và ZZ/ZW; phân biệt vùng tương đồng và vùng không tương đồng.', 'Giải thành thạo bài toán phép lai gene trên NST X (ví dụ bệnh mù màu đỏ–lục, máu khó đông).'],
    content: [
      'Hệ thống xác định giới tính phổ biến nhất gồm XX–XY (người, động vật có vú, ruồi giấm: cái XX, đực XY) và ZZ–ZW (chim, bướm, ếch nhái: đực ZZ, cái ZW). Trên cặp XY, vùng không tương đồng chỉ có 1 bản sao nên ở giới XY chỉ cần 1 allele lặn trên X ($X^a Y$) đã biểu hiện kiểu hình lặn.',
      'Gene trên vùng không tương đồng của NST X có hiện tượng di truyền chéo (bố truyền X cho con gái, mẹ truyền X cho con trai); gene trên vùng không tương đồng của NST Y chỉ truyền thẳng từ bố cho 100% con trai.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-bio12-m2-04-1',
        label: 'Phép lai điển hình bệnh lặn trên NST X',
        expression: 'X^A X^a \\times X^A Y \\to 1/4\\,X^A X^A : 1/4\\,X^A X^a : 1/4\\,X^A Y : 1/4\\,X^a Y',
        variables: [{ symbol: '1/4 = 25%', meaning: 'tỉ lệ con trai bị bệnh trong tổng số con' }, { symbol: '1/2 = 50%', meaning: 'tỉ lệ bị bệnh tính riêng trong nhóm con trai' }],
        conditions: ['Áp dụng cho gene lặn nằm ở vùng không tương đồng trên X']
      }
    ],
    keyPoints: [
      'Phép lai thuận và lai nghịch cho kết quả KHÁC NHAU là dấu hiệu quan trọng của di truyền liên kết giới tính hoặc ngoài nhân.',
      'Bố bình thường ($X^A Y$) sinh con gái bình thường 100% (vì luôn truyền $X^A$).',
      'Mẹ bị bệnh ($X^a X^a$) sinh 100% con trai bị bệnh ($X^a Y$).'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m2-04-a',
        title: 'Tính xác suất bệnh máu khó đông',
        problem: 'Bệnh máu khó đông do allele lặn $h$ trên X. Mẹ mang gene dị hợp ($X^H X^h$) kết hôn với bố bình thường ($X^H Y$). Tính xác suất sinh con trai bị bệnh.',
        steps: ['Giao tử mẹ: $1/2 X^H, 1/2 X^h$. Giao tử bố: $1/2 X^H, 1/2 Y$.', 'Tổ hợp $X^h Y = (1/2)(1/2) = 1/4 = 25\\%$.'],
        answer: '25% (tức 1/4)'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m2-04-a',
        question: 'Gene nằm trên vùng không tương đồng của NST Y ở người có quy luật di truyền nào?',
        options: ['Di truyền thẳng theo dòng bố cho 100% con trai', 'Di truyền chéo cho con gái', 'Chỉ biểu hiện ở nữ giới', 'Phân li độc lập với giới tính'],
        correctAnswer: 'A',
        explanation: 'NST Y chỉ có ở nam giới nên truyền thẳng từ bố → con trai → cháu trai.'
      },
      {
        id: 'cp-bio12-m2-04-b',
        question: 'Ở gà và bướm tằm, kiểu NST giới tính của con trống/đực là:',
        options: ['ZZ', 'ZW', 'XY', 'XO'],
        correctAnswer: 'A',
        explanation: 'Chim và bướm thuộc hệ ZZ (đực) – ZW (cái).'
      }
    ],
    orderIndex: 4,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-bio12-m2-05',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m2',
    lessonIds: ['bio12-kntt-l10'],
    outcomeIds: ['out-bio12-m2-05'],
    questionTypeIds: ['bio12-qt10'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Liên kết gene và hoán vị gene',
    objectives: ['Giải thích được cơ sở tế bào học của liên kết gene và hoán vị gene (trao đổi chéo ở kì đầu I giảm phân).', 'Tính nhanh tỉ lệ giao tử, tần số $f$ và áp dụng hệ thức giải nhanh phép lai hai cặp dị hợp.'],
    content: [
      'Khi nhiều gene nằm trên cùng một NST, chúng tạo thành một nhóm gene liên kết và có xu hướng di truyền cùng nhau (liên kết gene hoàn toàn). Số nhóm gene liên kết bằng số lượng NST trong bộ đơn bội $n$ của loài.',
      'Khi xảy ra trao đổi chéo giữa hai chromatid không chị em ở kì đầu giảm phân I, tạo ra giao tử hoán vị với tần số $f$ ($0 < f \\le 50\\%$). Khoảng cách giữa hai gene trên bản đồ di truyền càng lớn thì tần số hoán vị càng cao (1 cM ứng với 1% hoán vị).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-bio12-m2-05-1',
        label: 'Giao tử liên kết và hoán vị của cá thể dị hợp 2 cặp',
        expression: 'G_{\\text{LK}} = \\frac{1 - f}{2}, \\quad G_{\\text{HV}} = \\frac{f}{2}, \\quad f \\le 50\\%',
        variables: [{ symbol: 'f', meaning: 'tần số hoán vị gene (dạng số thập phân hoặc %)' }],
        conditions: ['Với tự thụ/lai hai bên cùng dị hợp 2 cặp: A-B- = 0,5 + aabb; A-bb = aaB- = 0,25 - aabb']
      }
    ],
    keyPoints: [
      'Số nhóm gene liên kết = số NST đơn bội $n$ (ví dụ người có 23 nhóm ở nữ, ruồi giấm 4 nhóm).',
      'Ở ruồi giấm đực, KHÔNG xảy ra hoán vị gene (chỉ liên kết hoàn toàn).',
      '1 đơn vị bản đồ di truyền (cM) tương đương tần số hoán vị $f = 1\\%$.'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m2-05-a',
        title: 'Tính tỉ lệ $A\\text{-}B\\text{-}$ khi hoán vị hai bên',
        problem: 'Cho $\\frac{AB}{ab} \\times \\frac{AB}{ab}$ với hoán vị hai bên tần số $f = 20\\%$. Tính tỉ lệ kiểu hình $A\\text{-}B\\text{-}$ và $A\\text{-}bb$.',
        steps: ['Giao tử mỗi bên: $ab = (1 - 0{,}2)/2 = 0{,}4$.', 'Tỉ lệ $ab/ab = 0{,}4 \\times 0{,}4 = 0{,}16$.', '$A\\text{-}B\\text{-} = 0{,}5 + 0{,}16 = 0{,}66$; $A\\text{-}bb = 0{,}25 - 0{,}16 = 0{,}09$.'],
        answer: 'A-B- = 66%, A-bb = 9%'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m2-05-a',
        question: 'Cơ sở tế bào học của hoán vị gene diễn ra ở kì nào?',
        options: ['Kì đầu giảm phân I', 'Kì giữa nguyên phân', 'Kì sau giảm phân II', 'Kì cuối nguyên phân'],
        correctAnswer: 'A',
        explanation: 'Trao đổi chéo giữa hai chromatid không chị em xảy ra ở kì đầu I giảm phân.'
      },
      {
        id: 'cp-bio12-m2-05-b',
        question: 'Một cá thể $\\frac{Ab}{aB}$ xảy ra hoán vị với $f = 30\\%$. Tỉ lệ giao tử $AB$ là:',
        options: ['15%', '30%', '35%', '70%'],
        correctAnswer: 'A',
        explanation: '$AB$ là giao tử hoán vị nên chiếm $f/2 = 30\\% / 2 = 15\\%$.'
      }
    ],
    orderIndex: 5,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-bio12-m2-06',
    courseId: 'grade12:biology',
    moduleId: 'bio12-m2',
    lessonIds: ['bio12-kntt-l11'],
    outcomeIds: ['out-bio12-m2-06'],
    questionTypeIds: ['bio12-qt11'],
    sourceIds: ['bio12-source-official-program', 'bio12-source-kntt-textbook'],
    title: 'Đột biến NST & di truyền y học người',
    objectives: ['Phân loại chính xác mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn và thể lệch bội, đa bội.', 'Áp dụng quy tắc suy luận phả hệ nhanh để nhận diện bệnh trội/lặn, NST thường/X.'],
    content: [
      'Đột biến cấu trúc NST gồm 4 dạng: mất đoạn (làm giảm số lượng gene, thường gây hại nghiêm trọng như mất đoạn ngắn NST 5 gây hội chứng mèo kêu), lặp đoạn (tăng số lượng gene, có thể tăng/giảm biểu hiện tính trạng), đảo đoạn (xoay 180°, không đổi số lượng gene nhưng giảm khả năng sinh sản) và chuyển đoạn (trao đổi đoạn giữa các NST không tương đồng).',
      'Đột biến số lượng NST gồm lệch bội (thêm/bớt 1 vài NST: Down $2n+1=47$ với 3 NST 21; Turner $XO=45$; Klinefelter $XXY=47$) và đa bội (tăng theo bội số nguyên $n$: tam bội $3n$ thường bất thụ như dưa hấu không hạt, tứ bội $4n$ hữu thụ). Trong phân tích phả hệ, tư vấn di truyền giúp dự đoán nguy cơ mắc bệnh đời sau.'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'Bố mẹ bình thường sinh con bệnh ⇒ bệnh LẶN. Nếu con bệnh là GÁI ⇒ chắc chắn lặn NST thường.',
      'Bố mẹ bị bệnh sinh con bình thường ⇒ bệnh TRỘI. Nếu con bình thường là GÁI ⇒ chắc chắn trội NST thường.',
      'Đột biến lặp đoạn làm tăng lượng sản phẩm gene (VD: tăng hoạt tính enzyme amylase ở đại mạch).'
    ],
    workedExamples: [
      {
        id: 'ex-bio12-m2-06-a',
        title: 'Suy luận nhanh từ phả hệ',
        problem: 'Trong một gia đình, cả bố và mẹ đều bình thường nhưng sinh được một con gái và một con trai đều mắc bệnh X. Kết luận quy luật di truyền của bệnh X.',
        steps: ['Bố mẹ bình thường sinh con bị bệnh ⇒ bệnh do allele lặn.', 'Có con gái bị bệnh nhưng bố bình thường ⇒ không thể nằm trên vùng không tương đồng X ⇒ bệnh lặn trên NST thường.'],
        answer: 'Gene lặn nằm trên NST thường'
      }
    ],
    checkpoints: [
      {
        id: 'cp-bio12-m2-06-a',
        question: 'Hội chứng Down ở người có đặc điểm bộ NST là:',
        options: ['3 NST số 21 (2n + 1 = 47)', '1 NST giới tính X (XO = 45)', '3 NST giới tính XXY (47)', 'Mất đoạn đầu NST 5'],
        correctAnswer: 'A',
        explanation: 'Down là thể ba ở cặp NST thường số 21.'
      },
      {
        id: 'cp-bio12-m2-06-b',
        question: 'Cây dưa hấu không hạt được tạo ra bằng ứng dụng dạng đột biến nào?',
        options: ['Thể tam bội (3n)', 'Thể đơn bội (n)', 'Mất đoạn NST', 'Thể không (2n - 2)'],
        correctAnswer: 'A',
        explanation: 'Thể tam bội lẻ (3n) giảm phân tạo giao tử bất thường nên không hình thành hạt.'
      }
    ],
    orderIndex: 6,
    reviewStatus: 'source_checked'
  }
];
