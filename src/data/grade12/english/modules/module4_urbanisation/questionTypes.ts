import type { CourseQuestionType } from '@/data/schema';

export const g12EnglishModule4QuestionTypes: CourseQuestionType[] = [
  {
    id: 'eng12-qt10',
    topicId: 'eng12-t04',
    courseId: 'grade12:english',
    moduleId: 'eng12-m4',
    lessonIds: ['eng12-gs-l10'],
    outcomeIds: ['out-eng12-m4-01'],
    name: 'Dạng 10: Multi-syllable Stress & Urbanisation Vocabulary',
    slug: 'multi-syllable-stress-urbanisation-vocab',
    description: 'Xác định vị trí trọng âm chính của từ 3–4 âm tiết và vận dụng từ vựng chuyên biệt về đô thị hóa.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Câu hỏi tìm từ có trọng âm khác nhóm hoặc rơi vào âm tiết 1/2/3.',
      'Câu hỏi điền từ vựng mô tả mật độ dân số, kẹt xe, nhà ở, hạ tầng thành thị.'
    ],
    solvingSteps: [
      'Đếm số âm tiết và tách hậu tố (-tion, -ity, -able, -eer, -ment).',
      'Xác định âm tiết mang trọng âm chính theo quy tắc hậu tố và loại từ.',
      'Với câu từ vựng, chú ý nghĩa tích cực/tiêu cực và collocation đi kèm.'
    ],
    commonMistakes: [
      'Đoán sai trọng âm của "infrastructure", "resident" hoặc "affordable".',
      'Nhầm "urban" (đô thị) với "rural" (nông thôn) hoặc "suburban" (ngoại ô).'
    ],
    subTypes: [
      { id: 'eng12-qt10-st-stress', name: 'Trọng âm từ ≥ 3 âm tiết', example: 'Choose the word with primary stress on the second syllable.', targetQuestionCount: 8 },
      { id: 'eng12-qt10-st-vocab', name: 'Từ vựng chủ đề Urbanisation', example: 'Rapid growth strained public transport and ___ housing.', targetQuestionCount: 8 }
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
    id: 'eng12-qt11',
    topicId: 'eng12-t04',
    courseId: 'grade12:english',
    moduleId: 'eng12-m4',
    lessonIds: ['eng12-gs-l11'],
    outcomeIds: ['out-eng12-m4-02'],
    name: 'Dạng 11: Present Perfect & Double Comparatives',
    slug: 'present-perfect-double-comparatives',
    description: 'Vận dụng thì hiện tại hoàn thành (với since/for/over the last.../This is the first time...) và cấu trúc so sánh kép (double comparatives).',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Có dấu hiệu "since, for, recently, over the past ten years, This is the first time...".',
      'Hai vế có dấu hiệu tăng/giảm đồng thời bắt đầu bằng "The + so sánh hơn..., the + so sánh hơn...".'
    ],
    solvingSteps: [
      'Xác định câu thuộc hiện tại hoàn thành hay so sánh kép.',
      'Với HTHT: kiểm tra have/has + V3/ed và phân biệt since (mốc) / for (khoảng).',
      'Với so sánh kép: kiểm tra tính từ/trạng từ ngắn (-er) hay dài (more) và đủ hai từ "the".'
    ],
    commonMistakes: [
      'Viết "It is the first time I visited" thay vì "I have visited".',
      'Nhầm "since five years" hoặc thiếu "the" ở vế thứ hai của so sánh kép.'
    ],
    subTypes: [
      { id: 'eng12-qt11-st-present-perfect', name: 'Hiện tại hoàn thành mở rộng', example: 'This is the first time our town ___ a subway line.', targetQuestionCount: 8 },
      { id: 'eng12-qt11-st-double-comp', name: 'So sánh kép (The + comp…, the + comp…)', example: 'The bigger the city grows, the ___ housing becomes.', targetQuestionCount: 8 }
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
    id: 'eng12-qt12',
    topicId: 'eng12-t04',
    courseId: 'grade12:english',
    moduleId: 'eng12-m4',
    lessonIds: ['eng12-gs-l12'],
    outcomeIds: ['out-eng12-m4-03'],
    name: 'Dạng 12: Reading & Discourse: City Growth & Infrastructure',
    slug: 'reading-discourse-city-growth',
    description: 'Đọc hiểu bài phân tích hạ tầng đô thị (ưu/nhược điểm, giải pháp quy hoạch) và sắp xếp đoạn văn học thuật ngắn.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Có đoạn văn miêu tả xu hướng phát triển thành phố, nhà ở, giao thông, không gian xanh.',
      'Có bài sắp xếp các câu nêu lợi ích, thách thức và kết luận cân bằng.'
    ],
    solvingSteps: [
      'Tìm câu nêu luận điểm kép (cả lợi ích lẫn thách thức nếu bài cân bằng).',
      'Kiểm chứng con số, đối tượng và từ đối lập (although, while, yet).',
      'Khi sắp xếp câu, ghép đúng cặp "On the one hand ... On the other hand ...".'
    ],
    commonMistakes: [
      'Đánh đồng ý kiến cá nhân với thông tin được dẫn trong văn bản.',
      'Đặt câu kết "Overall" lên giữa đoạn.'
    ],
    subTypes: [
      { id: 'eng12-qt12-st-reading', name: 'Đọc hiểu xu hướng đô thị & giải pháp', example: 'Read the short report on 15-minute cities and answer.', targetQuestionCount: 8 },
      { id: 'eng12-qt12-st-arrangement', name: 'Sắp xếp đoạn nghị luận ưu/nhược điểm', example: 'Arrange a–b–c–d into a balanced paragraph.', targetQuestionCount: 8 }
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
