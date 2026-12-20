import type { CourseQuestionType } from '@/data/schema';

export const g12EnglishModule10QuestionTypes: CourseQuestionType[] = [
  {
    id: 'eng12-qt28',
    topicId: 'eng12-t10',
    courseId: 'grade12:english',
    moduleId: 'eng12-m10',
    lessonIds: ['eng12-gs-l28'],
    outcomeIds: ['out-eng12-m10-01'],
    name: 'Dạng 28: Question Intonation & Lifelong Learning Vocabulary',
    slug: 'question-intonation-lifelong-learning-vocab',
    description: 'Ôn tập chuyên sâu ngữ điệu câu hỏi (Yes/No, Wh-, choice, echo, polite request) và từ vựng chủ đề Lifelong Learning.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Xác định ngữ điệu cuối câu hỏi dựa vào cấu trúc và mục đích người nói.',
      'Chọn từ/cụm vựng về tự học, mở rộng tầm nhìn, ôn lại kiến thức, học từ xa.'
    ],
    solvingSteps: [
      'Nhận diện dạng câu hỏi (Yes/No, Wh-, choice, echo hay polite request).',
      'Chọn hướng giọng (↗ hoặc ↘) tương ứng với mục đích giao tiếp.',
      'Với câu từ vựng, chú ý các cụm động từ cố định (brush up on, broaden one\'s horizons).'
    ],
    commonMistakes: [
      'Nhầm câu hỏi khẳng định ngắn tỏ ý kinh ngạc ("You learned coding in a month?") là câu trần thuật (↘).',
      'Nhầm "brush up on" (ôn lại kỹ năng cũ) với "give up" (từ bỏ).'
    ],
    subTypes: [
      { id: 'eng12-qt28-st-intonation', name: 'Ngữ điệu các loại câu hỏi', example: 'Compare "What are you studying?" (↘) and "Are you studying online?" (↗).', targetQuestionCount: 8 },
      { id: 'eng12-qt28-st-vocab', name: 'Từ vựng & collocation Lifelong Learning', example: 'She took a weekend course to ___ up on her French.', targetQuestionCount: 8 }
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
    id: 'eng12-qt29',
    topicId: 'eng12-t10',
    courseId: 'grade12:english',
    moduleId: 'eng12-m10',
    lessonIds: ['eng12-gs-l29'],
    outcomeIds: ['out-eng12-m10-02'],
    name: 'Dạng 29: Reported Speech with to-infinitive',
    slug: 'reported-speech-to-infinitive',
    description: 'Tường thuật mệnh lệnh, yêu cầu, lời khuyên, cảnh báo, lời mời và lời đề nghị dùng động từ tường thuật kèm (not) to-infinitive và đổi đại từ/trạng từ chỉ thời gian.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Câu trực tiếp dạng mệnh lệnh ("Close...", "Don\'t forget..."), lời khuyên ("You should..."), lời mời ("Would you like..."), lời hứa/đề nghị ("I\'ll...").',
      'Chỗ trống kiểm tra reporting verb, vị trí "not" trước "to", hoặc đổi đại từ/mốc thời gian.'
    ],
    solvingSteps: [
      'Xác định chức năng câu trực tiếp (mệnh lệnh, yêu cầu, lời khuyên, cảnh báo, lời mời, hứa, từ chối, gợi ý).',
      'Chọn reporting verb có tân ngữ (+ O + to V) hay không có tân ngữ (+ to V) hay + V-ing (suggest).',
      'Đặt "not" NGAY TRƯỚC "to" nếu phủ định; đổi đại từ, sở hữu và trạng từ thời gian/nơi chốn.'
    ],
    commonMistakes: [
      'Viết "to not do" thay vì "not to do" (hoặc quên lùi "tomorrow → the next day").',
      'Viết "She suggested me to read" thay vì "She suggested reading / advised me to read".'
    ],
    subTypes: [
      { id: 'eng12-qt29-st-with-obj', name: 'Tường thuật có tân ngữ (tell/ask/advise/remind/warn + O)', example: '"Don\'t skip revision," the teacher warned us. → warned us not to skip.', targetQuestionCount: 8 },
      { id: 'eng12-qt29-st-no-obj-suggest', name: 'Không tân ngữ (offer/promise/refuse) & suggest', example: 'He offered ___ me carry the books. / She suggested ___ notes.', targetQuestionCount: 8 }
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
    id: 'eng12-qt30',
    topicId: 'eng12-t10',
    courseId: 'grade12:english',
    moduleId: 'eng12-m10',
    lessonIds: ['eng12-gs-l30'],
    outcomeIds: ['out-eng12-m10-03'],
    name: 'Dạng 30: Reading & Discourse: Self-directed Learning',
    slug: 'reading-discourse-self-directed-learning',
    description: 'Đọc hiểu phương pháp học suốt đời hiệu quả (spaced repetition, active recall, reflection) và sắp xếp đoạn văn/hội thoại học thuật.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đoạn văn ngắn nói về thói quen tự học hiệu quả của học sinh hoặc người đi làm.',
      'Chuỗi câu a–b–c–d tạo thành email học thuật, hội thoại ôn thi hoặc bài nghị luận ngắn.'
    ],
    solvingSteps: [
      'Xác định phương pháp học được so sánh (thụ động vs chủ động, nhồi nhét vs giãn cách).',
      'Tìm dẫn chứng trực tiếp trả lời cho "why / how / what distinction".',
      'Khi sắp xếp, bám chặt liên kết tham chiếu và cấu trúc mở–thân–kết.'
    ],
    commonMistakes: [
      'Chọn đáp án ủng hộ học vẹt/nhồi nhét dù đoạn văn khuyên ngược lại.',
      'Đảo thứ tự trong hội thoại đặt lời phản hồi trước ý kiến gốc.'
    ],
    subTypes: [
      { id: 'eng12-qt30-st-reading', name: 'Đọc hiểu chiến lược tự học suốt đời', example: 'Read the short guide on spaced repetition and choose the main idea.', targetQuestionCount: 8 },
      { id: 'eng12-qt30-st-arrangement', name: 'Sắp xếp email & hội thoại học thuật', example: 'Arrange a–b–c–d into a study-group message or conversation.', targetQuestionCount: 8 }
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
