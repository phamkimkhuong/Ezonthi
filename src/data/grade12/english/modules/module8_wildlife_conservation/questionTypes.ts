import type { CourseQuestionType } from '@/data/schema';

export const g12EnglishModule8QuestionTypes: CourseQuestionType[] = [
  {
    id: 'eng12-qt22',
    topicId: 'eng12-t08',
    courseId: 'grade12:english',
    moduleId: 'eng12-m8',
    lessonIds: ['eng12-gs-l22'],
    outcomeIds: ['out-eng12-m8-01'],
    name: 'Dạng 22: Linking Sounds, Weak Forms & Wildlife Vocabulary',
    slug: 'linking-weak-forms-wildlife-vocab',
    description: 'Phân biệt nối âm (consonant–vowel linking, linking /r/), weak form vs strong form của từ chức năng, cùng từ vựng bảo tồn thiên nhiên.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Câu hỏi xác định chỗ xảy ra nối âm giữa hai từ hoặc chỗ dùng dạng yếu/mạnh.',
      'Câu hỏi điền từ vựng về động vật nguy cấp, săn bắt trái phép, môi trường sống, bảo tồn.'
    ],
    solvingSteps: [
      'Phân tích ranh giới từ: âm cuối từ trước là phụ âm và âm đầu từ sau là nguyên âm → nối âm.',
      'Với weak/strong form: xem từ chức năng đứng giữa câu (không nhấn → yếu) hay cuối câu/tương phản (mạnh).',
      'Với từ vựng, đối chiếu cặp endangered / extinct / vulnerable / habitat / poaching.'
    ],
    commonMistakes: [
      'Cho rằng "save_an_elephant" không có nối âm vì có dấu cách viết.',
      'Nhầm "endangered" (nguy cấp, vẫn còn cá thể) với "extinct" (tuyệt chủng hoàn toàn).'
    ],
    subTypes: [
      { id: 'eng12-qt22-st-linking-weak', name: 'Nối âm & dạng yếu (weak forms)', example: 'In "Yes, we can!", how is "can" pronounced (/kæn/ or /kən/)?', targetQuestionCount: 8 },
      { id: 'eng12-qt22-st-vocab', name: 'Từ vựng chủ đề Wildlife Conservation', example: 'Loss of natural ___ is the leading threat to tigers.', targetQuestionCount: 8 }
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
    id: 'eng12-qt23',
    topicId: 'eng12-t08',
    courseId: 'grade12:english',
    moduleId: 'eng12-m8',
    lessonIds: ['eng12-gs-l23'],
    outcomeIds: ['out-eng12-m8-02'],
    name: 'Dạng 23: Clauses of Condition & Comparison',
    slug: 'clauses-of-condition-comparison',
    description: 'Chọn và biến đổi câu với mệnh đề trạng ngữ chỉ điều kiện (unless, provided that, as long as, in case) và so sánh (as…as, more/less…than, not so…as).',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Câu nêu điều kiện để bảo tồn loài vật hoặc phòng ngừa rủi ro (unless, as long as, provided that, in case).',
      'Câu so sánh hai loài, hai khu vực hoặc thay đổi mức độ theo thời gian (as…as, far more…than).'
    ],
    solvingSteps: [
      'Xác định câu thuộc quan hệ điều kiện hay so sánh.',
      'Với điều kiện: kiểm tra nghĩa khẳng định/phủ định (tránh lỗi phủ định kép với unless) và phân biệt "if" vs "in case".',
      'Với so sánh: kiểm tra bậc ngang bằng (as adj/adv as) hay bậc hơn (adj-er/more adj than) và đối tượng được so sánh tương đồng.'
    ],
    commonMistakes: [
      'Viết "unless you don\'t" (phủ định kép).',
      'Dùng "will" ngay trong mệnh đề chứa "unless / as long as / provided that".'
    ],
    subTypes: [
      { id: 'eng12-qt23-st-condition', name: 'Điều kiện (unless, provided that, as long as)', example: 'Tigers will disappear ___ illegal hunting is stopped.', targetQuestionCount: 8 },
      { id: 'eng12-qt23-st-comparison', name: 'So sánh (as…as, not as…as, comparative than)', example: 'The wetland is twice as large ___ it was ten years ago.', targetQuestionCount: 8 }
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
    id: 'eng12-qt24',
    topicId: 'eng12-t08',
    courseId: 'grade12:english',
    moduleId: 'eng12-m8',
    lessonIds: ['eng12-gs-l24'],
    outcomeIds: ['out-eng12-m8-03'],
    name: 'Dạng 24: Reading & Discourse: Conservation',
    slug: 'reading-discourse-conservation',
    description: 'Đọc hiểu dự án bảo tồn thực tế (hành lang sinh thái, cứu hộ rùa biển, cộng đồng địa phương) và sắp xếp đoạn văn khoa học phổ thông.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đoạn văn ngắn về phục hồi quần thể loài nguy cấp hoặc tác động mất sinh cảnh.',
      'Các câu a–b–c–d cần sắp xếp đúng mạch logic nguyên nhân – bảo vệ – hồi phục.'
    ],
    solvingSteps: [
      'Khoanh rõ đối tượng loài, mối đe dọa chính và giải pháp đang áp dụng.',
      'Đọc kỹ câu có từ điều kiện hoặc con số phần trăm so sánh trước/sau.',
      'Khi sắp xếp, kiểm tra đại từ quy chiếu (these corridors, the species, such patrols).'
    ],
    commonMistakes: [
      'Kết luận một loài đã thoát nguy hiểm hoàn toàn khi bài chỉ nói "numbers stabilised".',
      'Đặt câu mô tả kết quả trước khi nói biện pháp can thiệp.'
    ],
    subTypes: [
      { id: 'eng12-qt24-st-reading', name: 'Đọc hiểu dự án bảo tồn thiên nhiên', example: 'Read the short update on wildlife corridors and answer.', targetQuestionCount: 8 },
      { id: 'eng12-qt24-st-arrangement', name: 'Sắp xếp đoạn văn bảo tồn', example: 'Put a–b–c–d into a logical conservation report.', targetQuestionCount: 8 }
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
