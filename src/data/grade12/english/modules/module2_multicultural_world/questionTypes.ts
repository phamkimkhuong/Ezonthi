import type { CourseQuestionType } from '@/data/schema';

export const g12EnglishModule2QuestionTypes: CourseQuestionType[] = [
  {
    id: 'eng12-qt04',
    topicId: 'eng12-t02',
    courseId: 'grade12:english',
    moduleId: 'eng12-m2',
    lessonIds: ['eng12-gs-l4'],
    outcomeIds: ['out-eng12-m2-01'],
    name: 'Dạng 4: Diphthongs /ɔɪ/, /aɪ/, /aʊ/ & Culture Vocabulary',
    slug: 'diphthongs-oi-ai-au-culture-vocab',
    description: 'Nhận diện ba nguyên âm đôi /ɔɪ/, /aɪ/, /aʊ/ trong từ vựng giao thoa văn hóa và chọn đúng từ/cụm từ chủ đề Multicultural World.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Câu hỏi phát âm tìm từ có /ɔɪ/, /aɪ/, /aʊ/ hoặc khác âm gạch chân.',
      'Câu hỏi điền từ vựng liên quan đến lễ hội, ẩm thực, hội nhập, bản sắc dân tộc.'
    ],
    solvingSteps: [
      'Xác định nhóm nguyên âm đôi đang hỏi (/ɔɪ/, /aɪ/ hay /aʊ/).',
      'Đối chiếu phiên âm chuẩn RP của từng phương án.',
      'Với câu từ vựng, đọc ngữ cảnh văn hóa và kiểm tra collocation.'
    ],
    commonMistakes: [
      'Nhầm /ʌ/ trong "country/couple" với /aʊ/.',
      'Nhầm "custom" (phong tục) với "costume" (trang phục).'
    ],
    subTypes: [
      { id: 'eng12-qt04-st-ipa', name: 'Nguyên âm đôi /ɔɪ/, /aɪ/ và /aʊ/', example: 'Which word contains /aʊ/: country, proud, group, pour?', targetQuestionCount: 8 },
      { id: 'eng12-qt04-st-vocab', name: 'Từ vựng chủ đề Đa văn hóa', example: 'Traditional costumes reflect a nation\'s cultural ___.', targetQuestionCount: 8 }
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
    id: 'eng12-qt05',
    topicId: 'eng12-t02',
    courseId: 'grade12:english',
    moduleId: 'eng12-m2',
    lessonIds: ['eng12-gs-l5'],
    outcomeIds: ['out-eng12-m2-02'],
    name: 'Dạng 5: Articles (a, an, the, zero article)',
    slug: 'articles-a-an-the-zero',
    description: 'Phân biệt quy tắc dùng mạo từ không xác định (a/an), xác định (the) và không mạo từ với danh từ trừu tượng, ngôn ngữ, tên địa lý và cụm cố định.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Chỗ trống đứng ngay trước danh từ đếm được/không đếm được, số ít/số nhiều hoặc tên địa lý.',
      'Câu nhắc lại danh từ lần thứ hai, so sánh nhất, nhạc cụ, dãy núi, sông, biển, quốc gia.'
    ],
    solvingSteps: [
      'Xác định danh từ là đếm được số ít, số nhiều hay không đếm được.',
      'Kiểm tra xem danh từ đã xác định (nhắc lần 2, duy nhất, so sánh nhất, tên riêng đặc biệt) hay chưa.',
      'Nếu là a/an, xét âm đầu tiên khi phát âm (không xét mặt chữ).'
    ],
    commonMistakes: [
      'Thêm "the" trước tên ngôn ngữ (English), bữa ăn (breakfast) hoặc danh từ số nhiều nói chung.',
      'Quên "the" trước dãy núi, sông, đại dương, quốc gia có Republic/Kingdom/States.'
    ],
    subTypes: [
      { id: 'eng12-qt05-st-indef-def', name: 'Mạo từ a / an / the theo âm đọc & xác định', example: 'She studied at ___ European university for ___ hour.', targetQuestionCount: 8 },
      { id: 'eng12-qt05-st-zero-geo', name: 'Zero article & tên địa lý/quốc gia', example: '___ Nile flows through ___ Egypt into the Mediterranean Sea.', targetQuestionCount: 8 }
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
    id: 'eng12-qt06',
    topicId: 'eng12-t02',
    courseId: 'grade12:english',
    moduleId: 'eng12-m2',
    lessonIds: ['eng12-gs-l6'],
    outcomeIds: ['out-eng12-m2-03'],
    name: 'Dạng 6: Reading & Communication: Cultural Diversity',
    slug: 'reading-communication-cultural-diversity',
    description: 'Đọc hiểu thông báo/đoạn văn về lễ hội đa văn hóa và xử lý tình huống giao tiếp, sắp xếp hội thoại liên văn hóa.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Đoạn văn/thông báo ngắn về ngày hội văn hóa hoặc tập tục quốc tế.',
      'Tình huống giao tiếp 2 lượt lời hoặc hội thoại 3–4 lượt cần sắp xếp.'
    ],
    solvingSteps: [
      'Xác định loại câu hỏi: đọc hiểu, đáp lời giao tiếp hay sắp xếp hội thoại.',
      'Tìm từ khóa chủ đề/ngữ điệu lịch sự phù hợp với quan hệ người nói.',
      'Loại bỏ phương án lạc đề, thô lỗ hoặc mâu thuẫn thông tin bài đọc.'
    ],
    commonMistakes: [
      'Dịch từng chữ từ tiếng Việt sang tiếng Anh khi đáp lời khen/mời.',
      'Chọn thông tin đúng ở đời thực nhưng không có trong đoạn văn.'
    ],
    subTypes: [
      { id: 'eng12-qt06-st-reading', name: 'Đọc hiểu đa văn hóa & thông báo sự kiện', example: 'Read the festival notice and select the correct answer.', targetQuestionCount: 8 },
      { id: 'eng12-qt06-st-dialogue', name: 'Giao tiếp & sắp xếp hội thoại văn hóa', example: 'Choose the most suitable response to a compliment on traditional dress.', targetQuestionCount: 8 }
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
