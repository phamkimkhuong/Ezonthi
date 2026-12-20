import type { TheoryBlock } from '@/data/schema';

export const eng12Module2Theory: TheoryBlock[] = [
  {
    id: 'tb-eng12-m2-01',
    courseId: 'grade12:english',
    moduleId: 'eng12-m2',
    lessonIds: ['eng12-gs-l4'],
    outcomeIds: ['out-eng12-m2-01'],
    questionTypeIds: ['eng12-qt04'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Diphthongs /ɔɪ/, /aɪ/, /aʊ/ & Culture Vocabulary',
    objectives: ['Phân biệt đúng ba nguyên âm đôi /ɔɪ/, /aɪ/ và /aʊ/.', 'Sử dụng chính xác các từ/cụm từ: cultural identity, diversity, custom, costume, cuisine, globalisation, culture shock.'],
    content: [
      'Unit 2 luyện ba nguyên âm đôi mở miệng rộng và lướt rõ: /ɔɪ/ (choice, enjoy, loyal), /aɪ/ (identity, spicy, admire, diverse), và /aʊ/ (proud, around, crowd, allow).',
      'Từ vựng chủ đề nhấn mạnh các cặp từ dễ nhầm: custom (phong tục) ≠ costume (trang phục), cuisine (ẩm thực), cultural diversity (đa dạng văn hóa), sense of identity (ý thức bản sắc), origin (nguồn gốc).'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      '/ɔɪ/: oi (choice, noise), oy (enjoy, royal).',
      '/aɪ/: i_e (pride, spicy), y (rely, apply), igh (highlight, sight).',
      '/aʊ/: ou (proud, sound), ow (crowd, allow) — ngoại lệ KHÔNG phải /aʊ/: country, couple, southern, touch (/ʌ/), group, youth (/uː/).'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m2-01-a',
        title: 'Phân biệt custom và costume',
        problem: 'Wearing Ao Dai on Tet is a beloved Vietnamese ___ (custom / costume).',
        steps: ['Đang nói về tập tục "mặc Áo dài dịp Tết" → cần từ chỉ phong tục.', 'custom = phong tục; costume = bộ trang phục.'],
        answer: 'custom'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m2-01-a',
        question: 'Từ nào chứa nguyên âm đôi /aʊ/?',
        options: ['country', 'crowd', 'group', 'touch'],
        correctAnswer: 'B',
        explanation: 'crowd /kraʊd/ có /aʊ/; country, touch có /ʌ/; group có /uː/.'
      },
      {
        id: 'cp-eng12-m2-01-b',
        question: 'Cụm từ nào nghĩa là "sốc văn hóa"?',
        options: ['culture shock', 'cultural blend', 'local festival', 'global market'],
        correctAnswer: 'A',
        explanation: 'culture shock là trạng thái bỡ ngỡ khi sống trong môi trường văn hóa mới.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m2-02',
    courseId: 'grade12:english',
    moduleId: 'eng12-m2',
    lessonIds: ['eng12-gs-l5'],
    outcomeIds: ['out-eng12-m2-02'],
    questionTypeIds: ['eng12-qt05'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Articles (a, an, the, zero article)',
    objectives: ['Chọn đúng a/an theo âm đầu của từ theo sau.', 'Vận dụng chính xác "the" và zero article (Ø) với tên địa lý, ngôn ngữ, nhạc cụ và khái niệm chung.'],
    content: [
      'Dùng a/an khi nhắc tới một danh từ đếm được số ít chưa xác định. Quy tắc phân biệt a và an dựa vào ÂM đọc đầu tiên: an hour, an MBA, a university, a uniform, a European custom.',
      'Dùng "the" cho vật duy nhất (the sun), lần nhắc thứ 2, so sánh nhất (the largest), nhạc cụ (play the piano), sông/biển/dãy núi/quần đảo (the Alps, the Mekong River) và nước có danh từ chung (the USA, the UK). Không dùng mạo từ (Ø) trước ngôn ngữ, môn thể thao, bữa ăn thường ngày và danh từ trừu tượng/số nhiều nói chung.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m2-02-1',
        label: 'Quy tắc âm đọc với a / an',
        expression: 'a + âm phụ âm | an + âm nguyên âm',
        variables: [{ symbol: 'a university / a European', meaning: 'bắt đầu bằng bán âm /j/' }, { symbol: 'an hour / an honest', meaning: 'chữ h câm, bắt đầu bằng nguyên âm' }],
        conditions: ['Chỉ dùng với danh từ đếm được số ít']
      }
    ],
    keyPoints: [
      'play the + nhạc cụ (the guitar), nhưng play Ø + môn thể thao (football).',
      'in Ø Vietnam / Japan / France, nhưng in the United States / the Philippines / the Netherlands.',
      'Ø Mount Everest (núi đơn), nhưng the Himalayas (dãy núi).'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m2-02-a',
        title: 'Mạo từ trước âm đặc biệt',
        problem: 'Joining ___ international exchange program is ___ unique opportunity.',
        steps: ['international bắt đầu bằng nguyên âm /ɪ/ → an.', 'unique bắt đầu bằng âm /j/ → a.'],
        answer: 'an / a'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m2-02-a',
        question: 'They travelled across ___ Pacific Ocean on a research ship.',
        options: ['a', 'an', 'the', 'Ø (no article)'],
        correctAnswer: 'C',
        explanation: 'Tên đại dương (Pacific Ocean) luôn dùng "the".'
      },
      {
        id: 'cp-eng12-m2-02-b',
        question: 'My cousin plays ___ badminton every weekend and speaks ___ Japanese fluently.',
        options: ['the / the', 'Ø / Ø', 'the / Ø', 'Ø / the'],
        correctAnswer: 'B',
        explanation: 'Môn thể thao và ngôn ngữ đều không dùng mạo từ.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m2-03',
    courseId: 'grade12:english',
    moduleId: 'eng12-m2',
    lessonIds: ['eng12-gs-l6'],
    outcomeIds: ['out-eng12-m2-03'],
    questionTypeIds: ['eng12-qt06'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Reading & Communication: Cultural Diversity',
    objectives: ['Hiểu thông tin chính và chi tiết từ thông báo/đoạn văn văn hóa.', 'Phản hồi lịch sự, đúng văn hóa trong tình huống giới thiệu và khen ngợi.'],
    content: [
      'Trong giao tiếp liên văn hóa, khi ai đó giới thiệu hoặc khen trang phục/ẩm thực truyền thống, hãy đáp bằng sự cảm ơn ấm áp và chia sẻ ngắn gọn (Thank you! It\'s a traditional custom from my hometown.), tránh từ chối kiểu quá khiêm tốn dễ gây hiểu nhầm.',
      'Với dạng đọc hiểu thông báo sự kiện (festival notice), chú ý 4 trường thông tin: ai tổ chức, thời gian/địa điểm, điều kiện tham gia (phí/đăng ký) và điểm nhấn hoạt động.'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'Chức năng giới thiệu người mới: "I\'d like to introduce..." → "Pleased to meet you!"',
      'Chức năng xin phép/hỏi tập tục: "Is it okay if I take a photo?" → "Of course, go right ahead / I\'d rather you didn\'t."',
      'Đọc kỹ từ chỉ số lượng, miễn phí hay có phí trong thông báo.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m2-03-a',
        title: 'Đáp lời khen trang phục truyền thống',
        problem: 'David: "Your Ao Dai looks stunning at today\'s festival!" — Mai: "___"',
        steps: ['David đang khen ngợi → Mai cần cảm ơn lịch sự.', 'Đáp án tự nhiên: "Thank you so much! I\'m glad you like it."'],
        answer: 'Thank you so much! I\'m glad you like it.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m2-03-a',
        question: 'A guest asks: "Could you tell me how to eat this dish?" What is the friendliest reply?',
        options: ['Certainly! You wrap it in rice paper and dip it in sauce.', 'No, I never eat breakfast.', 'Mind your own business.', 'That\'s a terrible question.'],
        correctAnswer: 'A',
        explanation: 'Đáp lại thiện chí và hướng dẫn rõ ràng cách ăn.'
      },
      {
        id: 'cp-eng12-m2-03-b',
        question: 'Thông báo ghi "Free entry for students with valid ID cards." Nghĩa là gì?',
        options: ['Mọi người đều mất phí gấp đôi.', 'Học sinh có thẻ hợp lệ được vào miễn phí.', 'Không cho học sinh tham dự.', 'Chỉ mở cửa buổi sáng.'],
        correctAnswer: 'B',
        explanation: '"Free entry for students with valid ID cards" = vào cửa miễn phí khi mang thẻ học sinh/sinh viên hợp lệ.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];
