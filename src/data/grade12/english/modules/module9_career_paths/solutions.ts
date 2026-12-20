import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [385, 'D', 'Nhận diện content words.', 'Danh từ và động từ chính (Tom, wants, design, robot) mang nội dung nên được nhấn; "to, a" là từ chức năng.', 'Chọn D.', 'Gồm cả "to" hoặc "a" vào nhóm nhấn.', 'Loại ngay mạo từ, giới từ, "to".'],
  [386, 'C', 'Mạo từ không nhận trọng âm.', '"the" là mạo từ (function word) nên đọc yếu /ðə/.', 'Chọn C.', 'Chọn nhầm danh từ "lobby".', 'Danh từ và động từ chính luôn nổi bật.'],
  [387, 'D', 'Từ phủ định luôn được nhấn.', '"never" đổi hoàn toàn nghĩa khẳng định → phủ định của câu nên nhận trọng âm rõ.', 'Chọn D.', 'Nhầm "never" là từ chức năng.', 'Mọi từ phủ định (not, never, no, can\'t) đều là từ được nhấn.'],
  [388, 'D', 'Bản chất ngôn ngữ nhịp trọng âm (stress-timed).', 'Tiếng Anh giữ nhịp giữa các âm tiết nhấn mạnh, còn các từ chức năng ở giữa nén lại nhanh.', 'Chọn D.', 'Áp dụng kiểu đọc đều từng chữ như syllable-timed.', 'Ghi nhớ: English is stress-timed, not syllable-timed.'],
  [389, 'A', 'Trọng âm trong câu hỏi Wh-.', 'Từ để hỏi "Where" + động từ chính "study" + danh từ "architecture" được nhấn; "did, you" đọc nhẹ.', 'Chọn A.', 'Nhấn nhầm trợ động từ "did".', 'Trong Wh-question trung tính: nhấn Wh-, V chính, N chính.'],
  [390, 'B', 'Trọng âm tương phản với đại từ.', 'Thông thường đại từ đọc nhẹ, nhưng khi đối lập "SHE ... not HE", chúng nhận trọng âm chính.', 'Chọn B.', 'Nghĩ đại từ không bao giờ được nhấn dù đối lập.', 'Contrastive stress luôn ghi đè quy luật thông thường.'],
  [391, 'C', 'Mô phỏng nhịp câu tự nhiên.', 'Nội dung: LOVE, LEARN, NEW, SKILL; chức năng: I\'d, to, a.', 'Chọn C.', 'Viết hoa toàn bộ hoặc viết hoa "TO, A".', 'Kiểm tra từng từ viết hoa phải là từ mang nghĩa chính.'],
  [392, 'A', 'Nhấn tiêu điểm thông tin mới.', 'Ý đối lập dồn tiêu điểm nhấn vào "CAREER" ở cuối câu.', 'Chọn A.', 'Đoán sai từ loại của "job".', 'Trong cấu trúc "not X, but Y", tiêu điểm nhấn mạnh thường nằm ở Y.'],
  [393, 'B', 'Từ vựng trường nghề vocational.', 'vocational college = trường cao đẳng dạy nghề.', 'Chọn B.', 'Nhầm với vacation/fictional.', 'Cụm cố định: vocational training / vocational school.'],
  [394, 'D', 'Collocation soft skills.', 'soft skills = kỹ năng mềm (giao tiếp, teamwork, thấu cảm).', 'Chọn D.', 'Chọn manual (thủ công).', 'Đối lập: soft skills ↔ hard/technical skills.'],
  [395, 'C', 'Danh từ mentor.', 'mentor = người cố vấn giàu kinh nghiệm dẫn dắt người mới.', 'Chọn C.', 'Chọn nhầm từ của các unit trước.', 'Ghi cụm: serve/act as a mentor.'],
  [396, 'A', 'Tính từ fulfilling.', 'fulfilling career = sự nghiệp giàu ý nghĩa, đem lại sự thỏa mãn tinh thần.', 'Chọn A.', 'Nhầm nghĩa với repetitive (nhàm chán).', 'Khớp với cụm "matches their values".'],
  [397, 'B', 'Từ vựng portfolio.', 'portfolio = hồ sơ năng lực/bộ sưu tập tác phẩm.', 'Chọn B.', 'Nhầm với timetable (thời khóa biểu).', 'Từ khóa "strongest projects ... for clients to review".'],
  [398, 'C', 'Collocation professional network.', 'professional network = mạng lưới quan hệ nghề nghiệp.', 'Chọn C.', 'Chọn sai collocation.', 'Liên hệ động từ "networking" trong Unit 9.'],
  [399, 'B', 'Tính từ adaptable.', 'Khớp với "ready to pick up new tools" = thích ứng linh hoạt (adaptable).', 'Chọn B.', 'Chọn stubborn (bướng bỉnh).', 'Liên hệ adapt (thích nghi) → adaptable.'],
  [400, 'A', 'Động từ hiện đại upskill.', 'upskill = học nâng cao kỹ năng để đáp ứng công việc mới.', 'Chọn A.', 'Nhầm với retire (nghỉ hưu).', 'Cấu trúc: upskill / reskill to remain competitive.'],
  [401, 'C', 'keep up with = theo kịp.', '"keep up with" = bắt kịp tiến độ hoặc xu hướng mới.', 'Chọn C.', 'Nhầm với put up with (chịu đựng).', 'Thấy "fast-changing" → keep up with.'],
  [402, 'B', 'come up with = nghĩ ra.', 'come up with an idea/solution = nảy ra ý tưởng.', 'Chọn B.', 'Chọn catch up with.', 'Đi với "an idea / a plan" → come up with.'],
  [403, 'B', 'run out of = cạn kiệt.', 'Hết giờ trước tiếng chuông → ran out of time.', 'Chọn B.', 'Nhầm quá khứ của run.', 'run out of + time / money / energy.'],
  [404, 'C', 'look up to = kính trọng.', 'look up to sb = ngưỡng mộ, kính trọng ai.', 'Chọn C.', 'Nhầm với look down on (coi thường).', 'Ngược nghĩa: look up to ↑ (kính) ≠ look down on ↓ (khinh).'],
  [405, 'A', 'Phân biệt put up with vs keep up with.', 'put up with = chịu đựng điều khó chịu.', 'Chọn A.', 'Nhầm put với keep.', 'Đi với điều tiêu cực "disrespectful remarks" → put up with.'],
  [406, 'D', 'live up to expectations = đáp ứng kỳ vọng.', 'Thành ngữ chuẩn: live up to someone\'s expectations.', 'Chọn D.', 'Chọn nhầm "kept up to".', 'Cụm cố định: live up to expectations / standards.'],
  [407, 'A', 'look down on = coi thường.', 'look down on sb = xem thường ai.', 'Chọn A.', 'Nhầm với turn down (từ chối).', 'Đối lập với respect/mentor → never look down on.'],
  [408, 'C', 'face up to = dũng cảm đối mặt sự thật khó khăn.', 'face up to the fact / reality / problem = chấp nhận và đối diện.', 'Chọn C.', 'Nhầm với come up with.', 'Đi với "the fact / reality" → face up to.'],
  [409, 'D', 'look forward to + V-ing.', 'Từ "to" ở đây là giới từ → theo sau là danh động từ meeting.', 'Chọn D.', 'Chọn V0 "meet" theo phản xạ to-V.', 'Quy tắc thép: look forward to + V-ing.'],
  [410, 'D', 'get on (well) with sb.', 'get on with = hòa thuận với ai.', 'Chọn D.', 'Dùng sai giới từ "to".', 'get on/along WITH someone.'],
  [411, 'A', 'cut down on = cắt giảm.', 'cut down on + N/V-ing = cắt giảm cái gì.', 'Chọn A.', 'Bỏ thiếu "on".', 'Ghi nhớ: cut down ON + N/V-ing.'],
  [412, 'C', 'Bẫy get round to + V-ing.', '"get round to + V-ing" nghĩa là xoay xở có thời gian làm gì; "to" là giới từ → reviewing.', 'Chọn C.', 'Chọn V0 "review".', 'Nhớ bộ đôi giới từ "to": look forward to + V-ing & get round to + V-ing.'],
  [413, 'A', 'catch up with = đuổi kịp sau khi tụt lại.', 'Bị lỡ 2 buổi → ở lại muộn để bắt kịp mọi người (catch up with).', 'Chọn A.', 'Chọn nhầm "catch out" (bắt lỗi).', 'Khác sắc thái: keep up (duy trì ngang) / catch up (bù lại để kịp).'],
  [414, 'D', 'Cụm 3 từ không tách rời.', 'Tân ngữ luôn đứng SAU cả khối "came up with".', 'Chọn D.', 'Tách tân ngữ vào giữa cụm 3 từ.', 'Three-word phrasal verbs luôn KHÔNG thể tách (inseparable).'],
  [415, 'B', 'drop out of = bỏ học/rút khỏi khóa.', 'Cụm 3 từ: drop out of school / a course.', 'Chọn B.', 'Nhầm với drop off (thả xuống / ngủ gật).', 'Đi với "of + khóa học/trường" → drop out of.'],
  [416, 'B', 'Hiểu nghĩa trong ngữ cảnh giao tiếp.', 'get on well with = có mối quan hệ hợp tác hòa thuận, tốt đẹp.', 'Chọn B.', 'Nhầm với "get out of".', 'Từ khóa "well with" luôn mang nghĩa tương tác tích cực.'],
  [417, 'A', 'Lợi ích của job shadowing.', '"observe everyday tasks beyond glamorous headlines" = nhìn nhận thực tế công việc hằng ngày.', 'Chọn A.', 'Chọn phương án phóng đại.', 'Đọc vế "to observe everyday tasks".'],
  [418, 'B', 'Định nghĩa transferable skills.', 'Mệnh đề sau dấu gạch ngang giải thích trực tiếp: vẫn có giá trị kể cả khi đổi ngành.', 'Chọn B.', 'Đọc lướt bỏ qua giải thích sau dấu gạch.', 'Dấu "—" thường đứng trước định nghĩa trực tiếp.'],
  [419, 'B', 'So sánh lợi ích học nghề.', '"enter skilled trades sooner" (ra nghề sớm) + "lower tuition debt" (nợ học phí thấp hơn).', 'Chọn B.', 'Suy diễn học nghề không có bài thi.', 'Tập trung hai cụm thông tin nối bằng "with".'],
  [420, 'C', 'Thông điệp chính về thích ứng nghề nghiệp.', 'Con đường nghề thường thay đổi linh hoạt theo công nghệ thay vì đi thẳng tắp.', 'Chọn C.', 'Chọn câu cực đoan "completely pointless".', 'Chú ý ý đối lập sau từ nối "yet".'],
  [421, 'A', 'Bẫy hiểu nhầm khen cái này = chê cái kia.', '"does not mean university is losing value; both routes serve different strengths".', 'Chọn A.', 'Chọn ý cực đoan bác bỏ đại học.', 'Cấu trúc "does not mean ...; both ..." luôn thể hiện quan điểm bao trùm hai phía.'],
  [422, 'B', 'Lợi ích của informational interview.', '"carry zero pressure" + "ask ... how they entered the field" → thu thông tin trung thực, ít áp lực.', 'Chọn B.', 'Nhầm với phỏng vấn xin việc chính thức.', 'Phân biệt cụm "rather than begging for a job".'],
  [423, 'D', 'Quan hệ giữa đam mê và nhu cầu thị trường.', '"where personal curiosity overlaps with real market demand" = giao điểm giữa sở thích và nhu cầu thực tế.', 'Chọn D.', 'Bỏ qua từ "overlaps with".', 'Ý chính cân bằng thường nằm ngay trong mệnh đề "usually sit where...".'],
  [424, 'A', 'Từ đồng nghĩa ngữ cảnh.', 'Sửa bố cục CV và tùy chỉnh từ khóa để cải thiện → redesigned and improved.', 'Chọn A.', 'Nhầm với abandoned (từ bỏ).', 'Đọc cụm đi kèm "tailored his bullet points".'],
  [425, 'C', 'Nêu sở thích → Gợi ý → Hưởng ứng.', 'Nêu 2 sở thích (b) → gợi ý "combining both" (a) → nhận ra "the perfect bridge" (c).', 'Chọn C.', 'Đặt "combining both" trước khi nêu 2 sở thích.', 'Cụm "both" phải trỏ về "coding" và "sketching".'],
  [426, 'D', 'Topic → First → Second.', 'Mục tiêu (c) → First (b) → Second (a).', 'Chọn D.', 'Xếp Second trước First.', 'Câu chủ đề giới thiệu đích đến luôn đứng đầu.'],
  [427, 'A', 'Nhờ kết nối người cố vấn.', 'Nhờ giới thiệu (b) → đồng ý + hỏi mục đích (a) → nêu câu hỏi dự định (c) → chốt hành động email (d).', 'Chọn A.', 'Đặt câu trả lời (c) trước câu hỏi (a).', 'Ghép cặp "What questions...?" → "Mostly about...".'],
  [428, 'C', 'Nỗi lo → Đối lập → Ví dụ nhỏ → Kết quả tích lũy.', 'Cảm giác áp lực (b) → "Yet starting small" (a) → ví dụ workshop (c) → "those clues" (d).', 'Chọn C.', 'Đặt (d) trước ví dụ (c).', 'Kiểm tra "those clues" trỏ lại thông tin rút ra từ workshop.'],
  [429, 'C', 'Email cập nhật sau buổi tư vấn.', 'Chào (b) → cảm ơn cuộc gọi (a) → hành động đã làm (c) → bước tiếp theo tuần sau (d).', 'Chọn C.', 'Bắt đầu báo cáo hành động trước lời cảm ơn.', 'Thứ tự thời gian: yesterday → already started → next week.'],
  [430, 'B', 'Luyện phỏng vấn điểm yếu.', 'Hỏi (a) → hướng dẫn (b) → ví dụ cụ thể (c) → khen "Exactly!" (d).', 'Chọn B.', 'Đặt ví dụ (c) trước lời khuyên (b).', 'Cặp chốt: hỏi ví dụ (c)? → Exactly! (d).'],
  [431, 'D', 'Ưu điểm → Thiếu sót → Công cụ khắc phục → Lợi ích dài hạn.', 'Lợi ích việc làm thêm (b) → "however" (a) → câu hỏi tự soi (c) → "that self-awareness" (d).', 'Chọn D.', 'Đặt (d) trước câu mô tả cách tự soi chiếu (c).', 'Mỏ neo "that self-awareness" nối trực tiếp sau câu hỏi tự vấn (c).'],
  [432, 'D', 'Lỗi thường gặp → Hậu quả → Đối lập → Lời khuyên.', 'Thực trạng im lặng (b) → diễn giải lỗi cụ thể (d) → đối lập "In contrast" (a) → chốt "So prepare..." (c).', 'Chọn D.', 'Chèn "In contrast" giữa (b) và (d).', 'Nhóm ý sai (b, d) đứng liền nhau trước khi đối lập (a).']
];

export const g12EnglishModule9Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `eng12-s${suffix}`,
      courseId: 'grade12:english',
      moduleId: 'eng12-m9',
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
