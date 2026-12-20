import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [97, 'A', 'Quy tắc đuôi -ed sau /t, d/.', 'sort kết thúc bằng /t/ nên sorted đọc /ɪd/; cleaned, solved (/d/), stopped (/t/).', 'Chọn A.', 'Nhầm mọi chữ -ed đều thêm âm tiết.', 'Chỉ /t, d/ mới đọc /ɪd/.'],
  [98, 'C', 'Quy tắc đuôi -s sau âm vô thanh.', 'protect kết thúc bằng /t/ (vô thanh) → /s/; saves, cleans, grows đều hữu thanh → /z/.', 'Chọn C.', 'Nhầm âm hữu thanh cuối với vô thanh.', 'Ghi mẹo âm vô thanh -s: p, t, k, f, th.'],
  [99, 'B', 'Phân biệt /ɪz/ với /z/.', 'washes, watches, changes đọc /ɪz/; leaves /liːvz/ đọc /z/.', 'Chọn B.', 'Nhìn chữ "-es" tưởng đều đọc /ɪz/.', 'Phát âm gốc "leave" kết thúc bằng /v/, không phải âm gió.'],
  [100, 'C', 'Bẫy từ "reuses".', 'reuse kết thúc bằng âm /z/, nên reuses đọc /ˌriːˈjuːzɪz/ (/ɪz/).', 'Chọn C.', 'Nhầm reuses với /z/ giống saves.', 'Luôn xét âm cuối /s, z, ʃ, tʃ, dʒ, ʒ/ của động từ gốc.'],
  [101, 'D', 'Bẫy âm /f/ từ chữ "gh".', 'laugh /lɑːf/ kết thúc bằng /f/ (vô thanh) → laughed /lɑːft/ (/t/).', 'Chọn D.', 'Nhìn chữ "h" tưởng là hữu thanh.', 'Nhớ nhóm "gh" đọc /f/: laugh, cough → +ed đọc /t/.'],
  [102, 'A', 'Phân biệt /d/ với /t/ và /ɪd/.', 'preserve kết thúc bằng /v/ (hữu thanh) → /d/; fixed, switched (/t/); wasted (/ɪd/).', 'Chọn A.', 'Nhầm âm cuối /v/ với /f/.', 'Đặt tay lên cổ họng: /v/ rung dây thanh → /d/.'],
  [103, 'C', 'Nhận diện âm cuối /t/ và /s/.', 'reduce, replace, release đều kết thúc bằng âm /s/ → -ed đọc /t/; pollute kết thúc bằng /t/ → /ɪd/.', 'Chọn C.', 'Bị đánh lừa bởi chữ "c/s" giống nhau.', 'Chuyển về âm cuối thực tế của gốc từ trước khi thêm -ed.'],
  [104, 'B', 'Phân biệt /ɪz/ với /s/.', 'notices, encourages, reduces đọc /ɪz/; develops /dɪˈveləps/ đọc /s/.', 'Chọn B.', 'Đọc lướt bỏ sót đuôi /p/ của develop.', 'Phát âm /ɪz/ tạo thêm 1 âm tiết rõ rệt khi đọc.'],
  [105, 'D', 'Từ vựng lõi lối sống xanh.', 'single-use plastic = nhựa dùng một lần.', 'Chọn D.', 'Nhầm reusable (tái sử dụng) ngược nghĩa.', 'Đọc cụm "cut down on" = cắt giảm thứ có hại.'],
  [106, 'B', 'Từ vựng về rác hữu cơ.', 'compost = phân ủ hữu cơ làm từ rác thực vật.', 'Chọn B.', 'Chọn cardboard (bìa cứng).', 'Thấy "fruit peels / vegetable scraps" → compost.'],
  [107, 'A', 'Collocation carbon footprint.', 'carbon footprint = dấu chân/lượng phát thải khí carbon.', 'Chọn A.', 'Chọn sai collocation "recycling bin".', 'Nhớ động từ đi với carbon footprint: reduce / shrink / lower.'],
  [108, 'A', 'Nhận diện tính từ phân hủy sinh học.', '"break down safely in soil" chính là định nghĩa của biodegradable.', 'Chọn A.', 'Nhầm với artificial (nhân tạo) hoặc contaminated (bị ô nhiễm).', 'Tiền tố bio- (sinh học) + degrade (phân hủy).'],
  [109, 'C', 'Từ vựng nơi chôn rác.', 'landfill = bãi chôn lấp rác thải.', 'Chọn C.', 'Nhầm greenhouse (nhà kính).', 'Học cụm: send waste to landfill.'],
  [110, 'B', 'Cụm động từ Unit 3.', 'rinse out = tráng sạch (chai lọ trước khi tái chế).', 'Chọn B.', 'Nhầm throw away (vứt bỏ).', 'Đọc nghĩa "thoroughly before placing in the recycling container".'],
  [111, 'D', 'Tính từ về tính bền vững.', 'sustainable energy consumption = tiêu thụ năng lượng bền vững.', 'Chọn D.', 'Chọn wasteful (lãng phí).', 'Đèn LED tiết kiệm điện → gắn với sustainable.'],
  [112, 'D', 'Thuật ngữ tiết kiệm điện sinh hoạt.', 'standby mode = chế độ chờ vẫn tiêu thụ điện ngầm.', 'Chọn D.', 'Không biết collocation standby mode.', 'Nhớ cụm: unplug devices instead of leaving them on standby.'],
  [113, 'A', 'Cụm care about.', 'care about sth = quan tâm đến điều gì.', 'Chọn A.', 'Nhầm với care at/on.', 'Ghi nhớ: care about the environment.'],
  [114, 'C', 'Cụm rely on.', 'rely on sb/sth = dựa vào, nhờ cậy vào.', 'Chọn C.', 'Chọn nhầm rely for.', 'Nhóm phụ thuộc dùng "on": rely on, depend on, count on.'],
  [115, 'D', 'Cụm prepare for.', 'prepare for + N = chuẩn bị cho sự kiện.', 'Chọn D.', 'Nhầm prepare to (chỉ dùng với động từ nguyên mẫu).', 'Danh từ theo sau → prepare for; động từ theo sau → prepare to V.'],
  [116, 'D', 'Cụm apologize for + V-ing.', 'apologize to sb for (doing) sth = xin lỗi ai vì điều gì.', 'Chọn D.', 'Dùng about thay vì for.', 'Nhớ: apologize FOR + V-ing/N.'],
  [117, 'C', 'Bẫy focus on vs focus about.', 'focus on + N/V-ing = tập trung vào.', 'Chọn C.', 'Bị ảnh hưởng tiếng Việt "tập trung về".', 'Ghi chắc: focus / concentrate + ON.'],
  [118, 'D', 'Cụm suffer from.', 'suffer from + N = chịu ảnh hưởng/tổn hại do cái gì.', 'Chọn D.', 'Chọn nhầm suffer by.', 'Cặp chuẩn: suffer from (pollution, drought, plastic debris).'],
  [119, 'A', 'Cụm refer to.', 'refer to sth = nhắc đến, đề cập đến.', 'Chọn A.', 'Nhầm refer at.', 'Học bộ ba: listen to, lead to, refer to.'],
  [120, 'B', 'Cụm prevent O from V-ing.', 'prevent sb/sth from doing sth = ngăn chặn ai/cái gì làm gì.', 'Chọn B.', 'Bỏ quên from trước V-ing.', 'Nhóm ngăn cản dùng FROM: prevent/stop/keep + O + from + V-ing.'],
  [121, 'A', 'Mệnh đề quan hệ thay cả câu.', 'Có dấu phẩy và thay thế cả hành động trước đó → which.', 'Chọn A.', 'Dùng "that" sau dấu phẩy.', 'Quy tắc vàng: không bao giờ có ", that" trong mệnh đề không xác định.'],
  [122, 'B', 'Phân biệt which với what.', 'Thay cho cả mệnh đề trước dấu phẩy phải dùng "which", không dùng "what".', 'Chọn B.', 'Chọn what theo nghĩa "điều mà" của tiếng Việt.', 'Trong tiếng Anh, "which" (không phải what) nối sau dấu phẩy.'],
  [123, 'C', 'Nối cả câu nêu lợi ích.', 'Cả việc học sinh đi xe đạp giúp giảm khói xe → , which helps.', 'Chọn C.', 'Nhầm với when/why.', 'Kiểm tra vế sau thiếu chủ ngữ chỉ cả sự việc → which.'],
  [124, 'D', 'Bẫy chia động từ số ít sau ", which".', 'Chủ ngữ "which" thay cho một sự việc (số ít) dù đứng ngay sau danh từ số nhiều "trees" → lowers.', 'Chọn D.', 'Chia "lower" theo danh từ số nhiều "trees".', 'Xác định xem hành động nào làm hạ nhiệt (cả việc trồng cây → số ít).'],
  [125, 'B', 'Kết hợp hai câu chuẩn xác.', 'Bắt buộc dùng ", which" thay cho "This".', 'Chọn B.', 'Thiếu dấu phẩy hoặc dùng that/what.', 'Kiểm tra đủ 3 yếu tố: dấu phẩy + which + động từ phù hợp.'],
  [126, 'A', 'Mệnh đề hệ quả.', 'Dùng ", which" thay thế cả chính sách ngừng phát túi nilon.', 'Chọn A.', 'Nhầm đại từ.', 'Động từ encouraged cần chủ ngữ đại diện cho cả hành động trước.'],
  [127, 'B', 'Chia HTHT số ít sau ", which".', '"which" đại diện cho cả quyết định tăng tuyến buýt (số ít) → has enabled.', 'Chọn B.', 'Chia "have enabled" vì đứng cạnh "routes" số nhiều.', 'Luôn hỏi: "điều gì khiến người dân bỏ xe ở nhà?" → cả việc tăng tuyến (số ít).'],
  [128, 'C', 'Kết hợp cả ", which" và "prevent...from".', 'Đúng cả dấu phẩy + which, thì quá khứ nhất quán và giới từ from.', 'Chọn C.', 'Bỏ sót giới từ "for" sai trong đáp án nhiễu.', 'Đọc rà toàn bộ câu để phát hiện lỗi kép.'],
  [129, 'C', 'Mục đích chính của tờ rơi.', 'Ba hành động đều hướng tới tiết kiệm điện trong văn phòng.', 'Chọn C.', 'Chọn đáp án suy diễn bán hàng.', 'Tóm tắt điểm chung của mọi gạch đầu dòng.'],
  [130, 'B', 'Chi tiết trực tiếp.', '"saved ... nearly 40,000 sheets of paper" = giảm đáng kể lãng phí giấy.', 'Chọn B.', 'Không đọc số liệu và động từ "saved".', 'Tập trung vào kết quả định lượng trong câu.'],
  [131, 'A', 'Đoán nghĩa cụm ẩn dụ.', 'Chiếc áo rách không sửa sẽ bị vứt vào dòng rác thải (waste stream).', 'Chọn A.', 'Dịch nghĩa đen "stream" là con suối.', 'Đọc ngữ cảnh sửa quần áo để tránh bị bỏ đi.'],
  [132, 'B', 'Đọc hiểu hướng dẫn thực hành.', 'Cân bằng rác ẩm (wet food scraps) với vật liệu khô (dry brown materials).', 'Chọn B.', 'Bỏ qua nửa sau của mệnh đề.', 'Từ khóa "balance ... with ...".'],
  [133, 'A', 'Phân tích lưu ý cân bằng.', '"While ... still need to dispose of nylon bristles properly" = giải pháp xanh vẫn cần xử lý đúng cách.', 'Chọn A.', 'Hiểu cực đoan là bàn chải tre vô dụng.', 'Mệnh đề sau "while" luôn nêu điều kiện/lưu ý bổ sung.'],
  [134, 'C', 'Suy luận vấn đề được giải quyết.', 'Mượn đồ dùng hiếm khi xài thay vì mua riêng → giảm sản xuất và tích trữ lãng phí.', 'Chọn C.', 'Không nối được cụm "instead of buying equipment used once a year".', 'Tập trung vào mệnh đề chỉ sự thay thế.'],
  [135, 'C', 'Thông điệp trung tâm.', '"modest habits ... add up quickly when adopted across thousands of homes" = hành động nhỏ cộng hưởng tạo tác động lớn.', 'Chọn C.', 'Chọn đáp án bi quan trái ý tác giả.', 'Từ khóa "add up quickly" nhấn mạnh sức mạnh tích lũy.'],
  [136, 'A', 'Suy luận mục đích chính sách.', 'Hoàn tiền đặt cọc khi trả ly thay vì cấm ngay lập tức → khuyến khích chuyển đổi dần dần.', 'Chọn A.', 'Bỏ qua từ "refunded" và "rather than ... overnight".', 'Phân biệt chính sách khuyến khích với lệnh cấm.'],
  [137, 'D', 'Liên kết từ nối thứ tự.', 'Câu chủ đề (d) → First (c) → Second (a) → Finally (b).', 'Chọn D.', 'Đặt câu chủ đề ở cuối.', 'Kiểm tra bộ từ nối First – Second – Finally.'],
  [138, 'D', 'Cấu trúc thực trạng → giải pháp → kết quả.', 'Previously (b) → Therefore (a) → As a result (c).', 'Chọn D.', 'Xếp kết quả trước hành động.', 'Đọc chuỗi thời gian và nguyên nhân–kết quả.'],
  [139, 'B', 'Cấu trúc thông báo hoạt động.', 'Lời kêu gọi (c) → hướng dẫn tham gia (a) → mục đích gây quỹ (b) → lời cảm ơn kết (d).', 'Chọn B.', 'Đặt lời cảm ơn (d) trước nội dung (b).', 'Thông báo: Mời gọi → Cách làm → Ý nghĩa → Cảm ơn.'],
  [140, 'D', 'Luận điểm – ví dụ 1 – ví dụ 2 ("Similarly") – kết.', 'Câu chủ đề (b) → For instance (a) → Similarly (c) → Together, these steps (d).', 'Chọn D.', 'Đặt "Similarly" trước ví dụ đầu tiên.', '"Similarly" luôn nối sau một ví dụ tương đồng.'],
  [141, 'B', 'Chuyển ý "However" và giải pháp "this issue".', 'Thành tựu (b) → hạn chế còn tồn tại "However" (a) → giải pháp cho "this issue" (c) → kết quả (d).', 'Chọn B.', 'Nhầm câu (a) là câu mở đoạn dù có "However".', 'Câu mở bằng "However" không đứng đầu đoạn văn.'],
  [142, 'D', 'Liên kết "the opposite" và "That small fee".', 'Lo ngại ban đầu (b) → trái ngược "the opposite" (d) → cơ chế "That small fee" (a) → số liệu kết quả (c).', 'Chọn D.', 'Xếp (a) trước (d) khiến mạch phản bác bị đứt.', '"the opposite happened" đảo ngược ngay sau nỗi lo ở (b).'],
  [143, 'C', 'Chuyển biến cảm xúc theo thời gian.', 'Dự đoán ban đầu (b) → thực tế bất ngờ "Yet" (d) → cảm xúc sau cùng (a) → kế hoạch tương lai (c).', 'Chọn C.', 'Đặt kế hoạch tương lai trước cảm xúc kết quả.', 'Tuyến tính: Trước → Trong lúc làm → Sau khi làm → Tháng sau.'],
  [144, 'A', 'Phân tích đối chiếu hai lựa chọn.', 'Giới thiệu đồ dùng nhanh hỏng (b) → hệ lụy "However ... them" (d) → đối lập "In contrast" (a) → lời khuyên tổng kết "therefore" (c).', 'Chọn A.', 'Chèn (a) giữa (b) và (d) làm đại từ "them" mất nghĩa.', 'Kiểm tra quy chiếu "them" = disposable gadgets.']
];

export const g12EnglishModule3Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `eng12-s${suffix}`,
      courseId: 'grade12:english',
      moduleId: 'eng12-m3',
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
