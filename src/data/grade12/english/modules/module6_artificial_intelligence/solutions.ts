import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [241, 'C', 'Trọng âm danh từ ghép cố định.', 'Danh từ ghép "SEARCH engine" nhấn ở yếu tố thứ nhất.', 'Chọn C.', 'Nhấn nhầm vào engine.', 'Tên thiết bị/khái niệm cố định thường nhấn từ đầu.'],
  [242, 'C', 'Trọng âm cụm tính từ + danh từ tự do.', 'Cụm miêu tả "a helpful ROBOT" đặt trọng âm chính ở danh từ "robot".', 'Chọn C.', 'Nhấn mạnh vào "helpful" như danh từ ghép.', 'Miêu tả tự do: adj + NOUN.'],
  [243, 'A', 'Nhận diện danh từ ghép N+N.', 'data centre (trung tâm dữ liệu) là danh từ ghép cố định nhấn "DATA"; ba cụm kia là Adj+N tự do.', 'Chọn A.', 'Nhầm "modern screen" là danh từ ghép.', 'Phân biệt cấu tạo Noun+Noun cố định vs Adj+Noun mô tả.'],
  [244, 'D', 'Bẫy phân biệt BLACKboard vs black BOARD.', 'Nhấn từ thứ hai ("black BOARD") biểu thị cụm tự do: một tấm ván sơn màu đen.', 'Chọn D.', 'Hiểu nhầm thành bảng lớp học (BLACKboard).', 'So sánh: BLACKboard (danh từ ghép) ≠ black BOARD (mô tả màu).'],
  [245, 'B', 'Danh từ ghép voice mail.', 'voice mail là danh từ ghép cố định nhấn "VOICE"; ba cụm còn lại là Adj+N nhấn danh từ sau.', 'Chọn B.', 'Nhấn nhầm từ "mail".', 'Thử xem có thể chèn "very" vào trước từ đầu không; không chèn được thường là danh từ ghép.'],
  [246, 'B', 'Đối chiếu 3 danh từ ghép với 1 cụm Adj+N.', 'a digital NOTEbook là cụm tính từ + danh từ mô tả nên nhấn "notebook"; ba cụm kia nhấn yếu tố đầu.', 'Chọn B.', 'Tưởng "digital notebook" là 1 từ cố định giống keyboard.', 'Gặp tính từ phẩm chất (digital, modern, smart) + danh từ → thường nhấn danh từ.'],
  [247, 'A', 'Trọng âm đối chiếu (contrastive stress).', 'Khi nhấn mạnh sự tương phản (NEW vs OLD), trọng âm câu chuyển sang từ tương phản.', 'Chọn A.', 'Áp dụng máy móc quy tắc mặc định mà bỏ qua ngữ cảnh.', 'Ngữ cảnh tương phản luôn ghi đè trọng âm cụm thông thường.'],
  [248, 'D', 'So sánh song song hai mẫu trọng âm.', 'HOME robot (loại robot gia đình → danh từ ghép nhấn HOME); tiny ROBOT (Adj+N tự do → nhấn robot).', 'Chọn D.', 'Đánh đồng hai cụm vì cùng có chữ "robot".', 'Kiểm tra loại từ đứng trước: Noun (home) tạo compound; Adj (tiny) tạo free phrase.'],
  [249, 'A', 'Từ vựng lõi Unit 6.', 'chatbot = chương trình AI trả lời tin nhắn tự động trên web.', 'Chọn A.', 'Chọn nhầm từ của các unit trước.', 'Dấu hiệu "on its website to answer ... 24/7".'],
  [250, 'B', 'Collocation facial recognition.', 'facial recognition = nhận diện khuôn mặt.', 'Chọn B.', 'Nhầm với manual (thủ công).', 'Thấy "unlock the screen with a glance" → facial.'],
  [251, 'B', 'Động từ automate.', 'automate = tự động hóa các tác vụ lặp lại.', 'Chọn B.', 'Không nhớ nghĩa automate.', 'Từ khóa "robotic arms / repetitive assembly tasks".'],
  [252, 'C', 'Nhận diện tính từ virtual.', 'virtual assistant = trợ lý ảo (không có thân thể vật lý).', 'Chọn C.', 'Nhầm virtual với physical.', 'Cụm cố định Unit 6: virtual assistant / virtual reality.'],
  [253, 'A', 'Phân biệt upgrade và activate.', 'upgrade = nâng cấp lên phiên bản mới nhất; activate = kích hoạt.', 'Chọn A.', 'Nhầm hai động từ công nghệ.', 'Đi với "to the newest version" → upgrade.'],
  [254, 'D', 'Tính từ hands-on.', '"actually assemble and code" = thực hành trực tiếp (hands-on).', 'Chọn D.', 'Nhầm hands-off (không can thiệp).', 'Ghi cụm: hands-on experience / hands-on workshop.'],
  [255, 'C', 'Tính từ ghép human-like.', 'Đối lập với "flat and mechanical" → human-like (giống người).', 'Chọn C.', 'Chọn artificial trùng nghĩa máy móc.', 'Liên từ "instead of" đòi hỏi nét nghĩa trái ngược.'],
  [256, 'D', 'Thuật ngữ học thuật AI.', 'algorithm = thuật toán (thứ có thể chứa thiên lệch dữ liệu).', 'Chọn D.', 'Không nhận diện thuật ngữ algorithm.', 'Liên hệ: train/audit an algorithm.'],
  [257, 'B', 'have + người + V0.', 'Chủ ngữ nhờ người ("an IT specialist") làm việc → have + O + V0 (calibrate).', 'Chọn B.', 'Thêm "to" do nhầm với get.', 'Nhớ: HAVE someone DO something (không to).'],
  [258, 'B', 'get + người + to-V.', 'Cấu trúc "get + someone + to-V" → to install.', 'Chọn B.', 'Bỏ "to" giống have.', 'Nhớ cặp tương phản: have sb V0 ≠ get sb TO V.'],
  [259, 'A', 'make + O + V0 (chủ động).', 'Chủ động "make sb do sth" → V nguyên mẫu không to (scan).', 'Chọn A.', 'Viết "makes ... to scan".', 'Chỉ ở dạng bị động mới có to: be made to scan.'],
  [260, 'A', 'let + O + V0.', 'Cấu trúc "let sb do sth" → use.', 'Chọn A.', 'Thêm "to" sau let.', 'make/let/have (người) đều đi với V0.'],
  [261, 'D', 'Bẫy bị động của "make".', 'Chủ động: make sb V0; Bị động: be made TO V → to silence.', 'Chọn D.', 'Quên "to" vì quen với active make.', 'Bất cứ khi nào thấy "was/were made", thêm ngay TO trước V.'],
  [262, 'C', 'help + O + (to) V0.', '"help sb (to) V" chấp nhận V0 hoặc to-V → spot.', 'Chọn C.', 'Chia V-ing "spotting" sai sau help.', 'Chỉ dùng V0 hoặc to-V sau help.'],
  [263, 'D', 'Chủ động have trong thì QKĐ.', 'Tân ngữ "his research assistant" là người thực hiện → V0 (verify).', 'Chọn D.', 'Nhìn chữ "had" tưởng câu quá khứ hoàn thành dùng V3.', 'Phân biệt: had + V3 (QKHT) ≠ had + O + V0 (nhờ người làm).'],
  [264, 'A', 'get + vật thực hiện hành động (chủ động!).', 'Dù "drone" là máy, ở đây nó tự thực hiện động tác bay lơ lửng ("hover") → get + O + to-V.', 'Chọn A.', 'Thấy đồ vật chọn ngay V3/ed "hovered".', 'Xét nghĩa chủ động hay bị động: drone TỰ bay lơ lửng → chủ động (to hover)!'],
  [265, 'B', 'have + vật + V3/ed.', 'Màn hình được thay thế (bị động) → have + O + V3/ed (replaced).', 'Chọn B.', 'Dùng V0 "replace".', 'Vật bị tác động → V3/ed.'],
  [266, 'D', 'get + vật + V3/ed.', 'Tai nghe được kiểm tra → checked.', 'Chọn D.', 'Dùng "to check" sai thể bị động.', 'Cả have và get bị động đều dùng V3/ed.'],
  [267, 'C', 'Thể nhờ bảo bị động ở hiện tại đơn.', '"software" được cập nhật định kỳ → updated.', 'Chọn C.', 'Nhầm vì có "by certified engineers".', 'Cụm "by + tác nhân" khẳng định thể bị động (V3/ed).'],
  [268, 'B', 'Chuyển đổi sang bị động nhờ bảo.', 'have + our classroom projector + tuned (V3/ed).', 'Chọn B.', 'Dùng sai trật tự hoặc thừa "to".', 'Giữ nguyên thì tương lai "will have + O + V3/ed".'],
  [269, 'C', 'Bẫy phân biệt robot (bị lập trình).', 'Robot ĐƯỢC người khác lập trình → had his robot programmed (V3/ed).', 'Chọn C.', 'Tưởng máy tính luôn chủ động.', 'Hỏi nhanh: robot tự lập trình hay được lập trình? Được lập trình → V3/ed.'],
  [270, 'D', 'Động từ bất quy tắc V3 = V0 (proofread).', 'Thể bị động nhờ bảo: have + manuscripts + proofread (V3/ed đọc /ˈpruːfred/).', 'Chọn D.', 'Thêm -ed sai ("proofreaded") hoặc chọn V-ing.', 'Ghi nhớ: read – read – read; proofread – proofread – proofread.'],
  [271, 'C', 'Mệnh lệnh với get sth done.', 'Tài liệu được dịch sang tiếng Anh → get + O + translated.', 'Chọn C.', 'Chọn V-ing vì thấy động từ "remember".', 'Cấu trúc nằm trọn trong cụm "get [documents] [translated]".'],
  [272, 'A', 'Phân tích chủ/bị động của "prototype".', 'Nguyên mẫu được mang đi kiểm thử → V3/ed (tested).', 'Chọn A.', 'Nhầm nguyên mẫu tự kiểm thử.', 'Đọc nghĩa cả câu: "to prove durability" = kiểm thử nguyên mẫu.'],
  [273, 'C', 'Ý chính cân bằng.', 'Lợi ích tức thời với biển báo, nhưng hạn chế với câu đùa và thành ngữ.', 'Chọn C.', 'Chọn phương án cực đoan.', 'Đọc cả hai vế trước và sau "yet".'],
  [274, 'B', 'Nhận diện mối lo đạo đức AI.', '"how recorded clips are stored and deleted" liên quan trực tiếp đến quyền riêng tư và minh bạch dữ liệu.', 'Chọn B.', 'Không gắn được câu mô tả với khái niệm privacy.', 'Từ khóa: stored, deleted, recorded clips.'],
  [275, 'A', 'Nguyên nhân thiên lệch thuật toán.', 'Dữ liệu huấn luyện thiếu đa dạng khiến phần mềm chấm loại ứng viên ở vùng ít đại diện.', 'Chọn A.', 'Hiểu nhầm phần mềm cố tình ghét con người.', 'Chú ý mệnh đề nguyên nhân mở bằng "When training data...".'],
  [276, 'B', 'So sánh hai cách dùng AI.', 'Mệnh đề sau "whereas" khẳng định dùng AI để xin góp ý giúp rèn kỹ năng viết tốt hơn.', 'Chọn B.', 'Đảo ngược hai nhóm học sinh.', 'Tách vế "copy directly" (hại) và "ask for feedback" (lợi).'],
  [277, 'A', 'Bẫy suy diễn "AI thay thế giáo viên".', 'Từ "freeing teachers to spend more time..." chứng tỏ AI hỗ trợ chứ không thay thế.', 'Chọn A.', 'Thấy "automated grading" rồi kết luận thay thế giáo viên.', 'Kiểm tra động từ tích cực "freeing ... to spend more time".'],
  [278, 'C', 'Đoán nghĩa từ trong ngữ cảnh AI (hallucination).', 'Không kiểm chứng sự thật ("rather than verifying truth") → trình bày thông tin bịa đặt.', 'Chọn C.', 'Hiểu nhầm "invented" là sáng chế khoa học tốt.', 'Chú ý sự đối lập với "verifying truth".'],
  [279, 'D', 'Nguyên tắc trách nhiệm giải trình (accountability).', 'Phải rõ ai chịu trách nhiệm khi xe tự lái đọc nhầm biển báo.', 'Chọn D.', 'Chọn câu vô lý về máy tự nộp phạt.', 'Từ khóa "who holds accountability".'],
  [280, 'B', 'Từ đồng nghĩa ngữ cảnh giáo dục.', '"quick drills" = bài luyện tập nhanh lặp lại.', 'Chọn B.', 'Nhầm với lectures (bài giảng dài).', 'Đối chiếu vai trò "study partners".'],
  [281, 'A', 'Mạch Lợi ích – Lưu ý – Kết luận.', 'Ứng dụng (b) → giới hạn "Yet" (a) → kết luận "this partnership" (c).', 'Chọn A.', 'Đặt "this partnership" trước khi nêu đủ hai bên (AI & bác sĩ).', '"this partnership" chỉ mối kết hợp vừa nêu ở (b)+(a).'],
  [282, 'C', 'Câu chủ đề + First + Second.', 'Mở ý "two simple rules" (c) → First (a) → Second (b).', 'Chọn C.', 'Đặt câu chủ đề ở giữa.', 'Con số "two simple rules" luôn mở đầu trước First/Second.'],
  [283, 'D', 'Lợi ích → Rủi ro → Hệ quả → Khuyến nghị.', 'Ưu điểm (b) → "However" (a) → đào sâu rủi ro (d) → kết luận "Therefore" (c).', 'Chọn D.', 'Tách (a) và (d) hoặc đặt (c) trước lý do (d).', 'Giải pháp "Therefore" luôn nằm sau đầy đủ nguyên nhân.'],
  [284, 'A', 'Bản tin theo trình tự Vấn đề → Phản hồi → Tính năng → Kỳ vọng.', 'Sự cố cũ (b) → "In response" (d) → mô tả tính năng (a) → mục tiêu "this feature" (c).', 'Chọn A.', 'Đặt "this feature" trước khi giới thiệu app.', 'Kiểm tra "this feature" khớp với "automatically with a warning label".'],
  [285, 'C', 'Tránh nhảy cóc sang "Such labels".', 'Thực trạng (b) → hệ quả với khán giả (c) → "Consequently" đòi nhãn (a) → lợi ích "Such labels" (d).', 'Chọn C.', 'Đặt (d) trước khi nhắc chữ "labels" ở (a).', 'Luôn ghép liền "transparent labels" (a) → "Such labels" (d).'],
  [286, 'D', 'Khái quát → For example → Similarly → Together.', 'Câu chủ đề (b) → ví dụ 1 (a) → ví dụ 2 "Similarly" (d) → tổng kết (c).', 'Chọn D.', 'Đặt "Similarly" trước ví dụ đầu.', 'Bộ khung chuẩn: Topic → For example → Similarly → Together.'],
  [287, 'D', 'Nguyên lý → Minh họa "that pattern" → Khắc phục "this risk" → Kết luận.', 'Cơ chế (b) → ví dụ "that pattern" (c) → giải pháp "this risk" (a) → câu chốt "Only through" (d).', 'Chọn D.', 'Chèn (a) trước ví dụ (c).', 'Kiểm tra cặp lặp từ: mirror patterns (b) → that pattern (c).'],
  [288, 'B', 'Trải nghiệm → Tác dụng → Giới hạn "Still" → Kế hoạch.', 'Thử nghiệm (b) → "It helped me" (c) → đối chiếu "Still" (a) → "Going forward" (d).', 'Chọn B.', 'Xếp (a) trước khi nói AI giúp ích gì.', 'Đại từ "It" ở (c) phải đi ngay sau "an AI summariser" ở (b).']
];

export const g12EnglishModule6Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `eng12-s${suffix}`,
      courseId: 'grade12:english',
      moduleId: 'eng12-m6',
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
