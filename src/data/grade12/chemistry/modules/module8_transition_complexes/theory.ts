import type { TheoryBlock } from '@/data/schema';

export const chem12Module8Theory: TheoryBlock[] = [
  {
    id: 'tb-chem12-m8-01',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m8',
    lessonIds: ['chem12-kntt-l20'],
    outcomeIds: ['out-chem12-m8-01'],
    questionTypeIds: ['chem12-qt20'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Kim loại chuyển tiếp dãy thứ nhất',
    objectives: ['Viết chuẩn cấu hình electron các kim loại Sc–Cu (nhất là Cr, Cu) và ion của chúng.', 'Nhận biết màu sắc các ion phổ biến và tính chính xác bài toán chuẩn độ $\\text{Fe}^{2+}/\\text{KMnO}_4$.'],
    content: [
      'Dãy kim loại chuyển tiếp thứ nhất gồm các nguyên tố từ **Sc ($Z=21$) đến Cu ($Z=29$)** ở chu kì 4 có phân lớp $3d$ chưa bão hòa (trong nguyên tử hoặc cation). Đặc biệt chú ý hai ngoại lệ bền: **Cr** ($[\\text{Ar}]3d^5 4s^1$) và **Cu** ($[\\text{Ar}]3d^{10} 4s^1$). So với kim loại nhóm IA/IIA, kim loại chuyển tiếp cứng hơn, nhiệt độ nóng chảy và khối lượng riêng cao hơn, có nhiều số oxi hoá và tạo ion có màu sắc rực rỡ.',
      'Chuẩn độ xác định nồng độ $\\text{Fe}^{2+}$ bằng dung dịch $\\text{KMnO}_4$ trong môi trường $\\text{H}_2\\text{SO}_4$ loãng KHÔNG cần chất chỉ thị ngoài vì bản thân $\\text{KMnO}_4$ có màu tím đậm. Điểm tương đương được nhận biết khi dung dịch xuất hiện **màu hồng nhạt bền trong ~20 giây**.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m8-01-1',
        label: 'Bảo toàn electron trong chuẩn độ $\\text{Fe}^{2+} / \\text{KMnO}_4$',
        expression: 'n_{\\text{Fe}^{2+}} = 5\\,n_{\\text{KMnO}_4} \\iff C_{\\text{Fe}^{2+}}\\cdot V_{\\text{Fe}^{2+}} = 5\\,C_{\\text{KMnO}_4}\\cdot V_{\\text{KMnO}_4}',
        variables: [{ symbol: '5', meaning: 'Số electron nhận khi $\\text{Mn}^{+7} \\to \\text{Mn}^{+2}$' }],
        conditions: ['Môi trường acid $\\text{H}_2\\text{SO}_4$ loãng (không dùng HCl vì $\\text{Cl}^-$ cũng bị oxi hoá)']
      }
    ],
    keyPoints: [
      'Màu ion: $\\text{Cu}^{2+}$ xanh lam; $\\text{Fe}^{2+}$ xanh lục nhạt; $\\text{Fe}^{3+}$ vàng nâu; $\\text{MnO}_4^-$ tím; $\\text{Cr}_2\\text{O}_7^{2-}$ da cam; $\\text{CrO}_4^{2-}$ vàng.',
      '$\\{KMnO}_4$ tự làm chỉ thị trong chuẩn độ $\\text{Fe}^{2+}$.',
      'Dùng $\\text{H}_2\\text{SO}_4$ loãng tạo môi trường acid (không dùng HCl hay $\\text{HNO}_3$).'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m8-01-a',
        title: 'Tính nồng độ dung dịch $\\text{Fe}^{2+}$ bằng chuẩn độ',
        problem: 'Chuẩn độ $10\\text{ mL}$ dung dịch $\\text{FeSO}_4$ (trong $\\text{H}_2\\text{SO}_4$ loãng) cần đúng $20\\text{ mL}$ dung dịch $\\text{KMnO}_4\\ 0{,}02\\text{ M}$. Tính $C_M(\\text{FeSO}_4)$.',
        steps: ['$n_{\\text{KMnO}_4} = 0{,}02\\times 0{,}02 = 4\\times 10^{-4}\\text{ mol}$.', '$n_{\\text{Fe}^{2+}} = 5\\times 4\\times 10^{-4} = 2\\times 10^{-3}\\text{ mol} \\Rightarrow C_M = 0{,}002 / 0{,}01 = 0{,}2\\text{ M}$.'],
        answer: '$0{,}2\\text{ M}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m8-01-a',
        question: 'Cấu hình electron đúng của nguyên tử Chromium (Cr, $Z = 24$) là:',
        options: ['$[\\text{Ar}]3d^4 4s^2$', '$[\\text{Ar}]3d^5 4s^1$', '$[\\text{Ar}]3d^6 4s^0$', '$[\\text{Ar}]3d^3 4s^2 4p^1$'],
        correctAnswer: 'B',
        explanation: 'Phân lớp $3d^5$ bán bão hòa bền vững nên 1e từ $4s$ chuyển sang $3d$.'
      },
      {
        id: 'cp-chem12-m8-01-b',
        question: 'Trong chuẩn độ $\\text{Fe}^{2+}$ bằng $\\text{KMnO}_4$ môi trường acid, tỉ lệ $n_{\\text{Fe}^{2+}} : n_{\\text{KMnO}_4}$ là:',
        options: ['$1:1$', '$2:1$', '$5:1$', '$1:5$'],
        correctAnswer: 'C',
        explanation: '$\\{Mn}^{+7} + 5e \\to \\text{Mn}^{+2}$, $\\text{Fe}^{+2} \\to \\text{Fe}^{+3} + 1e$.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-chem12-m8-02',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m8',
    lessonIds: ['chem12-kntt-l21'],
    outcomeIds: ['out-chem12-m8-02'],
    questionTypeIds: ['chem12-qt21'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Sơ lược về phức chất',
    objectives: ['Chỉ rõ nguyên tử trung tâm, phối tử, cầu nội/ngoại và tính đúng số phối trí, số oxi hoá.', 'Nhận biết dạng hình học phổ biến của phức chất có số phối trí 2, 4, 6.'],
    content: [
      '**Phức chất** chứa ít nhất một nguyên tử trung tâm (thường là nguyên tử/ion kim loại chuyển tiếp, đóng vai trò chất nhận electron) liên kết với các **phối tử** (phân tử trung hoà như $\\text{H}_2\\text{O}, \\text{NH}_3, \\text{CO}$ hoặc anion như $\\text{Cl}^-, \\text{OH}^-, \\text{CN}^-$ có cặp electron hoá trị riêng) bằng **liên kết cho – nhận**. Toàn bộ khối này đặt trong ngoặc vuông `[...]` gọi là *cầu nội*.',
      'Tổng số liên kết cho – nhận mà các phối tử tạo với nguyên tử trung tâm gọi là **số phối trí**. Hình học thường gặp: số phối trí **2** → *tuyến tính* ($[\\text{Ag(NH}_3)_2]^+$); số phối trí **4** → *tứ diện* ($[\\text{Zn(OH)}_4]^{2-}, [\\text{CuCl}_4]^{2-}$) hoặc *vuông phẳng* ($[\\text{Pt(NH}_3)_2\\text{Cl}_2]$); số phối trí **6** → *bát diện* ($[\\text{Cu(H}_2\\text{O})_6]^{2+}, [\\text{Fe(CN)}_6]^{3-}$).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m8-02-1',
        label: 'Bảo toàn điện tích tính số oxi hoá nguyên tử trung tâm',
        expression: 'q_{\\text{trung tâm}} + \\sum q_{\\text{phối tử}} = q_{\\text{cầu nội}}',
        variables: [{ symbol: 'q_{\\text{phối tử}}', meaning: '$0$ với $\\text{H}_2\\text{O}, \\text{NH}_3$; $-1$ với $\\text{Cl}^-, \\text{OH}^-, \\text{CN}^-$' }],
        conditions: ['Nếu là phức trung hoà thì $q_{\\text{cầu nội}} = 0$']
      }
    ],
    keyPoints: [
      'Số oxi hoá của Fe trong $\\text{K}_4[\\text{Fe(CN)}_6]$ là $+2$, trong $\\text{K}_3[\\text{Fe(CN)}_6]$ là $+3$.',
      'Ion nằm ngoài ngoặc vuông (cầu ngoại) tạo liên kết ion với cầu nội, KHÔNG tính vào số phối trí.',
      'Phối tử càng đơn ($\\{NH}_3, \\text{H}_2\\text{O}, \\text{Cl}^-, \\text{CN}^-$) đóng góp 1 liên kết cho – nhận mỗi phối tử.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m8-02-a',
        title: 'Phân tích phức chất $[\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2$',
        problem: 'Xác định nguyên tử trung tâm, phối tử, số phối trí và số oxi hoá của Co.',
        steps: ['Cầu nội là $[\\text{Co(NH}_3)_5\\text{Cl}]^{2+}$ (cân bằng $2\\text{Cl}^-$ cầu ngoại). Có 5 $\\text{NH}_3$ và 1 $\\text{Cl}^-$ làm phối tử $\\Rightarrow$ số phối trí = $6$.', 'Tính điện tích: $q_{\\text{Co}} + 5(0) + 1(-1) = +2 \\Rightarrow q_{\\text{Co}} = +3$.'],
        answer: 'Trung tâm: Co($+3$), phối tử: $\\text{NH}_3$ và $\\text{Cl}^-$, số phối trí: $6$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m8-02-a',
        question: 'Trong phức chất $[\\text{Ag(NH}_3)_2]^+$, dạng hình học không gian của ion phức là:',
        options: ['Tuyến tính', 'Tứ diện', 'Vuông phẳng', 'Bát diện'],
        correctAnswer: 'A',
        explanation: 'Số phối trí 2 ứng với cấu trúc đường thẳng (tuyến tính).'
      },
      {
        id: 'cp-chem12-m8-02-b',
        question: 'Số oxi hoá của Fe trong hợp chất $\\text{K}_3[\\text{Fe(CN)}_6]$ là:',
        options: ['$+2$', '$+3$', '$+6$', '$-3$'],
        correctAnswer: 'B',
        explanation: '$3(+1) + q_{\\text{Fe}} + 6(-1) = 0 \\Rightarrow q_{\\text{Fe}} = +3$.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-chem12-m8-03',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m8',
    lessonIds: ['chem12-kntt-l22'],
    outcomeIds: ['out-chem12-m8-03'],
    questionTypeIds: ['chem12-qt22'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Tính chất và ứng dụng phức chất',
    objectives: ['Viết và mô tả hiện tượng các phản ứng thế phối tử đổi màu và hoà tan kết tủa tạo phức.', 'Trình bày ứng dụng thực tế của phức chất trong cơ thể sống, y học và hoá học phân tích.'],
    content: [
      'Một dấu hiệu đặc trưng để nhận biết sự tạo thành phức chất trong dung dịch là **sự thay đổi màu sắc đột ngột** hoặc **sự hoà tan kết tủa**. Trong phản ứng **thế phối tử**, một hay nhiều phối tử ở cầu nội bị thay thế bởi phối tử khác mạnh hơn hoặc có nồng độ cao hơn (ví dụ $\\text{NH}_3$ thế $\\text{H}_2\\text{O}$ trong phức của $\\text{Cu}^{2+}$ chuyển từ xanh lam nhạt sang xanh lam thẫm).',
      'Phức chất giữ vai trò sống còn trong tự nhiên và y học: **hemoglobin** (hồng cầu, ion $\\text{Fe}^{2+}$) vận chuyển $\\text{O}_2$; **chlorophyll** (diệp lục cây xanh, ion $\\text{Mg}^{2+}$) quang hợp; **vitamin $\\text{B}_{12}$** (chứa Co) hỗ trợ tạo máu; **cisplatin** ($\\text{cis}-[\\text{Pt(NH}_3)_2\\text{Cl}_2]$) điều trị ung thư; **thuốc thử Tollens** ($[\\text{Ag(NH}_3)_2]\\text{OH}$) và **nước Schweizer** ($[\\text{Cu(NH}_3)_4](\\text{OH})_2$).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m8-03-1',
        label: 'Thế phối tử kinh điển của phức đồng(II)',
        expression: '[\\text{Cu(H}_2\\text{O})_6]^{2+} + 4\\text{NH}_3 \\rightleftharpoons [\\text{Cu(NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+} + 4\\text{H}_2\\text{O}',
        variables: [{ symbol: '\\text{Xanh lam nhạt} \\to \\text{Xanh lam thẫm}', meaning: 'Dấu hiệu nhận biết sự thế phối tử' }],
        conditions: ['Cho từ từ đến dư dung dịch $\\text{NH}_3$']
      }
    ],
    keyPoints: [
      '$\\{CuSO}_4 + \\text{HCl}$ đặc → dung dịch vàng/xanh lục vàng ($[\\text{CuCl}_4]^{2-}$).',
      '$\\{Fe}^{3+} + \\text{SCN}^-$ → màu đỏ máu ($[\\text{Fe(SCN)(H}_2\\text{O})_5]^{2+}$).',
      'Kết tủa trắng AgCl và xanh lam $\\text{Cu(OH)}_2$ đều tan trong dung dịch $\\text{NH}_3$ dư tạo phức tan.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m8-03-a',
        title: 'Giải thích hiện tượng nhỏ từ từ $\\text{NH}_3$ đến dư vào $\\text{CuSO}_4$',
        problem: 'Nêu hiện tượng theo 2 giai đoạn khi nhỏ dần $\\text{NH}_3$ đến dư vào dung dịch $\\text{CuSO}_4$.',
        steps: ['Giai đoạn 1 (ít $\\text{NH}_3$): xuất hiện kết tủa xanh lam nhạt $\\text{Cu(OH)}_2$.', 'Giai đoạn 2 ($\\text{NH}_3$ dư): kết tủa tan hết, thu được dung dịch phức $[\\text{Cu(NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+}$ màu xanh lam thẫm đặc trưng.'],
        answer: 'Tạo kết tủa xanh nhạt, sau đó kết tủa tan thành dung dịch xanh lam thẫm.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m8-03-a',
        question: 'Ion kim loại trung tâm trong phân tử chất diệp lục (chlorophyll) của cây xanh là:',
        options: ['$\\text{Fe}^{2+}$', '$\\text{Mg}^{2+}$', '$\\text{Cu}^{2+}$', '$\\text{Co}^{3+}$'],
        correctAnswer: 'B',
        explanation: 'Chất diệp lục là phức của magnesium ($\\text{Mg}^{2+}$); hemoglobin mới chứa $\\text{Fe}^{2+}$.'
      },
      {
        id: 'cp-chem12-m8-03-b',
        question: 'Nhỏ vài giọt dung dịch KSCN vào dung dịch chứa ion $\\text{Fe}^{3+}$ sẽ thấy dung dịch chuyển màu:',
        options: ['Xanh lam thẫm', 'Đỏ máu', 'Tím', 'Vàng chanh'],
        correctAnswer: 'B',
        explanation: 'Phản ứng tạo phức $[\\text{Fe(SCN)(H}_2\\text{O})_5]^{2+}$ màu đỏ máu nhạy dùng nhận biết $\\text{Fe}^{3+}$.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];
