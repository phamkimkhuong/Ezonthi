import type { TheoryBlock } from '@/data/schema';

export const eng12Module6Theory: TheoryBlock[] = [
  {
    id: 'tb-eng12-m6-01',
    courseId: 'grade12:english',
    moduleId: 'eng12-m6',
    lessonIds: ['eng12-gs-l16'],
    outcomeIds: ['out-eng12-m6-01'],
    questionTypeIds: ['eng12-qt16'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Compound Stress & AI Vocabulary',
    objectives: ['Phân biệt đúng trọng âm của danh từ ghép cố định và cụm danh từ tự do.', 'Sử dụng chính xác từ vựng AI: chatbot, virtual assistant, facial recognition, activate, automate, human-like, upgrade.'],
    content: [
      'Trong tiếng Anh nói, trọng âm cụm từ giúp phân biệt nghĩa: danh từ ghép cố định (compound nouns) thường đặt trọng âm chính ở TỪ THỨ NHẤT: CHATbot, SEARCH engine, KEYboard, SOFTware, GREENhouse (nhà kính).',
      'Ngược lại, cụm danh từ tự do (tính từ + danh từ miêu tả tính chất) thường đặt trọng âm chính ở DANH TỪ ĐỨNG SAU: a green HOUSE (một ngôi nhà sơn xanh), a useful TOOL, an AI APP (nhấn mạnh danh từ chính), a smart STUdent.'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m6-01-1',
        label: 'Quy tắc trọng âm danh từ ghép vs cụm tự do',
        expression: 'Compound noun: STRESS + noun | Free phrase: adj + STRESS',
        variables: [{ symbol: 'CHATbot / SOFTware / SEARCH engine', meaning: 'tên gọi cố định → nhấn từ 1' }, { symbol: 'smart STUdent / modern TOOl', meaning: 'miêu tả tự do → nhấn danh từ sau' }],
        conditions: ['Lưu ý ngữ cảnh nhấn đối chiếu có thể thay đổi trọng âm tạm thời']
      }
    ],
    keyPoints: [
      'virtual assistant = trợ lý ảo; facial recognition = nhận diện khuôn mặt; voice command = lệnh thoại.',
      'activate (kích hoạt tính năng), upgrade (nâng cấp phần mềm/phần cứng), automate (tự động hóa quy trình).',
      'human-like = giống con người; hands-on = thực hành trực tiếp.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m6-01-a',
        title: 'Phân biệt nghĩa nhờ trọng âm',
        problem: 'Trong câu "Plants grow well inside the GLASS house", trọng âm nhấn vào từ nào?',
        steps: ['Đang nói "nhà kính trồng cây" (khái niệm cố định = greenhouse/glasshouse).', 'Vì là danh từ ghép cố định → nhấn yếu tố đầu "GLASS".'],
        answer: 'GLASS'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m6-01-a',
        question: 'Cụm nào thường đặt trọng âm chính ở từ ĐẦU TIÊN?',
        options: ['search engine', 'new laptop', 'clever robot', 'fast screen'],
        correctAnswer: 'A',
        explanation: '"search engine" là danh từ ghép cố định nên nhấn từ đầu "SEARCH".'
      },
      {
        id: 'cp-eng12-m6-01-b',
        question: 'To start using the smart speaker, say the wake word to ___ it.',
        options: ['activate', 'erase', 'interrupt', 'avoid'],
        correctAnswer: 'A',
        explanation: 'activate = kích hoạt thiết bị.'
      }
    ],
    orderIndex: 1,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m6-02',
    courseId: 'grade12:english',
    moduleId: 'eng12-m6',
    lessonIds: ['eng12-gs-l17'],
    outcomeIds: ['out-eng12-m6-02'],
    questionTypeIds: ['eng12-qt17'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Active & Passive Causatives',
    objectives: ['Phân biệt chính xác dạng động từ theo sau have, get, make, let, help (chủ động).', 'Vận dụng cấu trúc bị động have/get + vật + V3/ed và chuyển đổi câu tương đương.'],
    content: [
      'Thể nhờ bảo/sai khiến (Causatives) diễn tả việc sắp xếp, thuê hoặc yêu cầu người/thiết bị khác thực hiện một công việc. Với chủ động, điểm dễ nhầm nhất là "have + người + V0" (không có to) còn "get + người + to-V" (có to).',
      'Ở thể bị động (khi tân ngữ là đồ vật/việc chịu tác động), cả have và get đều dùng chung một công thức duy nhất: have/get + O (vật) + V3/ed (+ by người thực hiện).'
    ].join('\n\n'),
    formulas: [
      {
        id: 'form-eng12-m6-02-1',
        label: 'Bảng công thức Causatives chuẩn',
        expression: 'Active: have O V0 | get O to-V  ||  Passive: have/get O V3/ed',
        variables: [{ symbol: 'make / let + O + V0', meaning: 'bắt buộc / cho phép (make bị động → be made to V)' }, { symbol: 'help + O + (to) V0', meaning: 'có thể có hoặc không có to' }],
        conditions: ['Kiểm tra O là người làm (chủ động) hay vật bị tác động (bị động)']
      }
    ],
    keyPoints: [
      'have sb do sth (không to) = get sb to do sth (có to).',
      'have sth done = get sth done (V3/ed).',
      'Chú ý thì của động từ chính: had / got / is having / will get.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m6-02-a',
        title: 'Chuyển sang thể nhờ bảo bị động',
        problem: 'A mechanic serviced our smart bike yesterday. → We had ___',
        steps: ['Đưa tân ngữ "our smart bike" lên trước.', 'Chuyển động từ "serviced" về V3/ed (serviced).'],
        answer: 'We had our smart bike serviced yesterday.'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m6-02-a',
        question: 'The teacher had the students ___ their AI posters before Friday.',
        options: ['submit', 'to submit', 'submitted', 'submitting'],
        correctAnswer: 'A',
        explanation: 'have + người (the students) + V0 (submit).'
      },
      {
        id: 'cp-eng12-m6-02-b',
        question: 'My laptop crashed, so I got its motherboard ___ at the service centre.',
        options: ['replaced', 'replace', 'to replace', 'replacing'],
        correctAnswer: 'A',
        explanation: 'get + vật (its motherboard) + V3/ed (replaced).'
      }
    ],
    orderIndex: 2,
    reviewStatus: 'source_checked'
  },
  {
    id: 'tb-eng12-m6-03',
    courseId: 'grade12:english',
    moduleId: 'eng12-m6',
    lessonIds: ['eng12-gs-l18'],
    outcomeIds: ['out-eng12-m6-03'],
    questionTypeIds: ['eng12-qt18'],
    sourceIds: ['eng12-source-official-program', 'eng12-source-global-success'],
    title: 'Reading & Discourse: AI Ethics',
    objectives: ['Nhận diện chính xác quan điểm cân bằng và bằng chứng trong văn bản AI.', 'Sắp xếp hoàn chỉnh đoạn văn nghị luận nêu lợi ích, rủi ro và khuyến nghị.'],
    content: [
      'Hầu hết văn bản chuẩn thi THPT về AI đều theo hướng cân bằng: công nhận lợi ích tăng tốc/cá nhân hóa (healthcare diagnostics, personalised feedback), đồng thời cảnh báo rủi ro (data privacy, algorithmic bias, over-reliance) và đề cao vai trò giám sát của con người (human oversight).',
      'Trong phần sắp xếp, chú ý mô hình 4 câu phổ biến: Mở ý (vai trò AI) → Lợi ích → Rủi ro/Hạn chế ("However/Yet") → Giải pháp/Kết luận ("Therefore/Overall").'
    ].join('\n\n'),
    formulas: [

    ],
    keyPoints: [
      'Chú ý phân biệt "assist / augment" (hỗ trợ) khác hẳn "replace completely" (thay thế hoàn toàn).',
      'Từ khóa đạo đức AI: privacy (quyền riêng tư), bias (thiên lệch), transparency (minh bạch), accountability (trách nhiệm giải trình).',
      'Đoạn nghị luận luôn đi từ khái quát đến dẫn chứng và chốt giải pháp.'
    ],
    workedExamples: [
      {
        id: 'ex-eng12-m6-03-a',
        title: 'Sắp xếp đoạn văn cân bằng về AI',
        problem: 'Sắp xếp: (a) Therefore, schools should teach students to verify AI answers. (b) AI tools can explain tricky math steps instantly. (c) Yet they occasionally invent false citations.',
        steps: ['Bắt đầu bằng lợi ích (b), sau đó đưa hạn chế qua từ nối tương phản "Yet" (c).', 'Chốt khuyến nghị hành động bằng "Therefore" (a).'],
        answer: 'b – c – a'
      }
    ],
    checkpoints: [
      {
        id: 'cp-eng12-m6-03-a',
        question: 'Nếu bài viết nói "AI can flag suspicious scans, though final diagnoses remain with physicians", vai trò của AI là gì?',
        options: ['Công cụ hỗ trợ bác sĩ', 'Người thay thế hoàn toàn bệnh viện', 'Thiết bị không có ích lợi gì', 'Lý do cấm chụp X-quang'],
        correctAnswer: 'A',
        explanation: 'Bác sĩ vẫn đưa ra chẩn đoán cuối cùng; AI chỉ hỗ trợ sàng lọc.'
      },
      {
        id: 'cp-eng12-m6-03-b',
        question: 'Từ nào báo hiệu câu chuyển từ ưu điểm sang hạn chế của AI?',
        options: ['Nevertheless', 'Furthermore', 'For instance', 'As a result'],
        correctAnswer: 'A',
        explanation: '"Nevertheless" mang nghĩa tuy nhiên, dùng để nêu ý tương phản.'
      }
    ],
    orderIndex: 3,
    reviewStatus: 'source_checked'
  }
];
