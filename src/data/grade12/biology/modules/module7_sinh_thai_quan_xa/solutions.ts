import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [305, 'A', 'Nhận diện loài ưu thế.', 'Loài có số lượng cá thể nhiều, sinh khối lớn và hoạt động mạnh chi phối điều kiện sống gọi là loài ưu thế.', 'Chọn A.', 'Nhầm loài ưu thế với loài chủ chốt.', 'Ưu thế = số lượng/sinh khối lớn; Chủ chốt = ít nhưng kiểm soát mạnh.'],
  [306, 'D', 'Nhận diện loài đặc trưng.', 'Loài đặc trưng giúp phân biệt quần xã này với các quần xã khác.', 'Chọn D.', 'Nhầm với loài ngoại lai xâm hại.', 'Đặc trưng = dấu hiệu nhận diện riêng của quần xã.'],
  [307, 'C', 'Ý nghĩa phân tầng thẳng đứng.', 'Phân tầng giúp các loài thực vật và động vật khai thác không gian và ánh sáng hiệu quả nhất.', 'Chọn C.', 'Cho rằng phân tầng làm tăng cạnh tranh.', 'Phân tầng không gian = chia sẻ tài nguyên → tăng đa dạng.'],
  [308, 'B', 'Bẫy phân biệt loài chủ chốt vs ưu thế.', 'Loài chủ chốt kiểm soát cấu trúc quần xã qua mạng lưới dinh dưỡng dù số lượng/sinh khối không cao nhất.', 'Chọn B.', 'Chọn loài ưu thế vì thấy vai trò quan trọng.', 'Từ khóa: số lượng ít + mất nó là quần xã sụp đổ ⇒ chủ chốt!'],
  [309, 'C', 'Quy luật ổn định quần xã.', 'Lưới thức ăn nhiều nhánh tạo nhiều nguồn thay thế khi 1 loài suy giảm.', 'Chọn C.', 'Nghĩ ít loài dễ quản lí nên ổn định hơn.', 'Đa dạng cao → tính ổn định và khả năng phục hồi cao.'],
  [310, 'B', 'Quy luật phân bố đa dạng theo vĩ độ.', 'Điều kiện nhiệt, ẩm, ánh sáng thuận lợi quanh năm ở nhiệt đới tạo ra độ đa dạng cao nhất trên Trái Đất.', 'Chọn B.', 'Đảo ngược cực ↔ xích đạo.', 'Cực (thấp) → Ôn đới → Nhiệt đới (cao nhất).'],
  [311, 'B', 'Cơ chế bùng phát loài ngoại lai.', 'Thiếu kẻ thù tự nhiên (thiên địch) kìm hãm khiến loài ngoại lai nhanh chóng lấn át loài bản địa.', 'Chọn B.', 'Tưởng loài ngoại lai không có khả năng cạnh tranh.', 'Loài ngoại lai xâm hại là nguyên nhân lớn làm suy giảm đa dạng sinh học.'],
  [312, 'D', 'Ứng dụng khống chế sinh học.', 'Thiên địch kiểm soát quần thể loài gây hại ở mức thấp mà không gây ô nhiễm hóa chất.', 'Chọn D.', 'Nhầm với ức chế–cảm nhiễm.', 'Khống chế sinh học ↔ dùng thiên địch tự nhiên.'],
  [313, 'B', 'Nhận diện cộng sinh.', 'Vi khuẩn cung cấp nguồn đạm hữu cơ cho cây, cây cung cấp nơi ở và đường cho vi khuẩn (+,+ gắn bó chặt chẽ).', 'Chọn B.', 'Nhầm với kí sinh.', 'Cả hai cùng lợi & gắn bó chặt → cộng sinh.'],
  [314, 'A', 'Nhận diện ức chế–cảm nhiễm.', 'Một loài (tảo) vô tình gây hại cho loài khác (cá) qua chất tiết độc hại (0,-).', 'Chọn A.', 'Nhầm với cạnh tranh hoặc ăn thịt.', 'Từ khóa: tiết chất độc làm hại loài khác (0, -) → ức chế–cảm nhiễm.'],
  [315, 'D', 'Phân biệt hợp tác vs cộng sinh.', 'Cả hai cùng lợi (+,+) nhưng KHÔNG bắt buộc gắn bó suốt đời ⇒ hợp tác.', 'Chọn D.', 'Nhầm với cộng sinh.', 'Bắt buộc = cộng sinh; Không bắt buộc = hợp tác.'],
  [316, 'A', 'So sánh tầm gửi vs phong lan.', 'Tầm gửi lấy chất dinh dưỡng gây hại vật chủ (kí sinh); phong lan chỉ nhờ giá thể (hội sinh).', 'Chọn A.', 'Gộp chung mọi cây sống bám là kí sinh.', 'Kiểm tra có hút chất dinh dưỡng của vật chủ hay không!'],
  [317, 'C', 'Bảng dấu cạnh tranh (-, -).', 'Cả hai đều mất năng lượng và bị hạn chế tăng trưởng khi giành cùng nguồn sống giới hạn.', 'Chọn C.', 'Nhầm với ức chế–cảm nhiễm (0, -).', '(-, -) duy nhất là cạnh tranh.'],
  [318, 'D', 'So sánh kí sinh vs ăn thịt.', 'Kí sinh sống nhờ lâu dài trên/trong vật chủ; loài ăn thịt săn bắt và giết chết con mồi trực tiếp.', 'Chọn D.', 'Đồng nhất hoàn toàn hai quan hệ (+,-).', 'Cùng dấu (+,-) nhưng khác kích thước và số phận tức thời của vật chủ/con mồi.'],
  [319, 'A', 'Suy luận thực nghiệm cạnh tranh.', 'Loài này giảm khi bị khống chế làm loài kia bung lên ⇒ ban đầu chúng kìm hãm nhau do giành chung nguồn thức ăn.', 'Chọn A.', 'Nhầm với cộng sinh.', 'Giải phóng 1 loài làm loài kia tăng → bằng chứng cạnh tranh.'],
  [320, 'C', 'Ứng dụng quan hệ cộng sinh ở người.', 'Cả vi sinh vật đường ruột lẫn con người đều hưởng lợi gắn bó mật thiết (+,+).', 'Chọn C.', 'Nghĩ vi khuẩn nào trong ruột cũng là kí sinh.', 'Cân biệt vi khuẩn có lợi (cộng sinh) vs giun sán/vi khuẩn gây bệnh (kí sinh).'],
  [321, 'B', 'Phân biệt bậc tiêu thụ vs bậc dinh dưỡng.', 'Cỏ (cấp 1) → Châu chấu (TT bậc 1, cấp 2) → Ếch (TT bậc 2, cấp 3).', 'Chọn B.', 'Đánh đồng tiêu thụ bậc 2 với cấp 2.', 'Công thức: Cấp dinh dưỡng = Bậc tiêu thụ + 1.'],
  [322, 'A', 'Vai trò SV phân giải.', 'Vi khuẩn và nấm khép kín chu trình vật chất trong hệ sinh thái.', 'Chọn A.', 'Nhầm với sinh vật sản xuất.', 'SV sản xuất (tổng hợp) ↔ SV phân giải (trả lại vô cơ).'],
  [323, 'A', 'Đặc tính tháp năng lượng.', 'Mỗi bậc dinh dưỡng mất đi ~90% năng lượng nên bậc trên luôn nhỏ hơn bậc dưới.', 'Chọn A.', 'Nghĩ tháp sinh khối luôn xuôi.', 'Hệ sinh thái nước có thể có tháp sinh khối đảo ngược, nhưng tháp năng lượng thì KHÔNG.'],
  [324, 'D', 'Bẫy năng lượng có tuần hoàn không.', 'Nếu năng lượng tuần hoàn được thì sinh giới không cần nguồn sáng Mặt Trời liên tục; thực tế năng lượng đi 1 chiều!', 'Chọn D.', 'Cho rằng năng lượng quay lại được SV sản xuất.', 'Vật chất: TUẦN HOÀN; Năng lượng: MỘT CHIỀU!'],
  [325, 'A', 'Giải thích tháp sinh khối đảo ngược.', 'Sinh khối đo tại 1 thời điểm (standing crop); tảo đơn bào sinh sản liên tục bù đắp tức thời cho vật ăn nó.', 'Chọn A.', 'Tưởng tháp đảo ngược vi phạm định luật bảo toàn năng lượng.', 'Sản lượng năng lượng cả năm của tảo vẫn vượt xa động vật phù du.'],
  [326, 'D', 'Giới hạn độ dài chuỗi thức ăn.', 'Năng lượng giảm theo lũy thừa $0{,}1^{n-1}$ nên tới bậc 6 chỉ còn ~0,001% năng lượng ban đầu.', 'Chọn D.', 'Không gắn được với hao hụt năng lượng.', 'Thất thoát ~90%/bậc là nguyên nhân giới hạn bậc dinh dưỡng.'],
  [327, 'D', 'Phân biệt hai loại chuỗi thức ăn.', 'Chuỗi 1 mở đầu bằng SV sản xuất (cỏ, tảo); chuỗi 2 mở đầu bằng mùn bã hữu cơ/SV ăn mùn bã (giun đất).', 'Chọn D.', 'Gọi mùn bã là SV sản xuất.', 'Chú ý mắt xích đầu tiên của chuỗi thức ăn.'],
  [328, 'B', 'Tích tụ sinh học qua lưới thức ăn.', 'Chất độc không phân hủy, không bài tiết tích tụ dần qua mỗi lần ăn nên bậc càng cao nồng độ càng cực đại.', 'Chọn B.', 'Tưởng thực vật đáy chuỗi tích độc cao nhất.', 'Năng lượng GIẢM dần lên đỉnh; chất độc khó phân hủy TĂNG dần lên đỉnh!'],
  [329, 'C', 'Áp dụng công thức hiệu suất.', '$H = \\frac{4 \\times 10^4}{5 \\times 10^5} \\times 100\\% = 8\\%$.', 'Chọn C.', 'Chia ngược tử mẫu.', 'Bậc trên chia bậc dưới liền kề × 100%.'],
  [330, 'D', 'Chuyển qua 2 bước (cấp 1 → 2 → 3).', 'Cấp 1 ($10^6$) → TT bậc 1 / cấp 2 ($10^5$) → TT bậc 2 / cấp 3 ($10^4$ kJ).', 'Chọn D.', 'Chỉ nhân 10% một lần.', 'SV tiêu thụ bậc 2 = bậc dinh dưỡng cấp 3 (qua 2 mũi tên!).'],
  [331, 'B', 'Sâu → Ếch → Rắn (2 lần 10%).', 'Sâu (TT bậc 1) = $50\\,000$ → Ếch = $5000$ → Rắn = $500$ kcal.', 'Chọn B.', 'Lấy nhầm 3 lần 10% tưởng sâu là cấp 1.', 'Đếm số mũi tên TỪ đại lượng đề cho TỚI đại lượng cần tìm.'],
  [332, 'A', 'Đặc điểm lưới thức ăn thực tế.', 'Các loài ăn tạp/thịt thường đứng ở các bậc dinh dưỡng khác nhau tùy nhánh chuỗi đang xét.', 'Chọn A.', 'Cố định 1 loài = 1 bậc duy nhất.', 'Lưới thức ăn cho phép thay đổi bậc tùy đường đi.'],
  [333, 'C', 'Tính sản lượng sơ cấp 1%.', '$1\\% \\times 2 \\times 10^8 = 2 \\times 10^6$ kcal.', 'Chọn C.', 'Nhầm với hiệu suất 10% giữa động vật.', 'Đọc kỹ đề: hiệu suất 1% từ Mặt Trời ≠ 10% giữa các bậc động vật.'],
  [334, 'C', 'Tính năng lượng tích lũy thuần.', 'Phần tích lũy $= 120\\,000 - 108\\,000 = 12\\,000$ kcal. Tỉ lệ $= 12\\,000 / 120\\,000 = 10\\%$.', 'Chọn C.', 'Lấy phần hô hấp $108\\,000$ chia $120\\,000$ thành 90%.', 'Năng lượng khả dụng cho bậc sau = Đồng hóa − Hô hấp/Thất thoát.'],
  [335, 'B', 'So sánh độ dài chuỗi thức ăn.', 'Ăn cỏ trực tiếp: $10^5 \\times 10\\% = 10^4$ kcal. Ăn gà: $10^5 \\times 10\\% \\times 10\\% = 10^3$ kcal. Tỉ số $= 10$ lần.', 'Chọn B.', 'Tính nhầm 100 lần.', 'Chuỗi ngắn hơn 1 mắt xích → giữ lại năng lượng gấp ~10 lần!'],
  [336, 'C', 'Tính ngược từ đỉnh xuống đáy.', 'Cấp 4 → cấp 1 đi ngược 3 bậc ⇒ nhân $10^3 = 1000$: $80 \\times 1000 = 80\\,000$ kJ.', 'Chọn C.', 'Nhân nhầm $10^4 = 10\\,000$.', 'Đếm số khoảng bậc: $4 - 1 = 3$ bước ⇒ $10^3$.'],
  [337, 'C', 'Nhận diện diễn thế nguyên sinh.', 'Khởi đầu từ môi trường trống trơn chưa từng có quần xã và chưa có đất mùn → diễn thế nguyên sinh.', 'Chọn C.', 'Nhầm với thứ sinh.', 'Trống trơn hoàn toàn → Nguyên sinh.'],
  [338, 'A', 'Đặc trưng biome trên cạn.', 'Khí hậu nóng ẩm mưa nhiều quanh năm ở rừng mưa nhiệt đới nuôi dưỡng số lượng loài lớn nhất.', 'Chọn A.', 'Chọn nhầm taiga.', 'Trên cạn: Rừng mưa nhiệt đới; Dưới biển: Rạn san hô.'],
  [339, 'B', 'Nhận diện diễn thế thứ sinh.', 'Nền đất cũ đã có sẵn mùn, hạt giống và vi sinh vật → diễn thế thứ sinh.', 'Chọn B.', 'Nhầm với nguyên sinh vì hiện không còn lúa.', 'Đã từng có quần xã/đất mùn → Thứ sinh.'],
  [340, 'D', 'Bẫy hiểu sai diễn thế luôn tiến lên.', 'Chăn thả quá mức, chặt phá lặp lại hay khô hạn có thể đẩy diễn thế theo hướng suy thoái.', 'Chọn D.', 'Tưởng diễn thế luôn một chiều phát triển tốt.', 'Có cả diễn thế phục hồi lẫn diễn thế suy thoái!'],
  [341, 'B', 'Sinh vật tiên phong.', 'Địa y chịu khô hạn và tiết acid làm phong hóa đá tạo lớp đất mùn mỏng ban đầu.', 'Chọn B.', 'Chọn nhầm cây gỗ lớn.', 'Đá trần → địa y/rêu → cỏ → cây bụi → cây gỗ.'],
  [342, 'C', 'Ứng dụng hiểu biết diễn thế.', 'Hiểu giai đoạn diễn thế giúp chọn loài tiên phong đúng khi trồng phủ xanh đất trống đồi trọc.', 'Chọn C.', 'Chọn ý phi khoa học.', 'Gắn diễn thế với phục hồi sinh thái.'],
  [343, 'C', 'Đặc điểm đài nguyên tundra.', 'Vĩ độ cao sát cực có lớp đất đóng băng vĩnh cửu (permafrost) chỉ cho rêu, địa y và cỏ bụi sinh trưởng.', 'Chọn C.', 'Nhầm với rừng lá kim taiga.', 'Taiga = có rừng thông lá kim; Tundra = hầu như không có cây gỗ cao.'],
  [344, 'D', 'Khái niệm sinh quyển.', 'Sinh quyển bao gồm phần thấp của khí quyển, toàn bộ thủy quyển và phần trên của thạch quyển có sinh vật tồn tại.', 'Chọn D.', 'Hiểu hẹp sinh quyển chỉ gồm rừng cây.', 'Sinh quyển là cấp tổ chức sống cao nhất hành tinh.'],
  [345, 'A', 'Nguồn đầu vào carbon của quần xã.', 'Thực vật, tảo và vi khuẩn lam cố định $\\text{CO}_2$ bằng quang hợp.', 'Chọn A.', 'Chọn nhầm hô hấp (thải $\\text{CO}_2$).', 'Quang hợp: HẤP THỤ $\\text{CO}_2$; Hô hấp/Đốt cháy: THẢI $\\text{CO}_2$.'],
  [346, 'C', 'Dạng đạm cây hấp thụ.', 'Cây xanh không hấp thụ trực tiếp $\\text{N}_2$ khí quyển; chỉ hấp thụ ion amoni ($\\text{NH}_4^+$) và nitrat ($\\text{NO}_3^-$).', 'Chọn C.', 'Tưởng lá cây hít trực tiếp $\\text{N}_2$ tạo protein.', 'Nhớ bộ đôi: $\\text{NH}_4^+$ và $\\text{NO}_3^-$.'],
  [347, 'A', 'Tác động con người lên chu trình C.', 'Đốt nhiên liệu hóa thạch giải phóng lượng carbon tích trữ hàng triệu năm, trong khi phá rừng giảm bể hấp thụ.', 'Chọn A.', 'Chọn quang hợp.', 'Nguồn thải lớn nhất: đốt hóa thạch + phá rừng.'],
  [348, 'D', 'Bẫy vi khuẩn phản nitrat hóa.', 'Vi khuẩn phản nitrat hóa kị khí khử $\\text{NO}_3^- \\to \\text{N}_2$ gây thất thoát phân đạm; vì vậy cần làm đất tơi xốp thoáng khí.', 'Chọn D.', 'Nhầm với vi khuẩn nitrat hóa có lợi.', 'NITRAT HÓA (+ đạm cho cây) ↔ PHẢN NITRAT HÓA (mất đạm!).'],
  [349, 'D', 'Ý nghĩa chu trình nước.', 'Hơn 97% nước là nước mặn; phần lớn nước ngọt nằm trong băng tuyết và nước ngầm sâu.', 'Chọn D.', 'Cho rằng nước ngọt chiếm đa số.', 'Chu trình nước (bốc hơi – ngưng tụ – mưa – thấm) là cơ chế tái tạo nước ngọt.'],
  [350, 'B', 'Hậu quả dư thừa N, P trong nước.', 'Tảo nở hoa che sáng đáy, khi chết bị vi khuẩn hiếu khí phân hủy hút kiệt oxy hòa tan.', 'Chọn B.', 'Nghĩ càng nhiều phân N, P cá càng béo khỏe.', 'Phú dưỡng = dư N, P → tảo bùng → thiếu oxy → chết cá.'],
  [351, 'A', 'Ứng dụng chu trình nitrogen.', 'Cố định đạm sinh học làm giàu $\\text{NH}_4^+$, giảm phụ thuộc phân đạm hóa học.', 'Chọn A.', 'Nhầm cây họ Đậu tự mình cố định đạm (nhờ vi khuẩn Rhizobium).', 'Luân canh cây họ Đậu = bổ sung nguồn đạm bền vững.'],
  [352, 'B', 'Vai trò SV phân giải trong chu trình C.', 'Quá trình phân giải/hô hấp hiếu khí của vi khuẩn và nấm giải phóng carbon về lại khí quyển dưới dạng $\\text{CO}_2$.', 'Chọn B.', 'Bỏ sót vai trò của nấm và vi khuẩn.', 'SV phân giải là cầu nối khép kín cả chu trình C lẫn N.']
];

export const g12BiologyModule7Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `bio12-s${suffix}`,
      courseId: 'grade12:biology',
      moduleId: 'bio12-m7',
      questionId: `bio12-q${suffix}`,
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
