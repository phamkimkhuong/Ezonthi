import type { CourseQuestionType } from '@/data/schema';

export const g12EnglishModule5QuestionTypes: CourseQuestionType[] = [
  {
    id: 'eng12-qt13',
    topicId: 'eng12-t05',
    courseId: 'grade12:english',
    moduleId: 'eng12-m5',
    lessonIds: ['eng12-gs-l13'],
    outcomeIds: ['out-eng12-m5-01'],
    name: 'Dạng 13: Word-family Stress & World of Work Vocabulary',
    slug: 'word-family-stress-work-vocab',
    description: 'Nắm vững hiện tượng dịch chuyển trọng âm giữa động từ/danh từ/tính từ cùng họ từ và collocation chủ đề World of Work.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Các phương án gồm những từ thuộc cùng một họ từ hoặc chứa hậu tố -ee, -er, -ion, -ity, -ant.',
      'Câu hỏi điền từ/cụm về lương thưởng, ca làm việc, vị trí tuyển dụng, đơn ứng tuyển.'
    ],
    solvingSteps: [
      'Tách hậu tố của từng từ để xem trọng âm có dịch chuyển không.',
      'Phân biệt cặp từ ngược vai trò (employer ↔ employee, interviewer ↔ interviewee).',
      'Kiểm tra collocation đi kèm (on a shift, apply for a vacancy, rewarding career).'
    ],
    commonMistakes: [
      'Nhầm "employee" nhấn âm 2 như "employer".',
      'Nhầm "salary" (lương tháng cố định) với "wage" (lương giờ/tuần) hoặc "bonus" (tiền thưởng).'
    ],
    subTypes: [
      { id: 'eng12-qt13-st-stress', name: 'Dịch chuyển trọng âm theo họ từ', example: 'Compare the primary stress of apply, applicant, and application.', targetQuestionCount: 8 },
      { id: 'eng12-qt13-st-vocab', name: 'Từ vựng tuyển dụng & nơi làm việc', example: 'She works night ___ at a busy hospital.', targetQuestionCount: 8 }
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
    id: 'eng12-qt14',
    topicId: 'eng12-t05',
    courseId: 'grade12:english',
    moduleId: 'eng12-m5',
    lessonIds: ['eng12-gs-l14'],
    outcomeIds: ['out-eng12-m5-02'],
    name: 'Dạng 14: Simple, Compound & Complex Sentences',
    slug: 'simple-compound-complex-sentences',
    description: 'Nhận diện cấu trúc câu đơn/ghép/phức và chọn đúng liên từ đẳng lập (for, and, nor, but, or, yet, so) hoặc phụ thuộc (although, because, unless, whereas, so that).',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Câu hỏi phân loại cấu trúc câu (simple / compound / complex).',
      'Câu hỏi chọn liên từ nối mệnh đề chỉ nguyên nhân, tương phản, điều kiện, mục đích hoặc kết hợp câu.'
    ],
    solvingSteps: [
      'Đếm số mệnh đề (cặp S–V độc lập hay phụ thuộc).',
      'Xác định quan hệ ngữ nghĩa giữa 2 ý (nhân quả, nhượng bộ, đối lập, điều kiện, mục đích).',
      'Kiểm tra xem sau chỗ trống là MỆNH ĐỀ (S+V) hay CỤM DANH TỪ (N/V-ing), và loại bỏ cặp liên từ thừa.'
    ],
    commonMistakes: [
      'Dùng "Although" hoặc "Because" đi với cụm danh từ (phải là Despite / Because of).',
      'Ghép thừa "Although..., but..." hoặc "Because..., so...".'
    ],
    subTypes: [
      { id: 'eng12-qt14-st-conjunctions', name: 'Liên từ ghép & phụ thuộc (Mệnh đề vs Cụm từ)', example: '___ she had little experience, she impressed the panel.', targetQuestionCount: 8 },
      { id: 'eng12-qt14-st-sentence-type', name: 'Phân loại & kết hợp câu đơn / ghép / phức', example: 'Identify whether the sentence is simple, compound, or complex.', targetQuestionCount: 8 }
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
    id: 'eng12-qt15',
    topicId: 'eng12-t05',
    courseId: 'grade12:english',
    moduleId: 'eng12-m5',
    lessonIds: ['eng12-gs-l15'],
    outcomeIds: ['out-eng12-m5-03'],
    name: 'Dạng 15: Reading & Discourse: Job Applications',
    slug: 'reading-discourse-job-applications',
    description: 'Đọc hiểu thông tin tin tuyển dụng/CV và sắp xếp chính xác thư ứng tuyển (cover letter) cùng hội thoại phỏng vấn.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đoạn văn ngắn/thông báo tuyển dụng có yêu cầu bằng cấp, kỹ năng, hạn nộp.',
      'Chuỗi câu a–b–c–d hoặc a–b–c–d–e tạo thành thư xin việc hoặc cuộc phỏng vấn.'
    ],
    solvingSteps: [
      'Gạch chân các điều kiện bắt buộc (required/must) và ưu tiên (preferred/bonus) trong tin tuyển dụng.',
      'Trong thư ứng tuyển, tìm câu chào → câu nêu vị trí ứng tuyển → câu năng lực → câu mong phản hồi & chào kết.',
      'Với hội thoại phỏng vấn, nối đúng cặp câu hỏi của nhà tuyển dụng và câu trả lời của ứng viên.'
    ],
    commonMistakes: [
      'Lẫn giữa yêu cầu bắt buộc ("required") và điểm cộng ("preferred").',
      'Đặt câu giới thiệu kinh nghiệm trước câu nêu vị trí ứng tuyển.'
    ],
    subTypes: [
      { id: 'eng12-qt15-st-reading', name: 'Đọc hiểu tin tuyển dụng & nơi làm việc', example: 'Read the job advert and identify which applicant qualifies.', targetQuestionCount: 8 },
      { id: 'eng12-qt15-st-arrangement', name: 'Sắp xếp thư ứng tuyển & hội thoại phỏng vấn', example: 'Put the sentences of the cover letter into correct order.', targetQuestionCount: 8 }
    ],
    practiceCoverage: {
      targetQuestionCount: 16,
      minimumQuestionsPerSubType: 6,
      requiredPracticeRoles: ['guided', 'near_transfer', 'misconception_check', 'far_transfer'],
      requiredRepresentations: ['text', 'dialogue'],
      masteryHoldoutCount: 2
    }
  }
];
