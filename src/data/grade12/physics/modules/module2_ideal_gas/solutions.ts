import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  // Dạng 7 (q097 - q112)
  [97, 'A', 'Kiểm tra tính đẳng hướng của chuyển động nhiệt.', 'Phân tử khí lí tưởng chuyển động hỗn loạn về mọi phương, không có phương ưu tiên.', 'Chọn A.', 'Quên từ khóa "KHÔNG".', 'Chuyển động nhiệt không có hướng cố định.'],
  [98, 'D', 'Nhận diện hiện tượng hạt lơ lửng dịch chuyển gấp khúc.', 'Hạt khói chuyển động gấp khúc ngẫu nhiên do va chạm phân tử khí là chuyển động Brown.', 'Chọn D.', 'Nhầm với hiện tượng đối lưu.', 'Phân biệt Brown với dòng đối lưu có hướng.'],
  [99, 'D', 'Cơ sở gần đúng chất điểm của khí lí tưởng.', 'Khoảng cách trung bình giữa các phân tử rất lớn so với kích thước phân tử.', 'Chọn D.', 'Cho rằng phân tử không có thể tích thật.', 'Thể tích thực nhỏ nhưng không phải bằng không tuyệt đối.'],
  [100, 'A', 'Tương tác giữa các phân tử khí lí tưởng.', 'Khí lí tưởng chỉ tương tác khi va chạm đàn hồi.', 'Chọn A.', 'Nghĩ khí lí tưởng vẫn hút nhau mạnh.', 'Đây là khác biệt chính với khí thực.'],
  [101, 'B', 'Chuyển động nhiệt gây ra sự khuếch tán.', 'Các phân tử nước hoa chuyển động hỗn loạn lan dần ra toàn bộ phòng.', 'Chọn B.', 'Nhầm sang lực tĩnh điện.', 'Chính chuyển động nhiệt giúp các chất khí tự trộn lẫn nhau.'],
  [102, 'D', 'Nhiệt độ tăng làm phân tử va chạm mạnh hơn.', 'Hạt khói bị húc mạnh và dày hơn nên chuyển động giật nhanh hơn.', 'Chọn D.', 'Nghĩ tăng nhiệt làm hạt đứng yên.', 'Tốc độ hạt Brown phản ánh độ mạnh của chuyển động nhiệt.'],
  [103, 'C', 'Điều kiện khí thực tiệm cận khí lí tưởng.', 'Áp suất thấp (xa nhau) và nhiệt độ cao (năng lượng lớn) làm bỏ qua tương tác tầm xa.', 'Chọn C.', 'Chọn ngược áp suất cao, nhiệt độ thấp.', 'Càng gần điều kiện hóa lỏng càng khác khí lí tưởng.'],
  [104, 'A', 'Va chạm bảo toàn động năng là đàn hồi.', 'Va chạm phân tử khí lí tưởng là hoàn toàn đàn hồi.', 'Chọn A.', 'Nhầm với va chạm mềm.', 'Nếu va chạm mềm thì khí sẽ tự nguội dần.'],
  [105, 'C', 'Nguồn gốc vi mô của áp suất.', 'Hàng tỉ va chạm phân tử mỗi giây lên thành bình tạo áp suất đều.', 'Chọn C.', 'Nghĩ chỉ do trọng lực đè xuống đáy.', 'Áp suất khí lí tưởng tác dụng lên cả nắp bình và vách bên.'],
  [106, 'C', 'Dùng $\\mu = nN_A / V$.', '$V = 0{,}02\\text{ m}^3 \\Rightarrow \\mu = \\frac{2 \\times 6{,}02\\times 10^{23}}{0{,}02} = 6{,}02 \\times 10^{25}\\text{ m}^{-3}$.', 'Chọn C.', 'Quên đổi $20\\text{ L} = 0{,}02\\text{ m}^3$.', 'Đơn vị $\\mu$ trong SI là $\\text{m}^{-3}$.'],
  [107, 'B', 'Mật độ tỉ lệ nghịch với thể tích.', '$V$ giảm $2$ lần thì $\\mu$ tăng $2$ lần, áp suất tăng $2$ lần (đẳng nhiệt).', 'Chọn B.', 'Nhầm sang giảm một nửa.', 'Mật độ dày hơn thì số va chạm tăng gấp đôi.'],
  [108, 'B', 'Đẳng tích đun nóng.', 'Số phân tử và thể tích giữ nguyên nhưng tốc độ tăng làm xung lực và tần suất va chạm tăng.', 'Chọn B.', 'Tưởng nhiệt độ làm tăng khối lượng hạt.', 'Động năng trung bình tăng khi tăng nhiệt độ.'],
  [109, 'A', 'Tính chất đồng nhất đẳng hướng của áp suất khí.', 'Trong bình nhỏ, áp suất khí lí tưởng như nhau tại mọi điểm và mọi hướng.', 'Chọn A.', 'Áp dụng nhầm áp suất chất lỏng $\\rho gh$ cho hộp nhỏ.', 'Trọng lực phân tử quá nhỏ so với động năng nhiệt.'],
  [110, 'C', 'Dùng $n = N / N_A$.', '$n = \\frac{1{,}204 \\times 10^{23}}{6{,}02 \\times 10^{23}} = 0{,}2\\text{ mol}$.', 'Chọn C.', 'Nhân thay vì chia.', 'Kiểm tra bậc số mũ $10^{23}$ triệt tiêu.'],
  [111, 'D', 'Tìm $n$ rồi nhân $M$.', '$n = \\frac{1{,}505\\times 10^{23}}{6{,}02\\times 10^{23}} = 0{,}25\\text{ mol} \\Rightarrow m = 0{,}25 \\times 4 = 1{,}0\\text{ g}$.', 'Chọn D.', 'Quên nhân khối lượng mol $4\\text{ g/mol}$.', 'Công thức gộp: $m = (N/N_A)M$.'],
  [112, 'B', 'Tăng số mol khí ở cùng $V, T$.', 'Nhiều phân tử hơn nghĩa là $\\mu$ lớn hơn và số va chạm lên thành lốp tăng.', 'Chọn B.', 'Nghĩ từng phân tử tự phồng to.', 'Áp suất tỉ lệ thuận mật độ phân tử ở cùng nhiệt độ.'],

  // Dạng 8 (q113 - q128)
  [113, 'C', 'Áp dụng $p_1V_1 = p_2V_2$.', '$p_2 = \\frac{1{,}2 \\times 10}{4} = 3{,}0\\text{ atm}$.', 'Chọn C.', 'Chia ngược $1{,}2 \\times 4 / 10$.', 'Thể tích giảm thì áp suất phải tăng.'],
  [114, 'D', 'Định luật Boyle: $V_2 = p_1V_1 / p_2$.', '$V_2 = \\frac{2 \\times 3}{1{,}5} = 4{,}0\\text{ L}$.', 'Chọn D.', 'Quên lược bỏ $10^5$.', 'Hai vế cùng bội số $10^5\\text{ Pa}$ nên rút gọn ngay.'],
  [115, 'B', 'Tính chất tỉ lệ nghịch.', '$p$ tăng $2{,}5$ lần $\\Rightarrow V$ giảm $2{,}5$ lần.', 'Chọn B.', 'Nhầm "giảm $2{,}5$ lần" với "giảm đi $2{,}5\\text{ L}$".', 'Tỉ lệ nhân/chia khác với hiệu cộng/trừ.'],
  [116, 'D', 'Tính $p_2$ rồi trừ $p_1$.', '$p_2 = \\frac{1 \\times 100}{25} = 4\\text{ atm}$. Phần tăng thêm: $\\Delta p = 4 - 1 = 3\\text{ atm}$.', 'Chọn D.', 'Trả lời $p_2 = 4\\text{ atm}$ thay vì "tăng thêm".', 'Đọc kỹ từ khóa "tăng thêm".'],
  [117, 'A', 'Tính áp suất đáy hồ cộng áp suất khí quyển.', '$p_1 = 1 + 20/10 = 3\\text{ atm}$, $p_2 = 1\\text{ atm} \\Rightarrow V_2/V_1 = p_1/p_2 = 3$ lần.', 'Chọn A.', 'Quên cộng $p_0 = 1\\text{ atm}$ trên mặt hồ.', 'Áp suất tổng dưới nước là $p_0 + p_{\\text{nước}}$.'],
  [118, 'C', 'Tính phần thể tích khí đưa ra ở $1\\text{ atm}$.', '$p_1V_1 = 1 \\cdot (12 + 3N) \\Rightarrow 15 \\times 12 = 12 + 3N \\Rightarrow 3N = 168 \\Rightarrow N = 56$ túi.', 'Chọn C.', 'Quên trừ $12\\text{ L}$ khí còn lại trong bình ở $1\\text{ atm}$.', 'Không thể xả kiệt bình xuống $0\\text{ atm}$ bằng thông bình thường.'],
  [119, 'B', 'Giải $100V_1 = 125(V_1 - 1)$.', '$25V_1 = 125 \\Rightarrow V_1 = 5\\text{ L}$.', 'Chọn B.', 'Đặt nhầm $V_2 = V_1 + 1$.', 'Áp suất tăng thì thể tích giảm $V_1 - 1$.'],
  [120, 'A', 'Áp suất cột khí dựng đứng: $p_2 = p_0 + h = 95\\text{ cmHg}$.', '$76 \\cdot 20 = 95 \\cdot l_2 \\Rightarrow l_2 = 16\\text{ cm}$.', 'Chọn A.', 'Lấy nhầm $p_2 = 76 - 19$.', 'Miệng ống hướng lên thì cột thủy ngân đè thêm lên khí.'],
  [121, 'B', 'Nhận diện đồ thị $p = \\text{const}/V$.', 'Đường đẳng nhiệt trong $(p, V)$ là một nhánh hypebol.', 'Chọn B.', 'Nhầm với đường thẳng qua gốc.', 'Tích hai đại lượng bằng hằng số cho đồ thị hypebol.'],
  [122, 'A', 'Đặt $x = 1/V$: $p = \\text{const} \\cdot x$.', 'Đây là hàm bậc nhất qua gốc tọa độ nên có dạng đường thẳng kéo dài qua $O$.', 'Chọn A.', 'Nhầm vẫn là hypebol như $(p, V)$.', 'Phân biệt rõ biến trục hoành là $V$ hay $1/V$.'],
  [123, 'D', 'Cùng một $V$, $p$ lớn hơn thì $T$ lớn hơn.', 'Đường $T_2$ nằm trên có $p_2 > p_1$ ở cùng $V \\Rightarrow T_2 > T_1$.', 'Chọn D.', 'Nhầm ngược $T_1 > T_2$.', 'Kẻ đường thẳng đứng $V = V_0$ để so sánh nhanh.'],
  [124, 'D', 'Nhiệt độ cố định là $T = T_0$.', 'Đường đẳng nhiệt vuông góc với trục nhiệt độ $T$.', 'Chọn D.', 'Nhầm với đẳng áp vuông góc trục $p$.', 'Tên "đẳng X" nghĩa là đường vuông góc trục X.'],
  [125, 'A', 'Lấy giá trị trung bình $pV = 240$.', '$p_5 = 240 / 6 = 40\\text{ kPa}$.', 'Chọn A.', 'Nhân $240 \\times 6$.', 'Dùng định luật Boyle: $p \\approx \\overline{pV}/V$.'],
  [126, 'B', 'Kiểm tra tích $pV = 2 \\times 6 = 12$.', 'Chỉ $(4\\text{ L};\\; 3\\text{ atm})$ có $4 \\times 3 = 12$.', 'Chọn B.', 'Cộng $p + V$ thay vì nhân.', 'Mọi điểm trên cùng đường đẳng nhiệt có cùng tích $pV$.'],
  [127, 'C', 'Đảm bảo điều kiện nhiệt độ không đổi.', 'Đẩy chậm giúp nhiệt lượng sinh ra do nén kịp thoát ra môi trường.', 'Chọn C.', 'Nghĩ đẩy chậm chỉ để đỡ mỏi tay.', 'Nén quá nhanh trở thành quá trình đoạn nhiệt làm nóng khí.'],
  [128, 'C', 'Liên hệ giữa $1$ và $2$ đẳng nhiệt.', 'Hai trạng thái trên cùng đường đẳng nhiệt luôn thỏa $p_1V_1 = p_2V_2$.', 'Chọn C.', 'Nhầm với đẳng tích hoặc đẳng áp.', 'Nhận diện từng đoạn trong chu trình khép kín.'],

  // Dạng 9 (q129 - q144)
  [129, 'B', 'Dùng $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$.', '$V_2 = 4 \\cdot \\frac{450}{300} = 6{,}0\\text{ L}$.', 'Chọn B.', 'Lấy nghịch đảo $300/450$.', 'Nhiệt độ tăng đẳng áp thì thể tích phải tăng.'],
  [130, 'A', 'Đổi sang kelvin trước khi tính.', '$T_1 = 300\\text{ K},\\; T_2 = 360\\text{ K} \\Rightarrow V_2 = 2{,}5 \\cdot \\frac{360}{300} = 3{,}0\\text{ L}$.', 'Chọn A.', 'Thay thẳng $87/27$ ra khoảng $8\\text{ L}$.', 'Luôn cộng $273$ vào $^\\circ\\text{C}$.'],
  [131, 'C', '$V$ tăng đôi $\\Rightarrow T$ tăng đôi.', '$T_1 = 300\\text{ K} \\Rightarrow T_2 = 600\\text{ K} \\Rightarrow t_2 = 600 - 273 = 327^\\circ\\text{C}$.', 'Chọn C.', 'Nhân đôi $27^\\circ\\text{C}$ thành $54^\\circ\\text{C}$.', 'Tỉ lệ chỉ đúng cho kelvin, sau đó mới đổi lại Celsius.'],
  [132, 'B', 'Đổi $T_1 = 400\\text{ K},\\; T_2 = 300\\text{ K}$.', '$V_2 = 6 \\cdot \\frac{300}{400} = 4{,}5\\text{ L}$.', 'Chọn B.', 'Dùng $27/127$.', 'Kiểm tra lại $V_2 < V_1$ khi làm lạnh.'],
  [133, 'D', 'Tính $V_2$ rồi trừ $V_1$.', '$V_2 = 10 \\cdot \\frac{439{,}5}{293} = 15\\text{ L} \\Rightarrow \\Delta V = 15 - 10 = 5\\text{ L}$.', 'Chọn D.', 'Trả lời $15\\text{ L}$ thay vì "tăng thêm $5\\text{ L}$".', 'Phân biệt thể tích lúc sau và độ tăng thể tích.'],
  [134, 'B', 'Công đẳng áp $|A| = p\\Delta V$.', '$\\Delta V = 3\\text{ L} = 3\\times 10^{-3}\\text{ m}^3 \\Rightarrow |A| = 10^5 \\times 3\\times 10^{-3} = 300\\text{ J}$.', 'Chọn B.', 'Lấy nhầm $V_2 = 8\\text{ L}$ thay vì $\\Delta V = 3\\text{ L}$.', 'Đổi thể tích về $\\text{m}^3$ khi tính công (J).'],
  [135, 'C', '$V_2 = 1{,}2V_1$.', '$T_2 = 1{,}2 \\times 300 = 360\\text{ K} \\Rightarrow t_2 = 360 - 273 = 87^\\circ\\text{C}$.', 'Chọn C.', 'Quên trừ $273$ nên chọn $360^\\circ\\text{C}$.', 'Đổi lại đơn vị cuối theo yêu cầu đề bài.'],
  [136, 'A', 'Giải $T_2 = T_1 \\cdot V_2/V_1$.', '$T_2 = 290 \\cdot \\frac{2{,}5}{2} = 362{,}5\\text{ K} \\Rightarrow t_2 = 89{,}5^\\circ\\text{C}$.', 'Chọn A.', 'Quên đổi về Celsius.', 'Thử lại: $362{,}5 / 290 = 1{,}25 = 2{,}5/2$.'],
  [137, 'A', 'Đồ thị tỉ lệ thuận $V = kT$.', 'Đường đẳng áp trong $(V, T)$ kéo dài qua gốc $(0; 0)$.', 'Chọn A.', 'Nhầm với đường đẳng nhiệt hypebol.', 'Hằng số tỉ lệ là $nR/p$.'],
  [138, 'D', 'Tại $V = 0$ thì $T = 0\\text{ K}$.', '$0\\text{ K} \\approx -273^\\circ\\text{C}$ nên đường kéo dài cắt trục $t$ tại $(-273; 0)$.', 'Chọn D.', 'Nhầm sang gốc $(0; 0)$.', 'Đó là cách đồ thị Charles gợi ý sự tồn tại độ không tuyệt đối.'],
  [139, 'B', 'Hệ số góc $V/T = nR/p$.', 'Đường càng dốc thì $nR/p$ càng lớn nên áp suất $p$ càng nhỏ: $p_1 < p_2$.', 'Chọn B.', 'Đoán nhầm đường dốc hơn có áp suất lớn hơn.', 'Kẻ đường $T = T_0$: $V_1 > V_2 \\Rightarrow p_1 < p_2$.'],
  [140, 'C', 'Áp suất $p$ giữ không đổi.', 'Đường thẳng nằm ngang vuông góc trục $p$.', 'Chọn C.', 'Nhầm sang đường đẳng tích.', 'Kiểm tra trục nào có giá trị không đổi.'],
  [141, 'A', 'Áp suất $p = p_0$ cố định.', 'Đường thẳng vuông góc với trục $p$.', 'Chọn A.', 'Nhầm với đẳng nhiệt vuông góc trục $T$.', 'Đường đẳng áp luôn vuông góc trục $p$ trên mọi hệ có $p$.'],
  [142, 'D', 'Kiểm tra tỉ lệ $V/T = 15/300 = 0{,}05$.', '$V_3 = 0{,}05 \\times 380 = 19\\text{ cm}^3$.', 'Chọn D.', 'Sai số cộng thêm do nhiệt độ tăng đều.', 'Dùng $V_3/380 = 17/340$.'],
  [143, 'C', 'Thể tích tăng khi $T$ tăng đẳng áp.', 'Khối lượng $m$ không đổi, $V$ tăng nên $\\rho = m/V$ giảm.', 'Chọn C.', 'Tưởng $\\rho$ không đổi như nước.', 'Đây là nguyên lí khiến khí nóng nhẹ hơn và bay lên.'],
  [144, 'D', 'Đẳng áp là $p$ không đổi, $V$ tăng.', 'Trên $(p, V)$ là đoạn thẳng nằm ngang song song trục $V$, hướng sang phải.', 'Chọn D.', 'Vẽ nhầm hướng sang trái.', '$T$ tăng kéo theo $V$ tăng nên mũi tên đi sang phải.'],

  // Dạng 10 (q145 - q160)
  [145, 'A', 'Quá trình đẳng tích $\\frac{p_1}{T_1} = \\frac{p_2}{T_2}$.', '$p_2 = 2 \\cdot \\frac{450}{300} = 3{,}0\\text{ atm}$.', 'Chọn A.', 'Dùng nhầm Celsius $177/27$.', 'Bình cứng giữ $V = \\text{const}$.'],
  [146, 'A', 'Phương trình trạng thái $\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$.', '$V_2 = \\frac{1 \\cdot 6 \\cdot 450}{300 \\cdot 3} = 3\\text{ L}$.', 'Chọn A.', 'Nhầm vị trí $T_1, T_2$ ở tử và mẫu.', 'Lập tỉ số trực tiếp: $V_2 = V_1 \\cdot (p_1/p_2) \\cdot (T_2/T_1)$.'],
  [147, 'D', 'Áp suất lốp xe tỉ lệ thuận với $T$ (K).', '$p_2 = 2{,}4 \\cdot \\frac{330}{300} = 2{,}64\\text{ bar}$.', 'Chọn D.', 'Dùng trực tiếp $57/27$ ra $5{,}07\\text{ bar}$.', 'Đây là lí do áp suất lốp tăng khi chạy đường dài trời nắng.'],
  [148, 'B', 'Độ dốc $p/T = nR/V$.', 'Đường $V_1$ dốc hơn nên $V_1 < V_2$.', 'Chọn B.', 'Nghĩ dốc hơn thì thể tích lớn hơn.', 'Kẻ $T = T_0$: áp suất cao hơn ứng thể tích nhỏ hơn.'],
  [149, 'C', 'Kết hợp cả $V$ giảm $4$ và $T$ tăng $2$.', '$\\frac{p_2}{p_1} = \\frac{V_1}{V_2} \\cdot \\frac{T_2}{T_1} = 4 \\times 2 = 8$ lần.', 'Chọn C.', 'Trừ hoặc cộng hai hệ số thay vì nhân.', 'Nén khí làm tăng áp suất, đun nóng càng làm tăng thêm.'],
  [150, 'C', 'Tính $T_2$ rồi trừ $273$.', '$T_2 = 300 \\cdot \\frac{2 \\cdot 4}{1{,}2 \\cdot 5} = 400\\text{ K} \\Rightarrow t_2 = 127^\\circ\\text{C}$.', 'Chọn C.', 'Quên đổi $400\\text{ K}$ về Celsius.', 'Thử lại: $1{,}2\\cdot 5/300 = 0{,}02 = 2\\cdot 4/400$.'],
  [151, 'A', 'Quá trình đẳng tích.', 'Tên gọi "đẳng tích" nghĩa là thể tích không đổi.', 'Chọn A.', 'Nhầm với đẳng nhiệt.', 'Đọc tên từng đoạn chu trình theo đúng định nghĩa.'],
  [152, 'B', 'Dùng $p = nRT/V$ với $n_2 = 0{,}5n_1$.', '$\\frac{p_2}{p_1} = \\frac{n_2 T_2}{n_1 T_1} = 0{,}5 \\times \\frac{240}{300} = 0{,}4$ lần.', 'Chọn B.', 'Quên nhân hệ số $0{,}5$ do xả khí.', 'Khi lượng khí thay đổi phải dùng phương trình Clapeyron thay vì $pV/T = \\text{const}$.'],
  [153, 'B', 'Áp dụng $V = nRT/p$.', '$V = \\frac{1 \\cdot 8{,}31 \\cdot 300}{10^5} = 0{,}02493\\text{ m}^3 = 24{,}93\\text{ L}$.', 'Chọn B.', 'Nhầm sang $22{,}4\\text{ L}$ ở $0^\\circ\\text{C}$.', 'Ở $27^\\circ\\text{C}$, thể tích mol lớn hơn $22{,}4\\text{ L}$.'],
  [154, 'D', 'Đổi $V = 0{,}01662\\text{ m}^3$.', '$p = \\frac{2 \\cdot 8{,}31 \\cdot 300}{0{,}01662} = 3 \\times 10^5\\text{ Pa}$.', 'Chọn D.', 'Quên đổi lít sang $\\text{m}^3$.', 'Nhận xét đẹp: $16{,}62 = 2 \\times 8{,}31$.'],
  [155, 'C', 'Phân tích sai số đơn vị lít vs $\\text{m}^3$.', '$V = 10\\text{ L} = 0{,}01\\text{ m}^3$, không đổi đơn vị làm tử số lớn gấp $1000$ lần.', 'Chọn C.', 'Nhầm là nhỏ hơn $1000$ lần.', 'Luôn kiểm tra bậc $10^{-3}$ khi đổi L sang $\\text{m}^3$.'],
  [156, 'C', 'Số mol $n = 64/32 = 2\\text{ mol}$.', '$V = \\frac{2 \\cdot 8{,}31 \\cdot 300}{2{,}493\\times 10^5} = 0{,}02\\text{ m}^3 = 20\\text{ L}$.', 'Chọn C.', 'Tính sai $n = 1$ mol.', 'Nhẩm nhanh: $8{,}31 \\times 300 = 2493$.'],
  [157, 'D', 'Dùng $\\rho = \\frac{pM}{RT}$.', '$\\rho = \\frac{10^5 \\times 0{,}028}{8{,}31 \\times 300} \\approx 1{,}12\\text{ kg/m}^3$.', 'Chọn D.', 'Quên đổi $M$ sang $\\text{kg/mol}$.', 'Không khí ở nhiệt độ phòng có $\\rho \\approx 1{,}2\\text{ kg/m}^3$ nên $1{,}12$ rất hợp lí.'],
  [158, 'A', 'Tính $V = \\frac{8{,}31 \\times 273}{101325}$.', '$V \\approx 0{,}0224\\text{ m}^3 = 22{,}4\\text{ L}$.', 'Chọn A.', 'Nhầm với điều kiện phòng $25^\\circ\\text{C}$.', 'Đây chính là nguồn gốc con số $22{,}4\\text{ L/mol}$ quen thuộc.'],
  [159, 'B', 'Đổi $V = 8{,}31\\times 10^{-3}\\text{ m}^3$.', '$n = \\frac{10^6 \\times 8{,}31\\times 10^{-3}}{8{,}31 \\times 300} = \\frac{10}{3} \\approx 3{,}33\\text{ mol}$.', 'Chọn B.', 'Lệch dấu phẩy do $10^6 \\times 10^{-3} = 10^3$.', 'Triệt tiêu $8{,}31$ ngay ở tử và mẫu.'],
  [160, 'D', 'Áp dụng $V = nRT/p$.', '$V = \\frac{100 \\cdot 8{,}31 \\cdot 300}{10^5} \\approx 2{,}49\\text{ m}^3$.', 'Chọn D.', 'Nhân thiếu $100$ mol.', 'Bóng thám không luôn có thể tích vài $\\text{m}^3$.'],

  // Dạng 11 (q161 - q176)
  [161, 'B', 'Nhớ hệ số $\\frac{1}{3}$ (ba phương $x, y, z$).', '$p = \\frac{1}{3}\\mu m\\overline{v^2}$.', 'Chọn B.', 'Nhầm với $\\frac{1}{2}$ của động năng.', 'Do chuyển động nhiệt chia đều 3 phương vuông góc nên có hệ số $\\frac{1}{3}$.'],
  [162, 'A', 'So sánh $\\frac{1}{3}\\mu m\\overline{v^2}$ với $\\frac{2}{3}\\mu\\overline{E_{\\text{đ}}}$ và $\\overline{E_{\\text{đ}}} = \\frac{3}{2}kT$.', '$p = \\frac{2}{3}\\mu\\cdot\\frac{3}{2}kT = \\mu kT$.', 'Chọn A.', 'Còn dư hệ số $\\frac{2}{3}$ hoặc $\\frac{3}{2}$.', 'Hệ thức cực gọn: $p = \\mu kT$.'],
  [163, 'B', 'Rút $\\mu = p / (kT)$.', '$\\mu = \\frac{1{,}38\\times 10^5}{1{,}38\\times 10^{-23}\\times 300} = \\frac{10^{28}}{300} \\approx 3{,}33\\times 10^{25}\\text{ m}^{-3}$.', 'Chọn B.', 'Nhầm dấu số mũ của $10^{-23}$.', 'Chia cho $10^{-23}$ bằng nhân $10^{23}$.'],
  [164, 'D', 'Áp dụng $p = \\mu kT$.', '$p = 10^{15} \\times 1{,}38\\times 10^{-23} \\times 300 = 4{,}14\\times 10^{-6}\\text{ Pa}$.', 'Chọn D.', 'Sai số mũ $10$.', 'Gộp riêng các số mũ: $15 - 23 + 2 = -6$.'],
  [165, 'A', 'Dùng $p = \\mu kT$ độc lập với khối lượng phân tử.', 'Cùng $\\mu$ và cùng $T$ nên $p_A = p_B$.', 'Chọn A.', 'Cho rằng phân tử nặng hơn va chạm tạo áp suất lớn hơn.', 'Phân tử nặng hơn chuyển động chậm hơn đúng để bù trừ cho khối lượng.'],
  [166, 'C', 'Từ $p = \\frac{1}{3}\\mu m\\overline{v^2}$.', '$p$ tỉ lệ thuận với tích $\\mu\\cdot\\overline{v^2}$: $2 \\times 1{,}5 = 3$ lần.', 'Chọn C.', 'Cộng hai hệ số thay vì nhân.', 'Chú ý đây là $\\overline{v^2}$ (không phải $v_{\\text{rms}}$ nên không bình phương).'],
  [167, 'C', 'Đưa $\\overline{E_{\\text{đ}}} = \\frac{1}{2}m\\overline{v^2}$ vào $p = \\frac{1}{3}\\mu m\\overline{v^2}$.', '$p = \\frac{2}{3}\\mu\\overline{E_{\\text{đ}}}$.', 'Chọn C.', 'Viết nhầm hệ số $\\frac{1}{3}$ hoặc $\\frac{3}{2}$.', 'Kiểm tra ngược: thay $\\overline{E_{\\text{đ}}} = \\frac{3}{2}kT$ ra đúng $p = \\mu kT$.'],
  [168, 'A', 'Vì $\\rho = \\mu m$ nên $p = \\frac{1}{3}\\rho\\overline{v^2}$.', '$\\overline{v^2} = \\frac{3p}{\\rho} = \\frac{3\\times 10^5}{1{,}2} = 2{,}5 \\times 10^5\\text{ m}^2/\\text{s}^2$.', 'Chọn A.', 'Quên nhân $3$ ở tử số.', 'Lấy căn bậc hai sẽ được $v_{\\text{rms}} = 500\\text{ m/s}$, rất đúng với không khí.'],
  [169, 'A', 'Dùng $\\overline{E_{\\text{đ}}} = \\frac{3}{2}kT$.', '$\\overline{E_{\\text{đ}}} = 1{,}5 \\times 1{,}38\\times 10^{-23} \\times 300 = 6{,}21 \\times 10^{-21}\\text{ J}$.', 'Chọn A.', 'Quên nhân $\\frac{3}{2}$.', 'Bậc độ lớn ở nhiệt độ phòng luôn khoảng $6 \\times 10^{-21}\\text{ J}$.'],
  [170, 'D', 'Định nghĩa hằng số Boltzmann.', '$k = \\frac{R}{N_A} \\approx 1{,}38 \\times 10^{-23}\\text{ J/K}$.', 'Chọn D.', 'Nhân hai hằng số.', 'Nhớ đơn vị $k$ là $\\text{J/K}$ (cho 1 phân tử), $R$ là $\\text{J/(mol}\\cdot\\text{K)}$ (cho 1 mol).'],
  [171, 'B', '$v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} \\propto \\sqrt{T}$.', '$T$ tăng $2$ lần $\\Rightarrow v_{\\text{rms}}$ tăng $\\sqrt{2}$ lần.', 'Chọn B.', 'Nhầm tăng $2$ lần như động năng.', 'Động năng tăng $2$ thì tốc độ chỉ tăng $\\sqrt{2}$.'],
  [172, 'D', 'Cùng $T$: tỉ số $v_{\\text{rms}}$ nghịch đảo căn tỉ số $M$.', '$\\frac{v_{\\text{He}}}{v_{\\text{O}_2}} = \\sqrt{\\frac{32}{4}} = \\sqrt{8} = 2\\sqrt{2}$.', 'Chọn D.', 'Quên lấy căn bậc hai.', 'Khí nhẹ hơn luôn chuyển động nhanh hơn ở cùng nhiệt độ.'],
  [173, 'C', 'Thay SI vào $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$.', '$v_{\\text{rms}} = \\sqrt{\\frac{3 \\times 8{,}31 \\times 300}{0{,}032}} = \\sqrt{233718{,}75} \\approx 483\\text{ m/s}$.', 'Chọn C.', 'Quên đổi $M$ sang $\\text{kg/mol}$ hoặc quên lấy căn.', 'Tốc độ phân tử khí ở nhiệt độ phòng cỡ vài trăm m/s.'],
  [174, 'B', 'Nội năng khí đơn nguyên tử: $U = \\frac{3}{2}nRT$.', '$U = 1{,}5 \\times 2 \\times 8{,}31 \\times 300 = 7479\\text{ J}$.', 'Chọn B.', 'Quên hệ số $\\frac{3}{2}$ hoặc quên nhân $2\\text{ mol}$.', 'Kiểm tra lại $3 \\times 2493 = 7479\\text{ J}$.'],
  [175, 'D', '$\\overline{E_{\\text{đ}}} = \\frac{3}{2}kT$ chỉ phụ thuộc $T$.', 'Cùng nhiệt độ $300\\text{ K}$ nên động năng tịnh tiến trung bình bằng nhau.', 'Chọn D.', 'Cho rằng khí nặng hoặc nhanh hơn có động năng lớn hơn.', 'Chỉ khác tốc độ, không khác động năng trung bình.'],
  [176, 'C', '$v_{\\text{rms}}$ tăng $3$ lần $\\Rightarrow T$ tăng $3^2 = 9$ lần.', '$T_2 = 9 \\times 300 = 2700\\text{ K}$.', 'Chọn C.', 'Nhân $3$ thay vì $9$.', 'Bình phương tỉ số tốc độ để ra tỉ số nhiệt độ tuyệt đối.']
];

export const g12PhysicsModule2Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `phy12-s${suffix}`,
      courseId: 'grade12:physics',
      moduleId: 'phy12-m2',
      questionId: `phy12-q${suffix}`,
      recognition,
      detailedSteps: [
        { order: 1, title: 'Phân tích & tính toán', explanation: calculation },
        { order: 2, title: 'Kết luận', explanation: conclusion }
      ],
      finalAnswer: answer,
      commonMistakes: [mistake],
      reviewSuggestions: [review]
    };
  }
);
