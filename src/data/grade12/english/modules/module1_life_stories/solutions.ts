import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [1, 'D', 'Kiểm tra âm /eɪ/.', 'brave /breɪv/ chứa /eɪ/; orphan /ˈɔːfn/, honour /ˈɒnə/, surgeon /ˈsɜːdʒən/.', 'Chọn D.', 'Nhìn chữ "o" hoặc "a" đoán sai âm.', 'Ghi nhớ nhóm chữ a_e thường đọc /eɪ/.'],
  [2, 'D', 'Kiểm tra âm /əʊ/.', 'noble /ˈnəʊbl/ có /əʊ/; praise /preɪz/, award /əˈwɔːd/, youth /juːθ/.', 'Chọn D.', 'Nhầm /ɔː/ trong award với /əʊ/.', 'Chú ý độ tròn môi và âm lướt /ʊ/ cuối /əʊ/.'],
  [3, 'C', 'Tìm âm khác biệt.', 'delay, essay, campaign kết thúc bằng /eɪ/; surgeon /ˈsɜːdʒən/ kết thúc bằng /ən/.', 'Chọn C.', 'Bị đánh lừa bởi cách viết.', 'Đọc to cả 4 từ để nghe rõ vần cuối.'],
  [4, 'C', 'Nhận diện âm /əʊ/ phủ định.', 'modern /ˈmɒdən/ chứa /ɒ/ ở âm đầu và /ə/ ở âm sau; hero /ˈhɪərəʊ/, focus /ˈfəʊkəs/, compose /kəmˈpəʊz/ đều có /əʊ/.', 'Chọn C.', 'Nhìn chữ "o" trong modern đoán nhầm /əʊ/.', 'Đọc rõ: modern có nguyên âm ngắn /ɒ/, không có âm lướt /ʊ/.'],
  [5, 'B', 'Bẫy chính tả nguyên âm đôi.', 'sew /səʊ/ đọc giống "so" nên có /əʊ/; few /fjuː/, new /njuː/, dew /djuː/ đều có /juː/.', 'Chọn B.', 'Tưởng nhóm "ew" luôn đọc /juː/.', 'Ghi chú ngoại lệ kinh điển: sew /səʊ/.'],
  [6, 'A', 'Xác định nguyên âm đôi ở âm tiết mang trọng âm.', 'creative /kriˈeɪtɪv/ có trọng âm mang /eɪ/; biography /baɪˈɒɡrəfi/, military /ˈmɪlətəri/, volunteer /ˌvɒlənˈtɪə/.', 'Chọn A.', 'Đọc sai trọng âm của creative.', 'Tính từ đuôi -ive thường nhấn âm ngay trước nó.'],
  [7, 'B', 'Đối chiếu âm với từ mẫu coast /kəʊst/.', 'promote /prəˈməʊt/ có /əʊ/; product /ˈprɒdʌkt/, project /ˈprɒdʒekt/, promise /ˈprɒmɪs/ có /ɒ/.', 'Chọn B.', 'Đọc chữ "o" trong promote thành /ɒ/.', 'Động từ có tiền tố pro- thường đọc /əʊ/ ở -mote.'],
  [8, 'A', 'So sánh với ngoại lệ "great" /ɡreɪt/.', 'raise /reɪz/ có /eɪ/; read, team, reach mang /iː/ (read quá khứ là /e/).', 'Chọn A.', 'Tưởng "ea" trong great đọc /iː/.', 'Nhớ 3 ngoại lệ "ea" đọc /eɪ/: great, break, steak.'],
  [9, 'A', 'Collocation devote + life + to.', 'Cấu trúc "devote one\'s life to + V-ing" nghĩa là cống hiến cả đời cho.', 'Chọn A.', 'Chọn nhầm resigned (từ chức).', 'Học theo cụm devote sth to V-ing.'],
  [10, 'B', 'Định nghĩa từ vựng Unit 1.', 'biography = tiểu sử (người khác viết); autobiography = tự truyện.', 'Chọn B.', 'Nhầm diary (nhật ký) với biography.', 'Phân biệt bio- (cuộc đời) và auto- (tự mình).'],
  [11, 'C', 'Cụm động từ drop out of.', '"drop out of school/college" nghĩa là bỏ học giữa chừng.', 'Chọn C.', 'Nhầm give out (phân phát / cạn kiệt).', 'Ghi nhớ drop out of = thôi học.'],
  [12, 'B', 'Cặp từ dễ nhầm adopt / adapt.', 'adopt = nhận làm con nuôi; adapt = thích nghi/chuyển thể.', 'Chọn B.', 'Nhầm chữ o/a giữa adopt và adapt.', 'Mẹo nhớ: adOpt (Option = chọn nuôi con).'],
  [13, 'D', 'Cấu trúc admire sb for V-ing.', '"admire sb for + N/V-ing" = ngưỡng mộ ai vì điều gì.', 'Chọn D.', 'Nhầm inspire sb to do sth với inspire sb for.', 'Kiểm tra giới từ "for" phía sau chỗ trống.'],
  [14, 'A', 'Từ vựng học thuật nâng cao.', 'memoir = hồi ký (viết về ký ức cá nhân); khớp với "wartime experiences".', 'Chọn A.', 'Không hiểu nghĩa từ memoir.', 'Liên hệ memoir với memory (ký ức).'],
  [15, 'D', 'Tính từ miêu tả thành tựu.', 'impressive = ấn tượng, khớp với "groundbreaking" và "international recognition".', 'Chọn D.', 'Chọn biological vì thấy chữ genetics.', 'Đọc cả cụm "earned international recognition" để chọn tính từ đánh giá.'],
  [16, 'C', 'Phân biệt raise / rise / arise.', 'raise + O (ngoại động từ) = gây quỹ; rise/arise là nội động từ không có tân ngữ trực tiếp.', 'Chọn C.', 'Nhầm quá khứ rose (của rise) với raised.', 'Thấy tân ngữ "millions of dollars" → chọn ngoại động từ raised.'],
  [17, 'D', 'Mốc thời gian cụ thể trong quá khứ.', 'Có "at 8 p.m. yesterday" → hành động đang diễn ra → was performing.', 'Chọn D.', 'Chọn QKĐ vì thấy chữ yesterday.', 'Gặp "at + giờ + quá khứ" luôn nghĩ tới QKTD.'],
  [18, 'D', 'Sự kiện lịch sử đã kết thúc.', 'Có mốc năm "in 1911" chỉ sự kiện đã xảy ra hoàn tất → quá khứ đơn.', 'Chọn D.', 'Nhầm với hành động kéo dài.', 'Năm quá khứ đơn lẻ (in 1911) luôn dùng QKĐ.'],
  [19, 'A', 'Hành động kéo dài cả buổi.', 'Cụm "throughout yesterday afternoon" nhấn mạnh tiến trình kéo dài → were planting.', 'Chọn A.', 'Dùng sai were/was với chủ ngữ số nhiều volunteers.', 'Kiểm tra chủ ngữ số nhiều dùng were.'],
  [20, 'B', 'Bẫy động từ trạng thái (stative verb).', '"own" là động từ trạng thái sở hữu nên không chia tiếp diễn; có "In 1995" → owned.', 'Chọn B.', 'Chia "was owning" sai ngữ pháp.', 'Ghi nhớ nhóm stative verbs: own, know, believe, belong, resemble.'],
  [21, 'A', 'Sự kiện kể lại đơn thuần.', 'Mốc "last Sunday" + không nhấn mạnh tiến trình → showed (QKĐ).', 'Chọn A.', 'Nhầm động từ bất quy tắc show–showed–shown.', 'Nhớ V2 của show là showed.'],
  [22, 'C', 'Khoảng thời gian đã khép kín trong quá khứ.', 'Toàn bộ quãng 6 năm đã kết thúc trước năm 2010 → lived.', 'Chọn C.', 'Dùng has lived khi đã kết thúc.', 'Hành động đã chấm dứt trong quá khứ luôn không dùng HTHT.'],
  [23, 'D', 'Câu hỏi nghi vấn QKTD.', 'Cụm "at this exact time last Friday" → dạng hỏi QKTD: were you doing.', 'Chọn D.', 'Đảo sai trợ động từ did/were.', 'Cấu trúc hỏi QKTD: Wh- + was/were + S + V-ing?'],
  [24, 'C', 'Thành tựu hoàn tất trong quá khứ.', 'Đoạt giải là sự kiện hoàn tất trong giai đoạn "early twenties" → won.', 'Chọn C.', 'Chia sai V2 của win.', 'Ghi nhớ win – won – won.'],
  [25, 'D', 'Hành động nền kết hợp hành động chen ngang.', 'Mệnh đề sau "while" diễn tả hành động nền đang diễn ra → was interviewing.', 'Chọn D.', 'Chia cả hai vế QKĐ khi đang nhấn mạnh bị ngắt.', 'Nhận dạng: nền = V-ing, chen ngang = V2/ed.'],
  [26, 'B', 'Hành động ngắn xen vào.', 'Hành động mất điện xảy ra đột ngột trong khi đang xem → went (QKĐ).', 'Chọn B.', 'Chia was going out cho sự cố tức thời.', 'Sau when thường là hành động ngắn chen ngang (QKĐ).'],
  [27, 'B', 'Hai hành động song song.', 'Hai việc diễn ra đồng thời trong cùng khoảng thời gian → cả hai đều QKTD (was typing).', 'Chọn B.', 'Tưởng hành động thứ hai là chen ngang.', 'Đọc nghĩa xem hai việc có cản trở nhau hay song song.'],
  [28, 'C', 'Chuỗi hành động liên tiếp.', 'Ba động từ nối tiếp theo thứ tự thời gian (walked, placed, greeted) → đều chia QKĐ.', 'Chọn C.', 'Đặt was placing sai mạch kể liên hoàn.', 'Hành động kế tiếp nhau: V2, V2, and V2.'],
  [29, 'A', 'Bẫy stative verb trong câu chen ngang.', '"understand" không dùng ở dạng tiếp diễn → chia QKĐ phủ định: did not understand.', 'Chọn A.', 'Chia "was not understanding".', 'Luôn rà danh sách stative verb trước khi chọn V-ing.'],
  [30, 'C', '"As" thay cho "while" với hành động nền.', 'Liên từ "as" ở đây mang nghĩa "trong lúc đang" → was testing.', 'Chọn C.', 'Không nhận ra "as" có thể dùng như "while".', 'Đọc quan hệ nghĩa: đang thử nghiệm thì dây tóe lửa.'],
  [31, 'A', 'Đảo mệnh đề while ra sau.', 'Trật tự đảo: V2/ed + while + was/were + V-ing → was hiking.', 'Chọn A.', 'Thấy broke rồi chia hiked cho đồng bộ máy móc.', 'Bám đúng liên từ while để xác định hành động nền.'],
  [32, 'B', 'Khung cảnh miêu tả nền trong văn kể chuyện.', 'Hình ảnh những đốm than hồng đang âm ỉ lúc đội cứu hộ tới là bối cảnh nền → were glowing.', 'Chọn B.', 'Nhầm với hành động hoàn tất glowed.', 'Trong văn kể, khung cảnh tĩnh/âm ỉ lúc sự kiện xảy ra chia QKTD.'],
  [33, 'D', 'Tìm ý chính đoạn ngắn.', 'Câu nêu năm sinh, quá trình học và việc quay về mở phòng khám nông thôn.', 'Chọn D.', 'Chọn phương án chỉ đề cập chi tiết phụ "coastal village" hoặc "abroad".', 'Ý chính phải bao quát cả hai mệnh đề chính.'],
  [34, 'B', 'Suy luận phẩm chất nhân vật.', 'Bị từ chối 12 lần nhưng vẫn tiếp tục chỉnh sửa → kiên trì (perseverance).', 'Chọn B.', 'Chọn nhầm impatience (nóng vội).', 'Đối chiếu hành động "kept revising" với tính cách.'],
  [35, 'B', 'Xác định từ quy chiếu (reference).', 'Ngay trước "It" là cụm danh từ "a scholarship fund", và chỉ quỹ học bổng mới hỗ trợ sinh viên hằng năm.', 'Chọn B.', 'Nhầm với prize money.', 'Thay thử danh từ vào vị trí "It" để kiểm tra nghĩa.'],
  [36, 'C', 'Đọc hiểu Đúng/Sai từ mệnh đề "rather than".', '"Rather than retiring" = thay vì nghỉ hưu, ông mở lớp buổi tối miễn phí.', 'Chọn C.', 'Đọc lướt bỏ qua "rather than".', 'Chú ý liên từ tương phản rather than / instead of.'],
  [37, 'A', 'Phân biệt chi tiết được nói với suy luận cực đoan.', 'Đoạn văn khen thiết bị nhưng nêu hạn chế giá pin → triển vọng nhưng còn rào cản chi phí.', 'Chọn A.', 'Chọn các câu cực đoan có "not at all", "refused".', 'Trong đọc hiểu, tránh phương án khẳng định tuyệt đối không có căn cứ.'],
  [38, 'B', 'Suy luận tầm ảnh hưởng lâu dài.', '"many of whom later led regional research institutes" = đào tạo ra những lãnh đạo khoa học tương lai.', 'Chọn B.', 'Suy diễn quá xa so với câu chữ.', 'Tìm cụm mệnh đề mô tả kết quả trực tiếp.'],
  [39, 'D', 'So sánh "unlike".', 'Sách khác biệt vì đào sâu nỗi băn khoăn và hi sinh (doubts and sacrifices) phía sau tác phẩm.', 'Chọn D.', 'Hiểu nhầm "unlike ... only list dates" là bỏ hết ngày tháng.', 'Từ "only" giới hạn cách làm cũ, không có nghĩa cách mới xóa bỏ hoàn toàn.'],
  [40, 'B', 'Từ đồng nghĩa trong ngữ cảnh.', '"relied on" = dựa vào, phụ thuộc vào → đồng nghĩa với "depended on".', 'Chọn B.', 'Nhầm với looked into (điều tra).', 'Kiểm tra cả cụm động từ trước tân ngữ "audio notes".'],
  [41, 'A', 'Sắp xếp hội thoại 3 lượt.', '(b) mở chủ đề về Ada Lovelace → (a) hỏi tiếp về thành tựu → (c) trả lời.', 'Chọn A.', 'Đặt câu hỏi (a) trước khi biết "she" là ai.', 'Tìm câu giới thiệu danh từ riêng trước đại từ.'],
  [42, 'A', 'Trình tự thời gian.', '1938 (b) → later (c) → Today (a).', 'Chọn A.', 'Xếp Today trước Later.', 'Lọc các trạng từ chỉ thời gian để nối đúng trục.'],
  [43, 'C', 'Hội thoại 4 lượt hỏi-đáp-bình luận.', '(b) hỏi → (d) trả lời "my uncle" → (a) giải thích lý do ("he") → (c) phản hồi ("That").', 'Chọn C.', 'Đặt (a) trước (d) khiến "he" chưa rõ là ai.', 'Kiểm tra từng cặp đại từ nối liền nhau.'],
  [44, 'D', 'Liên kết chuyển ý (Yet, As a result).', 'Khởi đầu (b) → đối lập "Yet" (a) → kết quả "As a result" (d) → thành công thương mại (c).', 'Chọn D.', 'Đặt (c) trước (d).', 'Chú ý các từ nối logic: At first → Yet → As a result.'],
  [45, 'D', 'Bố cục thư trang trọng.', 'Lời chào (d) → mục đích/cảm ơn (a) → yêu cầu cụ thể (c) → câu kết (b).', 'Chọn D.', 'Đặt lời kết trước đề nghị lịch họp.', 'Thư chuẩn luôn đi theo: Chào → Mở/Cảm ơn → Nội dung → Kết.'],
  [46, 'C', 'Mạch thảo luận quan điểm.', '(a) hỏi Yes/No → (b) đáp Yes + lý do → (c) đồng tình "I agree" → (d) hỏi sâu hơn chi tiết.', 'Chọn C.', 'Đặt (d) trước khi đồng tình (c).', 'Câu có "I agree" phải đứng liền sau câu nêu ý kiến.'],
  [47, 'C', 'Liên kết chỉ định "This early experience".', 'Sự kiện tuổi 12 (b) → phản ứng cụ thể (d) → "This early experience" (a) → hiện tại (c).', 'Chọn C.', 'Chèn (a) ngay sau (b) bỏ lỡ chuỗi chi tiết ở (d).', 'Cụm "This early experience" chốt toàn bộ trải nghiệm (b)+(d) trước khi chuyển sang hiện tại (c).'],
  [48, 'A', 'Cấu trúc luận điểm – dẫn chứng – mở rộng – kết luận.', 'Luận điểm chủ đề (b) → dẫn chứng thứ nhất (d) → bổ sung "In addition" (a) → kết quả "Therefore" (c).', 'Chọn A.', 'Đặt "In addition" (a) trước dẫn chứng gốc (d).', 'Từ nối "In addition" luôn đi sau ít nhất một ý dẫn chứng.']
];

export const g12EnglishModule1Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `eng12-s${suffix}`,
      courseId: 'grade12:english',
      moduleId: 'eng12-m1',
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
