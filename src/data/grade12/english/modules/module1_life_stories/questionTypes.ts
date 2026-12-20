import type { CourseQuestionType } from '@/data/schema';

export const g12EnglishModule1QuestionTypes: CourseQuestionType[] = [
  {
    id: 'eng12-qt01',
    topicId: 'eng12-t01',
    courseId: 'grade12:english',
    moduleId: 'eng12-m1',
    lessonIds: ['eng12-gs-l1'],
    outcomeIds: ['out-eng12-m1-01'],
    name: 'Dạng 1: Diphthongs /eɪ/, /əʊ/ & Life Stories Vocabulary',
    slug: 'diphthongs-ei-ou-life-stories-vocab',
    description: 'Phân biệt chính xác hai nguyên âm đôi /eɪ/ và /əʊ/ trong từ vựng Unit 1, đồng thời chọn từ/cụm từ đúng ngữ cảnh tiểu sử.',
    difficulty: 'easy',
    examFrequency: 'high',
    recognitionSigns: [
      'Câu hỏi yêu cầu tìm từ chứa /eɪ/ hoặc /əʊ/, hoặc khác âm gạch chân.',
      'Câu hỏi điền từ vựng nói về cuộc đời, đóng góp, thành tựu, đức tính của nhân vật lịch sử hoặc đương đại.'
    ],
    solvingSteps: [
      'Đọc kỹ yêu cầu câu hỏi (cùng âm / khác âm / nghĩa ngữ cảnh).',
      'Ghi phiên âm RP nhanh của phần gạch chân hoặc đối chiếu loại từ/collocation cần điền.',
      'Loại các đáp án sai nghĩa hoặc khác âm, chọn phương án chính xác nhất.'
    ],
    commonMistakes: [
      'Nhìn mặt chữ đoán âm (ví dụ tưởng "honour" có /əʊ/ nhưng là /ˈɒnə/).',
      'Nhầm collocation như "devote to" với "devote for" hoặc "adopt a child" với "adapt a child".'
    ],
    subTypes: [
      { id: 'eng12-qt01-st-ipa', name: 'Nguyên âm đôi /eɪ/ và /əʊ/', example: 'Which word contains /eɪ/: brave, orphan, honour, genius?', targetQuestionCount: 8 },
      { id: 'eng12-qt01-st-vocab', name: 'Từ vựng & collocation chủ đề Life Stories', example: 'She decided to devote her life ___ medical research.', targetQuestionCount: 8 }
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
    id: 'eng12-qt02',
    topicId: 'eng12-t01',
    courseId: 'grade12:english',
    moduleId: 'eng12-m1',
    lessonIds: ['eng12-gs-l2'],
    outcomeIds: ['out-eng12-m1-02'],
    name: 'Dạng 2: Past Simple & Past Continuous',
    slug: 'past-simple-past-continuous',
    description: 'Chia đúng động từ ở thì quá khứ đơn (Past Simple) và quá khứ tiếp diễn (Past Continuous), đặc biệt với liên từ when và while.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Trong câu có mốc thời gian quá khứ xác định (yesterday, in 1998, at 8 p.m. last night).',
      'Trong câu có hai hành động kết nối bằng when, while, as.'
    ],
    solvingSteps: [
      'Xác định vai trò của từng hành động: nền kéo dài, chen ngang, nối tiếp hay song song.',
      'Kiểm tra xem động từ có phải động từ trạng thái (stative verb) hay không.',
      'Áp dụng công thức QKĐ (V2/ed) hoặc QKTD (was/were + V-ing) và hòa hợp chủ ngữ số ít/số nhiều.'
    ],
    commonMistakes: [
      'Chia "was knowing / was owning" sai với stative verb.',
      'Nhầm thứ tự hai hành động nối tiếp (kể chuyện liên hoàn) thành song song.'
    ],
    subTypes: [
      { id: 'eng12-qt02-st-past-tense', name: 'Nhận diện QKĐ hay QKTD theo dấu hiệu thời gian', example: 'At 9 p.m. yesterday, she ___ her biography.', targetQuestionCount: 8 },
      { id: 'eng12-qt02-st-combo-clause', name: 'Kết hợp mệnh đề with when / while / as', example: 'While he was studying, the power went out.', targetQuestionCount: 8 }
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
    id: 'eng12-qt03',
    topicId: 'eng12-t01',
    courseId: 'grade12:english',
    moduleId: 'eng12-m1',
    lessonIds: ['eng12-gs-l3'],
    outcomeIds: ['out-eng12-m1-03'],
    name: 'Dạng 3: Reading & Discourse: Biographies',
    slug: 'reading-discourse-biographies',
    description: 'Kỹ năng đọc hiểu thông tin chi tiết, suy luận ý chính và sắp xếp hội thoại/đoạn văn tiểu sử chuẩn format đề thi TN THPT mới.',
    difficulty: 'medium',
    examFrequency: 'high',
    recognitionSigns: [
      'Có đoạn văn ngắn 3–5 câu hoặc thông báo/tin tức kèm câu hỏi đọc hiểu.',
      'Có các câu đánh nhãn a–b–c–d hoặc a–b–c–d–e yêu cầu sắp xếp thành hội thoại/đoạn văn mạch lạc.'
    ],
    solvingSteps: [
      'Đọc lướt câu hỏi hoặc tìm câu mở đầu không phụ thuộc đại từ trước đó.',
      'Lần theo các cặp tham chiếu (danh từ → đại từ, nguyên nhân → kết quả, mốc năm tăng dần).',
      'Đọc lại toàn bộ chuỗi/bằng chứng trong văn bản để xác nhận đáp án.'
    ],
    commonMistakes: [
      'Suy diễn thông tin ngoài đoạn văn thay vì bám dữ kiện chữ.',
      'Xếp mốc kết luận trước câu nêu lý do hoặc thành tựu.'
    ],
    subTypes: [
      { id: 'eng12-qt03-st-reading', name: 'Đọc hiểu tiểu sử ngắn & ý chính', example: 'Read the short biography and choose the best statement.', targetQuestionCount: 8 },
      { id: 'eng12-qt03-st-arrangement', name: 'Sắp xếp hội thoại & đoạn văn logic', example: 'Arrange a–b–c–d into a meaningful conversation/paragraph.', targetQuestionCount: 8 }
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
