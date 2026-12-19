import type { TheoryBlock } from '@/data/schema';

export const chem12Module7Theory: TheoryBlock[] = [
  {
    id: 'tb-chem12-m7-01',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m7',
    lessonIds: ['chem12-kntt-l18'],
    outcomeIds: ['out-chem12-m7-01'],
    questionTypeIds: ['chem12-qt18'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Nguyên tố nhóm IA',
    objectives: ['Nắm chắc xu hướng tính chất và màu ngọn lửa của kim loại kiềm nhóm IA.', 'Hiểu vai trò của NaOH, $\\text{NaHCO}_3$, $\\text{Na}_2\\text{CO}_3$ và bản chất quy trình Solvay.'],
    content: [
      'Nhóm IA gồm các kim loại kiềm (Li, Na, K, Rb, Cs) có 1 electron hoá trị $ns^1$, tạo mạng BCC mềm, nhẹ, nhiệt độ nóng chảy thấp và giảm dần từ Li đến Cs. Vì có tính khử rất mạnh (tăng dần từ Li đến Cs), chúng phản ứng mãnh liệt với $\\text{O}_2$ và $\\text{H}_2\\text{O}$ nên được bảo quản ngâm trong dầu hỏa (riêng Li nhẹ hơn dầu hỏa nên bảo quản kín).',
      'Trong công nghiệp, $\\text{NaOH}$ sản xuất bằng điện phân dung dịch $\\text{NaCl}$ có màng ngăn. **Quy trình Solvay** sản xuất soda ($\\text{Na}_2\\text{CO}_3$) từ muối ăn ($\\text{NaCl}$), đá vôi ($\\text{CaCO}_3$) và ammonia ($\\text{NH}_3$ được tuần hoàn tái sử dụng) thông qua kết tinh $\\text{NaHCO}_3$ ít tan ở nhiệt độ thấp rồi nung phân hủy.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m7-01-1',
        label: 'Phản ứng then chốt trong quy trình Solvay',
        expression: '\\text{NaCl} + \\text{NH}_3 + \\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NaHCO}_3\\downarrow + \\text{NH}_4\\text{Cl}',
        variables: [{ symbol: '\\text{NaHCO}_3', meaning: 'Ít tan nên tách ra kết tinh trước' }],
        conditions: ['Nung $2\\text{NaHCO}_3 \\xrightarrow{t^\\circ} \\text{Na}_2\\text{CO}_3 + \\text{CO}_2 + \\text{H}_2\\text{O}$']
      }
    ],
    keyPoints: [
      'Màu ngọn lửa: Li (đỏ tía), Na (vàng), K (tím nhạt).',
      '$\\{NaHCO}_3$ (baking soda): lưỡng tính, dùng làm bột nở bánh, thuốc đau dạ dày, chữa cháy.',
      '$\\{Na}_2\\text{CO}_3$ (soda): bền nhiệt, dùng nấu thủy tinh, làm mềm nước cứng, công nghiệp xà phòng/giấy.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m7-01-a',
        title: 'Tính thể tích $\\text{CO}_2$ khi nhiệt phân baking soda',
        problem: 'Nung nóng hoàn toàn $16{,}8\\text{ g}$ $\\text{NaHCO}_3$. Tính thể tích khí $\\text{CO}_2$ (ở đkc).',
        steps: ['$n_{\\text{NaHCO}_3} = 16{,}8/84 = 0{,}2\\text{ mol}$.', 'Theo phương trình $2\\text{NaHCO}_3 \\to \\text{Na}_2\\text{CO}_3 + \\text{CO}_2 + \\text{H}_2\\text{O}$, $n_{\\text{CO}_2} = 0{,}1\\text{ mol} \\Rightarrow V = 2{,}479\\text{ L}$.'],
        answer: '$2{,}479\\text{ L}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m7-01-a',
        question: 'Thử màu ngọn lửa muối của sodium (Na) sẽ cho ngọn lửa màu:',
        options: ['Vàng', 'Đỏ tía', 'Tím nhạt', 'Lục vàng'],
        correctAnswer: 'A',
        explanation: 'Li: đỏ tía; Na: vàng; K: tím nhạt.'
      },
      {
        id: 'cp-chem12-m7-01-b',
        question: 'Hợp chất nào bị nhiệt phân khi đun nóng nhẹ?',
        options: ['$\\text{NaCl}$', '$\\text{Na}_2\\text{CO}_3$', '$\\text{NaHCO}_3$', '$\\text{K}_2\\text{CO}_3$'],
        correctAnswer: 'C',
        explanation: 'Muối carbonate IA bền nhiệt; chỉ $\\text{NaHCO}_3$ nhiệt phân.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-chem12-m7-02',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m7',
    lessonIds: ['chem12-kntt-l19'],
    outcomeIds: ['out-chem12-m7-02'],
    questionTypeIds: ['chem12-qt19'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Nguyên tố nhóm IIA',
    objectives: ['Trình bày đúng quy luật phản ứng với nước, độ tan hydroxide/sulfate và độ bền nhiệt của muối nhóm IIA.', 'Phân loại và đề xuất biện pháp làm mềm đúng từng loại nước cứng.'],
    content: [
      'Kim loại nhóm IIA (Be, Mg, Ca, Sr, Ba) có cấu hình lớp ngoài $ns^2$. Be không phản ứng với nước; Mg phản ứng rất chậm với nước lạnh; Ca, Sr, Ba phản ứng mạnh với nước ở nhiệt độ thường. Màu ngọn lửa đặc trưng: **Ca (đỏ cam)**, **Sr (đỏ son)**, **Ba (lục vàng)**. Độ tan của hydroxide $\\text{M(OH)}_2$ **tăng dần** từ Be đến Ba, ngược lại độ tan của muối sulfate $\\text{MSO}_4$ **giảm dần** ($\\text{MgSO}_4$ tan, $\\text{BaSO}_4$ không tan).',
      '**Nước cứng** là nước chứa nhiều ion $\\text{Ca}^{2+}$ và $\\text{Mg}^{2+}$, chia 3 loại: *tạm thời* (chứa $\\text{HCO}_3^-$), *vĩnh cửu* (chứa $\\text{Cl}^-, \\text{SO}_4^{2-}$) và *toàn phần* (gồm cả hai). Nguyên tắc làm mềm nước cứng là làm giảm nồng độ $\\text{Ca}^{2+}, \\text{Mg}^{2+}$ bằng kết tủa ($\\text{Na}_2\\text{CO}_3, \\text{Na}_3\\text{PO}_4$ cho mọi loại; đun sôi hoặc $\\text{Ca(OH)}_2$ vừa đủ chỉ cho tạm thời) hoặc trao đổi ion.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m7-02-1',
        label: 'Làm mềm nước cứng tạm thời bằng đun sôi',
        expression: '\\text{Ca(HCO}_3)_2 \\xrightarrow{t^\\circ} \\text{CaCO}_3\\downarrow + \\text{CO}_2\\uparrow + \\text{H}_2\\text{O}',
        variables: [{ symbol: '\\text{CaCO}_3', meaning: 'Tạo cặn trắng bám đáy ấm đun nước' }],
        conditions: ['Chỉ hiệu quả với nước cứng tạm thời']
      }
    ],
    keyPoints: [
      'Độ bền nhiệt của muối carbonate và nitrate nhóm IIA tăng dần từ Mg đến Ba.',
      'Thạch cao sống: $\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$; thạch cao nung (bó bột, đúc tượng): $\\text{CaSO}_4\\cdot 0{,}5\\text{H}_2\\text{O}$; thạch cao khan: $\\text{CaSO}_4$.',
      'Nước cứng làm đóng cặn nồi hơi, tốn xà phòng, làm cứng thực phẩm khi nấu.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m7-02-a',
        title: 'Nhận biết và làm mềm nước cứng vĩnh cửu',
        problem: 'Một mẫu nước chứa nhiều $\\text{Ca}^{2+}, \\text{Mg}^{2+}, \\text{Cl}^-, \\text{SO}_4^{2-}$. Dùng $\\text{Na}_2\\text{CO}_3$ hay đun sôi để làm mềm?',
        steps: ['Mẫu chỉ chứa $\\text{Cl}^-, \\text{SO}_4^{2-}$ nên là **nước cứng vĩnh cửu**.', 'Đun sôi không tạo kết tủa; phải dùng $\\text{Na}_2\\text{CO}_3$ (hoặc $\\text{Na}_3\\text{PO}_4$ / trao đổi ion) để kết tủa $\\text{CaCO}_3, \\text{MgCO}_3$.'],
        answer: 'Dùng $\\text{Na}_2\\text{CO}_3$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m7-02-a',
        question: 'Chất nào sau đây có thể làm mềm được CẢ nước cứng tạm thời và nước cứng vĩnh cửu?',
        options: ['HCl', '$\\text{Na}_2\\text{CO}_3$', 'NaCl', 'Đun sôi'],
        correctAnswer: 'B',
        explanation: 'Ion $\\text{CO}_3^{2-}$ kết tủa $\\text{Ca}^{2+}$ và $\\text{Mg}^{2+}$ bất kể anion đi kèm.'
      },
      {
        id: 'cp-chem12-m7-02-b',
        question: 'Muối sulfate nào sau đây hầu như KHÔNG tan trong nước?',
        options: ['$\\text{MgSO}_4$', '$\\text{BaSO}_4$', '$\\text{Na}_2\\text{SO}_4$', '$\\text{BeSO}_4$'],
        correctAnswer: 'B',
        explanation: 'Độ tan sulfate nhóm IIA giảm dần từ Mg đến Ba.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  }
];
