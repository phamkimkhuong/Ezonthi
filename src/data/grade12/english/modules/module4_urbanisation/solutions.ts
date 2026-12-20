import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [145, 'C', 'Trọng âm âm tiết 1.', 'resident /ˈrezɪdənt/ nhấn âm 1; pollution, congestion, apartment nhấn âm 2.', 'Chọn C.', 'Nhấn sai âm -dent cuối.', 'Từ gốc -dent thường giữ trọng âm ở âm 1.'],
  [146, 'A', 'Quy tắc hậu tố -ity.', 'facility /fəˈsɪləti/ (thứ 3 từ cuối = âm 2); negative, benefit, strategy nhấn âm 1.', 'Chọn A.', 'Đếm sai từ đầu thay vì từ cuối.', 'Với đuôi -ity, đếm ngược 3 âm tiết từ cuối lên.'],
  [147, 'A', 'Phân biệt âm 1 và âm 2.', 'quality /ˈkwɒləti/ nhấn âm 1; emission, expansion, investment nhấn âm 2.', 'Chọn A.', 'Nhầm -ment làm đổi trọng âm của investment.', 'Hậu tố -tion/-sion nhấn ngay trước; invest + -ment giữ âm 2.'],
  [148, 'D', 'Bẫy từ dài "infrastructure".', 'infrastructure /ˈɪnfrəstrʌktʃə/ nhấn âm 1; ba từ còn lại đều nhấn âm 2.', 'Chọn D.', 'Đoán nhấn âm 3 vì thấy từ có 4 âm tiết.', 'Ghi chú đặc biệt: IN-fra-struc-ture (nhấn âm 1).'],
  [149, 'B', 'Quy tắc hậu tố -eer.', 'volunteer /ˌvɒlənˈtɪə/ nhấn âm 3 (trên đuôi -eer); industry, capital (âm 1), pollution (âm 2).', 'Chọn B.', 'Đọc giống tiếng Việt không nhấn âm cuối.', 'Đuôi -eer, -ee luôn hút trọng âm chính.'],
  [150, 'D', 'So sánh nhóm nhấn âm 3 với nhấn âm 1.', 'recommend, introduce, overcome đều nhấn âm 3; quality nhấn âm 1.', 'Chọn D.', 'Nhầm động từ ghép overcome nhấn âm 1.', 'Các động từ recommend, introduce, overcome thường nhấn âm 3.'],
  [151, 'C', 'Nhận diện trọng âm từ 5 âm tiết.', 'ur-ba-ni-SA-tion /ˌɜːbənaɪˈzeɪʃn/ nhấn âm 4; population & transportation (âm 3); affordable (âm 2).', 'Chọn C.', 'Đếm thiếu âm tiết -ni- của urbanisation.', 'Tách kỹ từng âm tiết trước khi tìm âm đứng ngay trước -tion.'],
  [152, 'B', 'Kiểm tra nhóm từ hay đọc sai.', 'affordable /əˈfɔːdəbl/ nhấn âm 2; average /ˈævərɪdʒ/, vehicle /ˈviːəkl/, influence /ˈɪnfluəns/ nhấn âm 1.', 'Chọn B.', 'Đọc "vehicle" nhấn âm 2.', 'Nhớ: VE-hi-cle âm 1 (h câm).'],
  [153, 'B', 'Collocation affordable housing.', 'affordable housing = nhà ở có giá phải chăng, phù hợp với "high rents".', 'Chọn B.', 'Chọn từ không khớp ngữ nghĩa.', 'Ghi cụm cố định: affordable housing.'],
  [154, 'D', 'Collocation traffic congestion.', 'traffic congestion = ùn tắc giao thông.', 'Chọn D.', 'Nhầm lẫn từ Unit 2.', 'Thấy "rush hour / bus lanes" → traffic congestion.'],
  [155, 'B', 'Định nghĩa infrastructure.', 'Đường sá, lưới điện, ống nước là hạ tầng cơ sở (infrastructure).', 'Chọn B.', 'Không hiểu nghĩa infrastructure.', 'Nhớ infra- (nền tảng) + structure (kết cấu).'],
  [156, 'C', 'Đối lập rural vs urban.', 'Di chuyển đến "busy cities" → xuất phát từ vùng nông thôn (rural).', 'Chọn C.', 'Chọn urban bị lặp nghĩa với cities.', 'Cặp trái nghĩa lõi: rural (nông thôn) ↔ urban (đô thị).'],
  [157, 'A', 'Từ vựng chỉ cư dân.', 'resident = người cư trú lâu dài tại khu nhà/thành phố.', 'Chọn A.', 'Nhầm tourist (khách du lịch).', 'Ở chung cư dài hạn gọi là resident.'],
  [158, 'A', 'Thuật ngữ đô thị học.', 'urban sprawl = tình trạng đô thị hóa lan rộng tự phát.', 'Chọn A.', 'Nhầm với public transit.', 'Từ khóa "spread outward into farmland without clear planning".'],
  [159, 'D', 'Tính từ nâng cao đi với flooding.', 'severe flooding = ngập lụt nghiêm trọng.', 'Chọn D.', 'Chọn sparse (thưa thớt) sai collocation.', 'Kết hợp phổ biến: severe flooding / severe congestion / severe shortage.'],
  [160, 'C', 'Trạng từ miêu tả tốc độ đô thị hóa.', 'Thu hút hàng nghìn người mới → dân số tăng nhanh chóng (rapidly).', 'Chọn C.', 'Chọn barely (hầu như không) ngược nghĩa.', 'Gặp "attracted thousands of newcomers" → chọn trạng từ tăng nhanh.'],
  [161, 'A', 'HTHT với mệnh đề since.', 'Sau "since + QKĐ", mệnh đề chính chia HTHT → has changed.', 'Chọn A.', 'Chia QKĐ cho cả hai vế.', 'Khung cố định: HTHT + since + QKĐ.'],
  [162, 'B', 'Cấu trúc This is the first time.', '"This is the first time" luôn đi với thì HTHT → has travelled.', 'Chọn B.', 'Dùng QKĐ vì thấy trải nghiệm.', 'Nhớ công thức: It/This is the first time + S + have/has + V3/ed.'],
  [163, 'D', 'Cụm "over the past decade".', 'Khoảng thời gian kéo dài đến hiện tại (over the past decade) → have become.', 'Chọn D.', 'Chọn became (QKĐ).', 'Nhận diện dấu hiệu HTHT: over/in the last/past + khoảng thời gian.'],
  [164, 'C', 'Phân biệt since và for.', '2019 là một mốc thời gian bắt đầu → dùng "since" (for + khoảng).', 'Chọn C.', 'Nhầm since với for.', 'Hỏi nhanh: "2019" = mốc hay khoảng? Mốc → since.'],
  [165, 'C', 'HTHT với "yet" và chủ ngữ "no one".', 'Chủ ngữ "No one" đi với động từ số ít → has downloaded.', 'Chọn C.', 'Chia "have downloaded" sai hòa hợp chủ ngữ.', 'Các đại từ indefinite (everyone, no one, somebody) luôn chia số ít.'],
  [166, 'A', 'Câu hỏi HTHT bị động/tính từ với số nhiều.', 'Chủ ngữ số nhiều "these two pedestrian bridges" + "been open" → have.', 'Chọn A.', 'Chia số ít "has".', 'Xác định danh từ chính của chủ ngữ (bridges).'],
  [167, 'A', 'Chủ ngữ tập thể "council" + since January.', 'Mốc "since January" kéo tới hiện tại → HTHT số ít "has opened".', 'Chọn A.', 'Chọn QKĐ do thấy tên tháng.', 'since + tháng/năm = kéo đến bây giờ → HTHT.'],
  [168, 'C', 'So sánh nhất + HTHT với ever.', 'Mẫu "the + adj-est + (N) + S + have/has ever V3/ed" → have ever seen.', 'Chọn C.', 'Dùng QKĐ "ever saw".', 'Sau so sánh nhất nói về trải nghiệm đến nay luôn dùng HTHT.'],
  [169, 'B', 'So sánh kép với danh từ không đếm được.', '"sunlight" không đếm được → the less.', 'Chọn B.', 'Thiếu "the" hoặc dùng "fewer".', 'Phân biệt: less + không đếm được; fewer + đếm được số nhiều.'],
  [170, 'C', 'So sánh kép tính từ ngắn đuôi -y.', '"easy" là tính từ 2 âm tiết đuôi -y → so sánh hơn là easier → the easier.', 'Chọn C.', 'Viết "the more easy" hoặc "more easier".', 'Ghi nhớ: happy/easy/busy → happier/easier/busier.'],
  [171, 'B', 'Trật tự tính từ ngắn ở vế hai.', 'Cấu trúc "the harder + it is to V" (đủ mạo từ the + so sánh hơn).', 'Chọn B.', 'Nhầm sang so sánh nhất "the hardest".', 'So sánh kép luôn dùng bậc HƠN (-er/more), không dùng bậc nhất (-est/most).'],
  [172, 'D', 'Kiểm tra đủ 2 "the" và không lặp "more cooler".', 'Chỉ câu A đủ cả hai "the" và dùng "cooler" đúng chuẩn.', 'Chọn D.', 'Bỏ "the" hoặc dùng kép "more cooler".', 'Đếm nhanh: 2 chữ "the" + mỗi vế chỉ 1 dạng so sánh hơn.'],
  [173, 'B', 'Bắt đầu so sánh kép với trạng từ.', 'Cấu trúc The more + S + V, the + adj-er + S + V.', 'Chọn B.', 'Thiếu "The" ở đầu câu.', 'Mọi câu so sánh kép đều mở đầu bằng "The...".'],
  [174, 'D', 'Biến đổi câu If → so sánh kép.', 'bad → worse; frequent → more frequent; đủ hai từ "the".', 'Chọn D.', 'Dùng sai "worst" hoặc "more bad".', 'Ôn bất quy tắc: bad → worse → worst.'],
  [175, 'D', 'So sánh kép với danh từ tiền/thời gian ẩn.', '"spend more" → so sánh kép: the more (time/money) they tend to spend.', 'Chọn D.', 'Dùng "the much" không tồn tại.', 'Dạng so sánh hơn của much/many là more.'],
  [176, 'A', 'So sánh kép trạng từ "less likely".', 'Đi trước tính từ "likely" → the less likely ("fewer" không bổ nghĩa cho tính từ).', 'Chọn A.', 'Chọn "the fewer" vì thấy chữ "commuters".', 'Nhìn từ đứng ngay sau chỗ trống: động từ "are likely" → the less!'],
  [177, 'D', 'Ý chính mô hình đô thị.', '"within a short walk or bike ride" → giảm quãng đường đi lại nhờ đặt tiện ích gần nhà.', 'Chọn D.', 'Chọn chi tiết mâu thuẫn "ban bicycles".', 'Nối cụm "places ... within a short walk" với mục tiêu.'],
  [178, 'A', 'Đọc hiểu nhân quả trực tiếp.', 'Đóng đường cho xe hơi → lượng gia đình đi bộ tăng 35% và quán cà phê bán chạy hơn.', 'Chọn A.', 'Đọc ngược số liệu tăng/giảm.', 'Chú ý động từ "rose by 35%" và "higher sales".'],
  [179, 'A', 'Xác định hai lợi ích song song.', '"absorb rainwater" (thoát nước mưa) + "cool concrete buildings" (giảm tải điện làm mát).', 'Chọn A.', 'Chọn phương án không nhắc trong bài.', 'Đối chiếu từng vế sau từ "both ... and ...".'],
  [180, 'B', 'Xác định quy chiếu đại từ.', 'Chính hành động mở rộng đường ("widening roads") gây ra hiện tượng thu hút thêm tài xế.', 'Chọn B.', 'Nhầm "it" với "traffic".', 'Thay thử từng cụm vào trước "often invites more drivers".'],
  [181, 'D', 'Nhận diện thông tin cân bằng.', 'Từ nối "yet" nêu cả ưu điểm tiết kiệm đất lẫn hạn chế cách âm.', 'Chọn D.', 'Chọn câu phủ định tuyệt đối "always / never".', 'Cảnh giác trước các phương án có từ cực đoan.'],
  [182, 'C', 'Suy luận cảnh báo quy hoạch.', 'Không giữ các công viên nhỏ → khu đông đúc biến thành đảo nhiệt.', 'Chọn C.', 'Hiểu nhầm "heat islands" nghĩa tốt.', 'Từ "risk turning ... into ..." luôn báo hiệu hậu quả xấu.'],
  [183, 'C', 'Điều kiện thiết yếu sau "only when".', 'Cấu trúc "only when ... connect safely to sidewalks and well-lit crossings".', 'Chọn C.', 'Bỏ qua mệnh đề "otherwise".', 'Mệnh đề sau "only when" luôn là điều kiện bắt buộc.'],
  [184, 'B', 'Từ đồng nghĩa ngữ cảnh.', 'Có cửa hàng bên dưới và nhà ở phía trên → đường phố sôi động (vibrant).', 'Chọn B.', 'Chọn nhầm các từ trái nghĩa.', 'Từ khóa "shops ... and safer throughout the evening".'],
  [185, 'D', 'Cấu trúc mở – On the one hand – On the other hand – kết.', 'Chủ đề (b) → mặt tích cực (c) → mặt thách thức (a) → kết luận "therefore" (d).', 'Chọn D.', 'Đảo "On the other hand" lên trước "On the one hand".', 'Luôn ghép đúng thứ tự one hand → other hand.'],
  [186, 'A', 'Trình tự quá khứ → hiện tại → kết quả.', 'Five years ago (b) → Today (c) → As a result (a).', 'Chọn A.', 'Đặt "As a result" giữa chừng.', 'Mạch chuyển: Trước đây → Bây giờ → Hệ quả.'],
  [187, 'A', 'Luận điểm – cơ chế – hệ quả – lợi ích thêm ("also").', 'Đề xuất (b) → cơ chế (c) → Consequently (a) → lợi ích bổ sung "also" (d).', 'Chọn A.', 'Đặt "also" lên trước hệ quả đầu tiên.', '"Consequently" nối trực tiếp kết quả giao thông của câu (c).'],
  [188, 'C', 'Thông báo công trình đô thị.', 'Thông báo chính (c) → lưu ý hạn chế (a) → phương án thay thế (d) → cảm ơn (b).', 'Chọn C.', 'Đưa cảm ơn lên trước phương án thay thế.', 'Thông báo chuẩn: Sự kiện → Cấm/Hạn chế → Thay thế → Cảm ơn.'],
  [189, 'B', 'Chuyển ý "Yet" và cụm "this gap".', 'Tích cực (b) → nghịch lý "Yet" (a) → giải pháp "this gap" (c) → kết quả "Ultimately" (d).', 'Chọn B.', 'Đặt (a) đầu đoạn dù mở bằng "Yet".', 'Các liên từ Yet/However/But không mở đầu đoạn văn.'],
  [190, 'B', 'Liên kết "them" và "These gardens" / "They also".', 'Thực trạng mái bê tông (b) → "Turning them into shared gardens" (c) → "These gardens" (a) → "They also" (d).', 'Chọn B.', 'Tách (c) và (a) làm đứt quy chiếu.', 'Bám chuỗi đại từ: rooftops → them → These gardens → They also.'],
  [191, 'C', 'Chuỗi Before → Action/Result → Evaluation → Future step.', 'Trước kia (b) → cải tạo + kết quả (c) → nhận xét "This shift" (a) → nhân rộng tương lai (d).', 'Chọn C.', 'Đặt "This shift" trước khi có sự thay đổi.', 'Cụm "This shift" luôn chốt lại cặp câu thay đổi từ b sang c.'],
  [192, 'D', 'Khung tổng quát – First – Second – In short.', 'Mở ý (c) → First (b) → Second (d) → In short (a).', 'Chọn D.', 'Đặt "In short" trước luận điểm Second.', 'Cặp chuẩn học thuật: Topic → First → Second → In short.']
];

export const g12EnglishModule4Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `eng12-s${suffix}`,
      courseId: 'grade12:english',
      moduleId: 'eng12-m4',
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
