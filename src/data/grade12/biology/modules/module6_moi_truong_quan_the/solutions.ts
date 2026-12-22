import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [273, 'C', 'Phân biệt vô sinh vs hữu sinh.', 'Ánh sáng, nhiệt độ, độ ẩm, độ pH là các yếu tố vật lí – hóa học không sống (vô sinh).', 'Chọn C.', 'Nhầm cỏ dại hoặc nấm kí sinh.', 'Vô sinh = không sống; Hữu sinh = sinh vật & mối quan hệ giữa chúng.'],
  [274, 'A', 'Đặc điểm nhiệt dung môi trường nước.', 'Nước có nhiệt dung riêng rất lớn nên giữ nhiệt ổn định hơn hẳn không khí và cát.', 'Chọn A.', 'Chọn hoang mạc trên cạn.', 'Nước ổn định nhiệt → sinh vật thủy sinh thường hẹp nhiệt hơn sinh vật trên cạn.'],
  [275, 'B', 'Phân vùng giới hạn sinh thái.', '$5{,}6 < 10 < 20$ ⇒ nằm trong khoảng chống chịu dưới (còn sống nhưng bị ức chế).', 'Chọn B.', 'Nhầm với vùng gây chết.', 'Thứ tự: chết dưới → chống chịu dưới → thuận lợi → chống chịu trên → chết trên.'],
  [276, 'C', 'Phân loại nhân tố con người.', 'Con người là sinh vật sống tác động sâu rộng lên toàn bộ sinh quyển ⇒ nhân tố hữu sinh đặc biệt.', 'Chọn C.', 'Tưởng máy móc/nhà máy khiến con người thành vô sinh.', 'Con người luôn thuộc nhóm nhân tố hữu sinh!'],
  [277, 'C', 'Thích nghi hình thái lá với ánh sáng.', 'Cây ưa sáng hạn chế thoát hơi nước bằng lá dày, nhỏ, cutin dày; cây ưa bóng tăng diện tích bắt sáng bằng lá rộng, mỏng.', 'Chọn C.', 'Đảo ngược đặc điểm hai nhóm cây.', 'Dưới bóng tối → cần xòe lá rộng + nhiều diệp lục (xanh đậm).'],
  [278, 'B', 'Quy luật giới hạn sinh thái và phân bố.', 'Chịu được biên độ rộng về nhiệt, ẩm, thức ăn giúp loài phân bố rộng khắp.', 'Chọn B.', 'Chọn loài đặc hữu hẹp.', 'Giới hạn rộng ↔ phân bố rộng.'],
  [279, 'A', 'Nguyên lí nhân tố giới hạn (Liebig).', 'Sự tồn tại và phân bố của sinh vật bị khống chế bởi nhân tố có giới hạn sinh thái HẸP NHẤT hoặc gần mức giới hạn nhất.', 'Chọn A.', 'Nhìn giới hạn nhiệt độ rộng rồi chọn nhiệt độ.', 'Hẹp nhất là điểm nghẽn quyết định phân bố.'],
  [280, 'D', 'Quy luật Bergmann & Allen.', 'Cơ thể lớn + bộ phận nhô ra ngắn giúp giảm $S/V$ ⇒ hạn chế mất nhiệt ra môi trường lạnh.', 'Chọn D.', 'Nhầm tai to giúp giữ nhiệt (tai to như voi dùng TỎA nhiệt!).', 'Vùng lạnh: tròn to, tai nhỏ (giữ nhiệt); vùng nóng: gầy, tai to (tỏa nhiệt).'],
  [281, 'D', 'Phân biệt nơi ở vs ổ sinh thái.', 'Nơi ở giống như "địa chỉ nhà"; ổ sinh thái giống như "nghề nghiệp và lối sống" của loài.', 'Chọn D.', 'Đồng nhất nơi ở với ổ sinh thái.', 'Câu thần chú: Nơi ở = địa chỉ; Ổ sinh thái = nghề nghiệp.'],
  [282, 'B', 'Nhận diện nhịp sinh học.', 'Nhịp sinh học là phản ứng lặp lại đều đặn theo chu kì ngày–đêm, mùa, thủy triều.', 'Chọn B.', 'Nhầm với đột biến.', 'Biến đổi theo chu kì ngày/mùa/thủy triều → nhịp sinh học.'],
  [283, 'A', 'Phân hóa ổ sinh thái (phân tầng).', 'Chung nơi ở (cây thông) nhưng phân hóa ổ sinh thái (tầng kiếm ăn) giúp giảm cạnh tranh.', 'Chọn A.', 'Nhầm chung cây là luôn loại trừ nhau.', 'Phân hóa ổ sinh thái = chìa khóa chung sống hòa bình.'],
  [284, 'C', 'Nguyên lí loại trừ cạnh tranh (Gause).', 'Hai loài không thể chiếm cùng một ổ sinh thái giống hệt nhau vô thời hạn khi tài nguyên có hạn.', 'Chọn C.', 'Nghĩ hai loài trùng ổ vẫn ổn định bình thường.', 'Ổ càng trùng nhau → cạnh tranh càng khốc liệt!'],
  [285, 'D', 'Đáp ứng nhiệt của động vật hằng nhiệt.', 'Động vật hằng nhiệt (chim, thú) đốt thêm năng lượng giữ thân nhiệt ổn định.', 'Chọn D.', 'Nhầm với động vật biến nhiệt (ếch, bò sát).', 'Hằng nhiệt ≠ biến nhiệt.'],
  [286, 'A', 'Ứng dụng ổ sinh thái trong trồng trọt.', 'Phân tầng theo ánh sáng giúp tận dụng tối ưu nguồn quang năng trên cùng diện tích đất.', 'Chọn A.', 'Không gắn được thực tiễn xen canh với ổ sinh thái.', 'Xen canh tầng lá = tận dụng ổ sinh thái khác nhau.'],
  [287, 'D', 'Ổ sinh thái cơ bản vs thực tế.', 'Ổ sinh thái tiềm năng luôn rộng hơn ổ thực tế do áp lực cạnh tranh và loài ăn thịt.', 'Chọn D.', 'Cho rằng ổ sinh thái của loài luôn cố định tuyệt đối bất chấp loài khác.', 'Mở rộng khi vắng đối thủ/kẻ thù ⇒ ổ thực tế bị chi phối bởi tương tác hữu sinh.'],
  [288, 'B', 'Ứng dụng quang chu kì (nhịp sinh học).', 'Cây ngày ngắn thực chất cần đêm dài liên tục; cắt đêm bằng ánh sáng khiến cây hiểu là đêm ngắn nên không ra hoa.', 'Chọn B.', 'Nhầm cây ngày ngắn chỉ đếm độ dài ban ngày.', 'Chìa khóa quang chu kì ở nhiều loài là ĐỘ DÀI ĐÊM LIÊN TỤC.'],
  [289, 'B', 'Kiểu phân bố phổ biến nhất.', 'Môi trường sống thường không đồng nhất và động vật có tập tính bầy đàn hỗ trợ nhau nên phân bố theo nhóm phổ biến nhất.', 'Chọn B.', 'Nhầm sang phân bố đồng đều.', 'Theo nhóm = phổ biến nhất; Đồng đều = cạnh tranh gay gắt.'],
  [290, 'D', 'Đặc trưng mật độ.', 'Mật độ = số cá thể trên 1 đơn vị diện tích hoặc thể tích, quyết định mức cạnh tranh và khả năng sinh sản.', 'Chọn D.', 'Chọn đặc điểm giải phẫu.', 'Đặc trưng sinh thái cốt lõi: mật độ cá thể.'],
  [291, 'D', 'Ý nghĩa phân bố đồng đều.', 'Phân bố đồng đều thường gặp khi điều kiện sống tương đối đồng nhất và có sự cạnh tranh gay gắt giữa các cá thể.', 'Chọn D.', 'Nhầm với ngẫu nhiên.', 'Cách đều để tránh cạnh tranh → phân bố đồng đều.'],
  [292, 'C', 'Đọc tháp tuổi.', 'Đáy rộng ⇒ lực lượng chuẩn bị bước vào tuổi sinh sản rất đông ⇒ quần thể đang phát triển.', 'Chọn C.', 'Nhầm tháp phát triển với tháp suy thoái.', 'Đáy rộng → phát triển; Đáy ≈ thân → ổn định; Đáy hẹp → suy thoái.'],
  [293, 'D', 'Bẫy đường cong J vs S.', 'Tài nguyên tự nhiên luôn hữu hạn nên khi mật độ gần $K$, tốc độ tăng trưởng chậm dần tạo đường chữ S.', 'Chọn D.', 'Nghĩ tự nhiên luôn tăng theo hàm mũ.', 'Lí tưởng = J; Thực tế có giới hạn = S (chạm trần $K$).'],
  [294, 'A', 'Vai trò quan hệ hỗ trợ cùng loài.', 'Sống theo bầy/khóm giúp bảo vệ lẫn nhau và nâng hiệu suất săn mồi/chịu đựng.', 'Chọn A.', 'Nhầm với cạnh tranh cùng loài.', 'Hỗ trợ cùng loài → lợi ích sinh tồn; Cạnh tranh cùng loài → điều chỉnh mật độ khi thiếu nguồn sống.'],
  [295, 'A', 'Ý nghĩa kích thước tối thiểu.', 'Dưới ngưỡng tối thiểu (hiệu ứng Allee), giao phối gần và khó gặp bạn tình kéo tốc độ tăng trưởng về âm.', 'Chọn A.', 'Nghĩ ngừng săn bắt là quần thể chắc chắn phục hồi ngay.', 'Kích thước tối thiểu là ngưỡng an toàn sinh tồn của quần thể.'],
  [296, 'D', 'Biến động theo chu kì vs không chu kì.', 'Biến động theo mùa/nhiều năm lặp lại đều đặn (VD: muỗi mùa mưa, thỏ–linh miêu) là theo chu kì.', 'Chọn D.', 'Nhầm tai nạn cháy rừng/ô nhiễm là chu kì.', 'Chu kì = lặp lại đều đặn (mùa, thủy triều, nhiều năm); Không chu kì = bất thường.'],
  [297, 'C', 'Công thức Lincoln–Petersen.', '$N = \\frac{M \\cdot C}{R} = \\frac{50 \\times 80}{10} = 400$ con.', 'Chọn C.', 'Đảo ngược tử/mẫu.', 'Nhớ tỉ lệ: $\\frac{M}{N} = \\frac{R}{C} \\Rightarrow N = \\frac{M \\cdot C}{R}$.'],
  [298, 'A', 'Tính mật độ = Số cá thể / Diện tích.', 'Mật độ $= 500 / 200 = 2{,}5$ cây/$\\text{m}^2$.', 'Chọn A.', 'Lấy diện tích chia số cá thể.', 'Mật độ luôn có đơn vị [số cá thể / đơn vị diện tích hoặc thể tích].'],
  [299, 'B', 'Phương trình biến động kích thước.', '$N_1 = N_0 + (B - D) + (I - E) = 1000 + (150 - 80) + (30 - 50) = 1000 + 70 - 20 = 1050$.', 'Chọn B.', 'Cộng nhầm xuất cư.', 'Tăng: Sinh ($B$) + Nhập ($I$); Giảm: Tử ($D$) + Xuất ($E$).'],
  [300, 'A', 'Bẫy điểm uốn đường cong chữ S.', 'Hàm bậc hai $N(K - N)$ đạt cực đại tại chính giữa $N = K/2$; tại $N = K$ tốc độ tăng bằng 0!', 'Chọn A.', 'Tưởng gần chạm trần $K$ là tăng nhanh nhất.', 'Điểm khai thác bền vững tối đa (MSY) nằm quanh $K/2$!'],
  [301, 'C', 'Trung bình cộng ô tiêu chuẩn.', 'Tổng $= 12+15+10+13+15 = 65$. Trung bình $= 65/5 = 13$ cây/$\\text{m}^2$.', 'Chọn C.', 'Quên chia cho 5 ô.', 'Ô tiêu chuẩn $1\\text{ m}^2$: cộng rồi chia số ô.'],
  [302, 'C', 'Ứng dụng mô hình chữ S trong khai thác.', 'Tại $N = K/2 = 1000$ con, tốc độ sinh trưởng bổ sung cá thể đạt mức cao nhất.', 'Chọn C.', 'Khai thác kiệt xuống 100 con dễ vượt ngưỡng tối thiểu.', 'Quản lí nghề cá bền vững dựa trên mốc $K/2$.'],
  [303, 'B', 'Phân tích sai số phương pháp bắt–thả lại.', 'Mất thẻ làm $R$ ở mẫu số nhỏ đi giả tạo ⇒ phân số $N = \\frac{M \\cdot C}{R}$ tăng lên lớn hơn thực tế.', 'Chọn B.', 'Nghĩ mất thẻ làm $N$ giảm xuống.', 'Kiểm tra vị trí biến trong công thức: $R$ ở mẫu giảm ⇒ $N$ ước tính tăng!'],
  [304, 'B', 'Tăng trưởng hàm mũ chữ J.', '3 giờ = 180 phút = $6$ lần nhân đôi ⇒ $N = 100 \\times 2^6 = 100 \\times 64 = 6400$.', 'Chọn B.', 'Tính nhầm $2^5 = 32$ hoặc nhân tuyến tính.', 'Đổi cùng đơn vị phút rồi tính số lần $k = t/T$.']
];

export const g12BiologyModule6Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `bio12-s${suffix}`,
      courseId: 'grade12:biology',
      moduleId: 'bio12-m6',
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
