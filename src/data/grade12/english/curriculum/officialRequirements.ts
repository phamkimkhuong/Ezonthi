import type { OfficialRequirement } from '@/data/schema';

const req = (
  id: string,
  moduleId: string,
  lessonId: string,
  title: string,
  normalizedRequirement: string,
  actionVerbs: string[],
  evidenceTypes: OfficialRequirement['evidenceTypes'],
  outcomeId: string
): OfficialRequirement => ({
  id,
  courseId: 'grade12:english',
  moduleId,
  lessonIds: [lessonId],
  title,
  normalizedRequirement,
  actionVerbs,
  evidenceTypes,
  sourceLocators: [`Chương trình GDPT 2018 Tiếng Anh 12 (Global Success) → ${title}`],
  implementedOutcomeIds: [outcomeId],
  coverageStatus: 'covered',
  reviewStatus: 'source_checked'
});

export const g12EnglishOfficialRequirements: OfficialRequirement[] = [
  req('eng12-off-u1-pron-vocab', 'eng12-m1', 'eng12-gs-l1', 'Unit 1 – Diphthongs /eɪ/, /əʊ/ & Life Stories Vocabulary', 'Phân biệt nguyên âm đôi /eɪ/, /əʊ/ và dùng đúng từ vựng về tiểu sử, thành tựu nhân vật.', ['nhận diện', 'vận dụng'], ['recognition', 'application'], 'out-eng12-m1-01'),
  req('eng12-off-u1-grammar', 'eng12-m1', 'eng12-gs-l2', 'Unit 1 – Past Simple & Past Continuous', 'Phân biệt và kết hợp chính xác thì quá khứ đơn và quá khứ tiếp diễn trong câu kể chuyện.', ['phân biệt', 'chia động từ'], ['recognition', 'representation'], 'out-eng12-m1-02'),
  req('eng12-off-u1-read-write', 'eng12-m1', 'eng12-gs-l3', 'Unit 1 – Reading & Discourse: Biographies', 'Đọc hiểu đoạn văn ngắn, sắp xếp mạch lạc và biến đổi câu về chủ đề tiểu sử.', ['đọc hiểu', 'sắp xếp'], ['reading', 'writing'], 'out-eng12-m1-03'),

  req('eng12-off-u2-pron-vocab', 'eng12-m2', 'eng12-gs-l4', 'Unit 2 – Diphthongs /ɔɪ/, /aɪ/, /aʊ/ & Culture Vocabulary', 'Nhận diện nguyên âm đôi /ɔɪ/, /aɪ/, /aʊ/ và từ vựng về lễ hội, bản sắc đa văn hóa.', ['nhận diện', 'vận dụng'], ['recognition', 'application'], 'out-eng12-m2-01'),
  req('eng12-off-u2-grammar', 'eng12-m2', 'eng12-gs-l5', 'Unit 2 – Articles (a, an, the, zero article)', 'Sử dụng chính xác mạo từ không xác định, xác định và không dùng mạo từ trong ngữ cảnh đa văn hóa.', ['lựa chọn', 'giải thích'], ['recognition', 'representation'], 'out-eng12-m2-02'),
  req('eng12-off-u2-read-write', 'eng12-m2', 'eng12-gs-l6', 'Unit 2 – Reading & Communication: Cultural Diversity', 'Đọc hiểu, giao tiếp và sắp xếp đoạn văn ngắn về hội nhập văn hóa.', ['đọc hiểu', 'giao tiếp'], ['reading', 'writing'], 'out-eng12-m2-03'),

  req('eng12-off-u3-pron-vocab', 'eng12-m3', 'eng12-gs-l7', 'Unit 3 – Endings -s/-es, -ed & Green Living Vocabulary', 'Phát âm đúng đuôi -s/-es, -ed và vận dụng collocation về tái chế, lối sống xanh.', ['phát âm', 'vận dụng'], ['recognition', 'application'], 'out-eng12-m3-01'),
  req('eng12-off-u3-grammar', 'eng12-m3', 'eng12-gs-l8', 'Unit 3 – Verbs with Prepositions & Non-defining "which"', 'Dùng đúng giới từ đi kèm động từ và mệnh đề quan hệ which thay thế cho cả mệnh đề trước.', ['lựa chọn', 'kết hợp câu'], ['recognition', 'representation'], 'out-eng12-m3-02'),
  req('eng12-off-u3-read-write', 'eng12-m3', 'eng12-gs-l9', 'Unit 3 – Reading & Discourse: Green Living', 'Đọc hiểu thông báo/đoạn văn ngắn và sắp xếp câu về bảo vệ môi trường.', ['đọc hiểu', 'sắp xếp'], ['reading', 'writing'], 'out-eng12-m3-03'),

  req('eng12-off-u4-pron-vocab', 'eng12-m4', 'eng12-gs-l10', 'Unit 4 – Multi-syllable Stress & Urbanisation Vocabulary', 'Xác định trọng âm từ ≥3 âm tiết và từ vựng về đô thị hóa, nhà ở, giao thông.', ['xác định trọng âm', 'vận dụng'], ['recognition', 'application'], 'out-eng12-m4-01'),
  req('eng12-off-u4-grammar', 'eng12-m4', 'eng12-gs-l11', 'Unit 4 – Present Perfect & Double Comparatives', 'Dùng đúng thì hiện tại hoàn thành mở rộng và cấu trúc so sánh kép The + comp…, the + comp…', ['chuyển đổi', 'hoàn thành câu'], ['recognition', 'representation'], 'out-eng12-m4-02'),
  req('eng12-off-u4-read-write', 'eng12-m4', 'eng12-gs-l12', 'Unit 4 – Reading & Discourse: Urbanisation', 'Đọc hiểu xu hướng đô thị hóa và viết/sắp xếp câu liên kết hợp lí.', ['đọc hiểu', 'sắp xếp'], ['reading', 'writing'], 'out-eng12-m4-03'),

  req('eng12-off-u5-pron-vocab', 'eng12-m5', 'eng12-gs-l13', 'Unit 5 – Word-family Stress & World of Work Vocabulary', 'Nhận diện dịch chuyển trọng âm theo họ từ và dùng từ vựng tuyển dụng, nơi làm việc.', ['nhận diện', 'vận dụng'], ['recognition', 'application'], 'out-eng12-m5-01'),
  req('eng12-off-u5-grammar', 'eng12-m5', 'eng12-gs-l14', 'Unit 5 – Simple, Compound & Complex Sentences', 'Phân loại và nối câu đơn, câu ghép (FANBOYS) và câu phức (liên từ phụ thuộc) đúng ngữ pháp.', ['phân loại', 'kết hợp câu'], ['recognition', 'representation'], 'out-eng12-m5-02'),
  req('eng12-off-u5-read-write', 'eng12-m5', 'eng12-gs-l15', 'Unit 5 – Reading & Discourse: Job Applications', 'Đọc hiểu tin tuyển dụng và sắp xếp thư ứng tuyển chuẩn mực.', ['đọc hiểu', 'sắp xếp'], ['reading', 'writing'], 'out-eng12-m5-03'),

  req('eng12-off-u6-pron-vocab', 'eng12-m6', 'eng12-gs-l16', 'Unit 6 – Compound Stress & AI Vocabulary', 'Xác định trọng âm danh từ ghép/cụm từ và dùng đúng từ vựng về trí tuệ nhân tạo.', ['xác định', 'vận dụng'], ['recognition', 'application'], 'out-eng12-m6-01'),
  req('eng12-off-u6-grammar', 'eng12-m6', 'eng12-gs-l17', 'Unit 6 – Active & Passive Causatives', 'Dùng chính xác thể nhờ bảo chủ động và bị động với have, get, make, let, help.', ['chuyển đổi', 'chọn đáp án'], ['recognition', 'representation'], 'out-eng12-m6-02'),
  req('eng12-off-u6-read-write', 'eng12-m6', 'eng12-gs-l18', 'Unit 6 – Reading & Discourse: AI Ethics', 'Đọc hiểu ứng dụng/rủi ro của AI và sắp xếp đoạn văn nghị luận ngắn.', ['đọc hiểu', 'sắp xếp'], ['reading', 'writing'], 'out-eng12-m6-03'),

  req('eng12-off-u7-pron-vocab', 'eng12-m7', 'eng12-gs-l19', 'Unit 7 – Intonation & Mass Media Vocabulary', 'Nhận diện ngữ điệu lên/xuống và dùng từ vựng về báo chí, mạng xã hội, tin giả.', ['nhận diện', 'vận dụng'], ['recognition', 'application'], 'out-eng12-m7-01'),
  req('eng12-off-u7-grammar', 'eng12-m7', 'eng12-gs-l20', 'Unit 7 – Clauses of Manner & Result', 'Sử dụng đúng mệnh đề chỉ cách thức (as if/as though) và kết quả (so…that/such…that).', ['hoàn thành câu', 'chuyển đổi'], ['recognition', 'representation'], 'out-eng12-m7-02'),
  req('eng12-off-u7-read-write', 'eng12-m7', 'eng12-gs-l21', 'Unit 7 – Reading & Discourse: Digital Media', 'Đọc hiểu an toàn thông tin truyền thông và sắp xếp hội thoại/bản tin ngắn.', ['đọc hiểu', 'sắp xếp'], ['reading', 'writing'], 'out-eng12-m7-03'),

  req('eng12-off-u8-pron-vocab', 'eng12-m8', 'eng12-gs-l22', 'Unit 8 – Linking Sounds & Wildlife Vocabulary', 'Nhận diện nối âm/dạng yếu cơ bản và từ vựng bảo tồn loài nguy cấp.', ['nhận diện', 'vận dụng'], ['recognition', 'application'], 'out-eng12-m8-01'),
  req('eng12-off-u8-grammar', 'eng12-m8', 'eng12-gs-l23', 'Unit 8 – Clauses of Condition & Comparison', 'Sử dụng unless, provided that, as long as và mệnh đề so sánh chính xác.', ['phân biệt', 'biến đổi câu'], ['recognition', 'representation'], 'out-eng12-m8-02'),
  req('eng12-off-u8-read-write', 'eng12-m8', 'eng12-gs-l24', 'Unit 8 – Reading & Discourse: Conservation', 'Đọc hiểu bài viết ngắn và sắp xếp thông tin về bảo vệ động vật hoang dã.', ['đọc hiểu', 'sắp xếp'], ['reading', 'writing'], 'out-eng12-m8-03'),

  req('eng12-off-u9-pron-vocab', 'eng12-m9', 'eng12-gs-l25', 'Unit 9 – Sentence Stress & Career Vocabulary', 'Phân biệt từ nội dung/chức năng trong trọng âm câu và dùng từ vựng hướng nghiệp.', ['xác định', 'vận dụng'], ['recognition', 'application'], 'out-eng12-m9-01'),
  req('eng12-off-u9-grammar', 'eng12-m9', 'eng12-gs-l26', 'Unit 9 – Three-word Phrasal Verbs', 'Hiểu nghĩa và vận dụng cụm động từ 3 từ (look forward to, keep up with, run out of…).', ['nhận diện', 'lựa chọn'], ['recognition', 'representation'], 'out-eng12-m9-02'),
  req('eng12-off-u9-read-write', 'eng12-m9', 'eng12-gs-l27', 'Unit 9 – Reading & Discourse: Career Paths', 'Đọc hiểu tư vấn nghề nghiệp và sắp xếp hội thoại phỏng vấn/thư tín.', ['đọc hiểu', 'sắp xếp'], ['reading', 'writing'], 'out-eng12-m9-03'),

  req('eng12-off-u10-pron-vocab', 'eng12-m10', 'eng12-gs-l28', 'Unit 10 – Question Intonation & Lifelong Learning Vocabulary', 'Phân biệt ngữ điệu câu hỏi Yes/No và Wh-questions; dùng từ vựng tự học suốt đời.', ['nhận diện', 'vận dụng'], ['recognition', 'application'], 'out-eng12-m10-01'),
  req('eng12-off-u10-grammar', 'eng12-m10', 'eng12-gs-l29', 'Unit 10 – Reported Speech with to-infinitive', 'Chuyển đổi câu tường thuật mệnh lệnh, yêu cầu, đề nghị, lời khuyên dùng to-V/not to-V.', ['chuyển đổi', 'chọn đáp án'], ['recognition', 'representation'], 'out-eng12-m10-02'),
  req('eng12-off-u10-read-write', 'eng12-m10', 'eng12-gs-l30', 'Unit 10 – Reading & Discourse: Lifelong Learning', 'Đọc hiểu chiến lược học tập suốt đời và sắp xếp đoạn văn/email học thuật.', ['đọc hiểu', 'sắp xếp'], ['reading', 'writing'], 'out-eng12-m10-03')
];
