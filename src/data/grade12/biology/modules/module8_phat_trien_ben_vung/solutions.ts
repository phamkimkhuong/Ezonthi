import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [353, 'C', '3 cấp độ đa dạng sinh học.', 'Đa dạng sinh học được đo từ cấp vi mô (gene) đến loài và cấp vĩ mô (hệ sinh thái).', 'Chọn C.', 'Nhầm sang cấp tổ chức hóa học.', 'Di truyền → Loài → Hệ sinh thái.'],
  [354, 'C', 'Nguyên nhân số 1 mất đa dạng.', 'Phá rừng, xây đập, mở rộng đô thị làm thu hẹp và chia cắt các hệ sinh thái gốc.', 'Chọn C.', 'Chọn giải pháp bảo tồn.', 'Từ khóa: mất và phân mảnh sinh cảnh.'],
  [355, 'D', 'Hệ quả phân mảnh sinh cảnh.', 'Cách li thành quần thể nhỏ làm phiêu bạt di truyền và giao phối gần tăng mạnh.', 'Chọn D.', 'Tưởng mảnh rừng nhỏ càng giúp loài an toàn hơn.', 'Phân mảnh → cô lập quần thể nhỏ → suy thoái di truyền.'],
  [356, 'A', 'Phân biệt rừng trồng đơn loài vs rừng tự nhiên.', 'Đa dạng sinh học đòi hỏi đa tầng tán và nhiều loài bản địa tương tác chặt chẽ.', 'Chọn A.', 'Đánh đồng "phủ xanh bằng bất cứ cây gì" với "bảo tồn đa dạng".', 'Ưu tiên phục hồi bằng hỗn giao CÂY BẢN ĐỊA.'],
  [357, 'B', 'Phân biệt đa dạng di truyền.', 'Các giống khác nhau thuộc CÙNG 1 loài lúa (Oryza sativa) phản ánh vốn gene đa dạng.', 'Chọn B.', 'Nhầm với đa dạng loài.', 'Nhiều giống trong 1 loài → đa dạng di truyền.'],
  [358, 'B', 'Dịch vụ hệ sinh thái rừng ngập mặn.', 'Rừng ngập mặn tạo sinh kế bền vững và là lá chắn thiên tai cực kì hiệu quả.', 'Chọn B.', 'Coi nhẹ vai trò sinh thái rừng ngập mặn.', 'Dịch vụ hệ sinh thái: chắn bão, lọc nước, lưu giữ carbon xanh.'],
  [359, 'A', 'Nhóm loài nhạy cảm nhất với mất sinh cảnh.', 'Thú ăn thịt đầu bảng cần lãnh thổ rộng và nguồn mồi dồi dào nên chịu ảnh hưởng nghiêm trọng đầu tiên.', 'Chọn A.', 'Chọn vi khuẩn hoặc cỏ.', 'Bậc dinh dưỡng cao + sinh sản chậm + vùng sống rộng = dễ tuyệt chủng nhất.'],
  [360, 'D', 'Cơ chế kinh tế bảo tồn.', 'Khi người dân hưởng lợi ích ổn định từ việc bảo vệ rừng, động lực chặt phá trái phép giảm mạnh.', 'Chọn D.', 'Tách rời bảo tồn khỏi sinh kế cộng đồng.', 'Bảo tồn bền vững = Sinh thái + Kinh tế địa phương.'],
  [361, 'A', 'Định nghĩa bảo tồn in-situ.', 'In-situ giữ nguyên vẹn sinh cảnh và mối tương tác tự nhiên của loài.', 'Chọn A.', 'Nhầm in-situ với ex-situ.', 'In-situ = tại chỗ (vườn quốc gia); Ex-situ = ngoài nơi sống gốc (vườn thú, ngân hàng gene).'],
  [362, 'A', 'Nhận diện bảo tồn ex-situ.', 'Các loài/mẫu gene được chăm sóc và bảo quản bên ngoài môi trường tự nhiên gốc.', 'Chọn A.', 'Nhầm với in-situ.', 'Ex-situ là lá chắn khẩn cấp bảo vệ loài nguy cấp cực cao.'],
  [363, 'D', 'Khái niệm xử lí sinh học.', 'Bioremediation khai thác khả năng trao đổi chất của sinh vật để khử độc môi trường.', 'Chọn D.', 'Nhầm với tăng cường sinh học.', 'Loại bỏ chất độc bằng SV = xử lí sinh học (remediation).'],
  [364, 'C', 'Bẫy vai trò tương hỗ in-situ/ex-situ.', 'Mục tiêu cuối cùng của cứu hộ ex-situ vẫn là tái thả loài về sinh cảnh tự nhiên an toàn (in-situ).', 'Chọn C.', 'Cho rằng ex-situ thay thế được hoàn toàn tự nhiên.', 'In-situ là gốc; Ex-situ là giải pháp dự phòng – cứu hộ!'],
  [365, 'B', 'Tác dụng hành lang sinh thái.', 'Kết nối sinh cảnh giúp khôi phục dòng gene và tìm kiếm thức ăn theo mùa.', 'Chọn B.', 'Hiểu nhầm hành lang sinh thái dành cho xe tải.', 'Hành lang xanh = kết nối sinh cảnh + duy trì dòng gene.'],
  [366, 'C', 'Phân biệt tăng cường sinh học.', 'Re-mediation = lấy đi chất ĐỘC; Augmentation = thêm vào chất/loài THIẾU.', 'Chọn C.', 'Nhầm augmentation với remediation.', 'Nhớ: thêm vào = augmentation; lấy độc ra = remediation.'],
  [367, 'B', 'Nguyên tắc tái thả động vật hoang dã.', 'Nếu nguyên nhân suy giảm ban đầu chưa được giải quyết, cá thể tái thả sẽ nhanh chóng chết hoặc bị bắt lại.', 'Chọn B.', 'Tưởng chỉ cần thả ra rừng là xong.', 'Tái thả hiệu quả = An toàn sinh cảnh + Tập tính hoang dã + Giám sát.'],
  [368, 'D', 'Vai trò ngân hàng gene.', 'Cryopreservation / ngân hàng hạt giống là "bản sao lưu" di truyền quan trọng của loài.', 'Chọn D.', 'Phóng đại vai trò thay thế toàn bộ tự nhiên.', 'Ngân hàng gene = bảo hiểm di truyền ex-situ.'],
  [369, 'B', 'Định nghĩa phát triển bền vững.', 'Phát triển bền vững cân bằng 3 trụ cột: Kinh tế – Xã hội – Môi trường cho cả hiện tại và tương lai.', 'Chọn B.', 'Cho rằng bền vững = ngừng phát triển kinh tế.', '3 trụ cột: Kinh tế + Xã hội + Môi trường.'],
  [370, 'B', 'Phân loại tài nguyên.', 'Nắng, gió, thủy triều không bị cạn kiệt khi khai thác và phát thải rất thấp.', 'Chọn B.', 'Nhầm khí đốt với năng lượng sạch vĩnh cửu.', 'Không tái tạo: than, dầu, khí đốt, quặng.'],
  [371, 'A', 'Khái niệm dấu chân sinh thái.', 'So sánh dấu chân sinh thái với sức tải sinh học cho biết mức khai thác có vượt quá khả năng phục hồi hay không.', 'Chọn A.', 'Hiểu nghĩa đen chữ "dấu chân".', 'Mục tiêu bền vững: dấu chân sinh thái ≤ sức tải sinh học Trái Đất.'],
  [372, 'A', 'Bẫy tài nguyên tái tạo là vô tận.', 'Chỉ khi khai thác ở mức bền vững (≤ tốc độ tái tạo), nguồn tài nguyên mới tồn tại lâu dài.', 'Chọn A.', 'Đồng nhất "tái tạo" với "vô hạn".', 'Tái tạo ≠ Vô hạn; phải quản lí tốc độ khai thác!'],
  [373, 'D', 'Bản chất kinh tế tuần hoàn.', 'Kinh tế tuần hoàn biến chất thải của khâu này thành đầu vào của khâu khác.', 'Chọn D.', 'Tưởng chỉ cần đốt hết rác là tuần hoàn.', '3R: Reduce – Reuse – Recycle.'],
  [374, 'C', 'Ứng dụng khai thác bền vững.', 'Giữ lại thế hệ cá con và cá sinh sản giúp sản lượng ổn định nhiều năm.', 'Chọn C.', 'Tưởng cấm mùa sinh sản gây thiệt hại lâu dài.', 'Khai thác có kiểm soát = bảo đảm nguồn lợi dài hạn.'],
  [375, 'C', 'Giảm thiểu ô nhiễm nhựa biển.', 'Nhựa truyền thống tồn tại hàng trăm năm và vỡ thành vi nhựa xâm nhập chuỗi thức ăn.', 'Chọn C.', 'Nhầm với nguyên nhân thủy triều.', 'Gắn liền giảm rác nhựa ↔ bảo vệ lưới thức ăn biển.'],
  [376, 'D', 'Tư duy phát triển bền vững hiện đại.', 'Đưa chi phí môi trường vào bài toán kinh tế ngăn mô hình "phát triển bằng mọi giá".', 'Chọn D.', 'Chỉ xét doanh thu ngắn hạn.', 'Kinh tế xanh = hạch toán cả giá trị môi trường.'],
  [377, 'C', 'Phân biệt giảm thiểu vs thích ứng.', 'Giảm thiểu tác động vào NGUYÊN NHÂN (giảm phát thải $\\text{CO}_2$, tăng bể hấp thụ).', 'Chọn C.', 'Nhầm xây đê/giống chịu mặn là giảm thiểu.', 'Cắt khí nhà kính → Giảm thiểu; Đối phó hệ quả → Thích ứng.'],
  [378, 'C', 'Nhận diện biện pháp thích ứng.', 'Giống chịu mặn giúp duy trì sinh kế và an ninh lương thực trước tình trạng xâm nhập mặn.', 'Chọn C.', 'Nhầm với giảm thiểu phát thải.', 'Thích ứng = điều chỉnh để sống chung an toàn với biến đổi đã/đang diễn ra.'],
  [379, 'D', 'Thực hành nông nghiệp bền vững.', 'Nông nghiệp sinh thái/bền vững duy trì hệ vi sinh vật đất và kiểm soát sâu hại thân thiện môi trường.', 'Chọn D.', 'Chọn lạm dụng hóa chất để tăng năng suất ngắn hạn.', 'Nông nghiệp bền vững = IPM + phân hữu cơ + luân canh.'],
  [380, 'A', 'Bẫy hiệu ứng nhà kính tự nhiên vs tăng cường.', 'Không có khí nhà kính tự nhiên ($\\text{CO}_2$, hơi nước, $\\text{CH}_4$), nhiệt độ trung bình bề mặt Trái Đất sẽ khoảng $-18^\\circ\\text{C}$ (băng giá).', 'Chọn A.', 'Tưởng hiệu ứng nhà kính tự nhiên chỉ toàn hại.', 'Khí nhà kính chính: $\\text{CO}_2, \\text{CH}_4, \\text{N}_2\\text{O}$, hơi nước (KHÔNG phải $\\text{O}_2, \\text{N}_2$).'],
  [381, 'B', 'Khái niệm IPM.', 'IPM giảm chi phí thuốc, bảo vệ thiên địch và tránh hiện tượng sâu kháng thuốc.', 'Chọn B.', 'Hiểu nhầm IPM = phun thuốc đều đặn.', 'IPM = ưu tiên sinh học/canh tác, thuốc hóa học là giải pháp cuối cùng.'],
  [382, 'A', 'Mô hình kinh tế tuần hoàn nông hộ VAC.', 'VAC là ví dụ mẫu mực của hệ sinh thái nhân tạo tuần hoàn tận dụng phụ phẩm.', 'Chọn A.', 'Không nhận ra sự khép kín vật chất trong VAC.', 'Liên hệ mô hình VAC truyền thống với kinh tế tuần hoàn hiện đại.'],
  [383, 'D', 'Giải pháp dựa vào thiên nhiên (NbS).', 'Hệ sinh thái tự nhiên lành mạnh cung cấp đồng thời cả hai lợi ích giảm thiểu và thích ứng.', 'Chọn D.', 'Nghĩ một giải pháp chỉ thuộc đúng một nhóm.', 'Nature-based Solutions = lợi ích kép (giảm thiểu + thích ứng).'],
  [384, 'B', 'Hành động giảm phát thải cá nhân.', 'Giảm tiêu thụ năng lượng hóa thạch, lãng phí thực phẩm (nguồn thải $\\text{CH}_4$) và rác nhựa giúp giảm trực tiếp phát thải.', 'Chọn B.', 'Chọn thói quen gây lãng phí năng lượng.', 'Dấu chân carbon cá nhân gắn trực tiếp với điện, đi lại, ăn uống và rác thải.']
];

export const g12BiologyModule8Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `bio12-s${suffix}`,
      courseId: 'grade12:biology',
      moduleId: 'bio12-m8',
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
