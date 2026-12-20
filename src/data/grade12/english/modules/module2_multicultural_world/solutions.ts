import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [49, 'A', 'Nhận diện âm /ɔɪ/.', 'enjoy /ɪnˈdʒɔɪ/ có /ɔɪ/; honour /ˈɒnə/, proud /praʊd/, focus /ˈfəʊkəs/.', 'Chọn A.', 'Nhầm giữa /ɔɪ/ và /aʊ/.', 'Nhóm chữ "oi, oy" gần như luôn đọc /ɔɪ/.'],
  [50, 'B', 'Nhận diện âm /aɪ/.', 'diverse /daɪˈvɜːs/ có /aɪ/; custom /ˈkʌstəm/, festival /ˈfestɪvl/, origin /ˈɒrɪdʒɪn/.', 'Chọn B.', 'Tưởng chữ "i" trong origin đọc /aɪ/.', 'Nhớ i_e (diverse, pride) thường đọc /aɪ/.'],
  [51, 'D', 'Nhận diện âm /aʊ/.', 'around /əˈraʊnd/ có /aʊ/; southern, couple có /ʌ/; route /ruːt/.', 'Chọn D.', 'Đoán chữ "ou" trong couple/southern là /aʊ/.', 'Học thuộc ngoại lệ "ou" đọc /ʌ/: country, couple, southern, young.'],
  [52, 'D', 'Bẫy chữ "ou" trong country.', 'country /ˈkʌntri/ đọc /ʌ/; sound, cloud, proud đều đọc /aʊ/.', 'Chọn D.', 'Đọc country thành /ˈkaʊntri/.', 'Nhớ cụm: young couple in a southern country (/ʌ/).'],
  [53, 'A', 'Cặp từ cùng âm /aɪ/.', 'highlight /ˈhaɪlaɪt/ và spicy /ˈspaɪsi/ đều có /aɪ/.', 'Chọn A.', 'Nhầm royal (/ɔɪ/) với /aɪ/.', 'Kiểm tra từng từ trong cặp, tránh bị lừa 1 đúng 1 sai.'],
  [54, 'C', 'Phân biệt âm /ɔɪ/ trong từ vay mượn.', 'royal /ˈrɔɪəl/ có /ɔɪ/; cuisine /kwɪˈziːn/, bouquet /buˈkeɪ/, ballet /ˈbæleɪ/.', 'Chọn C.', 'Không rõ phiên âm từ gốc Pháp.', 'Ghi chú cuisine /kwɪˈziːn/ xuất hiện nhiều trong Unit 2.'],
  [55, 'B', 'Phân biệt hai cách đọc của "ow".', 'allow /əˈlaʊ/ có /aʊ/; follow, borrow, narrow đều kết thúc bằng /əʊ/.', 'Chọn B.', 'Đọc allow thành /əˈləʊ/.', 'Gặp "ow" nên thử phát âm /aʊ/ (now, crowd, allow) và /əʊ/ (show, grow, follow).'],
  [56, 'C', 'Bẫy chữ "i" và "ui".', 'island /ˈaɪlənd/ có /aɪ/; guide /ɡaɪd/ cũng có /aɪ/; build, guilt có /ɪ/, circuit có /ɪ/.', 'Chọn C.', 'Đọc guide thành /ɡɪd/.', 'Phân biệt cặp: guide /ɡaɪd/ và build /bɪld/.'],
  [57, 'D', 'Từ vựng lõi Unit 2.', 'cultural diversity = đa dạng văn hóa, khớp với động từ "celebrates".', 'Chọn D.', 'Chọn từ tiêu cực barrier/conflict.', 'Nhìn động từ mang nghĩa tích cực "celebrates".'],
  [58, 'A', 'Từ vựng về ẩm thực.', 'cuisine = nền ẩm thực đặc trưng của một quốc gia/vùng miền.', 'Chọn A.', 'Nhầm custom (phong tục) với cuisine (ẩm thực).', 'Thấy tên món ăn → chọn cuisine.'],
  [59, 'B', 'Cụm từ cố định culture shock.', 'sốc văn hóa (culture shock) xảy ra khi sống trong môi trường mới lạ.', 'Chọn B.', 'Nhầm với cultural pride (niềm tự hào văn hóa).', 'Dấu hiệu "first month in an unfamiliar country".'],
  [60, 'A', 'Cặp từ dễ nhầm costumes / customs.', 'Đi sau động từ "wore" (mặc) phải là costumes (trang phục biểu diễn).', 'Chọn A.', 'Chọn customs (phong tục / hải quan).', 'Phân biệt: wear costumes ≠ follow customs.'],
  [61, 'D', 'Collocation preserve cultural identity.', 'cultural identity = bản sắc văn hóa (thường đi với preserve / keep / strengthen).', 'Chọn D.', 'Chọn sai nghĩa từ ingredient (nguyên liệu).', 'Ghi cụm: preserve one\'s cultural identity.'],
  [62, 'B', 'Collocation historical origins.', 'historical origins = nguồn gốc lịch sử.', 'Chọn B.', 'Chọn sai collocation.', 'Gặp "stretching back over five centuries" → nguồn gốc.'],
  [63, 'C', 'Từ vựng về giao thoa văn hóa.', 'a blend of A and B = sự pha trộn hài hòa giữa A và B.', 'Chọn C.', 'Chọn gap (khoảng cách) ngược nghĩa "creative".', 'Nhớ cụm "a blend of traditions/cultures".'],
  [64, 'C', 'Khái niệm vĩ mô toàn cầu hóa.', 'globalisation = toàn cầu hóa, giải thích việc cùng thương hiệu xuất hiện khắp các châu lục.', 'Chọn C.', 'Nhầm isolation (sự cô lập).', 'Từ khóa "on every continent" → globalisation.'],
  [65, 'A', 'Mạo từ trước âm nguyên âm.', 'umbrella /ʌmˈbrelə/ bắt đầu bằng âm nguyên âm /ʌ/, nhắc lần đầu → an.', 'Chọn A.', 'Quên xét âm đầu.', 'Đếm được số ít chưa xác định bắt đầu bằng nguyên âm dùng an.'],
  [66, 'B', 'Danh từ nhắc lại lần thứ hai.', 'Danh từ "stall" đã được nhắc ở câu trước nên xác định → The.', 'Chọn B.', 'Chọn lại A theo quán tính.', 'Lần 1: a/an; lần 2: the.'],
  [67, 'B', 'Bẫy âm câm "h" và bán âm /j/.', 'hour /ˈaʊə/ (âm nguyên âm) → an; university /ˌjuːnɪˈvɜːsəti/ (âm /j/) → a.', 'Chọn B.', 'Chọn theo chữ cái u/h thay vì âm đọc.', 'Luôn đọc to từ liền sau chỗ trống để kiểm tra âm đầu.'],
  [68, 'D', 'Chữ h câm trong honest.', 'honest /ˈɒnɪst/ bắt đầu bằng âm nguyên âm /ɒ/ → an.', 'Chọn D.', 'Thấy chữ h nên điền a.', 'Nhớ 4 từ h câm hay gặp: hour, honest, honour, heir.'],
  [69, 'C', 'Mạo từ với so sánh nhất.', 'Trước dạng so sánh nhất "most inspiring" luôn dùng "the".', 'Chọn C.', 'Dùng nhầm a most (trường hợp rất khác mang nghĩa "very").', 'So sánh nhất luôn đi với "the".'],
  [70, 'A', 'Mạo từ trước nhạc cụ.', 'Cấu trúc "play the + musical instrument" → the violin.', 'Chọn A.', 'Bỏ mạo từ giống môn thể thao.', 'Phân biệt: play the violin ≠ play tennis.'],
  [71, 'A', 'Từ European bắt đầu bằng âm /j/.', 'European /ˌjʊərəˈpiːən/ bắt đầu bằng phụ âm /j/, nên dùng "a".', 'Chọn A.', 'Thấy chữ cái E nên điền an.', 'Đừng nhìn nguyên âm viết (E, U) — kiểm tra xem có đọc /j/ hay không.'],
  [72, 'D', 'Danh từ không đếm được được xác định rõ.', 'Bình thường "salt" không dùng mạo từ, nhưng ở đây xác định rõ "next to the bowl" → the salt.', 'Chọn D.', 'Cho rằng danh từ không đếm được không bao giờ đi với "the".', 'Khi có cụm xác định theo sau (of..., next to...), danh từ nào cũng có thể dùng "the".'],
  [73, 'B', 'Mạo từ với tên sông.', 'Tên sông (Mekong River) luôn đi kèm mạo từ "The".', 'Chọn B.', 'Bỏ mạo từ trước tên sông.', 'Nhớ quy tắc: Sông, biển, đại dương, dãy núi → luôn có "the".'],
  [74, 'B', 'Zero article trước tên ngôn ngữ.', 'Tên ngôn ngữ đứng một mình (Korean, French, English) không dùng mạo từ.', 'Chọn B.', 'Thêm "the" nhầm với cụm "the Korean language".', 'Chú ý: Korean (Ø), nhưng the Korean language (có the).'],
  [75, 'C', 'Quốc gia số nhiều vs đơn lẻ.', 'Quần đảo/tên số nhiều "the Philippines" có "the"; "Japan" không có mạo từ.', 'Chọn C.', 'Dùng "the" cho cả hai nước.', 'Các nước luôn có "the": the USA, the UK, the Netherlands, the Philippines.'],
  [76, 'D', 'Đỉnh núi đơn vs dãy núi.', 'Núi đơn (Mount Fuji, Mount Everest) không dùng mạo từ; dãy núi (the Alps, the Andes) dùng "the".', 'Chọn D.', 'Dùng "the" cho cả đỉnh núi đơn.', 'Phân biệt nhanh: Mount + tên = Ø; Dãy núi số nhiều = the.'],
  [77, 'C', 'Zero article trước tên bữa ăn.', 'Tên bữa ăn nói chung (breakfast, lunch, dinner) không dùng mạo từ.', 'Chọn C.', 'Thêm "The" ở đầu câu.', 'Chỉ dùng "the" khi bữa ăn được xác định cụ thể (the breakfast we had yesterday).'],
  [78, 'C', 'Danh từ trừu tượng nói chung.', 'Danh từ trừu tượng "respect" nói chung chung không dùng mạo từ.', 'Chọn C.', 'Dùng "the" vì thấy "for elders".', 'Xét nghĩa toàn cầu chung chung chứ không phải sự tôn trọng của một ai cụ thể.'],
  [79, 'A', '"life" nghĩa chung vs tên nước có Kingdom.', '"life" nghĩa cuộc sống nói chung → Ø; "the United Kingdom" có danh từ chung Kingdom → the.', 'Chọn A.', 'Thêm the trước life không có giới hạn.', 'Chú ý cụm danh từ có từ chỉ thể chế (Kingdom, Republic, States) luôn có "the".'],
  [80, 'D', 'Cấu trúc The + tính từ chỉ nhóm người.', '"The elderly" = người cao tuổi (nhóm người nói chung, động từ chia số nhiều "gather").', 'Chọn D.', 'Không biết cấu trúc the + adj.', 'Ghi nhớ: the rich, the poor, the young, the elderly đều là danh từ số nhiều.'],
  [81, 'C', 'Đọc thông tin điều kiện ưu đãi.', 'Thông báo ghi rõ: "bring reusable containers to receive a 10% drink discount".', 'Chọn C.', 'Nhầm giữa "Free entry" và ưu đãi đồ uống.', 'Đọc đúng động từ mục tiêu "save on drinks".'],
  [82, 'A', 'Ý chính đoạn so sánh.', 'Đoạn văn đối chiếu cách chào hỏi ở Nhật Bản và New Zealand.', 'Chọn A.', 'Chọn chi tiết sai (prohibited).', 'Từ khóa "greeting", "whereas" báo hiệu so sánh phong tục chào hỏi.'],
  [83, 'B', 'Đoán nghĩa từ trong ngữ cảnh.', 'Lý do tích cực (share skills, foods, perspectives) → thrive = phát triển thịnh vượng.', 'Chọn B.', 'Đoán ngược nghĩa tiêu cực.', 'Kiểm tra dấu hiệu logic sau "because".'],
  [84, 'A', 'Suy luận từ "despite".', 'Dù sống ở thành phố quốc tế, vẫn nấu món của bà mỗi dịp Tết → giữ kết nối cội nguồn.', 'Chọn A.', 'Hiểu nhầm "despite" thành phủ định.', 'Mệnh đề chính sau "despite" nêu hành động duy trì bản sắc.'],
  [85, 'C', 'Kiểm tra điều kiện "provided ... before Friday".', 'Hạn đăng ký là trước thứ Sáu; đăng ký thứ Hai tuần sau không hợp lệ.', 'Chọn C.', 'Đọc nhanh bỏ sót điều kiện "before Friday".', 'Gặp "NOT" hãy gạch chân mọi điều kiện bắt buộc.'],
  [86, 'D', 'Xác định thái độ tác giả.', 'Tác giả cho rằng toàn cầu hóa không nhất thiết xóa bỏ truyền thống mà có thể kết hợp để lan tỏa di sản.', 'Chọn D.', 'Chọn thái độ cực đoan "completely hostile".', 'Thái độ cân bằng luôn thể hiện qua cụm "does not have to ...; instead...".'],
  [87, 'B', 'Chọn tiêu đề bao quát nhất.', '"adjust spice levels ... without losing its core identity" = cân bằng bản sắc gốc và khẩu vị địa phương.', 'Chọn B.', 'Chọn tiêu đề giật gân không có trong bài.', 'Tiêu đề đúng phải giữ hai vế: giữ bản sắc + điều chỉnh khẩu vị.'],
  [88, 'B', 'Suy luận lợi ích hợp lí.', 'Chơi trò chơi song ngữ 30 phút mỗi tuần giúp luyện tập cả hai ngôn ngữ tự nhiên.', 'Chọn B.', 'Chọn đáp án phóng đại "replace all school exams".', 'Ưu tiên suy luận khiêm tốn, sát dữ kiện.'],
  [89, 'A', 'Đáp lời giới thiệu người mới.', 'Khi được giới thiệu với người mới, đáp lịch sự: "Nice to meet you, Niran!"', 'Chọn A.', 'Chọn lời tạm biệt hoặc lạc đề.', 'Nhận diện cấu trúc "May I introduce...?"'],
  [90, 'D', 'Đáp lời khen.', 'Đáp lời khen bằng lời cảm ơn và chia sẻ ngắn gọn.', 'Chọn D.', 'Dùng "Never mind" (dành cho lời xin lỗi).', 'Khen → Thank you + chi tiết vui vẻ.'],
  [91, 'C', 'Đáp câu hỏi xin lời khuyên văn hóa.', 'Trả lời trực tiếp và khích lệ đúng phép lịch sự.', 'Chọn C.', 'Trả lời thô lỗ hoặc lạc đề.', 'Bám đúng câu hỏi "Would it be polite...?"'],
  [92, 'D', 'Đáp lời xin lỗi về lỗi văn hóa nhỏ.', 'Đáp nhẹ nhàng, thông cảm và hướng dẫn cách xử lý ("Don\'t worry about it...").', 'Chọn D.', 'Dùng "Thank you" hoặc chúc mừng sai ngữ cảnh.', 'Xin lỗi → trấn an + gợi ý nhẹ nhàng.'],
  [93, 'B', 'Sắp xếp hội thoại 4 lượt.', '(b) hỏi → (d) đáp Not yet + nhắc tới food → (a) hỏi món nào → (c) gợi ý món.', 'Chọn B.', 'Hỏi món trước khi nhắc đến đồ ăn.', 'Bám từ nối "the food there" → "Which dish".'],
  [94, 'C', 'Sắp xếp hội thoại mời tiệc.', '(b) thông báo → (a) hưởng ứng và hỏi có mang món không → (c) trả lời Yes, please và gợi ý → (d) chốt món sẽ làm.', 'Chọn C.', 'Đặt câu trả lời (c) trước câu hỏi (a).', 'Kiểm tra cặp hỏi–đáp "Should I...?" → "Yes, please".'],
  [95, 'D', 'Đáp lời cảm ơn tự nhiên.', '"My pleasure!" là cách đáp lịch sự, tự nhiên tương đương "You\'re welcome!"', 'Chọn D.', 'Chọn câu đáp lạnh lùng.', 'Ghi nhớ nhóm đáp lời cảm ơn: My pleasure / Happy to help / Anytime.'],
  [96, 'A', 'Mạch quan sát – giải thích – so sánh – nhận ra.', '(c) mở lời nhận xét phòng ấm → (d) xác nhận thói quen chủ nhà → (b) so sánh với quê mình → (a) "That explains..." tổng kết.', 'Chọn A.', 'Đặt (a) trước khi nghe giải thích (d).', '"That explains why..." chỉ xuất hiện sau lời giải thích.']
];

export const g12EnglishModule2Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `eng12-s${suffix}`,
      courseId: 'grade12:english',
      moduleId: 'eng12-m2',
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
