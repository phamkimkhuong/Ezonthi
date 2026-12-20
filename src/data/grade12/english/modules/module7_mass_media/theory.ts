import type { TheoryBlock } from '@/data/schema';

export const eng12Module7Theory: TheoryBlock[] = [
  {
    id: 'tb-eng12-m7-01',
    courseId: 'grade12:english',
    moduleId: 'eng12-m7',
    lessonIds: ['eng12-gs-l19'],
    outcomeIds: ['out-eng12-m7-01'],
    questionTypeIds: ['eng12-qt19'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Intonation & Mass Media Vocabulary',
    objectives: ['Chọn đúng ngữ điệu xuống (↘) và lên (↗) cho 5 kiểu câu phổ biến.', 'Sử dụng đúng từ vựng: mass media, fake news, fact-check, bias, clickbait, broadcast, reliable, cyberbullying.'],
    content: [
      'Ngữ điệu (intonation) truyền đạt thái độ và cấu trúc câu. Ngữ điệu XUỐNG (↘) dùng ở cuối câu trần thuật, câu mệnh lệnh, câu cảm thán và câu hỏi có từ để hỏi (Wh-questions). Ngữ điệu LÊN (↗) dùng ở cuối câu hỏi Yes/No, khi ngập ngừng hoặc các phần tử chưa kết thúc trong danh sách liệt kê.',
      'Trong câu hỏi lựa chọn ("Would you prefer TV ↗ or podcasts ↘?"), giọng đi lên ở phương án đầu và đi xuống ở phương án cuối.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m7-01-1',
        label: 'Mẫu ngữ điệu cốt lõi Unit 7',
        expression: 'Wh- / Statement / Imperative → ↘ | Yes/No → ↗ | A ↗ or B ↘',
        variables: [{ symbol: 'Falling (↘)', meaning: 'hoàn tất ý, câu hỏi thông tin' }, { symbol: 'Rising (↗)', meaning: 'chờ xác nhận Yes/No, còn tiếp' }],
        conditions: ['Tag question nghi ngờ thật → ↗; mong đồng tình → ↘']
      }
    ],
    keyPoints: [
      'fact-check = kiểm chứng thông tin; clickbait = giật tít câu view; bias = thiên lệch quan điểm.',
      'digital footprint = dấu vết số; broadcast = phát sóng; credible/reliable source = nguồn đáng tin cậy.',
      'spread misinformation = lan truyền thông tin sai lệch.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m7-01-a',
        title: 'Xác định ngữ điệu câu hỏi liệt kê/lựa chọn',
        problem: 'Xác định ngữ điệu: "Do you follow print newspapers, podcasts, or news apps?"',
        steps: ['Là câu hỏi lựa chọn / liệt kê phương án trước chữ "or".', 'Hai mục đầu lên giọng (↗), mục cuối xuống giọng (↘) hoặc nếu là Yes/No chung cả nhóm thì lên giọng ở cuối.'],
        answer: 'Rising on the first items, falling on the final alternative (if choosing one).'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m7-01-a',
        question: 'Câu hỏi nào thường kết thúc bằng ngữ điệu XUỐNG (↘)?',
        options: ['Who edited this podcast?', 'Did you verify that link?', 'Are you watching the news?', 'Can we trust this post?'],
        correctAnswer: 'A',
        explanation: 'Wh-question ("Who edited...?") thường xuống giọng ở cuối câu.'
      },
      {
        id: 'cp-eng12-m7-01-b',
        question: 'A sensational headline designed purely to attract clicks is called ___.',
        options: ['clickbait', 'broadcast', 'caption', 'journal'],
        correctAnswer: 'A',
        explanation: 'clickbait = tiêu đề giật gân câu lượt nhấp.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m7-02',
    courseId: 'grade12:english',
    moduleId: 'eng12-m7',
    lessonIds: ['eng12-gs-l20'],
    outcomeIds: ['out-eng12-m7-02'],
    questionTypeIds: ['eng12-qt20'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Clauses of Manner & Result',
    objectives: ['Phân biệt chính xác cách chia động từ thực tế và giả định sau "as if / as though".', 'Dùng đúng so…that và such…that (kể cả so many/much/few/little + N + that).'],
    content: [
      'Mệnh đề trạng ngữ chỉ cách thức dùng "as if" hoặc "as though" (như thể là). Khi mô tả vẻ bề ngoài có khả năng đúng thực tế (It looks as if it is going to rain), ta giữ thì hiện tại. Khi mô tả điều giả định/trái với thực tế hiện tại, ta lùi về quá khứ giả định (He talks as if he knew/were — thực tế không biết/không phải).',
      'Mệnh đề trạng ngữ chỉ kết quả dùng "so + adj/adv + that" hoặc "such + (a/an) + adj + N + that". Chú ý nhóm đặc biệt: "so many/few + N đếm được số nhiều + that" và "so much/little + N không đếm được + that" (không dùng such much/many!).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m7-02-1',
        label: 'So…that vs Such…that',
        expression: 'so + adj/adv + that  |  such + (a/an) + adj + N + that',
        variables: [{ symbol: 'so many / few + Ns', meaning: 'bắt buộc dùng SO' }, { symbol: 'so much / little + Nu', meaning: 'bắt buộc dùng SO' }, { symbol: 'such + adj + Nu/Ns', meaning: 'KHÔNG có a/an (such useful information)' }],
        conditions: ['Kiểm tra danh từ đếm được số ít, số nhiều hay không đếm được']
      }
    ],
    keyPoints: [
      'Trong tiếng Anh chuẩn văn viết, ưu tiên "as if / as though" thay cho "like" khi nối cả mệnh đề S+V.',
      'Với danh từ không đếm được như "news", "information", "advice" → such shocking news (không "a").',
      'Trái thực tế ở hiện tại sau as if → dùng V2/ed (to be → were).'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m7-02-a',
        title: 'Phân biệt so và such',
        problem: 'Điền so hoặc such: The video spread ___ quickly that it reached every class. / It was ___ a popular podcast that tickets sold out.',
        steps: ['"quickly" là trạng từ → so.', '"a popular podcast" là cụm danh từ → such.'],
        answer: 'so / such'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m7-02-a',
        question: 'It was ___ misleading news that several blogs retracted their posts.',
        options: ['such', 'such a', 'so', 'so a'],
        correctAnswer: 'A',
        explanation: '"news" là danh từ không đếm được → such + adj + news (không dùng a).'
      },
      {
        id: 'cp-eng12-m7-02-b',
        question: 'He acts as though he ___ the CEO, even though he just started as an intern.',
        options: ['were', 'is', 'has been', 'will be'],
        correctAnswer: 'A',
        explanation: 'Trái thực tế ở hiện tại ("even though he just started as an intern") → giả định were.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m7-03',
    courseId: 'grade12:english',
    moduleId: 'eng12-m7',
    lessonIds: ['eng12-gs-l21'],
    outcomeIds: ['out-eng12-m7-03'],
    questionTypeIds: ['eng12-qt21'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Reading & Discourse: Digital Media',
    objectives: ['Vận dụng kỹ năng đọc hiểu sâu với văn bản về truyền thông số và an toàn thông tin.', 'Sắp xếp tự nhiên hội thoại kiểm chứng tin và đoạn văn truyền thông.'],
    content: [
      'Các bài đọc Unit 7 xoay quanh kỹ năng Media Literacy: đọc chéo (lateral reading — mở tab khác để kiểm tra nguồn), nhận diện echo chamber (buồng vang thông tin), phân biệt quảng cáo tài trợ (sponsored content) với báo chí độc lập.',
      'Khi sắp xếp đoạn văn/hội thoại về tin đồn mạng, trình tự hợp lý nhất thường là: phát hiện thông tin gây sốc → đặt câu hỏi nghi vấn về nguồn → kiểm chứng qua nguồn uy tín → kết luận hành động (không chia sẻ / đính chính).'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'lateral reading = kiểm chứng nguồn bằng cách đối chiếu các nguồn độc lập khác.',
      'echo chamber = môi trường thuật toán chỉ hiển thị quan điểm giống người dùng.',
      'sponsored content = nội dung trả phí quảng cáo, cần phân biệt với tin biên tập khách quan.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m7-03-a',
        title: 'Sắp xếp hội thoại kiểm chứng tin',
        problem: 'Sắp xếp: (a) Let\'s check the official city website first. (b) Did you see that post saying school is closed tomorrow? (c) Good idea—the account looks brand new.',
        steps: ['Câu hỏi nêu tin đồn mở đầu hội thoại (b), tiếp theo là lời đề nghị kiểm chứng (a).', 'Câu (c) đáp "Good idea" để đồng tình với lời đề nghị trước đó.'],
        answer: 'b – a – c'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m7-03-a',
        question: 'Kỹ thuật "lateral reading" khuyên người đọc làm gì?',
        options: ['Mở thêm nguồn độc lập để đối chiếu độ uy tín của trang web.', 'Chỉ đọc mỗi dòng tiêu đề thật to.', 'Tin ngay bài có nhiều lượt thích nhất.', 'Chia sẻ trước rồi kiểm tra tuần sau.'],
        correctAnswer: 'A',
        explanation: 'Đọc chéo nghĩa là kiểm tra nguồn từ bên ngoài thay vì chỉ đọc trên chính trang đó.'
      },
      {
        id: 'cp-eng12-m7-03-b',
        question: 'Cụm "sponsored content" trên trang tin tức có nghĩa là gì?',
        options: ['Nội dung có nhãn hàng tài trợ quảng cáo.', 'Tin khẩn từ đài khí tượng.', 'Bình luận của độc giả ẩn danh.', 'Bài kiểm tra ngữ pháp.'],
        correctAnswer: 'A',
        explanation: 'sponsored content là nội dung được trả tiền để quảng bá.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];
