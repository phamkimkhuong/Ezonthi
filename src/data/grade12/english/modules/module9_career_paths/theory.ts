import type { TheoryBlock } from '@/data/schema';

export const eng12Module9Theory: TheoryBlock[] = [
  {
    id: 'tb-eng12-m9-01',
    courseId: 'grade12:english',
    moduleId: 'eng12-m9',
    lessonIds: ['eng12-gs-l25'],
    outcomeIds: ['out-eng12-m9-01'],
    questionTypeIds: ['eng12-qt25'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Sentence Stress & Career Vocabulary',
    objectives: ['Nhận diện đúng từ mang trọng âm câu trong giao tiếp trung tính và tương phản.', 'Dùng chính xác từ vựng: career path, vocational, apprenticeship, mentor, soft skills, adaptable, fulfilling, networking.'],
    content: [
      'Tiếng Anh là ngôn ngữ theo nhịp trọng âm (stress-timed): khoảng thời gian giữa các từ được nhấn khá đều nhau. Vì vậy người nói nhấn rõ TỪ NỘI DUNG (danh từ, động từ chính, tính từ, trạng từ, từ để hỏi Wh-, từ phủ định như not/never/can\'t) và đọc lướt nhanh TỪ CHỨC NĂNG (a/an/the, in/on/to/of, pronouns, and/but, trợ động từ khẳng định).',
      'Lưu ý ngoại lệ: khi cần nhấn mạnh sự đối lập hoặc đính chính thông tin (contrastive stress), bất kỳ từ nào — kể cả đại từ hay giới từ — đều có thể nhận trọng âm chính.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m9-01-1',
        label: 'Phân nhóm Sentence Stress',
        expression: 'STRESS: N, V chính, Adj, Adv, Wh-, Negative | weak: det, prep, pron, conj, aux',
        variables: [{ symbol: 'Content words', meaning: 'mang ý nghĩa cốt lõi của thông điệp' }, { symbol: 'Function words', meaning: 'gắn kết ngữ pháp trong câu' }],
        conditions: ['Từ phủ định (never, can\'t, didn\'t) luôn được nhấn mạnh']
      }
    ],
    keyPoints: [
      'vocational school = trường dạy nghề; apprenticeship = chương trình học nghề/thực tập có hướng dẫn.',
      'mentor = người cố vấn nghề nghiệp; soft skills = kỹ năng mềm (giao tiếp, làm việc nhóm).',
      'fulfilling = đem lại cảm giác viên mãn, ý nghĩa; upskill = nâng cao kỹ năng mới.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m9-01-a',
        title: 'Xác định các từ nhấn trọng âm',
        problem: 'Trong câu "Lan will MEET her MENtor at the CAFÉ", vì sao "will, her, at, the" không được nhấn?',
        steps: ['"will" là trợ động từ khẳng định, "her" là tính từ sở hữu, "at" là giới từ, "the" là mạo từ.', 'Tất cả đều là từ chức năng nên đọc nhẹ, nhường nhịp cho MEET, MENtor, CAFÉ.'],
        answer: 'They are unstressed function words.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m9-01-a',
        question: 'Từ nào sau đây thường ĐƯỢC nhấn trọng âm trong câu "He can\'t find his portfolio"?',
        options: ['can\'t', 'He', 'his', 'Không từ nào'],
        correctAnswer: 'A',
        explanation: 'Trợ động từ phủ định "can\'t" mang nghĩa phủ định quan trọng nên luôn được nhấn.'
      },
      {
        id: 'cp-eng12-m9-01-b',
        question: 'Hands-on training with an experienced tradesperson before becoming certified is an ___.',
        options: ['apprenticeship', 'editorial', 'animation', 'ingredient'],
        correctAnswer: 'A',
        explanation: 'apprenticeship = kỳ học việc/đào tạo nghề thực tế.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m9-02',
    courseId: 'grade12:english',
    moduleId: 'eng12-m9',
    lessonIds: ['eng12-gs-l26'],
    outcomeIds: ['out-eng12-m9-02'],
    questionTypeIds: ['eng12-qt26'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Three-word Phrasal Verbs',
    objectives: ['Nhớ nghĩa chính xác của 12 cụm động từ 3 từ trọng tâm Unit 9.', 'Tránh bẫy ngữ pháp V-ing sau giới từ "to" trong look forward to và get round to.'],
    content: [
      'Cụm động từ 3 từ (three-word phrasal verbs) luôn đi thành khối không tách rời: tân ngữ luôn đứng SAU từ thứ ba (chẳng hạn: come up with an idea, run out of time, live up to expectations).',
      'Nhóm rất hay xuất hiện trong đề TN THPT: look forward to + V-ing (mong đợi), get round to + V-ing (xoay xở có thời gian làm), keep/catch up with (theo kịp/bắt kịp), put up with (chịu đựng), cut down on (cắt giảm), look up to (ngưỡng mộ) ≠ look down on (coi thường), live up to (đáp ứng kỳ vọng), face up to (đối mặt thực tế).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m9-02-1',
        label: 'Nhóm giới từ "to" đi với V-ing',
        expression: 'look forward to / get round to + N / V-ing',
        variables: [{ symbol: 'look up to', meaning: 'kính trọng ai' }, { symbol: 'look down on', meaning: 'coi thường ai' }, { symbol: 'live up to', meaning: 'đáp ứng kỳ vọng' }],
        conditions: ['KHÔNG bao giờ tách tân ngữ xen giữa 3 từ (sai: come up an idea with)']
      }
    ],
    keyPoints: [
      'keep up with = duy trì theo kịp; catch up with = đuổi kịp sau khi bị tụt lại.',
      'run out of = cạn kiệt (thời gian, tiền bạc, kiên nhẫn).',
      'get on with / get along with = hòa thuận với.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m9-02-a',
        title: 'Dạng động từ sau look forward to',
        problem: 'I am looking forward to ___ (meet) the design mentor tomorrow.',
        steps: ['"to" trong "look forward to" là giới từ.', 'Động từ sau giới từ bắt buộc thêm -ing → meeting.'],
        answer: 'meeting'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m9-02-a',
        question: 'We need to ___ a practical plan before Friday\'s presentation.',
        options: ['come up with', 'look down on', 'run out of', 'drop out of'],
        correctAnswer: 'A',
        explanation: 'come up with = nghĩ ra (ý tưởng, kế hoạch).'
      },
      {
        id: 'cp-eng12-m9-02-b',
        question: 'I haven\'t got round to ___ my CV yet.',
        options: ['updating', 'update', 'to update', 'updated'],
        correctAnswer: 'A',
        explanation: 'get round to + V-ing = có thời gian rảnh để làm việc gì.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m9-03',
    courseId: 'grade12:english',
    moduleId: 'eng12-m9',
    lessonIds: ['eng12-gs-l27'],
    outcomeIds: ['out-eng12-m9-03'],
    questionTypeIds: ['eng12-qt27'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Reading & Discourse: Career Planning & Interviews',
    objectives: ['Nắm ý chính, từ vựng ẩn dụ và thái độ cân bằng trong bài đọc hướng nghiệp.', 'Sắp xếp mạch lạc hội thoại tư vấn và đoạn văn lập kế hoạch cá nhân.'],
    content: [
      'Văn bản hướng nghiệp hiện đại nhấn mạnh khái niệm "career adaptability" — con đường sự nghiệp hiếm khi thẳng tắp mà gồm nhiều bước thử nghiệm: job shadowing (đi theo quan sát nghề thực tế), informational interviews (phỏng vấn người trong ngành), và transferable skills (kỹ năng chuyển đổi dùng được nhiều nghề).',
      'Trong hội thoại tư vấn nghề, các lượt lời đi theo dòng tự nhiên: học sinh nêu băn khoăn → cố vấn hỏi sâu về sở thích/thế mạnh → gợi ý hành động thử nghiệm nhỏ → học sinh cảm ơn và chốt bước làm tiếp theo.'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'transferable skills = kỹ năng dùng chung qua nhiều lĩnh vực (phân tích, giao tiếp, quản lý thời gian).',
      'job shadowing = trải nghiệm đi theo quan sát một ngày làm việc thực tế.',
      'Bám sát cấu trúc câu khuyên nhủ: Consider / Try / Start by...'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m9-03-a',
        title: 'Sắp xếp hội thoại cố vấn',
        problem: 'Sắp xếp: (a) Try shadowing a nurse for one morning first. (b) I\'m unsure whether healthcare suits me. (c) Good idea—seeing the real routine will help me decide.',
        steps: ['Học sinh nêu băn khoăn mở đầu (b), sau đó cố vấn gợi ý thử thực tế (a).', 'Học sinh hưởng ứng "Good idea" để khép lại lượt lời (c).'],
        answer: 'b – a – c'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m9-03-a',
        question: 'Hoạt động nào giúp học sinh thấy thực tế một công việc trước khi nộp hồ sơ học ngành đó?',
        options: ['job shadowing', 'avoiding mentors', 'ignoring interests', 'copying friends'],
        correctAnswer: 'A',
        explanation: 'job shadowing = theo chân quan sát người đang làm nghề đó trong thực tế.'
      },
      {
        id: 'cp-eng12-m9-03-b',
        question: 'Câu nào mô tả đúng "transferable skills"?',
        options: ['Kỹ năng giao tiếp và giải quyết vấn đề áp dụng được ở nhiều ngành khác nhau.', 'Bằng lái chỉ dùng cho một chiếc xe cụ thể.', 'Mật khẩu Wi-Fi phòng họp.', 'Quy định nghỉ trưa thứ Sáu.'],
        correctAnswer: 'A',
        explanation: 'Kỹ năng chuyển đổi hữu ích dù thay đổi công việc hay ngành nghề.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];
