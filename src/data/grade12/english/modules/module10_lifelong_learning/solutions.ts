import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [433, 'A', 'Wh-question trung tính.', 'Câu hỏi Wh- hỏi cách thức kết thúc bằng ngữ điệu xuống (↘).', 'Chọn A.', 'Nhầm mọi câu có dấu ? đều lên giọng.', 'Wh- trung tính → ↘.'],
  [434, 'B', 'Yes/No question.', 'Câu hỏi bắt đầu bằng "Have you...?" là Yes/No → lên giọng (↗).', 'Chọn B.', 'Chọn nhầm falling.', 'Yes/No → ↗.'],
  [435, 'A', 'Echo / surprise question.', 'Câu có cấu trúc khẳng định nhưng dùng để hỏi lại đầy bất ngờ → lên giọng (↗).', 'Chọn A.', 'Xếp vào nhóm câu trần thuật (↘).', 'Dấu hiệu ngạc nhiên/hỏi lại luôn lên giọng (↗).'],
  [436, 'D', 'Ngoại lệ Wh- hỏi lại (echo Wh-).', 'Wh- hỏi thông tin lần đầu xuống giọng; Wh- hỏi lại do nghe không rõ lên giọng (↗).', 'Chọn D.', 'Nghĩ Wh- luôn ↘ bất kể tình huống.', 'Phân biệt: hỏi mới (↘) ≠ hỏi lại nghe chưa rõ (↗).'],
  [437, 'D', 'Choice question.', 'Trước "or" lên giọng (↗), phương án cuối cùng "online" xuống giọng (↘).', 'Chọn D.', 'Lên giọng cả hai vế.', 'Lựa chọn đóng: A ↗ or B ↘.'],
  [438, 'B', 'Yêu cầu lịch sự dạng câu hỏi.', 'Dạng "Could you...?" lên giọng nhẹ cuối câu tạo sắc thái lịch sự.', 'Chọn B.', 'Đọc giọng ra lệnh xuống gắt.', 'Phân biệt: "Explain that." (↘) ≠ "Could you explain that?" (↗).'],
  [439, 'B', 'Đối chiếu hai kiểu câu hỏi ngược ngữ điệu.', 'Câu 1 Wh- (↘); câu 2 Yes/No (↗).', 'Chọn B.', 'Đảo ngược thứ tự cặp.', 'Kiểm tra đúng thứ tự: Wh- (↘) trước, Yes/No (↗) sau.'],
  [440, 'C', 'Tag question mong sự đồng thuận.', 'Đã có quan điểm rõ và mong người nghe tán thành → xuống giọng (↘).', 'Chọn C.', 'Dùng rising như khi chưa biết câu trả lời.', 'Chờ xác nhận thông tin mới → ↗; mời đồng tình → ↘.'],
  [441, 'A', 'Cụm brush up on.', 'brush up on = ôn lại kiến thức/kỹ năng cũ.', 'Chọn A.', 'Nhầm với running up on.', 'Ghi cụm: brush up on + skill/language.'],
  [442, 'C', 'Collocation broaden one\'s horizons.', 'broaden/expand one\'s horizons = mở rộng tầm nhìn, hiểu biết.', 'Chọn C.', 'Chọn narrow (thu hẹp) ngược nghĩa.', 'Ghi chắc cụm hay thi: broaden one\'s horizons.'],
  [443, 'C', 'Cụm distance learning.', 'Học từ xa khi sống cách xa trường = distance learning.', 'Chọn C.', 'Chọn nhầm từ các unit trước.', 'Dấu hiệu "lives far from any campus".'],
  [444, 'D', 'Từ vựng tự giác/kỷ luật bản thân.', 'Không ai nhắc hằng ngày → cần tính tự kỷ luật (self-discipline).', 'Chọn D.', 'Bỏ qua mệnh đề "since no teacher checks...".', 'Cặp gắn bó: self-directed learning + self-discipline.'],
  [445, 'B', 'Từ vựng night school.', 'Lớp học buổi tối cho người lớn/đi làm = night school.', 'Chọn B.', 'Nhầm với warehouse (nhà kho).', 'Học tập suốt đời gắn với night school / adult education.'],
  [446, 'C', 'Danh từ curiosity.', 'Đối lập với "just chasing grades" → sự tò mò ham hiểu biết (curiosity).', 'Chọn C.', 'Chọn boredom (sự nhàm chán).', 'Học tập suốt đời luôn đi với curiosity & motivation.'],
  [447, 'A', 'Collocation boost memory.', 'boost memory = tăng cường trí nhớ.', 'Chọn A.', 'Chọn từ tiêu cực drain/blur.', 'Cụm chuẩn: boost memory / sharpen focus.'],
  [448, 'D', 'Tính từ self-directed.', '"set their own goals, choose resources, and track progress" = tự định hướng (self-directed).', 'Chọn D.', 'Chọn compulsory (bắt buộc).', 'Từ khóa "their own goals".'],
  [449, 'A', 'ask + O + to-V.', 'Cấu trúc yêu cầu lịch sự: ask + someone + to-V.', 'Chọn A.', 'Dùng V0 hoặc V-ing.', 'Các động từ tell/ask/order + O + (not) to-V.'],
  [450, 'B', 'advise + O + to-V.', 'Lời khuyên có tân ngữ "me" → advised me to brush.', 'Chọn B.', 'Nhầm với advise + V-ing (chỉ khi không có tân ngữ).', 'Có tân ngữ → to-V; không có tân ngữ → V-ing.'],
  [451, 'D', 'warn + O + not to-V.', 'Vị trí chuẩn của phủ định là trước "to": not to save.', 'Chọn D.', 'Đặt "to not save".', 'Thứ tự cố định: NOT → TO → V0.'],
  [452, 'D', 'Bẫy "Don\'t forget to..." = remind TO.', '"Đừng quên làm X" = nhắc nhớ LÀM X (khẳng định "to back up"); đồng thời đổi your→my, tonight→that night.', 'Chọn D.', 'Giữ chữ "not" sai nghĩa thành khuyên đừng sao lưu.', 'Nhớ công thức nhanh: Don\'t forget to V = remind O TO V.'],
  [453, 'C', 'invite + O + to-V.', 'invite someone to do something → to share.', 'Chọn C.', 'Dùng V-ing.', 'invite + O + to-V.'],
  [454, 'A', 'Đổi đầy đủ here→there và tomorrow→the next day.', 'Cần đổi cả nơi chốn (here→there) và thời gian (tomorrow→the next day).', 'Chọn A.', 'Quên đổi "here" hoặc dùng "said Hoa to".', 'Không dùng "say + O + to-V"; phải đổi sang ask/tell + O + to-V.'],
  [455, 'B', 'encourage + O + to-V.', 'Cấu trúc khích lệ: encourage sb to do sth → to raise.', 'Chọn B.', 'Chọn V0 do nhầm với let/make.', 'Chỉ make/let/have (người) mới bỏ "to"; encourage có "to".'],
  [456, 'D', 'Chuyển "shouldn\'t" → advised O not to V.', '"You shouldn\'t" mang chức năng khuyên ngăn → advised us not to ignore.', 'Chọn D.', 'Giữ nguyên "shouldn\'t" hoặc bỏ mất "not".', 'Lời khuyên phủ định: shouldn\'t V → advise O not to V.'],
  [457, 'B', 'offer + to-V (không tân ngữ).', 'Sau "offer" không chèn tân ngữ "me" trước "to-V" → offered to proofread.', 'Chọn B.', 'Viết "offered me to proofread".', 'Nhớ bộ không tân ngữ: offer/promise/agree/refuse + to-V.'],
  [458, 'D', 'promise + not to-V.', 'Phủ định sau promise: not to be.', 'Chọn D.', 'Đặt sai vị trí "to not be".', 'promise + (not) to-V.'],
  [459, 'C', 'agree + to-V.', 'agree to do sth = đồng ý làm gì.', 'Chọn C.', 'Dùng V-ing.', 'Ghi nhớ: agree + to-V.'],
  [460, 'A', 'Bẫy kinh điển "suggest sb to V".', '"suggest" KHÔNG bao giờ đi với "O + to-V"; dùng "suggest + V-ing" hoặc "suggest that S + V0".', 'Chọn A.', 'Viết "suggested us to join".', 'Cấm tuyệt đối: suggest + someone + to-V!'],
  [461, 'B', 'refuse + to-V.', 'refuse to do sth = từ chối làm gì → to sign.', 'Chọn B.', 'Nhầm với deny + V-ing.', 'Phân biệt: refuse + to-V (từ chối làm) ≠ deny + V-ing (phủ nhận đã làm).'],
  [462, 'C', 'Tường thuật lời rủ "Let\'s...".', '"Let\'s + V0" tường thuật bằng "suggested + V-ing" (hoặc "suggested that we review...").', 'Chọn C.', 'Dùng "suggested us to review".', '"Let\'s" luôn tương ứng với suggest + V-ing.'],
  [463, 'C', 'Thể giả định sau recommend that.', 'Sau "recommend / suggest that + S", động từ giữ nguyên mẫu không chia (subjunctive) → keep.', 'Chọn C.', 'Chia "keeps" theo chủ ngữ số ít "every learner".', 'Cấu trúc học thuật: suggest/recommend that + S + (should) + V0.'],
  [464, 'A', 'Tổng hợp động từ tường thuật nâng cao.', '"apologise for + V-ing" và đổi "yesterday → the previous day".', 'Chọn A.', 'Dùng "apologised to miss" sai cấu trúc.', 'Kiểm tra đồng thời 2 yếu tố: cấu trúc động từ + đổi mốc thời gian.'],
  [465, 'A', 'So sánh trực tiếp trong câu.', '"far better than cramming everything in one sleepless night".', 'Chọn A.', 'Chọn ngược nghĩa.', 'Đọc cụm sau "far better than".'],
  [466, 'D', 'Active recall vs thụ động.', '"closing the book and quizzing yourself" = tự kiểm tra không nhìn sách.', 'Chọn D.', 'Nhầm cảm giác dễ chịu ("feels productive") với hiệu quả thật.', 'Chú ý tương phản sau "yet".'],
  [467, 'A', 'Định nghĩa growth mindset qua ngữ cảnh.', '"as clues about which skill to practise next" = phản hồi hữu ích.', 'Chọn A.', 'Chọn vế sau "rather than".', 'Phân biệt rõ: chọn vế khẳng định trước "rather than".'],
  [468, 'D', 'Đọc hiểu lợi ích cộng đồng học tập.', '"keeps busy learners accountable ... less likely to abandon" = giúp kiên trì hoàn thành khóa học.', 'Chọn D.', 'Chọn lợi ích phóng đại không có trong bài.', 'Bám sát động từ "less likely to abandon".'],
  [469, 'C', 'Phân tích đính chính ngộ nhận.', '"does not require enrolling in expensive degrees" → bác bỏ quan niệm học suốt đời phải học bằng đắt đỏ.', 'Chọn C.', 'Hiểu ngược rằng bài chê mọi bằng cấp.', 'Cấu trúc "does not require ...; X also ..." bác bỏ điều kiện bắt buộc.'],
  [470, 'B', 'Từ ẩn dụ cementing.', 'Viết tóm tắt giúp củng cố chắc chắn những điều đã hiểu → firmly fixing.', 'Chọn B.', 'Dịch nghĩa đen "đổ xi măng".', 'Liên hệ công dụng viết nhật ký học tập trước khi ngủ.'],
  [471, 'C', 'Luận điểm trung tâm.', '"learning how to learn rather than memorising one static manual".', 'Chọn C.', 'Chọn đáp án giữ quan niệm tĩnh cũ kỹ.', 'Tập trung cụm so sánh "sharpest competitive edge is ... rather than ...".'],
  [472, 'C', 'Suy luận vấn đề được giải quyết.', 'Chia nhỏ thành 10 phút mỗi ngày giúp người bận rộn học vào giờ nghỉ trưa.', 'Chọn C.', 'Chọn nhầm lý do kỹ thuật.', 'Từ khóa "ten-minute daily lessons ... during lunch breaks".'],
  [473, 'B', 'Nêu khó khăn → Gợi ý → Đồng ý thử.', 'Than khó (b) → gợi ý Pomodoro (a) → hưởng ứng "Not yet—let\'s test that" (c).', 'Chọn B.', 'Đặt câu trả lời trước câu hỏi.', 'Cụm "that method" trỏ lại "setting a 25-minute timer".'],
  [474, 'C', 'Topic → First → Next → Finally.', 'Mở ý "three quick steps" (d) → First (b) → Next (c) → Finally (a).', 'Chọn C.', 'Đặt câu chủ đề ở cuối.', 'Theo đúng 3 từ nối thứ tự.'],
  [475, 'D', 'Hội thoại chia sẻ động lực học.', 'Hỏi động lực (a) → trả lời lý do thực tế (b) → khen "having a real-life goal" (c) → bổ sung minh họa "Exactly" (d).', 'Chọn D.', 'Đặt bình luận (c) trước câu trả lời (b).', 'Mỏ neo "real-life goal" bám vào "chatting with travellers".'],
  [476, 'B', 'Email cảm ơn và xin tài liệu.', 'Chào (b) → cảm ơn buổi học (c) → nhờ giới thiệu tài liệu (a) → chào kết (d).', 'Chọn B.', 'Xin tài liệu trước khi chào/cảm ơn.', 'Khung email trang trọng chuẩn 4 bước.'],
  [477, 'A', 'Khó khăn ban đầu → Ví dụ dễ → Tích lũy → Tổng kết.', 'Khó khăn (b) → "Yet ... five minutes" (a) → "those five quiet minutes" (c) → kết luận (d).', 'Chọn A.', 'Đặt (a) mở đầu dù có "Yet".', 'Mỏ neo: checking one page (a) → those five quiet minutes (c).'],
  [478, 'D', 'Trước đây → Gợi ý mới → Trải nghiệm → "That small switch".', 'Cách cũ (b) → gợi ý mới (c) → kết quả khi thử (d) → tổng kết "That small switch" (a).', 'Chọn D.', 'Đặt (a) trước khi giải thích tác dụng (d).', 'Trình tự: Previously → Last month → Teaching it out loud → That small switch.'],
  [479, 'B', 'Nền tảng → Biến đổi "Still" → Hệ quả tích cực → "In short".', 'Vai trò trường lớp (b) → "Still" thế giới đổi mới (c) → người ham học thích nghi (d) → câu chốt "In short" (a).', 'Chọn B.', 'Chèn "In short" trước câu giải thích (d).', 'Liên từ "In short" luôn đặt cuối đoạn.'],
  [480, 'A', 'Cơ hội → Hạn chế "However" → Lý do → Giải pháp.', 'Cơ hội (b) → "However, access alone..." (d) → lý giải "passive watching" (a) → giải pháp kết hợp (c).', 'Chọn A.', 'Chèn (a) giữa (b) và (d).', 'Mỏ neo "access alone" ở (d) nối trực tiếp "opened ... to anyone" ở (b).']
];

export const g12EnglishModule10Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `eng12-s${suffix}`,
      courseId: 'grade12:english',
      moduleId: 'eng12-m10',
      questionId: `eng12-q${suffix}`,
      recognition,
      detailedSteps: [
        { order: 1, title: 'Phân tích & giải thích', explanation: calculation },
        { order: 2, title: 'Kết luận', explanation: conclusion }
      ],
      finalAnswer: answer,
      commonMistakes: [mistake],
      reviewSuggestions: [review]
    };
  }
);
