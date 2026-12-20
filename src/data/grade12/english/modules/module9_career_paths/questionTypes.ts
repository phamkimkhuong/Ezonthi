import type { CourseQuestionType } from '@/data/schema';

export const g12EnglishModule9QuestionTypes: CourseQuestionType[] = [
  {
    id: 'eng12-qt25',
    topicId: 'eng12-t09',
    courseId: 'grade12:english',
    moduleId: 'eng12-m9',
    lessonIds: ['eng12-gs-l25'],
    outcomeIds: ['out-eng12-m9-01'],
    name: 'Dạng 25: Sentence Stress & Career Vocabulary',
    slug: 'sentence-stress-career-vocab',
    description: 'Nắm quy luật trọng âm câu (sentence stress & rhythm) và vận dụng từ vựng chủ đề định hướng nghề nghiệp (career path, apprenticeship, mentor, vocational, soft skills).',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Câu hỏi xác định từ được nhấn mạnh hoặc đọc lướt trong một câu nói tự nhiên.',
      'Câu hỏi điền từ vựng về đào tạo nghề, kỹ năng mềm, cố vấn, sự nghiệp.'
    ],
    solvingSteps: [
      'Phân loại các từ trong câu thành Content words (mang nghĩa) và Function words (ngữ pháp).',
      'Kiểm tra xem câu có ngữ cảnh nhấn tương phản/đặc biệt hay phủ định không.',
      'Với câu từ vựng, đối chiếu ngữ cảnh giáo dục nghề nghiệp và phát triển sự nghiệp.'
    ],
    commonMistakes: [
      'Tưởng từ phủ định "don\'t / never / can\'t" không được nhấn (thực tế chúng LUÔN được nhấn).',
      'Nhầm "vocational" (dạy nghề) với "vacation" (kỳ nghỉ).'
    ],
    subTypes: [
      { id: 'eng12-qt25-st-sentence-stress', name: 'Trọng âm câu & nhịp điệu (Content vs Function)', example: 'Which words are stressed in: "She wants to build a career."?', targetQuestionCount: 8 },
      { id: 'eng12-qt25-st-vocab', name: 'Từ vựng & collocation Career Paths', example: 'He completed a two-year ___ to become an electrician.', targetQuestionCount: 8 }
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
    id: 'eng12-qt26',
    topicId: 'eng12-t09',
    courseId: 'grade12:english',
    moduleId: 'eng12-m9',
    lessonIds: ['eng12-gs-l26'],
    outcomeIds: ['out-eng12-m9-02'],
    name: 'Dạng 26: Three-word Phrasal Verbs',
    slug: 'three-word-phrasal-verbs',
    description: 'Vận dụng nhóm cụm động từ 3 từ (three-word phrasal verbs): look forward to, keep up with, catch up with, run out of, get on with, put up with, cut down on, look up to, look down on, live up to, come up with, get round to.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Câu có cụm 3 từ gồm Động từ + Tiểu từ + Giới từ (V + particle + prep).',
      'Chỗ trống kiểm tra giới từ cuối cụm, nghĩa của cả cụm hoặc dạng V-ing sau "to".'
    ],
    solvingSteps: [
      'Xác định nghĩa toàn câu cần tìm (theo kịp, chịu đựng, nghĩ ra, cạn kiệt, kính trọng, đáp ứng kỳ vọng...).',
      'Kiểm tra cụm 3 từ đầy đủ (không làm rơi tiểu từ/giới từ thứ ba).',
      'Nếu cụm kết thúc bằng giới từ (to, with, on, of), chia động từ theo sau ở dạng V-ing.'
    ],
    commonMistakes: [
      'Viết "look forward to hear from you" thay vì "hearing".',
      'Nhầm "keep up with" (bắt kịp tốc độ/xu hướng) với "put up with" (chịu đựng).'
    ],
    subTypes: [
      { id: 'eng12-qt26-st-meaning', name: 'Nghĩa cụm động từ 3 từ', example: 'Engineers must ___ with rapid changes in software.', targetQuestionCount: 8 },
      { id: 'eng12-qt26-st-form-prep', name: 'Giới từ cuối & dạng V-ing sau "to"', example: 'I look forward to ___ your team next Monday.', targetQuestionCount: 8 }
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
    id: 'eng12-qt27',
    topicId: 'eng12-t09',
    courseId: 'grade12:english',
    moduleId: 'eng12-m9',
    lessonIds: ['eng12-gs-l27'],
    outcomeIds: ['out-eng12-m9-03'],
    name: 'Dạng 27: Reading & Discourse: Career Planning & Interviews',
    slug: 'reading-discourse-career-planning',
    description: 'Đọc hiểu lời khuyên lập kế hoạch sự nghiệp (job shadowing, kỹ năng chuyển đổi, học nghề vs đại học) và sắp xếp hội thoại/đoạn văn.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đoạn văn ngắn tư vấn học sinh lớp 12 chọn ngành, học nghề, thực tập quan sát.',
      'Hội thoại với chuyên gia hướng nghiệp hoặc đoạn văn chia sẻ kế hoạch tương lai.'
    ],
    solvingSteps: [
      'Xác định lời khuyên cốt lõi của người tư vấn hoặc điểm khác biệt giữa 2 lựa chọn nghề.',
      'Kiểm tra xem đáp án có phản ánh đúng quan điểm linh hoạt (không cực đoan).',
      'Trong sắp xếp, lần theo câu hỏi → giải đáp → phản hồi/bước hành động tiếp theo.'
    ],
    commonMistakes: [
      'Suy diễn rằng tác giả phản đối đại học khi bài chỉ ca ngợi thêm lựa chọn học nghề.',
      'Xếp lời cảm ơn/chào kết trước câu đưa lời khuyên.'
    ],
    subTypes: [
      { id: 'eng12-qt27-st-reading', name: 'Đọc hiểu lập kế hoạch nghề nghiệp', example: 'Read the counsellor\'s note on job shadowing and answer.', targetQuestionCount: 8 },
      { id: 'eng12-qt27-st-arrangement', name: 'Sắp xếp hội thoại & thư hướng nghiệp', example: 'Arrange a–b–c–d into a career mentoring conversation.', targetQuestionCount: 8 }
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
