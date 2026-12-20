import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [193, 'A', 'Đuôi -ee nhận trọng âm.', 'employee /ɪmˌplɔɪˈiː/ nhấn âm 3; ba từ còn lại đều nhấn âm 2.', 'Chọn A.', 'Đọc employee giống employer.', 'Hậu tố -ee luôn kéo trọng âm chính về cuối.'],
  [194, 'D', 'Trọng âm danh từ applicant.', 'applicant /ˈæplɪkənt/ nhấn âm 1; apply & employment (âm 2), application (âm 3).', 'Chọn D.', 'Nhấn âm 2 giống động từ apply.', 'Danh từ chỉ người applicant nhấn âm 1.'],
  [195, 'A', 'Hậu tố -ial dịch chuyển trọng âm.', 'industrial /ɪnˈdʌstriəl/ nhấn âm 2; industry, vacancy, bonus nhấn âm 1.', 'Chọn A.', 'Giữ nguyên âm 1 của industry cho industrial.', 'Đuôi -ial luôn nhấn âm tiết đứng ngay trước nó.'],
  [196, 'D', 'Bẫy đuôi -ee trên từ 4 âm tiết.', 'interviewee /ˌɪntəvjuːˈiː/ nhấn âm 4; ba từ kia nhấn âm 1.', 'Chọn D.', 'Đọc nhấn âm 1 theo từ gốc interview.', 'Kiểm tra âm -ee ở cuối từ.'],
  [197, 'B', 'Trọng âm từ advertisement (BrE).', 'Theo chuẩn Anh–Anh (Global Success), advertisement /ədˈvɜːtɪsmənt/ nhấn âm 2; ba từ còn lại nhấn âm 1.', 'Chọn B.', 'Đọc nhấn âm 1 hoặc 3.', 'Chú ý cách đọc RP: ad-VER-tise-ment.'],
  [198, 'A', 'Hậu tố -ity kéo trọng âm.', 'flexibility /ˌfleksəˈbɪləti/ nhấn âm 3; ba từ kia nhấn âm 1.', 'Chọn A.', 'Nhấn sai âm 1 giống flexible.', 'Đuôi -ity luôn nhấn âm tiết thứ 3 từ cuối.'],
  [199, 'C', 'So sánh 2 họ từ gần nhau.', 're-spon-si-BI-li-ty (âm 4); responsible & rewarding (âm 2); competition (âm 3).', 'Chọn C.', 'Đếm sai âm tiết thứ 4.', 'Tách âm tiết và đếm ngược 3 từ cuối cho -ity: BI-li-ty.'],
  [200, 'B', 'Nhận diện cặp dịch chuyển trọng âm.', 'GRADuate (1) → graduAtion (3); các cặp kia không đổi vị trí trọng âm.', 'Chọn B.', 'Tưởng -er/-ing làm đổi trọng âm.', '-er, -ing trung tính; -tion kéo trọng âm ngay trước nó.'],
  [201, 'C', 'Từ vựng chỉ vị trí trống.', 'a vacancy = một vị trí công việc còn trống đang tuyển.', 'Chọn C.', 'Nhầm bonus (tiền thưởng).', 'Cụm hay gặp: advertise/fill a vacancy.'],
  [202, 'B', 'Tính từ mang nghĩa đáng giá.', 'Đối lập với "tiring" qua "but" → rewarding (đáng giá, đem lại sự mãn nguyện).', 'Chọn B.', 'Chọn repetitive (lặp lại nhàm chán).', 'Liên từ "but" đòi hỏi tính từ tích cực trái với "tiring".'],
  [203, 'D', 'Collocation work shifts.', 'work night shifts = làm ca đêm.', 'Chọn D.', 'Chọn wages sai nghĩa.', 'Cụm cố định: work in shifts / night shift.'],
  [204, 'B', 'Phân biệt wage và salary.', 'Tiền công tính theo giờ (hourly) gọi là wage; lương cố định tháng/năm là salary.', 'Chọn B.', 'Nhầm giữa wage và salary.', 'hourly wage ≠ monthly salary.'],
  [205, 'C', 'Collocation work overtime.', 'Làm việc tới 8 giờ tối mùa cao điểm → work overtime (làm thêm giờ).', 'Chọn C.', 'Nhầm part-time (bán thời gian).', 'Dấu hiệu "peak season / until 8 p.m.".'],
  [206, 'C', 'Tính từ chỉ giờ giấc linh hoạt.', 'flexible schedule = lịch làm việc linh hoạt.', 'Chọn C.', 'Chọn rigid (cứng nhắc).', 'Đọc mục đích "so they can drop their children...".'],
  [207, 'A', 'Thành ngữ công việc giờ hành chính.', 'a nine-to-five job = công việc văn phòng 9h sáng–5h chiều cố định.', 'Chọn A.', 'Nhầm với well-paid.', 'Từ khóa đối lập "travelling across provinces" → nine-to-five.'],
  [208, 'D', 'Collocation performance bonus.', 'performance bonus = thưởng hiệu suất.', 'Chọn D.', 'Chọn sai nghĩa fine (tiền phạt).', 'Điều kiện tích cực "meets all safety targets" → bonus.'],
  [209, 'B', 'Liên từ nhượng bộ + mệnh đề.', 'Sau chỗ trống là mệnh đề S+V ("she lacked...") và quan hệ tương phản → Although.', 'Chọn B.', 'Chọn Despite (chỉ đi với cụm danh từ).', 'Luôn kiểm tra S+V hay N ngay sau chỗ trống.'],
  [210, 'A', 'Liên từ đẳng lập chỉ kết quả.', 'Chế độ giờ linh hoạt → kết quả là nhiều kỹ sư nộp đơn → ", so".', 'Chọn A.', 'Chọn "but" ngược logic.', 'Phân biệt: nguyên nhân → kết quả dùng ", so".'],
  [211, 'C', 'Cụm nguyên nhân + danh từ.', '"the unexpected tropical storm" là cụm danh từ (không có động từ chia thì) → because of.', 'Chọn C.', 'Thấy nguyên nhân chọn ngay "because".', 'Kiểm tra có động từ chính sau chỗ trống không.'],
  [212, 'D', 'Bẫy lặp liên từ Although ... but.', 'Chỉ dùng một liên từ phụ thuộc "Even though", không thêm "but".', 'Chọn D.', 'Dịch từ tiếng Việt "Tuy ... nhưng ...".', 'Tuyệt đối cấm: Although/Though..., but...; Because..., so...'],
  [213, 'D', 'Liên từ chỉ mục đích.', 'Mệnh đề sau giải thích mục đích của việc đến sớm ("can review") → so that.', 'Chọn D.', 'Nhầm với whereas (trong khi đó, đối chiếu).', 'Thấy "can/could/will" ở vế mục đích → so that.'],
  [214, 'A', 'Liên từ đối chiếu hai vế trái ngược.', 'So sánh trực tiếp ca ngày vs ca đêm → whereas.', 'Chọn A.', 'Dùng nhầm therefore (do đó).', 'Đối chiếu hai đối tượng khác tính chất → whereas / while.'],
  [215, 'A', 'Trạng từ liên kết sau dấu chấm phẩy.', 'Dấu chấm phẩy + dấu phẩy + ý cảnh báo "nếu không thì" → otherwise.', 'Chọn A.', 'Chọn moreover (hơn nữa) sai quan hệ.', 'Đọc nghĩa: hãy kiểm tra lỗi; nếu không, lỗi chính tả sẽ làm mất điểm.'],
  [216, 'B', 'Cụm rút gọn V-ing bị động sau "In spite of".', '"In spite of + V-ing" ở thể bị động (được mời lương cao hơn) → being offered.', 'Chọn B.', 'Nhồi cả mệnh đề "she was" sau "In spite of".', 'In spite of + N / V-ing; bị động dùng being + V3/ed.'],
  [217, 'A', 'Câu đơn có vị ngữ ghép.', 'Chỉ có 1 chủ ngữ "David" thực hiện 2 hành động → Simple sentence.', 'Chọn A.', 'Thấy chữ "and" tưởng ngay là Compound sentence.', 'Compound phải nối hai mệnh đề S+V riêng biệt.'],
  [218, 'C', 'Câu ghép dùng liên từ FANBOYS "yet".', 'Hai mệnh đề độc lập nối bằng ", yet" → Compound sentence.', 'Chọn C.', 'Nhầm "yet" với liên từ phụ thuộc.', 'Ghi nhớ 7 từ FANBOYS: For, And, Nor, But, Or, Yet, So.'],
  [219, 'C', 'Câu phức với mệnh đề phụ thuộc thời gian.', 'Có mệnh đề phụ thuộc "When..." + mệnh đề chính → Complex sentence.', 'Chọn C.', 'Nhầm hai mệnh đề ngăn bằng dấu phẩy là câu ghép.', '"When..." không thể đứng độc lập → câu phức.'],
  [220, 'D', 'Kết hợp đúng loại câu ghép.', 'Chỉ đáp án dùng ", so" (FANBOYS) tạo câu ghép; Because/when tạo câu phức.', 'Chọn D.', 'Chọn câu phức dùng Because khi đề yêu cầu Compound.', 'Đọc kỹ yêu cầu COMPOUND vs COMPLEX.'],
  [221, 'C', 'Phân biệt câu phức với câu ghép dùng "; therefore,".', 'Mệnh đề phụ thuộc bắt đầu bằng "Unless" → câu phức; câu có "; therefore," là câu ghép.', 'Chọn C.', 'Tưởng "; therefore," tạo câu phức.', '"; however/therefore," luôn là dấu hiệu của câu ghép (Compound).'],
  [222, 'B', 'Chuyển Compound → Complex.', 'Dùng "Although" thay cho ", yet" giữ nguyên nghĩa nhượng bộ.', 'Chọn B.', 'Để thừa liên từ "yet" hoặc sai nghĩa nhân quả "so".', 'Chuyển nghĩa tương phản: A, yet B ↔ Although A, B.'],
  [223, 'D', 'Câu ghép–phức.', 'Gồm 1 mệnh đề phụ thuộc ("Because...") + 2 mệnh đề độc lập ("the shop hired..." và "sales doubled").', 'Chọn D.', 'Nhìn mỗi chữ "Because" rồi chọn Complex.', 'Đếm đầy đủ số mệnh đề độc lập và phụ thuộc.'],
  [224, 'B', 'Nhận diện lỗi nối câu bằng dấu phẩy (comma splice).', 'Trạng từ liên kết "however" nối hai mệnh đề độc lập cần dấu chấm phẩy trước và dấu phẩy sau (; however,).', 'Chọn B.', 'Chỉ dùng dấu phẩy hai bên "however".', 'Luôn dùng "; however," hoặc tách thành 2 câu riêng.'],
  [225, 'C', 'Đọc điều kiện trực tiếp.', 'Yêu cầu ghi rõ: "punctual, friendly, and able to work Saturday mornings".', 'Chọn C.', 'Suy diễn bằng cấp không có trong tin.', 'Tìm mục "Requirements:".'],
  [226, 'C', 'Hiểu mốc thời gian "after which".', 'Hai tuần đầu không lương, sau đó mới có phụ cấp hằng tháng.', 'Chọn C.', 'Đọc nhanh thấy "unpaid" rồi chọn never.', 'Đọc trọn câu chứa mệnh đề "after which".'],
  [227, 'D', 'Phân biệt "must" và "preferred".', 'Bắt buộc có kỹ năng bảng tính; phần mềm kế toán chỉ là điểm cộng ưu tiên.', 'Chọn D.', 'Tưởng "preferred" là bắt buộc.', 'Luôn tách must/required khỏi preferred/bonus.'],
  [228, 'A', 'Đọc hiểu mặt trái làm việc từ xa.', 'Nhân viên mới khó hỏi nhanh đồng nghiệp giàu kinh nghiệm khi làm từ xa.', 'Chọn A.', 'Chọn nhầm "longer train journeys" ngược nghĩa.', 'Tập trung vào mệnh đề sau "yet".'],
  [229, 'A', 'Kiểm tra hai điều kiện kép.', 'Thiếu cover letter và sai định dạng PDF → hồ sơ không đầy đủ → không được xem xét.', 'Chọn A.', 'Đọc lướt bỏ qua "both ... and ..." hoặc "PDF".', 'Rà từng điều kiện hồ sơ trước khi chọn đáp án.'],
  [230, 'C', 'So sánh "value A over B".', 'Cấu trúc "value X over Y" nghĩa là ưu tiên X (adaptable, keep learning) hơn Y.', 'Chọn C.', 'Đảo ngược A và B.', 'Đọc kỹ từ nối so sánh "over".'],
  [231, 'B', 'Hiểu sự chuyển biến quan điểm.', 'Trước kia bị nghi ngờ, nay nếu chuyển việc có định hướng xây dựng kỹ năng thì được đánh giá tích cực.', 'Chọn B.', 'Chọn phương án cực đoan "always rewarded".', 'Chú ý cụm điều kiện "that build clear skills".'],
  [232, 'A', 'Từ đồng nghĩa trong bối cảnh công việc.', '"resolve ... faults" = giải quyết, khắc phục sự cố → solve.', 'Chọn A.', 'Nhầm với ignore/delay.', 'Đối chiếu tân ngữ "equipment faults".'],
  [233, 'D', 'Bố cục thư xin việc 4 nhịp.', 'Chào (b) → Vị trí ứng tuyển (a) → Kinh nghiệm (d) → Lịch làm việc rảnh (c).', 'Chọn D.', 'Nêu kinh nghiệm trước mục đích viết thư.', 'Thứ tự: Chào → Mục đích → Năng lực → Thời gian/Kết.'],
  [234, 'B', 'Hội thoại mở đầu phỏng vấn.', 'Chào lịch sự (b) → Nhà tuyển dụng mời tự giới thiệu (a) → Ứng viên giới thiệu (c).', 'Chọn B.', 'Đặt câu trả lời (c) trước khi hỏi (a).', 'Bám cặp "Could you tell me...?" → "Of course! I\'m...".'],
  [235, 'A', 'Thứ tự cuối email ứng tuyển.', 'Nhắc file đính kèm (b) → mong phỏng vấn (a) → chào kết (c) → chữ ký (d).', 'Chọn A.', 'Chèn "Yours sincerely" trước câu mong phản hồi.', 'Chào kết + tên luôn đứng cuối cùng.'],
  [236, 'C', 'Hội thoại phỏng vấn hành vi.', 'Hỏi kinh nghiệm (c) → kể lỗi + cách khắc phục (a) → khen "That\'s a practical habit" + mời hỏi lại (b) → ứng viên hỏi ngược (d).', 'Chọn C.', 'Đặt (d) trước câu mời hỏi (b).', 'Cụm "That\'s a practical habit" luôn theo sau (a).'],
  [237, 'B', 'Trình tự giới thiệu bản thân trong cover letter.', 'Chào (c) → lý do biết vị trí (b) → năng lực phù hợp (a) → cảm ơn kết (d).', 'Chọn B.', 'Đưa câu cảm ơn xem xét hồ sơ lên trước năng lực.', 'Câu "Thank you for considering..." luôn đặt cuối nội dung.'],
  [238, 'B', 'Cuộc gọi xác nhận lịch phỏng vấn.', 'Chào hỏi tìm người (a) → xác nhận nghe máy (b) → nêu lý do gọi (c) → xác nhận giờ + chào (d).', 'Chọn B.', 'Xáo trộn lượt gọi–nghe máy.', 'Cặp chuẩn: "May I speak with...?" → "Yes, speaking."'],
  [239, 'D', 'Mạch thực trạng → lý do → đối lập → lời khuyên.', 'Lỗi gửi đại trà (b) → giải thích nhà tuyển dụng nhận ra ngay (d) → đối lập "In contrast" (a) → lời khuyên "Therefore" (c).', 'Chọn D.', 'Đặt "In contrast" trước lý do (d).', 'Nối ý theo cặp: same CV (b, d) ↔ tailored resumes (a) → kết luận (c).'],
  [240, 'D', 'Thư cảm ơn sau phỏng vấn.', 'Chào (b) → cảm ơn buổi sáng (c) → nhắc điểm nhấn cuộc trò chuyện (a) → khẳng định mong muốn & kết (d).', 'Chọn D.', 'Đặt "Our conversation..." trước khi cảm ơn.', 'Thư hậu phỏng vấn luôn mở bằng câu cảm ơn cụ thể.']
];

export const g12EnglishModule5Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `eng12-s${suffix}`,
      courseId: 'grade12:english',
      moduleId: 'eng12-m5',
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
