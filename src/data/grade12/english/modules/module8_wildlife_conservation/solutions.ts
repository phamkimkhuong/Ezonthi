import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [337, 'A', 'Nối âm phụ âm–nguyên âm.', '"turn" kết thúc bằng /n/, "off" bắt đầu bằng /ɒ/ → nối mượt /tɜːn‿ɒf/.', 'Chọn A.', 'Chọn cặp phụ âm–phụ âm.', 'Tìm cặp [phụ âm cuối] + [nguyên âm đầu].'],
  [338, 'D', 'Strong form cuối câu.', 'Từ chức năng đứng cuối câu trả lời ngắn luôn đọc dạng MẠNH /kæn/.', 'Chọn D.', 'Chọn weak form /kən/.', 'Nhớ: trợ động từ cuối câu ("Yes, I can / do / have") → luôn STRONG.'],
  [339, 'C', 'Từ chức năng vs từ nội dung.', 'Trợ động từ khuyết thiếu "must" trong câu trần thuật đọc yếu /məst/; protect và oceans là từ nội dung nên nhấn mạnh.', 'Chọn C.', 'Nhấn mạnh "must" ngang danh từ và động từ chính.', 'Từ chức năng (a, of, to, must, can) ở giữa câu đọc nhẹ.'],
  [340, 'A', 'Bẫy giới từ cuối câu.', 'Giới từ "from" đứng ở cuối câu hỏi (bị tách khỏi tân ngữ) → dùng strong form /frɒm/.', 'Chọn A.', 'Cứ thấy giới từ là mặc định weak form.', 'Giới từ bị "treo" cuối câu hỏi luôn đọc strong form.'],
  [341, 'A', 'Phân biệt nối âm.', '"save" kết thúc bằng âm phụ âm /v/ (chữ e câm!) + "an" bắt đầu bằng nguyên âm /ə/ → nối /seɪv‿ən/.', 'Chọn A.', 'Bị lừa bởi chữ "e" viết ở cuối "save".', 'Xét ÂM cuối /v/, không xét chữ viết "e" câm.'],
  [342, 'B', 'Linking /r/ trong tiếng Anh Anh.', '"more" có chữ r cuối được phát âm nối sang nguyên âm /æ/ của "animals".', 'Chọn B.', 'Không biết linking /r/.', 'Từ kết thúc bằng -r/-re + từ bắt đầu bằng nguyên âm → nghe rõ âm /r/.'],
  [343, 'D', 'Cơ chế giảm âm weak form.', 'Liên từ "and" không mang thông tin chính nên rút gọn còn /ən/ trong lời nói tự nhiên.', 'Chọn D.', 'Tưởng "and" sai chính tả.', 'Trong cụm cố định ("fish and chips", "flora and fauna"), "and" thường rút gọn /ən/.'],
  [344, 'C', 'Strong form do nhấn mạnh tương phản.', 'Khi đặt hai giới từ đối lập nhau ("TO ... not FROM"), cả hai được nhấn mạnh nên đọc strong form.', 'Chọn C.', 'Dùng quy tắc weak form mặc định bỏ qua tương phản.', 'Contrastive stress luôn chuyển weak form → strong form.'],
  [345, 'D', 'Từ vựng lõi habitat.', 'natural habitat = môi trường sống tự nhiên của loài vật.', 'Chọn D.', 'Chọn nhầm từ của các chủ đề khác.', 'Collocation quen thuộc: destroy/protect natural habitat.'],
  [346, 'C', 'Phân biệt endangered và extinct.', 'Loài vẫn còn ít cá thể nhưng đứng trước nguy cơ tuyệt chủng = endangered.', 'Chọn C.', 'Nhầm với domestic (thuần hóa/nội địa).', 'Ghi nhớ thang: vulnerable → endangered → extinct.'],
  [347, 'B', 'Từ vựng poaching.', 'poaching = săn bắt trái phép động vật hoang dã.', 'Chọn B.', 'Không nhớ nghĩa poaching.', 'Từ khóa "rangers patrol / illegal ... of pangolins".'],
  [348, 'C', 'Phân biệt released vs captured.', 'Rùa bình phục xong thì thả về biển (released into the wild/waters).', 'Chọn C.', 'Chọn ngược nghĩa "captured" (bắt giữ).', 'Đọc cụm "recovered from its injury".'],
  [349, 'A', 'Danh từ biodiversity.', 'Đa dạng loài sinh vật = biodiversity.', 'Chọn A.', 'Nhầm nghĩa các danh từ trừu tượng.', 'Từ khóa "thousands of fish and invertebrates".'],
  [350, 'B', 'Cụm in captivity.', 'in captivity = trong môi trường nuôi nhốt bảo tồn.', 'Chọn B.', 'Không hiểu nghĩa captivity.', 'Đối lập: in captivity ↔ in the wild.'],
  [351, 'B', 'Từ vựng sanctuary.', 'wildlife sanctuary = khu bảo tồn/trung tâm cứu hộ động vật hoang dã.', 'Chọn B.', 'Nhầm warehouse (nhà kho).', 'Dấu hiệu "rescued bears live safely".'],
  [352, 'D', 'Tính từ marine.', 'Hệ sinh thái biển (dolphins, drifting nets) = marine ecosystems.', 'Chọn D.', 'Chọn desert/alpine sai môi trường.', 'Ghi cụm: marine life / marine conservation.'],
  [353, 'C', 'unless = nếu không.', 'Nếu nạn phá rừng KHÔNG dừng lại, chim sẽ biến mất → unless.', 'Chọn C.', 'Nhầm với as long as (miễn là).', 'Kiểm tra vế điều kiện: phá rừng dừng lại = điều tích cực cần xảy ra để tránh thảm họa → unless.'],
  [354, 'C', 'provided that = với điều kiện là.', 'Được vào miễn là giữ yên lặng → provided that.', 'Chọn C.', 'Chọn unless ngược nghĩa.', 'Nếu đổi thành "if" mà đúng nghĩa → chọn provided that / as long as.'],
  [355, 'D', 'in case = phòng khi.', 'Mang thêm nước để phòng khi buổi tuần tra kéo dài hơn dự kiến → in case.', 'Chọn D.', 'Nhầm với unless.', 'in case = hành động chuẩn bị trước cho một khả năng.'],
  [356, 'B', 'Bẫy phủ định kép & thừa will sau unless.', 'Sau unless phải là khẳng định hiện tại đơn ("act quickly").', 'Chọn B.', 'Dùng "unless ... do not" hoặc "unless ... will".', 'Unless KHÔNG BAO GIỜ đi với not hay will.'],
  [357, 'B', 'Chuyển If...not → Unless.', 'Bỏ "doesn\'t", chia động từ khẳng định ngôi 3 số ít "funds".', 'Chọn B.', 'Quên thêm -s cho "funds" sau khi bỏ doesn\'t.', 'Khi bỏ doesn\'t, nhớ chia lại đuôi -s/-es cho động từ chính.'],
  [358, 'A', 'as long as + hiện tại đơn.', 'Tiếp tục theo dõi miễn là thời tiết còn yên → as long as.', 'Chọn A.', 'Dùng "otherwise" sai cú pháp mệnh đề.', 'as long as = miễn là.'],
  [359, 'A', 'Đọc hiểu tương đương "only if".', '"survives only if locals support" = nếu dân địa phương KHÔNG ủng hộ (Unless), khu bảo tồn sẽ không trụ được.', 'Chọn A.', 'Chọn nhầm vế ngược logic.', 'Quy tắc logic: A only if B ↔ Unless B, not A.'],
  [360, 'D', 'Cụm điều kiện học thuật Assuming that.', 'Giả sử rằng mức phạt nghiêm được thực thi đều đặn → Assuming that.', 'Chọn D.', 'Bỏ qua từ "that" phía sau chỗ trống.', 'Các liên từ điều kiện đi với "that": provided that, assuming that, on condition that.'],
  [361, 'C', 'So sánh ngang bằng as...as.', 'Khung cố định: as + adj + as.', 'Chọn C.', 'Dùng "than" hoặc "like".', 'Trước có "as" → sau luôn là "as".'],
  [362, 'C', 'So sánh hơn + than.', 'Thấy "far more effectively" → nối bằng "than".', 'Chọn C.', 'Nhầm sang "as".', 'So sánh hơn (-er / more / less) đi cùng "than".'],
  [363, 'D', 'So sánh không bằng not as...as.', 'Cấu trúc phủ định "not as + adj + as".', 'Chọn D.', 'Dùng "not more ... as".', 'Cặp chuẩn: not as ... as (hoặc not so ... as).'],
  [364, 'D', 'Bẫy so sánh gấp bội.', 'Cấu trúc chuẩn học thuật: twice / three times + as + adj + as.', 'Chọn D.', 'Viết "twice wider as" sai ngữ pháp.', 'Phía sau số lần (twice, half, three times) dùng khung as ... as.'],
  [365, 'A', 'Từ nhấn mạnh trước so sánh hơn.', 'Dùng "much / far / a lot / slightly" trước tính/trạng từ so sánh hơn ("less").', 'Chọn A.', 'Dùng "very" trước "less".', 'Cấm dùng "very" trước dạng so sánh hơn; thay bằng much / far.'],
  [366, 'B', 'Nhấn mạnh so sánh bằng "just as...as".', '"just as + adj + as" = nguy hiểm y hệt như.', 'Chọn B.', 'Dùng "just so ... as" trong câu khẳng định.', 'Câu khẳng định dùng "just as ... as" (không dùng so).'],
  [367, 'A', 'So sánh số lượng "fewer ... than".', '"fewer" là dạng so sánh hơn của "few" → đi kèm "than".', 'Chọn A.', 'Nhầm "fewer" là so sánh bằng.', 'Chú ý: fewer/more/less + N + THAN.'],
  [368, 'B', 'Mệnh đề so sánh hơn đầy đủ với trợ động từ could.', 'Có trạng từ so sánh hơn "more clearly" → nối mệnh đề bằng "than".', 'Chọn B.', 'Dùng "as" vì thấy có mệnh đề dài theo sau.', 'Bỏ qua độ dài câu, chỉ bám từ khóa so sánh hơn "more clearly".'],
  [369, 'B', 'Định nghĩa trực tiếp.', 'Đọc cụm "connecting separated reserves so animals can roam safely".', 'Chọn B.', 'Chọn đáp án trái ngược mục đích.', 'Mệnh đề sau "so" luôn nêu mục tiêu.'],
  [370, 'D', 'Đọc hiểu giải pháp bền vững.', 'Vừa giảm săn trộm vừa tạo thu nhập ổn định cho người dân.', 'Chọn D.', 'Bỏ sót nửa sau "while giving families steady income".', 'Để ý cấu trúc song song "while + lợi ích thứ hai".'],
  [371, 'C', 'Đọc hiểu cơ chế "disorient".', 'Ánh sáng khách sạn khiến rùa con bò ngược vào đường bộ thay vì ra biển.', 'Chọn C.', 'Đoán nhầm rùa trưởng thành.', 'Từ khóa "newly hatched", "inland toward roads".'],
  [372, 'B', 'Quan hệ nhân quả chuỗi thức ăn.', 'Có sói trở lại → hươu không gặm hết cây non → thảm thực vật ven suối phục hồi.', 'Chọn B.', 'Đảo ngược vai trò của hươu và sói.', 'Lần theo chuỗi sau chữ "because".'],
  [373, 'D', 'Bẫy từ "stabilised".', 'Ổn định ở ~90 cá thể nhưng vẫn cực kỳ mong manh ("critically fragile").', 'Chọn D.', 'Đọc thấy ổn định rồi chọn không cần bảo vệ.', 'Luôn đọc tới hết mệnh đề sau "though".'],
  [374, 'A', 'Điều kiện sau "only when".', 'Cần hai điều kiện: giới hạn lượng khách (capped) và lợi nhuận tài trợ tuần tra bảo vệ.', 'Chọn A.', 'Bỏ qua cụm "capped" và "rather than".', 'Cắt đôi hai vế: đúng = vế đầu; sai = vế sau "rather than".'],
  [375, 'D', 'Hiểu khái niệm sinh thái qua ngữ cảnh.', 'Bảo vệ hổ gián tiếp che chở hàng chục loài khác cùng chung khu rừng.', 'Chọn D.', 'Dịch nghĩa đen chữ "umbrella".', 'Chú ý động từ "indirectly safeguards dozens of smaller...".'],
  [376, 'C', 'Từ đồng nghĩa ngữ cảnh.', 'Phát hiện tiếng cưa máy và báo động/cảnh báo trạm kiểm lâm → warn.', 'Chọn C.', 'Chọn nhầm từ trái nghĩa.', 'Liên hệ ngữ cảnh ngăn chặn chặt phá rừng kịp thời.'],
  [377, 'A', 'Threat → Action → Outcome.', 'Nguy cơ (b) → Biện pháp "Therefore" (a) → Kết quả "Thanks to that effort" (c).', 'Chọn A.', 'Đặt "that effort" trước hành động.', 'Kiểm tra cặp từ nối Therefore → Thanks to that effort.'],
  [378, 'C', 'Topic → First → Second.', 'Mở ý hợp tác (c) → First (a) → Second (b).', 'Chọn C.', 'Đặt (c) sau "those fields" ở (b).', 'Cụm "those fields" phải đi sau "feeding pond".'],
  [379, 'B', 'Tương phản → Hậu quả → Kết luận cân bằng.', 'Xu hướng chung (b) → đối lập "Yet" (a) → lý do côn trùng quan trọng (d) → tổng kết cả hai (c).', 'Chọn B.', 'Đặt câu kết (c) trước dẫn chứng (d).', 'Chú ý cặp ý: famous mammals (b) ↔ smaller creatures (a, d) → both (c).'],
  [380, 'B', 'Nhận ra vấn đề → Hội đồng xử lý → Người dân hưởng ứng → Kết quả.', 'Phát hiện (b) → "In response" (d) → người dân cùng làm (a) → kết quả (c).', 'Chọn B.', 'Đặt kết quả trước khi người dân hành động.', 'Theo đúng dòng thời gian: Realised → In response → Soon → As a result.'],
  [381, 'D', 'Quy chiếu "Such ghost gear" và "These simple swaps".', 'Giới thiệu lưới bỏ (b) → "Such ghost gear" (d) → giải pháp "Thankfully" (c) → kết quả "These simple swaps" (a).', 'Chọn D.', 'Đặt "These simple swaps" trước câu giải pháp (c).', 'Kiểm tra hai mỏ neo quy chiếu: Such ghost gear = nets; These simple swaps = collect & trade.'],
  [382, 'C', 'Topic → For instance → Similarly → Together, both.', 'Câu chủ đề (b) → san hô (c) → "Similarly" rừng ngập mặn (a) → "both habitats" (d).', 'Chọn C.', 'Đặt "Similarly" lên trước "For instance".', 'Cặp chuẩn: For instance → Similarly → Together, both.'],
  [383, 'A', 'Hành vi → Thiếu hiểu biết → Kết luận cấm chưa đủ → Giáo dục.', 'Hành vi mua san hô (c) → không biết tác hại (d) → "Thus" (a) → giải pháp "this knowledge gap" (b).', 'Chọn A.', 'Chèn (b) trước (a) làm mất chuỗi logic.', 'Cụm "this knowledge gap" khép lại sau (d)+(a).'],
  [384, 'A', 'Cứu hộ → Huấn luyện trước thả → 6 tháng sau → Kết luận.', 'Chữa trị (b) → "Before release" (d) → "Six months later" (a) → "That signal" (c).', 'Chọn A.', 'Đặt "That signal" trước câu nhắc tới "GPS collar".', 'Mỏ neo: GPS collar showed (a) → That signal (c).']
];

export const g12EnglishModule8Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `eng12-s${suffix}`,
      courseId: 'grade12:english',
      moduleId: 'eng12-m8',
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
