import type { CourseQuestionType } from '@/data/schema';

export const g12EnglishModule7QuestionTypes: CourseQuestionType[] = [
  {
    id: 'eng12-qt19',
    topicId: 'eng12-t07',
    courseId: 'grade12:english',
    moduleId: 'eng12-m7',
    lessonIds: ['eng12-gs-l19'],
    outcomeIds: ['out-eng12-m7-01'],
    name: 'Dạng 19: Intonation & Mass Media Vocabulary',
    slug: 'intonation-mass-media-vocab',
    description: 'Nắm quy luật ngữ điệu cơ bản (falling, rising, choice intonation) và vận dụng từ vựng truyền thông số (fact-check, fake news, clickbait, bias, digital footprint).',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Câu hỏi xác định hướng ngữ điệu (↗ / ↘) cho câu trần thuật, Wh-question, Yes/No question, lựa chọn hoặc liệt kê.',
      'Câu hỏi điền từ vựng báo chí, mạng xã hội, tin giả.'
    ],
    solvingSteps: [
      'Nhận diện loại câu (trần thuật / mệnh lệnh / Wh- / Yes-No / liệt kê / lựa chọn).',
      'Gán đúng mẫu ngữ điệu cuối câu.',
      'Với câu từ vựng, đọc ngữ cảnh xác thực hay lan truyền thông tin.'
    ],
    commonMistakes: [
      'Cho rằng Wh-questions lên giọng giống Yes/No questions.',
      'Nhầm "reliable" (đáng tin cậy) với "biased" (thiên lệch).'
    ],
    subTypes: [
      { id: 'eng12-qt19-st-intonation', name: 'Ngữ điệu lên (↗) và xuống (↘)', example: 'Where did you read that article? (falling / rising)', targetQuestionCount: 8 },
      { id: 'eng12-qt19-st-vocab', name: 'Từ vựng chủ đề Mass Media', example: 'Always ___ sensational headlines before sharing them online.', targetQuestionCount: 8 }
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
    id: 'eng12-qt20',
    topicId: 'eng12-t07',
    courseId: 'grade12:english',
    moduleId: 'eng12-m7',
    lessonIds: ['eng12-gs-l20'],
    outcomeIds: ['out-eng12-m7-02'],
    name: 'Dạng 20: Clauses of Manner & Result',
    slug: 'clauses-of-manner-result',
    description: 'Vận dụng mệnh đề chỉ cách thức (like, as if, as though) và mệnh đề chỉ kết quả (so…that, such…that), bao gồm cấu trúc đảo ngữ/số lượng.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Trong câu có chỗ trống đi với "that" để nối nguyên nhân mức độ → kết quả.',
      'Câu miêu tả vẻ bề ngoài/cách hành xử có "as if / as though" (có thật hay giả định).'
    ],
    solvingSteps: [
      'Xác định nhóm nghĩa: cách thức (as if/as though) hay kết quả (so/such...that).',
      'Với so/such: nhìn từ ngay sau chỗ trống — chỉ tính/trạng từ (so) hay cụm danh từ (such).',
      'Với as if/as though: xét tình huống có khả năng thật (giữ thì hiện tại) hay trái ngược/giả định (lùi thì quá khứ / were).'
    ],
    commonMistakes: [
      'Viết "so a shocking video that" hoặc "such viral that".',
      'Thiếu "a/an" trong "such interesting news" (news không đếm được → không thêm a/an!) hoặc thừa "a" trước danh từ số nhiều.'
    ],
    subTypes: [
      { id: 'eng12-qt20-st-manner', name: 'Mệnh đề cách thức (as if / as though)', example: 'He spoke as if he ___ the eyewitness himself.', targetQuestionCount: 8 },
      { id: 'eng12-qt20-st-result', name: 'Mệnh đề kết quả (so…that / such…that)', example: 'It was ___ a viral clip that millions watched it overnight.', targetQuestionCount: 8 }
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
    id: 'eng12-qt21',
    topicId: 'eng12-t07',
    courseId: 'grade12:english',
    moduleId: 'eng12-m7',
    lessonIds: ['eng12-gs-l21'],
    outcomeIds: ['out-eng12-m7-03'],
    name: 'Dạng 21: Reading & Discourse: Digital Media',
    slug: 'reading-discourse-digital-media',
    description: 'Đọc hiểu bài viết về media literacy (đọc chéo, phát hiện tin giả, buồng vang thông tin) và sắp xếp đoạn hội thoại/bản tin ngắn.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đoạn văn ngắn hướng dẫn kiểm chứng tin tức, cảnh báo thuật toán mạng xã hội.',
      'Hội thoại hoặc bản tin a–b–c–d cần sắp xếp đúng thứ tự.'
    ],
    solvingSteps: [
      'Đọc kỹ câu hỏi (mục đích tác giả, chi tiết ngoại lệ, từ đồng nghĩa).',
      'Kiểm tra xem đáp án có khớp đúng bằng chứng chữ hay đang thổi phồng.',
      'Với sắp xếp hội thoại/bản tin: tìm mở đầu → thắc mắc/giải thích → hành động chốt.'
    ],
    commonMistakes: [
      'Chọn phương án khẳng định mạng xã hội hoàn toàn xấu/tốt.',
      'Bỏ qua từ chuyển ý "Instead", "Rather than", "Before forwarding".'
    ],
    subTypes: [
      { id: 'eng12-qt21-st-reading', name: 'Đọc hiểu Digital Media Literacy', example: 'Read the guide on lateral reading and select the right answer.', targetQuestionCount: 8 },
      { id: 'eng12-qt21-st-arrangement', name: 'Sắp xếp hội thoại & bản tin truyền thông', example: 'Put a–b–c–d into a logical dialogue about a viral rumour.', targetQuestionCount: 8 }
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
