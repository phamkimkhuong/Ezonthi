import type { TheoryBlock } from '@/data/schema';

export const eng12Module8Theory: TheoryBlock[] = [
  {
    id: 'tb-eng12-m8-01',
    courseId: 'grade12:english',
    moduleId: 'eng12-m8',
    lessonIds: ['eng12-gs-l22'],
    outcomeIds: ['out-eng12-m8-01'],
    questionTypeIds: ['eng12-qt22'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Linking Sounds, Weak Forms & Wildlife Vocabulary',
    objectives: ['Nhận diện đúng hiện tượng nối âm phụ âm–nguyên âm và linking /r/ trong cụm ngắn.', 'Phân biệt weak form và strong form của các từ chức năng phổ biến (to, of, and, for, can, at, from).', 'Sử dụng đúng từ vựng: endangered, extinct, habitat, poaching, captivity, sanctuary, reintroduce, biodiversity.'],
    content: [
      'Trong lời nói tự nhiên tiếng Anh, người bản xứ nối liền âm phụ âm cuối của một từ với âm nguyên âm đầu của từ tiếp theo (turn_off, look_after, save_our_oceans, protect_an_eagle). Trong giọng Anh–Anh (BrE), âm /r/ cuối từ được phát âm nối khi từ sau bắt đầu bằng nguyên âm (for_a, their_eggs, more_animals).',
      'Các từ chức năng ngắn (giới từ, liên từ, trợ động từ) thường đọc lướt dạng YẾU (/ə/) ở giữa câu: can /kən/, to /tə/, of /əv/, for /fə/, from /frəm/. Chúng chỉ đọc dạng MẠNH khi đứng cuối câu (Where are they FROM /frɒm/?), khi trả lời ngắn (Yes, I CAN /kæn/), hoặc khi nhấn tương phản.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m8-01-1',
        label: 'Quy tắc nối âm & weak form',
        expression: 'C + V → C‿V (look‿after) | Function word: mid → weak (/ə/), end → strong',
        variables: [{ symbol: 'can', meaning: 'yếu /kən/ ↔ mạnh /kæn/' }, { symbol: 'for', meaning: 'yếu /fə/ ↔ mạnh /fɔː/' }, { symbol: 'from', meaning: 'yếu /frəm/ ↔ mạnh /frɒm/' }],
        conditions: ['Nhận diện theo ÂM cuối/đầu, không xét chữ viết câm']
      }
    ],
    keyPoints: [
      'endangered = có nguy cơ tuyệt chủng; extinct = đã tuyệt chủng hoàn toàn; vulnerable = dễ bị tổn thương.',
      'poaching = săn bắt/đánh bắt trái phép; captivity = điều kiện nuôi nhốt; sanctuary = khu bảo tồn.',
      'reintroduce into the wild = tái thả về tự nhiên.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m8-01-a',
        title: 'Tìm vị trí nối âm',
        problem: 'Trong câu "Volunteers look after injured owls", cặp từ nào nối âm?',
        steps: ['look (/k/) + after (/ɑː/) → nối âm /k‿ɑː/.', 'after (/r/ BrE) + injured (/ɪ/) → linking /r/.'],
        answer: 'look‿after (and after‿injured in BrE)'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m8-01-a',
        question: 'Từ "of" trong cụm "a flock of birds" thường đọc ở dạng nào?',
        options: ['Weak form /əv/', 'Strong form /ɒv/ kéo dài', 'Âm câm hoàn toàn', 'Đọc thành /ɔːf/'],
        correctAnswer: 'A',
        explanation: 'Giới từ "of" ở giữa câu không nhấn mạnh đọc yếu /əv/.'
      },
      {
        id: 'cp-eng12-m8-01-b',
        question: 'Illegal hunting of wild animals for tusks or horns is called ___.',
        options: ['poaching', 'composting', 'broadcasting', 'migrating'],
        correctAnswer: 'A',
        explanation: 'poaching = săn trộm động vật hoang dã.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m8-02',
    courseId: 'grade12:english',
    moduleId: 'eng12-m8',
    lessonIds: ['eng12-gs-l23'],
    outcomeIds: ['out-eng12-m8-02'],
    questionTypeIds: ['eng12-qt23'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Clauses of Condition & Comparison',
    objectives: ['Sử dụng chính xác unless, provided (that), as long as, in case mà không mắc lỗi phủ định kép hay thừa will.', 'Viết/chọn đúng mệnh đề so sánh bằng, so sánh hơn và so sánh gấp bội.'],
    content: [
      'Ngoài "if", tiếng Anh dùng "unless" (= if...not, trừ khi), "provided (that)" và "as long as" (= miễn là, với điều kiện là), và "in case" (= phòng khi). Giống mệnh đề "if", các mệnh đề này nói về tương lai luôn chia HIỆN TẠI ĐƠN (không dùng will).',
      'Mệnh đề so sánh dùng "as + adj/adv + as" (bằng), "not as/so + adj/adv + as" (không bằng), "adj-er / more + adj + than" (hơn), và so sánh gấp bội "twice / three times as + adj/many + as".'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m8-02-1',
        label: 'Quy tắc điều kiện & so sánh cốt lõi',
        expression: 'unless = if ... not  |  twice/three times + as + adj/adv + as',
        variables: [{ symbol: 'provided (that) / as long as', meaning: 'với điều kiện là (nghĩa tích cực)' }, { symbol: 'in case + S + V', meaning: 'phòng khi điều gì xảy ra' }],
        conditions: ['Không dùng "will" sau unless / as long as / provided that / in case']
      }
    ],
    keyPoints: [
      'Sai: Unless rangers don\'t patrol... → Đúng: Unless rangers patrol...',
      'Sai: twice bigger than → Đúng (chuẩn học thuật): twice as big as.',
      'Có thể nhấn mạnh so sánh hơn bằng much / far / slightly / a bit + comparative.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m8-02-a',
        title: 'Chuyển đổi If…not sang Unless',
        problem: 'If we do not protect mangroves, coastal erosion will worsen. → Unless ___',
        steps: ['Thay "If we do not" bằng liên từ phủ định "Unless we".', 'Đổi động từ sang dạng khẳng định "protect" và giữ nguyên mệnh đề chính.'],
        answer: 'Unless we protect mangroves, coastal erosion will worsen.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m8-02-a',
        question: 'Coral reefs can recover ___ water temperatures stay within safe limits.',
        options: ['as long as', 'unless', 'although', 'despite'],
        correctAnswer: 'A',
        explanation: 'Nghĩa "miễn là nhiệt độ nước giữ ở mức an toàn" → as long as.'
      },
      {
        id: 'cp-eng12-m8-02-b',
        question: 'The new reserve is three times ___ the old one.',
        options: ['as large as', 'larger as', 'as large than', 'more large than'],
        correctAnswer: 'A',
        explanation: 'So sánh gấp bội: three times + as + adj + as.'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m8-03',
    courseId: 'grade12:english',
    moduleId: 'eng12-m8',
    lessonIds: ['eng12-gs-l24'],
    outcomeIds: ['out-eng12-m8-03'],
    questionTypeIds: ['eng12-qt24'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Reading & Discourse: Conservation',
    objectives: ['Đọc hiểu hiệu quả văn bản bảo tồn và phân biệt giữa phục hồi bước đầu với an toàn tuyệt đối.', 'Sắp xếp hoàn chỉnh đoạn văn theo khung Threat → Solution → Outcome.'],
    content: [
      'Văn bản về bảo tồn thường chứng minh rằng bảo vệ thiên nhiên cần phối hợp cả sinh thái lẫn kinh tế địa phương: khi cộng đồng được chia sẻ lợi ích từ du lịch sinh thái (ecotourism) hoặc tuần tra trả lương, nạn săn trộm giảm mạnh.',
      'Các cấu trúc sắp xếp tiêu biểu: giới thiệu mối đe dọa (habitat fragmentation) → đề xuất giải pháp (wildlife corridors) → dẫn chứng/kết quả ("within five years...") → ý nghĩa mở rộng.'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'stabilised = ổn định lại (không đồng nghĩa với fully recovered).',
      'wildlife corridor = hành lang xanh nối các mảng rừng bị chia cắt.',
      'community-led conservation = bảo tồn dựa vào cộng đồng địa phương.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m8-03-a',
        title: 'Sắp xếp đoạn báo cáo hành lang xanh',
        problem: 'Sắp xếp: (a) Safe crossings now reconnect fragmented patches of forest. (b) Highways often cut right across animal migration paths. (c) Consequently, road collisions have dropped sharply.',
        steps: ['Đặt vấn đề đường cao tốc cắt ngang lối di cư (b) lên đầu, tiếp theo là giải pháp cầu/hành lang (a).', 'Chốt kết quả giảm va chạm bằng "Consequently" (c).'],
        answer: 'b – a – c'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m8-03-a',
        question: 'Nếu bài nói "Numbers stabilised, though the species remains endangered", điều nào đúng?',
        options: ['Số lượng ngừng sụt giảm nhưng vẫn cần bảo vệ.', 'Loài này đã hoàn toàn hết nguy hiểm.', 'Loài này đã tuyệt chủng vĩnh viễn.', 'Số lượng tăng gấp trăm lần trong 1 ngày.'],
        correctAnswer: 'A',
        explanation: 'stabilised = tạm ngừng giảm; remains endangered = vẫn ở mức nguy cấp.'
      },
      {
        id: 'cp-eng12-m8-03-b',
        question: 'Từ nào chỉ một hành lang cây nối hai khu rừng bị đường cao tốc chia cắt?',
        options: ['wildlife corridor', 'echo chamber', 'urban sprawl', 'carbon footprint'],
        correctAnswer: 'A',
        explanation: 'wildlife corridor giúp động vật di chuyển an toàn qua các vùng sinh cảnh tách rời.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];
