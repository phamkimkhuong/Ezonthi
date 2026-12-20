import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [289, 'D', 'Wh-question → xuống giọng.', 'Câu hỏi có từ để hỏi Wh- ("Where...") kết thúc bằng ngữ điệu xuống (↘).', 'Chọn D.', 'Nhầm mọi câu hỏi đều lên giọng.', 'Mẹo nhanh: Wh- → ↘; Yes/No → ↗.'],
  [290, 'C', 'Yes/No question → lên giọng.', 'Câu hỏi Yes/No thông thường đi lên ở cuối câu (↗) để chờ xác nhận.', 'Chọn C.', 'Chọn xuống giọng nhầm với câu khẳng định.', 'Bắt đầu bằng Is/Do/Can/Have... → ↗.'],
  [291, 'C', 'Câu trần thuật hoàn chỉnh.', 'Câu khẳng định kết thúc chắc chắn dùng ngữ điệu xuống (↘).', 'Chọn C.', 'Dùng lên giọng kiểu ngập ngừng.', 'Câu trần thuật trung tính luôn kết thúc bằng ↘.'],
  [292, 'D', 'Câu hỏi lựa chọn (A or B).', 'Lựa chọn trước "or" lên giọng (↗), lựa chọn cuối cùng xuống giọng (↘) báo hiệu hết phương án.', 'Chọn D.', 'Lên giọng ở cả hai vế như Yes/No.', 'Cấu trúc lựa chọn đóng: Option 1 ↗ or Option 2 ↘.'],
  [293, 'A', 'Liệt kê danh sách đóng.', 'Các mục chưa cuối lên giọng (↗); mục cuối cùng "culture" xuống giọng (↘).', 'Chọn A.', 'Lên giọng ở cả mục cuối.', 'Hết danh sách = xuống giọng.'],
  [294, 'D', 'Câu hỏi đuôi (tag question) thực sự hỏi.', 'Không chắc chắn, cần người nghe xác nhận → tag question LÊN giọng (↗).', 'Chọn D.', 'Tưởng mọi câu hỏi đuôi đều xuống giọng.', 'Hỏi thật → ↗; rủ rê / mong đồng tình → ↘.'],
  [295, 'C', 'Câu mệnh lệnh (imperative).', 'Câu mệnh lệnh hướng dẫn ("Check...") thường đi xuống ở cuối (↘); 3 câu kia là Yes/No (↗).', 'Chọn C.', 'Nhầm lời khuyên mệnh lệnh với câu hỏi lịch sự.', 'Mệnh lệnh trung tính luôn mang ngữ điệu ↘.'],
  [296, 'A', 'Tag question mang tính xác nhận hiển nhiên.', 'Điều ai cũng thấy rõ nên không hỏi thông tin mới → xuống giọng (↘).', 'Chọn A.', 'Chọn lên giọng vì có dấu chấm hỏi.', 'Dấu chấm hỏi không quyết định ↗/↘ bằng mục đích người nói.'],
  [297, 'B', 'Động từ fact-check.', 'fact-check = kiểm tra độ xác thực của thông tin.', 'Chọn B.', 'Nhầm publish (xuất bản).', 'Từ khóa "against trusted news agencies".'],
  [298, 'C', 'Nhận diện clickbait.', 'clickbait = tiêu đề giật gân câu lượt nhấp.', 'Chọn C.', 'Chọn documentary (phim tài liệu).', 'Đặc điểm clickbait: kích thích tò mò quá mức.'],
  [299, 'B', 'Cụm digital footprint.', 'digital footprint = dấu vết số lưu lại trên mạng.', 'Chọn B.', 'Chọn sai collocation.', 'Ghi nhớ: leave/manage your digital footprint.'],
  [300, 'D', 'Từ vựng bias vs neutrality.', 'Trình bày phiến diện, che giấu thông tin trái chiều = bias (thiên lệch).', 'Chọn D.', 'Nhầm với neutrality (trung lập).', 'Từ khóa "only one side".'],
  [301, 'A', 'Động từ broadcast.', 'broadcast live = phát sóng trực tiếp.', 'Chọn A.', 'Nhầm subscribe (đăng ký theo dõi).', 'Đi với "live to ... viewers" → broadcast.'],
  [302, 'A', 'Danh từ credibility.', 'credibility = độ tin cậy, uy tín học thuật.', 'Chọn A.', 'Không nhớ nghĩa credibility.', 'Kiểm tra "author\'s credentials" để đánh giá credibility.'],
  [303, 'B', 'Danh từ hợp ngữ cảnh tin giả.', 'Tin đồn lan nhanh gây ra sự hoang mang/nhầm lẫn (confusion).', 'Chọn B.', 'Chọn từ tích cực accuracy/harmony.', 'Kiểm tra nghĩa tiêu cực của "rumours" và "unnecessary".'],
  [304, 'B', 'Thuật ngữ an toàn mạng.', '"mute abusive accounts" là cách đối phó với bắt nạt trực tuyến (cyberbullying).', 'Chọn B.', 'Nhầm với advertising (quảng cáo).', 'Gắn cặp: abusive accounts → cyberbullying.'],
  [305, 'D', 'Giả định trái thực tế sau as if.', 'Thực tế cô ấy bình tĩnh ("smiled calmly") → giả định dùng were.', 'Chọn D.', 'Chọn "is" không để ý "though she smiled calmly".', 'Trái hiện tại sau as if / as though → were / V2.'],
  [306, 'B', 'Tình huống có thật/khả năng cao.', 'Nhìn mây đen thực tế → có khả năng sắp mưa → giữ thì hiện tại tiếp diễn (is coming).', 'Chọn B.', 'Lùi thì máy móc cứ thấy as if là chia quá khứ.', 'Có dấu hiệu thực tế rõ ràng trước mắt → không lùi thì.'],
  [307, 'C', 'Liên từ chỉ cách thức.', 'Mệnh đề sau miêu tả cách đăng bài giả dạng → as though.', 'Chọn C.', 'Nhầm với so that (mục đích).', 'as if / as though = như thể là.'],
  [308, 'D', 'Giả định trái quá khứ sau as if.', 'Giả định "như thể đã viết nhiều năm trước đó" (trái sự thật quá khứ) → QKHT (had written).', 'Chọn D.', 'Chia hiện tại "writes".', 'Mức lùi thì: trái hiện tại → QKĐ; trái quá khứ → QKHT.'],
  [309, 'C', 'Chuẩn học thuật as if + mệnh đề.', '"as if + S + had V3" đúng cả phong cách trang trọng lẫn ngữ pháp.', 'Chọn C.', 'Dùng "so if" không tồn tại.', 'Kiểm tra dạng động từ đầy đủ trong mệnh đề sau as if.'],
  [310, 'D', 'Giả định/suy đoán về đêm qua.', 'Nói về sự việc đêm qua ("all night") → chia QKĐ "stayed up".', 'Chọn D.', 'Chọn thì tương lai.', 'Chú ý trạng từ thời gian "all night" gắn với kết quả mệt hiện tại.'],
  [311, 'B', 'Ẩn dụ trái thực tế sau as if.', 'Thời gian không thực sự đứng yên → giả định trái hiện tại → stood (V2).', 'Chọn B.', 'Chia hiện tại "stands".', 'Mệnh đề so sánh ẩn dụ trái thực tế dùng V2/were.'],
  [312, 'A', 'Giả định phê phán cách hành xử.', 'Họ vội vã đăng như thể độ chính xác chẳng có nghĩa gì (trái chuẩn mực) → meant.', 'Chọn A.', 'Nhầm V2 của mean (meant).', 'Ghi nhớ: mean – meant – meant.'],
  [313, 'C', 'so + adj + that.', 'Ngay sau chỗ trống chỉ có tính từ "moving" (không có danh từ) → so.', 'Chọn C.', 'Chọn such.', 'Có danh từ cuối cụm → such; chỉ adj/adv → so.'],
  [314, 'A', 'such + a/an + adj + N + that.', 'Có "an engaging podcast" (cụm danh từ số ít) → such.', 'Chọn A.', 'Chọn so ("so an engaging...").', 'Thấy a/an + adj + N → luôn chọn SUCH.'],
  [315, 'C', 'so many + danh từ số nhiều.', '"comments" đếm được số nhiều → bắt buộc dùng "so many".', 'Chọn C.', 'Viết "such many" hoặc "so much".', 'Ghi nhớ: so many / so few / so much / so little (KHÔNG dùng such).'],
  [316, 'B', 'Bẫy danh từ không đếm được "information".', '"information" không đếm được → dùng "such" (KHÔNG có "a").', 'Chọn B.', 'Thêm "a" theo thói quen tiếng Việt "một thông tin".', 'Danh từ không đếm được (news, advice, information, feedback) → bỏ a/an.'],
  [317, 'B', 'so + adv + that.', '"rapidly" là trạng từ → dùng "so".', 'Chọn B.', 'Chọn "very ... that" sai cấu trúc.', '"very" không bắt cặp với "that".'],
  [318, 'A', 'Chuyển đổi so → such.', '"headline" đếm được số ít → "such a misleading headline that...".', 'Chọn A.', 'Quên mạo từ "a" trước danh từ số ít.', 'Kiểm tra đếm được số ít: phải có a/an.'],
  [319, 'A', 'so little + danh từ không đếm được.', 'Trước "little + evidence" phải dùng "so" (không dùng such).', 'Chọn A.', 'Chọn "such little" nhầm với "a little".', 'Với lượng từ many/much/few/little trước N → luôn dùng SO.'],
  [320, 'D', 'Danh từ số nhiều sau such.', '"clear examples" là cụm danh từ số nhiều → "such clear examples" (không có "a").', 'Chọn D.', 'Dùng "such a" cho danh từ số nhiều.', 'Số nhiều: such + adj + Ns + that (bỏ a/an).'],
  [321, 'A', 'Nhận diện thủ thuật tin cũ đội lốt tin mới.', 'Tin cũ từ nhiều năm trước bị phát tán lại ("recycled") để gây hoảng loạn.', 'Chọn A.', 'Hiểu nghĩa đen "recycled paper".', 'Từ khóa "check the date" và "old news".'],
  [322, 'A', 'Định nghĩa trực tiếp lateral reading.', '"leave an unfamiliar site ... search what independent sources say".', 'Chọn A.', 'Chọn ngược nghĩa ở lại đọc mãi trang chủ.', 'Đọc vế giải thích đứng sau dấu hai chấm.'],
  [323, 'C', 'Hệ quả của buồng vang thông tin.', 'Chỉ thấy ý kiến giống mình → hạn chế tiếp cận góc nhìn đa chiều.', 'Chọn C.', 'Chọn đáp án kỹ thuật phần cứng không liên quan.', 'Đối chiếu "only see opinions matching what they already believe".'],
  [324, 'A', 'Phân biệt nội dung tài trợ và báo chí độc lập.', '"paid for by brands to showcase products favourably" = quảng cáo trả phí.', 'Chọn A.', 'Đọc lướt bỏ qua "unlike".', 'Ghi chú mối tương phản: independent vs sponsored.'],
  [325, 'B', 'Bẫy ngộ nhận lượt chia sẻ = độ thật.', '"measure emotional reaction, not accuracy" → đừng mặc định bài viral là bài đúng.', 'Chọn B.', 'Hiểu ngược rằng bài bình tĩnh luôn lan nhanh hơn.', 'Chú ý cụm "not accuracy".'],
  [326, 'B', 'Mục đích tách mục tin tức và bình luận.', '"so readers can distinguish verified facts from personal commentary".', 'Chọn B.', 'Không nắm được cấu trúc "so ... can distinguish A from B".', 'Mệnh đề sau "so" luôn nêu mục tiêu.'],
  [327, 'A', 'Ứng dụng kiểm chứng ảnh.', 'Kiểm tra ảnh lũ lụt có thực sự đúng nơi và đúng thời điểm hay không.', 'Chọn A.', 'Chọn lợi ích chỉnh sửa ảnh không có trong bài.', 'Từ khóa "reveals whether ... actually taken ...".'],
  [328, 'B', 'Từ đồng nghĩa ngữ cảnh báo chí.', '"visible corrections" = bản đính chính công khai dễ thấy → open and noticeable.', 'Chọn B.', 'Chọn secret/deleted trái nghĩa minh bạch.', 'Đọc cụm "Transparent editors" và "strengthening ... trust".'],
  [329, 'B', 'Hội thoại kiểm chứng tin đồn.', 'Hỏi (a) → đáp Not yet (b) → đề xuất kiểm chứng cùng nhau (c).', 'Chọn B.', 'Xếp lời đề nghị trước câu trả lời.', 'Bám cặp hỏi "Did you check...?" → "Not yet".'],
  [330, 'D', 'Nguyên nhân → Hệ quả → Lời khuyên.', 'Thiết kế mạng xã hội (b) → hạn chế (c) → kết luận hành động (a).', 'Chọn D.', 'Đặt "Consequently" ở giữa.', 'Mạch logic: Thực tế → Vấn đề → Giải pháp.'],
  [331, 'D', 'Phản biện tin thiên lệch.', 'Nhận xét (a) → hỏi lý do (b) → đưa bằng chứng (c) → đồng tình "Good catch" (d).', 'Chọn D.', 'Chèn câu hỏi (b) sai chỗ.', '"Good catch" luôn phản hồi ngay sau bằng chứng ở (c).'],
  [332, 'C', 'Hướng dẫn 3 bước.', 'Mở đầu "three-step habit" (c) → First (a) → Next (b) → Finally (d).', 'Chọn C.', 'Xáo trộn thứ tự First – Next – Finally.', 'Chủ đề nêu số bước đứng đầu.'],
  [333, 'D', 'Lượt hỏi–đáp podcast.', 'Chào + hỏi nguồn gốc (a) → kể nguyên nhân (b) → hỏi quy trình gửi bài (c) → giải đáp (d).', 'Chọn D.', 'Đặt câu trả lời (d) trước câu hỏi (c).', 'Đọc liền từng cặp câu hỏi – trả lời tương ứng.'],
  [334, 'C', 'Thông báo chuyển đổi phát thanh.', 'Tin chính (b) → lý do "the change" (c) → ngoại lệ "However" (d) → tiện ích bổ sung "still access" (a).', 'Chọn C.', 'Đặt "the change" trước khi nêu sự thay đổi.', '"the change" ở (c) chỉ trực tiếp "shifting to a podcast format" ở (b).'],
  [335, 'C', 'Luận điểm – lý giải – hành động – cảnh báo ngược.', 'Chủ đề (b) → thực tế mỗi báo chọn góc nhìn (c) → so sánh "them" (d) → rủi ro nếu không làm "Without..." (a).', 'Chọn C.', 'Đặt "them" trước "several credible news outlets".', 'Kiểm tra tham chiếu: Each publication → Comparing them.'],
  [336, 'D', 'Thực trạng → Thói quen sai → Giải pháp → Tổng kết.', 'Cài đặt mặc định (b) → lỗi người dùng bỏ qua "this menu" (d) → lợi ích rà soát (c) → "In short" (a).', 'Chọn D.', 'Tách (b) khỏi "this menu" ở (d).', 'Cụm "In short" luôn đặt cuối cùng.']
];

export const g12EnglishModule7Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `eng12-s${suffix}`,
      courseId: 'grade12:english',
      moduleId: 'eng12-m7',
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
