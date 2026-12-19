import type { TheoryBlock } from '@/data/schema';

export const chem12Module6Theory: TheoryBlock[] = [
  {
    id: 'tb-chem12-m6-01',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m6',
    lessonIds: ['chem12-kntt-l13'],
    outcomeIds: ['out-chem12-m6-01'],
    questionTypeIds: ['chem12-qt13'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Cấu tạo và liên kết kim loại',
    objectives: ['Trình bày đặc điểm cấu tạo nguyên tử và bản chất liên kết kim loại.', 'Nhận biết 3 kiểu mạng tinh thể phổ biến của kim loại.'],
    content: [
      'Ở trạng thái rắn, hầu hết kim loại tồn tại dưới dạng tinh thể. Các nguyên tử kim loại có bán kính lớn hơn phi kim cùng chu kì, năng lượng ion hoá nhỏ và thường có $1, 2$ hoặc $3$ electron ở lớp ngoài cùng (dễ nhường e tạo cation).',
      '**Liên kết kim loại** được hình thành do lực hút tĩnh điện giữa các electron hoá trị chuyển động tự do ("biển electron") với các ion dương kim loại nằm cố định ở các nút mạng tinh thể. Ba kiểu mạng tinh thể phổ biến nhất là *lập phương tâm khối* (BCC, độ đặc khít $68\\%$), *lập phương tâm diện* (FCC, $74\\%$) và *lục phương chặt khít* (HCP, $74\\%$).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m6-01-1',
        label: 'Quá trình nhường electron đặc trưng',
        expression: '\\text{M} \\to \\text{M}^{n+} + n e',
        variables: [{ symbol: 'n', meaning: 'Thường nhận giá trị $1, 2, 3$' }],
        conditions: ['Thể hiện tính khử của kim loại']
      }
    ],
    keyPoints: [
      'Electron tự do quyết định cả 4 tính chất vật lí chung: dẻo, dẫn điện, dẫn nhiệt và ánh kim.',
      'Trong cùng chu kì, kim loại có bán kính lớn hơn và độ âm điện nhỏ hơn phi kim.',
      'Mạng FCC (Cu, Ag, Au, Al) và HCP (Mg, Zn) xếp chặt khít hơn BCC (Na, K, Fe-$\\alpha$).'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m6-01-a',
        title: 'Giải thích vì sao Al dẫn điện và dẻo hơn NaCl rắn',
        problem: 'Cả Al và tinh thể NaCl đều ở thể rắn nhưng Al dẫn điện và dát mỏng được, còn NaCl giòn và cách điện. Vì sao?',
        steps: ['Trong tinh thể Al có các electron tự do chuyển động được nên dẫn điện; khi gõ, các lớp cation trượt trên nhau nhưng biển electron vẫn giữ chúng gắn kết nên dẻo.', 'Trong NaCl rắn, các ion bị khoá chặt ở nút mạng không di chuyển tự do và dễ đẩy nhau cùng dấu khi trượt nên cách điện và giòn.'],
        answer: 'Nhờ electron tự do và bản chất không định hướng của liên kết kim loại.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m6-01-a',
        question: 'Bản chất của liên kết kim loại là:',
        options: ['Cặp electron dùng chung giữa 2 nguyên tử', 'Lực hút tĩnh điện giữa cation kim loại và electron tự do', 'Lực hút giữa hai ion trái dấu', 'Tương tác van der Waals'],
        correctAnswer: 'B',
        explanation: 'Đây là định nghĩa cốt lõi của liên kết kim loại.'
      },
      {
        id: 'cp-chem12-m6-01-b',
        question: 'Kiểu mạng tinh thể nào có độ đặc khít thấp nhất trong 3 kiểu phổ biến?',
        options: ['Lập phương tâm khối (BCC)', 'Lập phương tâm diện (FCC)', 'Lục phương chặt khít (HCP)', 'Cả 3 bằng nhau'],
        correctAnswer: 'A',
        explanation: 'BCC có độ đặc khít khoảng $68\\%$, thấp hơn $74\\%$ của FCC và HCP.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-chem12-m6-02',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m6',
    lessonIds: ['chem12-kntt-l14'],
    outcomeIds: ['out-chem12-m6-02'],
    questionTypeIds: ['chem12-qt14'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Tính chất vật lí và hoá học kim loại',
    objectives: ['Ghi nhớ chính xác thứ tự dẫn điện và các cực trị vật lí của kim loại.', 'Vận dụng tính khử của kim loại để dự đoán sản phẩm và tính toán hoá học.'],
    content: [
      'Mọi kim loại đều có **4 tính chất vật lí chung**: tính dẻo (dẻo nhất là Au), tính dẫn điện (Ag > Cu > Au > Al > Fe), tính dẫn nhiệt và ánh kim — tất cả đều do *electron tự do* gây nên. Ngoài ra còn có các tính chất vật lí riêng nổi bật: cứng nhất là Cr, mềm nhất là Cs, nhẹ nhất là Li ($0{,}534\\text{ g/cm}^3$), nặng nhất là Os, nhiệt độ nóng chảy cao nhất là W ($3422^\\circ\\text{C}$) và thấp nhất là Hg ($-39^\\circ\\text{C}$).',
      'Tính chất hoá học đặc trưng của kim loại là **tính khử**: dễ nhường electron khi tác dụng với phi kim ($\\text{O}_2, \\text{Cl}_2, \\text{S}$...), nước (kim loại IA, Ca, Sr, Ba ở nhiệt độ thường), dung dịch acid và dung dịch muối của kim loại yếu hơn. Chú ý: **Fe, Al, Cr bị thụ động hoá** trong $\\text{HNO}_3$ đặc nguội và $\\text{H}_2\\text{SO}_4$ đặc nguội.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m6-02-1',
        label: 'Thay đổi khối lượng thanh kim loại trong dung dịch muối',
        expression: '\\Delta m = |m_{\\text{bám}} - m_{\\text{tan}}|',
        variables: [{ symbol: 'm_{\\text{bám}}', meaning: 'Khối lượng kim loại yếu bám vào thanh' }, { symbol: 'm_{\\text{tan}}', meaning: 'Khối lượng kim loại mạnh tan ra' }],
        conditions: ['Toàn bộ kim loại tạo ra đều bám lên thanh']
      }
    ],
    keyPoints: [
      'Thứ tự dẫn điện: Ag > Cu > Au > Al > Fe (nhưng dây điện dùng Cu/Al vì rẻ hơn Ag).',
      'Cu, Ag, Au không tan trong HCl và $\\text{H}_2\\text{SO}_4$ loãng.',
      '$\\{Fe} + \\text{Cl}_2 \\to \\text{FeCl}_3$; $\\text{Fe} + 2\\text{HCl} \\to \\text{FeCl}_2 + \\text{H}_2$.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m6-02-a',
        title: 'Tính độ giảm khối lượng thanh Zn nhúng $\\text{CuSO}_4$',
        problem: 'Nhúng thanh Zn dư vào dung dịch chứa $0{,}2\\text{ mol CuSO}_4$ đến phản ứng hoàn toàn. Thanh Zn tăng hay giảm bao nhiêu gam?',
        steps: ['Phương trình: $\\text{Zn} + \\text{CuSO}_4 \\to \\text{ZnSO}_4 + \\text{Cu}$.', 'Tan $0{,}2\\text{ mol Zn}$ ($13{,}0\\text{ g}$), bám $0{,}2\\text{ mol Cu}$ ($12{,}8\\text{ g}$) $\\Rightarrow$ giảm $13{,}0 - 12{,}8 = 0{,}2\\text{ g}$.'],
        answer: 'Giảm $0{,}2\\text{ g}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m6-02-a',
        question: 'Kim loại dẫn điện tốt nhất ở điều kiện thường là:',
        options: ['Cu', 'Au', 'Ag', 'Al'],
        correctAnswer: 'C',
        explanation: 'Thứ tự giảm dần: Ag > Cu > Au > Al > Fe.'
      },
      {
        id: 'cp-chem12-m6-02-b',
        question: 'Cặp kim loại nào sau đây đều bị thụ động hoá trong $\\text{H}_2\\text{SO}_4$ đặc nguội?',
        options: ['Zn, Mg', 'Al, Fe', 'Cu, Ag', 'Na, K'],
        correctAnswer: 'B',
        explanation: 'Al, Fe, Cr tạo lớp màng oxide bền bảo vệ trong acid đặc nguội.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-chem12-m6-03',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m6',
    lessonIds: ['chem12-kntt-l15'],
    outcomeIds: ['out-chem12-m6-03'],
    questionTypeIds: ['chem12-qt15'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Kim loại tự nhiên và phương pháp tách',
    objectives: ['Nhớ công thức các quặng sắt, nhôm, kẽm, chì phổ biến.', 'Chọn đúng phương pháp tách kim loại theo vị trí và thực hiện tính toán bảo toàn nguyên tố.'],
    content: [
      'Trong tự nhiên, hầu hết kim loại tồn tại ở dạng hợp chất trong quặng (chỉ vài kim loại kém hoạt động như Au, Pt tồn tại dạng đơn chất). Các quặng quan trọng: **bauxite** ($\\text{Al}_2\\text{O}_3\\cdot n\\text{H}_2\\text{O}$), **hematite** ($\\text{Fe}_2\\text{O}_3$), **magnetite** ($\\text{Fe}_3\\text{O}_4$), **pyrite** ($\\text{FeS}_2$), **sphalerite** ($\\text{ZnS}$), **galena** ($\\text{PbS}$).',
      'Nguyên tắc tách kim loại là **khử ion kim loại thành nguyên tử**: $\\text{M}^{n+} + n e \\to \\text{M}$. Gồm 3 phương pháp chính: *điện phân nóng chảy* (kim loại mạnh: K, Na, Ca, Mg, Al), *nhiệt luyện* (kim loại trung bình/yếu dùng C, CO, $\\text{H}_2$, Al) và *thủy luyện* (kim loại yếu như Cu, Ag, Au). Tái chế kim loại (nhất là Al, Fe, Cu) giúp tiết kiệm lớn năng lượng và tài nguyên.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m6-03-1',
        label: 'Luyện nhôm trong công nghiệp',
        expression: '2\\text{Al}_2\\text{O}_3 \\xrightarrow{\\text{đpnc, cryolite}} 4\\text{Al} + 3\\text{O}_2\\uparrow',
        variables: [{ symbol: '\\text{Na}_3\\text{AlF}_6', meaning: 'Cryolite giúp hạ $t^\\circ_{\\text{nc}}$ xuống $\\approx 950^\\circ\\text{C}$' }],
        conditions: ['Cực anode bằng than chì bị cháy dần thành $\\text{CO}_2$']
      },
      {
        id: 'form-chem12-m6-03-2',
        label: 'Khử quặng sắt bằng CO trong lò cao',
        expression: '\\text{Fe}_2\\text{O}_3 + 3\\text{CO} \\xrightarrow{t^\\circ} 2\\text{Fe} + 3\\text{CO}_2',
        variables: [{ symbol: 'n_{\\text{Fe}}', meaning: 'Bằng $2\\,n_{\\text{Fe}_2\\text{O}_3}$' }],
        conditions: ['Phương pháp nhiệt luyện']
      }
    ],
    keyPoints: [
      'K, Na, Ca, Mg, Al: CHỈ điều chế bằng điện phân nóng chảy.',
      'Cryolite ($\\{Na}_3\\text{AlF}_6$) trong luyện Al có 3 vai trò: hạ $t^\\circ_{\\text{nc}}$, tăng độ dẫn điện, tạo lớp xỉ nổi bảo vệ Al.',
      'Tái chế 1 kg Al tiết kiệm gần $95\\%$ điện năng so với luyện mới từ quặng bauxite.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m6-03-a',
        title: 'Tính khối lượng sắt từ quặng hematite',
        problem: 'Khử hoàn toàn $16\\text{ g}$ $\\text{Fe}_2\\text{O}_3$ bằng khí CO dư ở nhiệt độ cao. Tính khối lượng Fe thu được.',
        steps: ['Tính $n_{\\text{Fe}_2\\text{O}_3} = 16/160 = 0{,}1\\text{ mol}$.', 'Bảo toàn Fe: $n_{\\text{Fe}} = 2\\times 0{,}1 = 0{,}2\\text{ mol} \\Rightarrow m_{\\text{Fe}} = 0{,}2\\times 56 = 11{,}2\\text{ g}$.'],
        answer: '$11{,}2\\text{ g}$.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m6-03-a',
        question: 'Thành phần chính của quặng bauxite (nguyên liệu sản xuất nhôm) là:',
        options: ['$\\text{Al}_2\\text{O}_3\\cdot n\\text{H}_2\\text{O}$', '$\\text{Fe}_2\\text{O}_3$', '$\\text{FeS}_2$', '$\\text{NaCl}$'],
        correctAnswer: 'A',
        explanation: 'Quặng bauxite giàu aluminium oxide ngậm nước.'
      },
      {
        id: 'cp-chem12-m6-03-b',
        question: 'Phương pháp nào được dùng để tách kim loại Na, Mg, Al trong công nghiệp?',
        options: ['Thủy luyện', 'Nhiệt luyện bằng CO', 'Điện phân nóng chảy', 'Hoà tan trong HCl'],
        correctAnswer: 'C',
        explanation: 'Các kim loại mạnh này chỉ tách được bằng điện phân nóng chảy.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-chem12-m6-04',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m6',
    lessonIds: ['chem12-kntt-l16'],
    outcomeIds: ['out-chem12-m6-04'],
    questionTypeIds: ['chem12-qt16'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Hợp kim',
    objectives: ['Trình bày khái niệm và giải thích sự khác biệt tính chất giữa hợp kim và kim loại gốc.', 'Nêu đúng thành phần và ứng dụng của gang, thép, inox, duralumin, đồng thau, đồng thanh.'],
    content: [
      '**Hợp kim** là vật liệu kim loại chứa một kim loại cơ bản và một hoặc một số kim loại khác hoặc phi kim (ví dụ carbon trong gang, thép). Sự xuất hiện nguyên tử khác kích thước làm xô lệch mạng tinh thể, cản trở các lớp nguyên tử trượt lên nhau nên hợp kim thường **cứng và bền hơn**, nhưng đồng thời **nhiệt độ nóng chảy thấp hơn** và **độ dẫn điện giảm đi** so với kim loại tinh khiết.',
      'Các hợp kim quan trọng: **gang** (Fe + $2$–$5\\%$ C, giòn), **thép** (Fe + $<2\\%$ C, dẻo dai chịu lực), **thép không gỉ/inox** (Fe + Cr + Ni), **duralumin** (Al + Cu + Mg/Mn, nhẹ bền làm máy bay), **đồng thau** (Cu + Zn) và **đồng thanh** (Cu + Sn).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m6-04-1',
        label: 'Phân biệt gang và thép theo % khối lượng C',
        expression: '\\text{Thép}: \\%\\text{C} < 2\\% \\qquad | \\qquad \\text{Gang}: 2\\% \\le \\%\\text{C} \\le 5\\%',
        variables: [{ symbol: '\\%\\text{C}', meaning: 'Phần trăm khối lượng carbon trong hợp kim sắt' }],
        conditions: ['Quá trình luyện thép giảm bớt C từ gang bằng $\\text{O}_2$']
      }
    ],
    keyPoints: [
      'Đồng thau: Cu–Zn (khóa cửa, kèn đồng); Đồng thanh: Cu–Sn (trống đồng, tượng đồng).',
      'Hợp kim duralumin dùng chế tạo vỏ máy bay, ô tô vì nhẹ và chịu lực tốt.',
      'Tính chất hoá học của hợp kim tương tự các đơn chất thành phần (tính chất cơ – lí thay đổi rõ).'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m6-04-a',
        title: 'Giải thích vì sao dùng duralumin thay Al nguyên chất làm máy bay',
        problem: 'Tại sao ngành hàng không dùng hợp kim duralumin thay vì nhôm tinh khiết?',
        steps: ['Nhôm nguyên chất khá mềm và kém bền cơ học khi chịu lực rung động lớn.', 'Pha thêm Cu, Mg, Mn tạo hợp kim duralumin vẫn giữ được độ nhẹ gần nhôm nhưng độ bền kéo và độ cứng tăng vượt trội.'],
        answer: 'Vừa nhẹ vừa bền cứng chịu lực tốt.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m6-04-a',
        question: 'Thành phần chính của thép không gỉ (inox) ngoài Fe còn có cặp kim loại nào?',
        options: ['Cr và Ni', 'Cu và Zn', 'Mg và Al', 'Sn và Pb'],
        correctAnswer: 'A',
        explanation: 'Cr và Ni tạo lớp màng bảo vệ chống gỉ cực tốt cho thép.'
      },
      {
        id: 'cp-chem12-m6-04-b',
        question: 'Hợp kim đồng thau có hai thành phần chính là:',
        options: ['Cu và Sn', 'Cu và Zn', 'Cu và Ni', 'Cu và Al'],
        correctAnswer: 'B',
        explanation: 'Đồng thau là Cu–Zn; đồng thanh là Cu–Sn.'
      }
    ],
    orderIndex: 4,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-chem12-m6-05',
    courseId: 'grade12:chemistry',
    moduleId: 'chem12-m6',
    lessonIds: ['chem12-kntt-l17'],
    outcomeIds: ['out-chem12-m6-05'],
    questionTypeIds: ['chem12-qt17'],
    sourceIds: ['chem12-source-official-program', 'chem12-source-kntt-textbook'],
    title: 'Sự ăn mòn kim loại',
    objectives: ['Phân biệt chính xác ăn mòn hoá học và ăn mòn điện hoá.', 'Giải thích cơ chế bảo vệ bề mặt và bảo vệ điện hoá (vật hi sinh) trong thực tiễn.'],
    content: [
      '**Ăn mòn hoá học** là quá trình oxi hoá – khử trực tiếp giữa kim loại với chất oxi hoá môi trường (không phát sinh dòng điện), ví dụ sắt cháy trong $\\text{Cl}_2$ khô. **Ăn mòn điện hoá** xảy ra khi hội đủ 3 điều kiện: (1) *2 điện cực khác nhau về bản chất*, (2) *tiếp xúc trực tiếp hoặc gián tiếp qua dây dẫn*, (3) *cùng tiếp xúc với dung dịch chất điện li*.',
      'Trong ăn mòn điện hoá, **kim loại mạnh hơn đóng vai trò anode (−)** và bị oxi hoá (ăn mòn). Do đó, muốn bảo vệ vỏ tàu biển bằng thép (chứa Fe), người ta gắn các **khối kẽm (Zn)** lên vỏ tàu ngâm trong nước biển (Zn mạnh hơn Fe nên tự hi sinh ăn mòn trước) — đây là *phương pháp điện hoá*.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-chem12-m6-05-1',
        label: 'Ăn mòn gang/thép trong không khí ẩm',
        expression: '\\text{Anode (Fe)}: \\text{Fe} \\to \\text{Fe}^{2+} + 2e \\quad | \\quad \\text{Cathode (C)}: \\text{O}_2 + 2\\text{H}_2\\text{O} + 4e \\to 4\\text{OH}^-',
        variables: [{ symbol: '\\text{Fe(OH)}_3\\cdot n\\text{H}_2\\text{O}', meaning: 'Gỉ sắt màu nâu đỏ xốp' }],
        conditions: ['Môi trường trung tính có ẩm và $\\text{O}_2$']
      }
    ],
    keyPoints: [
      'Tôn mạ kẽm (Zn) bị xước: Zn hi sinh → Fe được bảo vệ.',
      'Sắt tây (mạ Sn) bị xước: Fe mạnh hơn Sn → Fe bị ăn mòn nhanh hơn.',
      'Sơn, bôi dầu mỡ, mạ Cr/Ni/Zn, tạo hợp kim inox đều là cách chống ăn mòn hiệu quả.'
    ],
    workedExamples: [
      {
        id: 'ex-chem12-m6-05-a',
        title: 'So sánh tốc độ gỉ của đinh sắt tây và tôn mạ kẽm khi xước',
        problem: 'Cả hộp sắt tây (mạ Sn) và tấm tôn lợp nhà (mạ Zn) đều bị cào xước sâu để ngoài trời mưa. Cái nào lõi sắt bị gỉ nhanh hơn?',
        steps: ['Trong tôn mạ Zn: Zn mạnh hơn Fe nên Zn làm anode bị ăn mòn thay Fe.', 'Trong sắt tây mạ Sn: Fe mạnh hơn Sn nên Fe làm anode bị ăn mòn nhanh chóng.'],
        answer: 'Hộp sắt tây (mạ Sn) lõi sắt bị gỉ nhanh hơn hẳn.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-chem12-m6-05-a',
        question: 'Trường hợp nào sau đây xảy ra ăn mòn điện hoá?',
        options: ['Thanh sắt nung nóng trong bình khí $\\text{Cl}_2$ khô', 'Vỏ tàu thép gắn khối Zn ngâm trong nước biển', 'Miếng nhôm tan trong khí $\\text{O}_2$ khô', 'Thanh bạc để trong không khí chứa $\\text{H}_2\\text{S}$'],
        correctAnswer: 'B',
        explanation: 'Hội đủ 3 điều kiện: Fe và Zn khác nhau, tiếp xúc nhau, cùng ngâm nước biển (điện li).'
      },
      {
        id: 'cp-chem12-m6-05-b',
        question: 'Để bảo vệ đường ống thép chôn dưới đất ẩm bằng phương pháp điện hoá, ta nối ống với kim loại nào?',
        options: ['Đồng (Cu)', 'Chì (Pb)', 'Magie (Mg) hoặc Kẽm (Zn)', 'Thiếc (Sn)'],
        correctAnswer: 'C',
        explanation: 'Phải chọn kim loại có tính khử mạnh hơn Fe làm anode hi sinh.'
      }
    ],
    orderIndex: 5,
    reviewStatus: 'source_checked'
  }
];
