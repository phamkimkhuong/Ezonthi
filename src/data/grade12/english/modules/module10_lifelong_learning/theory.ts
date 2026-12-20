import type { TheoryBlock } from '@/data/schema';

export const eng12Module10Theory: TheoryBlock[] = [
  {
    id: 'tb-eng12-m10-01',
    courseId: 'grade12:english',
    moduleId: 'eng12-m10',
    lessonIds: ['eng12-gs-l28'],
    outcomeIds: ['out-eng12-m10-01'],
    questionTypeIds: ['eng12-qt28'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Question Intonation & Lifelong Learning Vocabulary',
    objectives: ['Phân biệt chuẩn xác ngữ điệu 5 kiểu câu hỏi chính trong tiếng Anh.', 'Sử dụng đúng từ vựng: lifelong learning, self-directed, brush up on, broaden one\'s horizons, night school, distance learning, discipline, curiosity.'],
    content: [
      'Ôn lại hệ thống ngữ điệu câu hỏi cuối khóa: Yes/No questions, câu hỏi nhắc lại/ngạc nhiên (echo questions: "Sixty-five? Really?"), và yêu cầu lịch sự ("Could you repeat that?") đều LÊN giọng (↗).',
      'Wh-questions hỏi thông tin mới và phương án cuối của câu hỏi lựa chọn ("Books ↗ or audiobooks ↘?") đều XUỐNG giọng (↘). Riêng câu hỏi Wh- dùng để hỏi lại khi nghe chưa rõ ("You moved WHERE ↗?") sẽ lên giọng.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m10-01-1',
        label: 'Tổng hợp Question Intonation',
        expression: 'Yes/No / Echo / Polite Request → ↗ | Wh- (neutral) → ↘ | A ↗ or B ↘',
        variables: [{ symbol: 'Echo question', meaning: 'You quit WHAT? (↗ ngạc nhiên)' }, { symbol: 'Neutral Wh-', meaning: 'Why do adults keep learning? (↘)' }],
        conditions: ['Ý định ngạc nhiên/hỏi lại luôn chuyển ngữ điệu sang LÊN (↗)']
      }
    ],
    keyPoints: [
      'brush up on = ôn lại kỹ năng/kiến thức từng biết nhưng lâu không dùng.',
      'broaden one\'s horizons = mở rộng tầm nhìn, hiểu biết.',
      'self-directed learning = tự học chủ động; distance learning = học từ xa.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m10-01-a',
        title: 'Echo question ngạc nhiên',
        problem: 'Xác định ngữ điệu: "He earned his second degree at seventy?"',
        steps: ['Dù có cấu trúc câu trần thuật, dấu hỏi và ngữ cảnh tỏ ý bất ngờ → echo question.', 'Vì thế cuối câu LÊN giọng (↗).'],
        answer: 'Rising intonation (↗)'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m10-01-a',
        question: 'Câu nào thường dùng ngữ điệu XUỐNG (↘)?',
        options: ['How do you stay motivated to study?', 'Do you attend night school?', 'Could you send the reading list?', 'You read fifty books last year?'],
        correctAnswer: 'A',
        explanation: 'Wh-question trung tính hỏi thông tin → falling intonation (↘).'
      },
      {
        id: 'cp-eng12-m10-01-b',
        question: 'Trước chuyến công tác, ông Hùng muốn ôn lại tiếng Đức từng học → dùng cụm nào?',
        options: ['brush up on', 'run out of', 'look down on', 'drop out of'],
        correctAnswer: 'A',
        explanation: 'brush up on = trau dồi, ôn lại kiến thức cũ.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m10-02',
    courseId: 'grade12:english',
    moduleId: 'eng12-m10',
    lessonIds: ['eng12-gs-l29'],
    outcomeIds: ['out-eng12-m10-02'],
    questionTypeIds: ['eng12-qt29'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Reported Speech with to-infinitive',
    objectives: ['Phân loại chính xác 3 nhóm động từ tường thuật: (+ O + to V), (+ to V) và (+ V-ing).', 'Chuyển đổi đúng câu phủ định ("not to V"), đại từ và trạng từ chỉ thời gian/nơi chốn.'],
    content: [
      'Khi tường thuật mệnh lệnh, lời khuyên, yêu cầu, nhắc nhở hoặc cảnh báo, ta dùng động từ tường thuật kèm tân ngữ + (not) to-V: tell/ask/advise/remind/warn/invite/encourage/persuade + O + (not) to-V.',
      'Khi người nói tự đưa ra lời đề nghị, hứa hẹn, đồng ý hoặc từ chối (chủ thể hành động là chính người nói), KHÔNG có tân ngữ chen giữa: offer/promise/agree/refuse/threaten + (not) to-V. Riêng "suggest" không bao giờ dùng "suggest sb to V"; phải dùng "suggest + V-ing" hoặc "suggest (that) S + (should) V0".'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m10-02-1',
        label: '3 nhóm Reported Speech trọng tâm',
        expression: 'Group 1: V + O + (not) to-V | Group 2: V + (not) to-V | Group 3: suggest + V-ing',
        variables: [{ symbol: 'Group 1', meaning: 'tell, ask, advise, remind, warn, invite, encourage' }, { symbol: 'Group 2', meaning: 'offer, promise, agree, refuse' }, { symbol: 'Time shifts', meaning: 'tomorrow→the next day, today→that day, here→there' }],
        conditions: ['Phủ định luôn đặt NOT trước TO: not to + V0']
      }
    ],
    keyPoints: [
      '"Don\'t forget to submit..." → reminded me TO submit (không có "not" thừa!).',
      '"Never give up..." → advised/encouraged me NOT to give up.',
      'Sai: offered me to help → Đúng: offered TO help me.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m10-02-a',
        title: 'Chuyển lời nhắc phủ định',
        problem: '"Don\'t forget to renew your library card tomorrow," Lan said to me.',
        steps: ['"Don\'t forget to..." mang nghĩa nhắc nhở khẳng định → reminded me to renew.', 'Đổi "your → my", "tomorrow → the next day".'],
        answer: 'Lan reminded me to renew my library card the next day.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m10-02-a',
        question: '"I\'ll lend you my grammar notes," Tom said. → Tom ___',
        options: ['offered to lend me his grammar notes.', 'offered me to lend his grammar notes.', 'suggested me to lend his notes.', 'warned me lending his notes.'],
        correctAnswer: 'A',
        explanation: 'offer + to-V (không đặt "me" giữa offer và to).'
      },
      {
        id: 'cp-eng12-m10-02-b',
        question: 'The coach warned the runners ___ out too fast at the start.',
        options: ['not to go', 'to not go', 'don\'t go', 'not going'],
        correctAnswer: 'A',
        explanation: 'Cấu trúc phủ định: warn + O + not to + V0.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m10-03',
    courseId: 'grade12:english',
    moduleId: 'eng12-m10',
    lessonIds: ['eng12-gs-l30'],
    outcomeIds: ['out-eng12-m10-03'],
    questionTypeIds: ['eng12-qt30'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Reading & Discourse: Self-directed Learning',
    objectives: ['Hiểu sâu các khái niệm tự học hiện đại (spaced repetition, active recall, growth mindset).', 'Sắp xếp tự nhiên email học thuật, hội thoại học nhóm và đoạn nghị luận ngắn.'],
    content: [
      'Khoa học nhận thức chỉ ra rằng học tập suốt đời bền vững dựa trên 3 thói quen cốt lõi: Active Recall (tự kiểm tra trí nhớ thay vì đọc lại thụ động), Spaced Repetition (ôn giãn cách theo chu kỳ để chống quên), và Growth Mindset (xem sai sót là dữ liệu giúp cải thiện).',
      'Trong các bài sắp xếp cuối chương trình 12, hãy kiểm tra kỹ tất cả các mỏ neo: thì thời gian (last month → now → next term), đại từ quy chiếu (it, they, these techniques) và cặp liên kết tương phản–bổ sung–kết luận.'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'active recall = chủ động truy xuất kiến thức từ trí nhớ (tự hỏi/làm quiz).',
      'spaced repetition = ôn tập lại theo khoảng thời gian tăng dần thay vì học dồn 1 đêm.',
      'growth mindset = tư duy phát triển: năng lực tăng lên nhờ rèn luyện.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m10-03-a',
        title: 'Sắp xếp đoạn phương pháp ôn tập',
        problem: 'Sắp xếp: (a) Spaced repetition solves this problem by scheduling short reviews. (b) Cramming fills memory fast but fades within days. (c) Consequently, knowledge stays ready for exams months later.',
        steps: ['Mở đầu bằng hạn chế của học dồn (b), rồi nối giải pháp "this problem" (a).', 'Chốt kết quả dài hạn bằng "Consequently" (c).'],
        answer: 'b – a – c'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m10-03-a',
        question: 'Phương pháp nào được khuyên thay cho việc đọc lại sách thụ động nhiều lần?',
        options: ['Active recall (tự kiểm tra không nhìn sách)', 'Học nhồi lúc 3 giờ sáng', 'Chỉ gạch bút màu mọi dòng chữ', 'Ngừng ôn tập hoàn toàn'],
        correctAnswer: 'A',
        explanation: 'Active recall giúp não củng cố liên kết trí nhớ bền vững hơn đọc lại.'
      },
      {
        id: 'cp-eng12-m10-03-b',
        question: 'Người có "growth mindset" phản ứng thế nào khi làm sai một bài kiểm tra?',
        options: ['Xem lỗi sai là tín hiệu chỉ ra phần cần luyện tập thêm.', 'Bỏ cuộc ngay lập tức.', 'Cho rằng bản thân vĩnh viễn kém môn đó.', 'Đổ lỗi hết cho thời tiết.'],
        correctAnswer: 'A',
        explanation: 'Tư duy phát triển coi sai sót là cơ hội học hỏi.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];
