import type { TheoryBlock } from '@/data/schema';

export const eng12Module3Theory: TheoryBlock[] = [
  {
    id: 'tb-eng12-m3-01',
    courseId: 'grade12:english',
    moduleId: 'eng12-m3',
    lessonIds: ['eng12-gs-l7'],
    outcomeIds: ['out-eng12-m3-01'],
    questionTypeIds: ['eng12-qt07'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Endings -s/-es, -ed & Green Living Vocabulary',
    objectives: ['Phát âm chuẩn xác cả 3 cách đọc đuôi -s/-es và 3 cách đọc đuôi -ed.', 'Dùng đúng từ vựng: compost, landfill, single-use, eco-friendly, carbon footprint, biodegradable, recycle.'],
    content: [
      'Quy tắc đuôi -s/-es phụ thuộc vào âm cuối của từ gốc: đọc /ɪz/ sau âm gió (/s, z, ʃ, tʃ, dʒ, ʒ/ như washes, reuses, reduces); đọc /s/ sau âm vô thanh (/p, t, k, f, θ/ như stops, protects); đọc /z/ sau các âm hữu thanh còn lại và nguyên âm (saves, cleans, trees).',
      'Quy tắc đuôi -ed cũng xét âm cuối gốc: đọc /ɪd/ sau /t, d/ (planted, polluted); đọc /t/ sau âm vô thanh (/p, k, f, s, ʃ, tʃ/ như stopped, laughed, washed); đọc /d/ sau âm hữu thanh và nguyên âm (cleaned, saved, reused).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m3-01-1',
        label: 'Tóm tắt phát âm đuôi -ed',
        expression: '/t, d/ → /ɪd/ | vô thanh → /t/ | hữu thanh → /d/',
        variables: [{ symbol: '/ɪd/', meaning: 'tạo thêm 1 âm tiết mới (sorted, needed)' }, { symbol: '/t/', meaning: 'p, k, f, s, sh, ch, x (fixed, laughed)' }, { symbol: '/d/', meaning: 'âm rung & nguyên âm (solved, recycled)' }],
        conditions: ['Luôn xét ÂM phát ra, không xét chữ viết']
      }
    ],
    keyPoints: [
      'Chú ý: "reuse" kết thúc bằng âm /z/, nên "reuses" đọc /ɪz/ (không phải /z/).',
      'Chú ý: "laugh" kết thúc bằng âm /f/, nên "laughed" đọc /t/.',
      'Cặp từ dễ nhầm: biodegradable (phân hủy sinh học) ≠ eco-friendly (thân thiện môi trường); landfill (bãi rác) ≠ compost (phân hữu cơ).'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m3-01-a',
        title: 'Xác định âm -s/-es',
        problem: 'Tìm từ có đuôi -s/-es đọc khác: reduces, protects, washes, changes.',
        steps: ['reduces, washes, changes kết thúc gốc bằng âm gió (/s, ʃ, dʒ/) → /ɪz/.', 'protects kết thúc gốc bằng /t/ (vô thanh) → /s/.'],
        answer: 'protects'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m3-01-a',
        question: 'Từ nào có đuôi -ed phát âm là /ɪd/?',
        options: ['sorted', 'washed', 'cleaned', 'saved'],
        correctAnswer: 'A',
        explanation: 'sort kết thúc bằng /t/ nên sorted đọc /ˈsɔːtɪd/.'
      },
      {
        id: 'cp-eng12-m3-01-b',
        question: 'Đâu là hành động giảm rác thải nhựa dùng một lần?',
        options: ['Using single-use plastic straws', 'Carrying a reusable water bottle', 'Throwing batteries in rivers', 'Burning dry leaves in alleys'],
        correctAnswer: 'B',
        explanation: 'reusable water bottle giúp thay thế chai nhựa dùng một lần.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m3-02',
    courseId: 'grade12:english',
    moduleId: 'eng12-m3',
    lessonIds: ['eng12-gs-l8'],
    outcomeIds: ['out-eng12-m3-02'],
    questionTypeIds: ['eng12-qt08'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Verbs with Prepositions & Non-defining "which"',
    objectives: ['Nhớ và áp dụng đúng nhóm động từ đi với giới từ trong Unit 3.', 'Viết/chọn đúng câu chứa ", which + V(số ít)..." thay cho cả mệnh đề phía trước.'],
    content: [
      'Nhiều động từ tiếng Anh bắt buộc đi kèm một giới từ cố định để hoàn chỉnh nghĩa: care about (quan tâm đến), rely on (dựa vào), prepare for (chuẩn bị cho), apologize for (xin lỗi vì), look after (chăm sóc), refer to (đề cập tới), work on (làm về).',
      'Mệnh đề quan hệ dùng "which" đứng sau dấu phẩy có thể thay thế cho toàn bộ nội dung của mệnh đề phía trước (không chỉ một danh từ). Động từ đi sau "which" luôn chia ở dạng số ít.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m3-02-1',
        label: 'Mệnh đề "which" thay thế cả mệnh đề trước',
        expression: 'S + V + ..., which + V(số ít) + ...',
        variables: [{ symbol: ', which', meaning: 'đại diện cho cả sự việc đứng trước dấu phẩy' }, { symbol: 'V(số ít)', meaning: 'VD: reduces, helps, surprises, makes' }],
        conditions: ['Bắt buộc có dấu phẩy', 'Không được thay "which" bằng "that" hoặc "what"']
      }
    ],
    keyPoints: [
      'care about (quan tâm) ≠ care for (chăm sóc).',
      'wait for, apply for, prepare for, apologize for.',
      'rely on, depend on, focus on, concentrate on.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m3-02-a',
        title: 'Nối câu bằng ", which"',
        problem: 'Our class banned plastic cups. This saved 300 cups a month.',
        steps: ['Thay "This" bằng ", which" và giữ nguyên động từ quá khứ hoặc số ít ở hiện tại.', 'Đảm bảo có dấu phẩy trước which.'],
        answer: 'Our class banned plastic cups, which saved 300 cups a month.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m3-02-a',
        question: 'The school installed solar panels, ___ cuts electricity bills dramatically.',
        options: ['which', 'that', 'what', 'who'],
        correctAnswer: 'A',
        explanation: 'Sau dấu phẩy và thay cả mệnh đề trước → bắt buộc dùng "which".'
      },
      {
        id: 'cp-eng12-m3-02-b',
        question: 'Do you care ___ how much water is wasted during laundry?',
        options: ['about', 'at', 'with', 'into'],
        correctAnswer: 'A',
        explanation: 'care about sth = quan tâm đến vấn đề gì.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m3-03',
    courseId: 'grade12:english',
    moduleId: 'eng12-m3',
    lessonIds: ['eng12-gs-l9'],
    outcomeIds: ['out-eng12-m3-03'],
    questionTypeIds: ['eng12-qt09'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Reading & Discourse: Sustainable Habits',
    objectives: ['Nắm bắt mục tiêu, chi tiết và thái độ tác giả trong văn bản môi trường.', 'Sắp xếp hoàn chỉnh đoạn văn theo khung Problem → Action → Benefit.'],
    content: [
      'Văn bản về lối sống bền vững thường đi từ thực trạng lãng phí hoặc ô nhiễm, nêu giải pháp nhỏ dễ thực hiện hằng ngày (Refuse – Reduce – Reuse – Recycle), rồi tổng kết lợi ích dài hạn.',
      'Trong dạng sắp xếp câu, hãy tìm câu chủ đề (topic sentence), xếp các bước theo từ nối trình tự (First, Next, Moreover, As a result) và kết thúc bằng lời kêu gọi hoặc hệ quả.'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'Câu mở đầu thường nêu vấn đề chung hoặc lời mời gọi tham gia.',
      '"For instance / For example" phải theo ngay sau câu khái quát nó minh họa.',
      'Đáp án đọc hiểu đúng phản ánh đúng cường độ (may, often, help) thay vì cực đoan (always, never, completely).'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m3-03-a',
        title: 'Sắp xếp mạch vấn đề – giải pháp',
        problem: 'Sắp xếp: (a) As a result, less plastic enters local rivers. (b) Many shoppers still take several plastic bags daily. (c) Encouraging cloth totes is a practical fix.',
        steps: ['Xác định mạch: (b) nêu vấn đề rác túi nilon → (c) đề xuất giải pháp túi vải.', 'Câu (a) mở bằng "As a result" nên đặt cuối để chốt kết quả.'],
        answer: 'b – c – a'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m3-03-a',
        question: 'Câu nào thích hợp đứng sau: "Students can save electricity in simple ways."?',
        options: ['For example, switching off classroom fans during break times lowers usage.', 'In conclusion, oceans are very deep.', 'First, plastic was invented long ago.', 'However, trees grow leaves in spring.'],
        correctAnswer: 'A',
        explanation: 'Cung cấp ví dụ cụ thể minh họa cho "simple ways".'
      },
      {
        id: 'cp-eng12-m3-03-b',
        question: 'Nếu poster ghi "Bring your own mug for 5,000 VND off", mục tiêu chính của quán là gì?',
        options: ['Khuyến khích giảm ly dùng một lần.', 'Tăng giá cà phê gấp đôi.', 'Ngừng phục vụ đồ uống nóng.', 'Bán thêm ly nhựa mới.'],
        correctAnswer: 'A',
        explanation: 'Giảm giá khi mang ly riêng nhằm hạn chế rác thải ly dùng một lần.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];
