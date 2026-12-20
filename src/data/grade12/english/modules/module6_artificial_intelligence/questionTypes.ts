import type { CourseQuestionType } from '@/data/schema';

export const g12EnglishModule6QuestionTypes: CourseQuestionType[] = [
  {
    id: 'eng12-qt16',
    topicId: 'eng12-t06',
    courseId: 'grade12:english',
    moduleId: 'eng12-m6',
    lessonIds: ['eng12-gs-l16'],
    outcomeIds: ['out-eng12-m6-01'],
    name: 'Dạng 16: Compound Stress & AI Vocabulary',
    slug: 'compound-stress-ai-vocab',
    description: 'Xác định trọng âm trong danh từ ghép/cụm danh từ công nghệ và vận dụng từ vựng về AI, tự động hóa, nhận diện giọng nói.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Câu hỏi phân biệt trọng âm rơi vào từ đầu hay từ sau trong cụm 2 từ.',
      'Câu hỏi điền thuật ngữ AI như chatbot, virtual assistant, facial recognition, activate, upgrade, automate.'
    ],
    solvingSteps: [
      'Xét xem cụm 2 từ là danh từ ghép cố định hay cụm tính từ miêu tả tự do.',
      'Danh từ ghép nhấn mạnh từ đầu; cụm tính từ + danh từ nhấn từ sau (danh từ chính).',
      'Với câu từ vựng, đối chiếu định nghĩa/động từ đi kèm.'
    ],
    commonMistakes: [
      'Nhầm nghĩa của "virtual" (ảo) với "real", hoặc "activate" (kích hoạt) với "analyse" (phân tích).',
      'Nhấn vào tính từ khi đang nói một cụm mô tả tự do (e.g., "a helpful ROBOT").'
    ],
    subTypes: [
      { id: 'eng12-qt16-st-compound-stress', name: 'Trọng âm danh từ ghép vs cụm từ tự do', example: 'Compare "greenhouse" (nhà kính) and "green house" (ngôi nhà màu xanh).', targetQuestionCount: 8 },
      { id: 'eng12-qt16-st-vocab', name: 'Từ vựng & collocation chủ đề AI', example: 'The app uses ___ recognition to unlock the phone.', targetQuestionCount: 8 }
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
    id: 'eng12-qt17',
    topicId: 'eng12-t06',
    courseId: 'grade12:english',
    moduleId: 'eng12-m6',
    lessonIds: ['eng12-gs-l17'],
    outcomeIds: ['out-eng12-m6-02'],
    name: 'Dạng 17: Active & Passive Causatives',
    slug: 'active-passive-causatives',
    description: 'Chia đúng động từ trong cấu trúc nhờ bảo chủ động (have/get/make/let/help) và bị động (have/get sth done) trong ngữ cảnh công nghệ và đời sống.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Xuất hiện cấu trúc S + have/has/had/get/got + O + [chỗ trống].',
      'Có câu yêu cầu viết lại dùng "have/get something done" thay cho câu nhờ người khác làm.'
    ],
    solvingSteps: [
      'Xác định động từ sai khiến chính (have, get, make, let, help).',
      'Kiểm tra tân ngữ (O) là NGƯỜI thực hiện hành động (chủ động) hay VẬT chịu tác động (bị động).',
      'Áp dụng đúng dạng động từ: V0, to-V, hay V3/ed.'
    ],
    commonMistakes: [
      'Dùng "have the technician to fix" (thừa "to") hoặc "get the technician fix" (thiếu "to").',
      'Dùng V0 hoặc V-ing cho tân ngữ chỉ vật trong "have my laptop repair".'
    ],
    subTypes: [
      { id: 'eng12-qt17-st-active-caus', name: 'Sai khiến chủ động (have/get/make/let/help)', example: 'We had a technician ___ the lab computers.', targetQuestionCount: 8 },
      { id: 'eng12-qt17-st-passive-caus', name: 'Sai khiến bị động (have/get sth V3/ed)', example: 'She got her smartphone screen ___ yesterday.', targetQuestionCount: 8 }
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
    id: 'eng12-qt18',
    topicId: 'eng12-t06',
    courseId: 'grade12:english',
    moduleId: 'eng12-m6',
    lessonIds: ['eng12-gs-l18'],
    outcomeIds: ['out-eng12-m6-03'],
    name: 'Dạng 18: Reading & Discourse: AI Ethics',
    slug: 'reading-discourse-ai-ethics',
    description: 'Đọc hiểu bài phân tích lợi ích – rủi ro của trí tuệ nhân tạo (bảo mật dữ liệu, thiên lệch thuật toán, vai trò con người) và sắp xếp đoạn văn.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đoạn văn thảo luận AI trong giáo dục, y tế, giao thông hoặc quyền riêng tư.',
      'Câu sắp xếp đoạn nghị luận ngắn nêu quan điểm về kiểm soát AI có trách nhiệm.'
    ],
    solvingSteps: [
      'Xác định thái độ tác giả (ủng hộ mù quáng, phản đối hoàn toàn hay ủng hộ có kiểm soát).',
      'Đọc kỹ câu có từ điều kiện/cảnh báo (only if, unless, however, still needs).',
      'Sắp xếp câu theo mạch: Khẳng định → Lợi ích → Rủi ro → Giải pháp cân bằng.'
    ],
    commonMistakes: [
      'Chọn đáp án "AI will replace all doctors/teachers" khi bài chỉ nói "assist".',
      'Sắp xếp câu kết luận có "Thus/Therefore" trước khi nêu luận cứ.'
    ],
    subTypes: [
      { id: 'eng12-qt18-st-reading', name: 'Đọc hiểu ứng dụng & đạo đức AI', example: 'Read the passage on AI tutors and choose the best conclusion.', targetQuestionCount: 8 },
      { id: 'eng12-qt18-st-arrangement', name: 'Sắp xếp đoạn nghị luận về AI', example: 'Arrange a–b–c–d into a coherent opinion paragraph.', targetQuestionCount: 8 }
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
