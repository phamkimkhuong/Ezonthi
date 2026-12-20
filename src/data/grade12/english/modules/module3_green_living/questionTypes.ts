import type { CourseQuestionType } from '@/data/schema';

export const g12EnglishModule3QuestionTypes: CourseQuestionType[] = [
  {
    id: 'eng12-qt07',
    topicId: 'eng12-t03',
    courseId: 'grade12:english',
    moduleId: 'eng12-m3',
    lessonIds: ['eng12-gs-l7'],
    outcomeIds: ['out-eng12-m3-01'],
    name: 'Dạng 7: Endings -s/-es, -ed & Green Living Vocabulary',
    slug: 'endings-s-es-ed-green-living-vocab',
    description: 'Nắm vững quy tắc phát âm đuôi -s/-es và -ed kết hợp từ vựng/collocation trọng tâm về lối sống bền vững.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Từ gạch chân đuôi -s/-es hoặc -ed yêu cầu chọn từ khác âm hoặc nhóm âm.',
      'Câu hỏi điền từ/cụm về phân loại rác, ủ phân hữu cơ, bao bì thân thiện môi trường.'
    ],
    solvingSteps: [
      'Che đuôi -s/-es hoặc -ed để xác định ÂM CUỐI của từ gốc (chú ý âm câm).',
      'Áp dụng 3 nhóm âm tương ứng (/ɪz/, /s/, /z/ hoặc /ɪd/, /t/, /d/).',
      'Với câu từ vựng, đối chiếu collocation và nghĩa bảo vệ môi trường.'
    ],
    commonMistakes: [
      'Tưởng chữ "e" ở cuối gốc từ luôn đọc thành âm cuối (như "laughed" âm cuối gốc là /f/ → /t/).',
      'Nhầm "single-use" (dùng một lần) với "reusable" (tái sử dụng).'
    ],
    subTypes: [
      { id: 'eng12-qt07-st-endings', name: 'Quy tắc phát âm đuôi -s/-es và -ed', example: 'Choose the word with /ɪd/: planted, stopped, cleaned, reused.', targetQuestionCount: 8 },
      { id: 'eng12-qt07-st-vocab', name: 'Từ vựng & collocation Green Living', example: 'Switch off lights to reduce your ___ footprint.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'eng12-qt08',
    topicId: 'eng12-t03',
    courseId: 'grade12:english',
    moduleId: 'eng12-m3',
    lessonIds: ['eng12-gs-l8'],
    outcomeIds: ['out-eng12-m3-02'],
    name: 'Dạng 8: Verbs with Prepositions & Non-defining "which"',
    slug: 'verbs-prepositions-which-clause',
    description: 'Vận dụng nhóm động từ kèm giới từ phổ biến (care about, rely on, base on, prepare for, apologize for) và mệnh đề quan hệ "which" bổ nghĩa cả mệnh đề.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Sau động từ cần chọn đúng giới từ (about, for, on, to, in, from, with).',
      'Hai câu được nối bằng dấu phẩy + which để nêu nhận xét hoặc kết quả của cả sự việc trước đó.'
    ],
    solvingSteps: [
      'Xác định cấu trúc: verb + preposition cố định hay mệnh đề quan hệ.',
      'Nếu nối cả mệnh đề: kiểm tra dấu phẩy trước "which" và chia động từ số ít.',
      'Loại đáp án dùng "that" sau dấu phẩy hoặc chia động từ số nhiều sai.'
    ],
    commonMistakes: [
      'Nhầm "care about" (quan tâm) với "care for" (chăm sóc / thích).',
      'Quên dấu phẩy hoặc dùng "that" thay cho "which" khi thay cả mệnh đề.'
    ],
    subTypes: [
      { id: 'eng12-qt08-st-prep-verb', name: 'Động từ đi kèm giới từ', example: 'Students should care ___ reducing plastic waste at school.', targetQuestionCount: 8 },
      { id: 'eng12-qt08-st-which-clause', name: 'Mệnh đề quan hệ "which" thay cả mệnh đề', example: 'Many people cycle to work, ___ reduces air pollution.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text'],
      masteryHoldoutCount: 2
    }
  },
  {
    id: 'eng12-qt09',
    topicId: 'eng12-t03',
    courseId: 'grade12:english',
    moduleId: 'eng12-m3',
    lessonIds: ['eng12-gs-l9'],
    outcomeIds: ['out-eng12-m3-03'],
    name: 'Dạng 9: Reading & Discourse: Sustainable Habits',
    slug: 'reading-discourse-sustainable-habits',
    description: 'Kỹ năng đọc hiểu giải pháp môi trường thực tế và sắp xếp đoạn văn trình bày vấn đề – giải pháp – kết quả.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Có đoạn văn/poster hướng dẫn sống xanh kèm câu hỏi hiểu ý hoặc từ đồng nghĩa.',
      'Có chuỗi câu a–b–c–d hoặc a–b–c–d–e theo cấu trúc đề xuất giải pháp bảo vệ môi trường.'
    ],
    solvingSteps: [
      'Nhận diện dạng câu: ý chính, suy luận hay sắp xếp mạch văn.',
      'Khoanh từ nối quan hệ (Firstly, However, For example, Consequently, Finally).',
      'Kiểm chứng từng lựa chọn lại với dữ kiện gốc.'
    ],
    commonMistakes: [
      'Xếp ví dụ minh họa lên trước luận điểm chính.',
      'Chọn phương án quá tuyệt đối không khớp với mức độ diễn đạt của tác giả.'
    ],
    subTypes: [
      { id: 'eng12-qt09-st-reading', name: 'Đọc hiểu lối sống xanh & thông báo', example: 'Read the leaflet on green offices and answer the question.', targetQuestionCount: 8 },
      { id: 'eng12-qt09-st-arrangement', name: 'Sắp xếp đoạn văn vấn đề – giải pháp', example: 'Put a–b–c–d in logical order to form a short essay paragraph.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text'],
      masteryHoldoutCount: 2
    }
  }
];
