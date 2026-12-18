import type { CourseSolution } from '@/data/schema';

type SolutionSpec = {
  number: number;
  answer: 'A' | 'B' | 'C' | 'D';
  recognition: string;
  calculation: string;
  conclusion: string;
  mistake: string;
  review: string;
};

const s = (
  number: number,
  answer: SolutionSpec['answer'],
  recognition: string,
  calculation: string,
  conclusion: string,
  mistake: string,
  review: string
): SolutionSpec => ({
  number,
  answer,
  recognition,
  calculation,
  conclusion,
  mistake,
  review
});

const specs: SolutionSpec[] = [
  // Dạng 9: q129 - q144
  s(
    129,
    'C',
    'Các nhóm biên đều có tần số dương ($4 > 0$ và $5 > 0$), nên $R = a_{\\text{cuối}} - a_{\\text{đầu}}$.',
    '$R = 50 - 10 = 40$.',
    'Khoảng biến thiên bằng $40$, chọn phương án C.',
    'Lấy giá trị đại diện $45 - 15 = 30$ thay vì hai đầu mút ngoài cùng.',
    'Nhớ $R$ của mẫu ghép nhóm tính theo hai đầu mút biên của các nhóm có tần số dương.'
  ),
  s(
    130,
    'B',
    'Bỏ qua các nhóm có tần số $0$ ở hai đầu trước khi xác định hai đầu mút của khoảng biến thiên.',
    'Nhóm đầu tiên có số liệu là $[30; 60)$ ($a_1 = 30$) và nhóm cuối cùng có số liệu là $[90; 120)$ ($a_{\\text{cuối}} = 120$). Vậy $R = 120 - 30 = 90$ phút.',
    'Khoảng biến thiên bằng $90$ phút, chọn phương án B.',
    'Lấy $150 - 0 = 150$ mà không để ý hai nhóm biên có tần số bằng $0$.',
    'Luôn kiểm tra cột tần số ở dòng đầu và dòng cuối bảng trước khi tính $R$.'
  ),
  s(
    131,
    'A',
    'Khi nhóm cuối cùng $[35; 40)$ rỗng đi, đầu mút phải mới dời về $35$.',
    'Khoảng biến thiên ban đầu $R_1 = 40 - 20 = 20\\text{ cm}$; khoảng biến thiên mới $R_2 = 35 - 20 = 15\\text{ cm}$, tức giảm đi $5\\text{ cm}$.',
    'Khoảng biến thiên giảm $5\\text{ cm}$, chọn phương án A.',
    'Cho rằng khung bảng giữ nguyên nên khoảng biến thiên không đổi.',
    'Ôn định nghĩa chính xác về nhóm đầu và nhóm cuối chứa dữ liệu.'
  ),
  s(
    132,
    'C',
    'So sánh cận dưới $a_1$ với $\\min_{\\text{gốc}}$ và cận trên $a_{k+1}$ với $\\max_{\\text{gốc}}$.',
    'Mọi giá trị trong mẫu gốc đều thỏa $a_1 \\le x_i < a_{k+1}$, do đó $R = a_{k+1} - a_1 \\ge x_{\\max} - x_{\\min} = R_{\\text{gốc}}$.',
    'Luôn có $R \\ge R_{\\text{gốc}}$, chọn phương án C.',
    'Nghĩ việc làm tròn ghép nhóm làm khoảng biến thiên nhỏ đi.',
    'Ôn tính chất xấp xỉ của khoảng biến thiên mẫu số liệu ghép nhóm.'
  ),
  s(
    133,
    'C',
    '$6$ nhóm liên tiếp độ rộng $5$ ghép từ $12$ đến $12 + 6\\cdot 5 = 42$.',
    'Đầu mút trái nhóm đầu là $a_1 = 12$, đầu mút phải nhóm thứ sáu là $12 + 6 \\cdot 5 = 42$. Do đó $R = 42 - 12 = 30$.',
    'Khoảng biến thiên bằng $30$, chọn phương án C.',
    'Chỉ nhân $5$ với $(6 - 1)$ nên ra $25$ thay vì $30$.',
    'Tổng độ dài $k$ khoảng liên tiếp có độ rộng $h$ bằng đúng $k \\cdot h$.'
  ),
  s(
    134,
    'B',
    'Tính $R$ của từng lớp từ khoảng ghép nhóm rồi lấy hiệu.',
    '$R_{12\\text{A}} = 5 - 1 = 4$ giờ; $R_{12\\text{B}} = 5{,}5 - 0{,}5 = 5$ giờ. Suy ra $R_{12\\text{B}} - R_{12\\text{A}} = 1$ giờ.',
    'Hiệu bằng $1$ giờ, chọn phương án B.',
    'Chỉ trừ một đầu mút hoặc trừ nhầm dấu hai đầu.',
    'Tính rõ từng giá trị $R_{12\\text{A}}$ và $R_{12\\text{B}}$ trước khi trừ.'
  ),
  s(
    135,
    'D',
    'So sánh bản chất hai thước đo độ phân tán khi có giá trị ngoại lệ.',
    'Khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$ loại bỏ $25\\%$ giá trị nhỏ nhất và $25\\%$ giá trị lớn nhất, chỉ đo $50\\%$ dữ liệu trung tâm nên không bị kéo lệch bởi các điểm bất thường.',
    'Nhận định đúng là phương án D.',
    'Nhầm lẫn rằng khoảng biến thiên phản ánh tốt hơn khi có điểm đột biến.',
    'Ôn lại ưu nhược điểm giữa khoảng biến thiên $R$ và khoảng tứ phân vị $\\Delta_Q$.'
  ),
  s(
    136,
    'B',
    'Vì tổng cỡ mẫu $n = 40$, tìm phương trình ràng buộc $m + n$ và tối thiểu hóa đầu mút phải nhóm cuối có tần số dương.',
    'Ta có $m + 12 + 18 + 4 + n = 40 \\Leftrightarrow m + n = 6$. Do $m > 0$ nên đầu mút trái luôn là $10$. Để $R$ nhỏ nhất, chọn $n = 0$ ($m = 6 > 0$); khi đó nhóm cuối chứa dữ liệu là $[25; 30)$, cho $R_{\\min} = 30 - 10 = 20\\text{ km}$.',
    'Giá trị nhỏ nhất của $R$ là $20\\text{ km}$, chọn phương án B.',
    'Nghĩ $n$ phải dương nên kết luận $R = 35 - 10 = 25\\text{ km}$.',
    'Rèn kỹ năng xét giá trị $0$ ở nhóm tần số tham số trong bài toán khoảng biến thiên.'
  ),
  s(
    137,
    'B',
    'Áp dụng công thức định nghĩa khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$.',
    '$\\Delta_Q = 23{,}5 - 14{,}5 = 9$.',
    'Khoảng tứ phân vị bằng $9$, chọn phương án B.',
    'Lấy $Q_3 - Q_2$ hoặc $Q_2 - Q_1$ thay vì hiệu $Q_3 - Q_1$.',
    'Ghi nhớ trung vị $Q_2$ không tham gia trực tiếp vào hiệu $\\Delta_Q = Q_3 - Q_1$.'
  ),
  s(
    138,
    'B',
    'Tính vị trí $\\frac{n}{4}$ và so sánh với cột tần số tích lũy.',
    'Có $\\frac{n}{4} = \\frac{40}{4} = 10$. Tần số tích lũy nhóm $1$ là $cf_1 = 5 < 10$, nhóm $2$ là $cf_2 = 5 + 15 = 20 \\ge 10$.',
    'Vậy $Q_1$ thuộc nhóm $[10; 20)$, chọn phương án B.',
    'So sánh với tần số đơn từng nhóm thay vì tần số tích lũy.',
    'Luôn lập dòng tần số tích lũy trước khi tìm nhóm chứa $Q_1, Q_2, Q_3$.'
  ),
  s(
    139,
    'C',
    'Xác định nhóm chứa $Q_1$ ứng với $\\frac{n}{4} = 8$ rồi áp dụng công thức nội suy.',
    'Tích lũy $cf_1 = 4 < 8 \\le cf_2 = 12$ nên $Q_1 \\in [20; 30)$ với $cf_1 = 4, m_2 = 8, h = 10$. Suy ra $Q_1 = 20 + \\frac{8 - 4}{8}\\cdot 10 = 20 + 5 = 25$.',
    'Tứ phân vị thứ nhất $Q_1 = 25$, chọn phương án C.',
    'Lấy nhầm $cf_2 = 12$ vào tử số công thức nội suy thay vì $cf_1 = 4$.',
    'Ghi nhớ tử số trong công thức $Q_1$ là $\\frac{n}{4} - cf_{i-1}$ với $cf_{i-1}$ của nhóm ngay phía trước.'
  ),
  s(
    140,
    'D',
    'Xác định nhóm chứa $Q_3$ ứng với $\\frac{3n}{4} = 30$ rồi nội suy.',
    'Tích lũy $cf_1 = 6$, $cf_2 = 16$, $cf_3 = 16 + 16 = 32 \\ge 30$, nên $Q_3 \\in [10; 14)$ với $cf_2 = 16, m_3 = 16, h = 4$. Khi đó $Q_3 = 10 + \\frac{30 - 16}{16}\\cdot 4 = 10 + 3{,}5 = 13{,}5$.',
    'Giá trị $Q_3 = 13{,}5$, chọn phương án D.',
    'Lấy $\\frac{n}{4} = 10$ thay vì $\\frac{3n}{4} = 30$ hoặc quên nhân độ rộng $h = 4$.',
    'Ôn lại công thức tính $Q_3$ cho mẫu ghép nhóm.'
  ),
  s(
    141,
    'B',
    'Tính lần lượt $Q_1$ (tại $\\frac{n}{4} = 15$) và $Q_3$ (tại $\\frac{3n}{4} = 45$), rồi lấy hiệu $\\Delta_Q = Q_3 - Q_1$.',
    'Tích lũy: $cf_1 = 9$, $cf_2 = 24$, $cf_3 = 45$, $cf_4 = 60$. Với $Q_1 \\in [155; 160)$: $Q_1 = 155 + \\frac{15 - 9}{15}\\cdot 5 = 157$. Với $Q_3 \\in [160; 165)$: $Q_3 = 160 + \\frac{45 - 24}{21}\\cdot 5 = 165$. Vậy $\\Delta_Q = 165 - 157 = 8\\text{ cm}$.',
    'Khoảng tứ phân vị bằng $8\\text{ cm}$, chọn phương án B.',
    'Tính sai tích lũy $cf_2$ hoặc trừ nhầm nhóm chứa $Q_3$.',
    'Khi tính toán cẩn thận từng cột tích lũy, các giá trị nội suy rất dễ kiểm chứng.'
  ),
  s(
    142,
    'D',
    'Tính khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$ rồi kiểm tra ngưỡng $Q_1 - 1{,}5\\Delta_Q$ và $Q_3 + 1{,}5\\Delta_Q$.',
    '$\\Delta_Q = 38 - 22 = 16$. Ngưỡng dưới: $22 - 1{,}5 \\cdot 16 = -2$; ngưỡng trên: $38 + 1{,}5 \\cdot 16 = 62$. Giá trị $65 > 62$ nằm ngoài khoảng cho phép.',
    'Giá trị ngoại lệ là $65$, chọn phương án D.',
    'Dùng hệ số $1$ thay vì $1{,}5$ dẫn tới chọn nhầm $-1$ hoặc $60$.',
    'Nhớ chuẩn công thức phát hiện ngoại lệ dùng hệ số $1{,}5\\,\\Delta_Q$.'
  ),
  s(
    143,
    'B',
    'Tính $\\Delta_Q$ cho từng câu lạc bộ; giá trị nào nhỏ hơn chứng tỏ $50\\%$ dữ liệu trung tâm đồng đều hơn.',
    '$\\Delta_Q(A) = 6{,}8 - 3{,}2 = 3{,}6$ và $\\Delta_Q(B) = 6{,}4 - 4{,}0 = 2{,}4$. Vì $2{,}4 < 3{,}6$, CLB B phân tán ít hơn ở nửa giữa.',
    'Nhận định đúng là phương án B.',
    'Hiểu ngược rằng $\\Delta_Q$ lớn hơn thì đồng đều hơn.',
    'Ghi nhớ nguyên tắc chung: mọi số đo độ phân tán ($R, \\Delta_Q, s^2, s$) càng nhỏ thì dữ liệu càng đồng đều.'
  ),
  s(
    144,
    'B',
    'Dựa vào $Q_1 = 15 \\in [10; 20)$ để thế ngược vào công thức nội suy với $\\frac{n}{4} = 10$ và $cf_1 = 6$.',
    'Áp dụng công thức tại nhóm $[10; 20)$: $Q_1 = 10 + \\frac{10 - 6}{a}\\cdot 10 = 15 \\Leftrightarrow \\frac{40}{a} = 5 \\Leftrightarrow a = 8$. Kiểm tra $cf_2 = 6 + 8 = 14 \\ge 10$ hoàn toàn thỏa mãn.',
    'Tần số $a = 8$, chọn phương án B.',
    'Nhân chéo nhầm độ rộng nhóm $10$ hoặc quên điều kiện kiểm tra ngược $cf_2 \\ge 10$.',
    'Ôn bài toán ngược tìm tần số ẩn khi biết giá trị tứ phân vị.'
  ),

  // Dạng 10: q145 - q160
  s(
    145,
    'B',
    'Giá trị đại diện là trung bình cộng hai đầu mút của khoảng.',
    '$x_i = \\frac{12 + 20}{2} = 16$.',
    'Giá trị đại diện bằng $16$, chọn phương án B.',
    'Lấy hiệu hoặc tổng $12 + 20 = 32$ quên chia đôi.',
    'Ôn cách lập cột giá trị đại diện cho bảng ghép nhóm.'
  ),
  s(
    146,
    'B',
    'Độ lệch chuẩn bằng căn bậc hai số học của phương sai: $s = \\sqrt{s^2}$.',
    '$s = \\sqrt{6{,}25} = 2{,}5$.',
    'Độ lệch chuẩn bằng $2{,}5$, chọn phương án B.',
    'Chia đôi $6{,}25$ hoặc bình phương lên $6{,}25^2$.',
    'Phân biệt ký hiệu $s^2$ (phương sai) và $s$ (độ lệch chuẩn).'
  ),
  s(
    147,
    'C',
    'Kiểm tra mẫu số chuẩn SGK Toán 12 KNTT và đơn vị đo của phương sai $s^2$.',
    'Theo SGK Toán 12, phương sai mẫu ghép nhóm chia cho đúng cỡ mẫu $n = 50$. Vì bình phương độ lệch $(x_i - \\overline{x})^2$, đơn vị của $s^2$ là $\\text{cm}^2$.',
    'Kết luận đúng là phương án C.',
    'Chia cho $n - 1 = 49$ hoặc giữ nguyên đơn vị $\\text{cm}$ như độ lệch chuẩn $s$.',
    'Nhớ độ lệch chuẩn $s$ cùng đơn vị dữ liệu, còn phương sai $s^2$ mang bình phương đơn vị.'
  ),
  s(
    148,
    'B',
    'Tính giá trị đại diện $3, 5, 7$; nhận thấy tần số đối xứng quanh nhóm giữa nên $\\overline{x} = 5$.',
    'Với $\\overline{x} = 5$: $s^2 = \\frac{5(3-5)^2 + 10(5-5)^2 + 5(7-5)^2}{20} = \\frac{20 + 0 + 20}{20} = 2$.',
    'Phương sai $s^2 = 2$, chọn phương án B.',
    'Lấy căn ra $\\sqrt{2}$ mặc dù đề hỏi phương sai $s^2$.',
    'Đọc kỹ đề hỏi phương sai $s^2$ hay độ lệch chuẩn $s$.'
  ),
  s(
    149,
    'B',
    'Tìm giá trị đại diện $12, 16, 20$, tính $s^2$ rồi lấy căn tìm độ lệch chuẩn $s$.',
    'Tần số đối xứng $(2; 12; 2)$ với $n = 16$ cho $\\overline{x} = 16$. Ta có $s^2 = \\frac{2(12-16)^2 + 12(0)^2 + 2(20-16)^2}{16} = \\frac{32 + 32}{16} = 4$, suy ra $s = \\sqrt{4} = 2\\text{ kg}$.',
    'Độ lệch chuẩn bằng $2\\text{ kg}$, chọn phương án B.',
    'Dừng lại ở bước $s^2 = 4$ mà quên lấy căn tìm $s$.',
    'Luôn kiểm tra bước cuối có cần lấy căn bậc hai hay không.'
  ),
  s(
    150,
    'B',
    'Tính số trung bình $\\overline{x}$ rồi dùng công thức $s^2 = \\frac{1}{n}\\sum m_i x_i^2 - \\overline{x}^2$.',
    'Giá trị đại diện là $2, 4, 6$. Có $\\overline{x} = \\frac{4\\cdot 2 + 4\\cdot 4 + 2\\cdot 6}{10} = 3{,}6$ và $\\frac{1}{10}(4\\cdot 4 + 4\\cdot 16 + 2\\cdot 36) = \\frac{152}{10} = 15{,}2$. Vậy $s^2 = 15{,}2 - 3{,}6^2 = 15{,}2 - 12{,}96 = 2{,}24$.',
    'Phương sai bằng $2{,}24$, chọn phương án B.',
    'Nhầm giá trị $\\overline{x} = 4$ như trường hợp bảng đối xứng.',
    'Khi tần số hai đầu không bằng nhau, bắt buộc phải tính lại $\\overline{x}$.'
  ),
  s(
    151,
    'A',
    'Áp dụng công thức rút gọn phương sai $s^2 = \\frac{1}{n}\\sum m_i x_i^2 - \\overline{x}^2$.',
    '$s^2 = 73 - 8^2 = 73 - 64 = 9 \\Rightarrow s = \\sqrt{9} = 3$.',
    'Độ lệch chuẩn bằng $3$, chọn phương án A.',
    'Quên bình phương $\\overline{x} = 8$ thành $73 - 8 = 65$.',
    'Ôn công thức tính nhanh phương sai không cần trừ từng giá trị đại diện.'
  ),
  s(
    152,
    'D',
    'Do bảng đối xứng quanh nhóm $[4; 8)$ nên $\\overline{x} = 6$; thiết lập phương trình từ $s^2 = 4$.',
    'Giá trị đại diện là $2, 6, 10$. Ta có $s^2 = 4 = \\frac{a(2-6)^2 + b(0)^2 + a(10-6)^2}{32} = \\frac{32a}{32} = a \\Rightarrow a = 4$. Từ $2a + b = 32$ suy ra $b = 24$.',
    'Giá trị cần tìm là $b = 24$, chọn phương án D.',
    'Giải ra $a = 4$ rồi chọn $8$ hoặc $2a = 8$ thay vì tính $b = 32 - 2a$.',
    'Kiểm tra lại bằng cách thay $a = 4, b = 24$ tính ngược lại phương sai.'
  ),
  s(
    153,
    'A',
    'So sánh độ lệch chuẩn khi hai nhóm có cùng điểm trung bình.',
    'Vì $s_A = 0{,}8 < s_B = 1{,}4$, mức độ phân tán điểm xung quanh $7{,}5$ của nhóm A nhỏ hơn nhóm B.',
    'Điểm của nhóm A đồng đều hơn, chọn phương án A.',
    'Nhầm rằng độ lệch chuẩn lớn thể hiện điểm thi tốt hơn.',
    'Độ lệch chuẩn nhỏ phản ánh dữ liệu tập trung đều quanh giá trị trung bình.'
  ),
  s(
    154,
    'B',
    'Trong đầu tư tài chính, phương sai/độ lệch chuẩn của tỉ suất sinh lời đo mức độ rủi ro biến động.',
    'Vì hai mã cùng lợi nhuận kỳ vọng $1{,}2\\%$ và $s_Y^2 = 2{,}56 < s_X^2 = 4{,}84$, mã Y ít biến động hơn.',
    'Nên chọn mã cổ phiếu Y, chọn phương án B.',
    'Tưởng phương sai lớn sinh lời cao hơn dù lợi nhuận trung bình hai mã bằng nhau.',
    'Ôn ứng dụng độ lệch chuẩn trong đánh giá rủi ro tài chính và kiểm soát chất lượng.'
  ),
  s(
    155,
    'D',
    'Khi cộng cùng hằng số $c = 10$ vào mọi số liệu, trung bình $\\overline{x}$ tăng $10$ nên độ lệch $x_i - \\overline{x}$ triệt tiêu $10$.',
    'Độ lệch mới $(x_i + 10) - (\\overline{x} + 10) = x_i - \\overline{x}$ không thay đổi, suy ra phương sai $s^2$ giữ nguyên.',
    'Phương sai không thay đổi, chọn phương án D.',
    'Cộng thêm $10$ hoặc $10^2$ vào phương sai cũ.',
    'Nhớ tính chất bất biến của các số đo độ phân tán dưới phép tịnh tiến dữ liệu.'
  ),
  s(
    156,
    'C',
    'Khi nhân mọi đầu mút dữ liệu với hằng số $k = 3$, phương sai nhân lên $k^2 = 9$ lần.',
    '$s_{\\text{mới}}^2 = 3^2 \\cdot 5 = 9 \\cdot 5 = 45$.',
    'Phương sai mới bằng $45$, chọn phương án C.',
    'Chỉ nhân phương sai với $k = 3$ thay vì $k^2 = 9$.',
    'Phân biệt tỉ lệ biến đổi của độ lệch chuẩn ($|k|$) và phương sai ($k^2$).'
  ),
  s(
    157,
    'A',
    'Hai tuyến xe có cùng vận tốc trung bình $40\\text{ km/h}$, cần so sánh độ lệch chuẩn $s_1$ và $s_2$.',
    'Vì $s_1 = 3{,}2 < s_2 = 5{,}1$, vận tốc các chuyến của Tuyến $1$ ít dao động hơn.',
    'Tuyến $1$ chạy ổn định tốc độ hơn Tuyến $2$, chọn phương án A.',
    'Chọn Tuyến $2$ vì thấy số $5{,}1$ lớn hơn.',
    'Luôn so sánh độ ổn định theo chiều ngược lại với độ lớn của $s$.'
  ),
  s(
    158,
    'C',
    'Từ $s = 0 \\Leftrightarrow \\sum m_i(x_i - \\overline{x})^2 = 0$, mọi nhóm có tần số $m_i > 0$ phải có $x_i = \\overline{x}$.',
    'Vì các nhóm ghép liên tiếp nhau có giá trị đại diện phân biệt đôi một, điều kiện $x_i = \\overline{x}$ chỉ xảy ra khi tất cả số liệu cùng rơi vào duy nhất một nhóm.',
    'Kết luận đúng là phương án C.',
    'Cho rằng trung bình cộng phải bằng $0$ hoặc các nhóm phải rộng bằng nhau.',
    'Ôn lại bản chất không âm của tổng bình phương $\\sum m_i(x_i - \\overline{x})^2$.'
  ),
  s(
    159,
    'B',
    'Khi mọi đầu mút nhân $2$, độ lệch chuẩn mới là $s_2 = 2s_1$, suy ra $s_2^2 = 4s_1^2$.',
    'Tính $s_2 = 2 \\cdot 1{,}8 = 3{,}6$ triệu đồng, do đó phương sai Quý II là $s_2^2 = 3{,}6^2 = 12{,}96$.',
    'Phương sai bằng $12{,}96$, chọn phương án B.',
    'Chỉ lấy $s_1^2 = 3{,}24$ nhân $2$ hoặc dừng ở $s_2 = 3{,}6$.',
    'Chú ý câu hỏi cho độ lệch chuẩn $s_1$ nhưng hỏi phương sai $s_2^2$.'
  ),
  s(
    160,
    'D',
    'Áp dụng quy tắc biến đổi tuyến tính $y = ax + b$ với $a = -2, b = 5$: $s_2 = |a|s_1$ và $s_2^2 = a^2 s_1^2$.',
    'Độ lệch chuẩn của $M_2$ là $s_2 = |-2|\\cdot 4 = 8$, suy ra phương sai $s_2^2 = 8^2 = 64$.',
    'Phương sai của $M_2$ bằng $64$, chọn phương án D.',
    'Bị nhiễu bởi số $+5$ hoặc bình phương thiếu dấu của $-2$.',
    'Số hạng cộng $b$ bị triệt tiêu hoàn toàn khi tính phương sai; chỉ hệ số nhân $a$ tác động theo $a^2$.'
  )
];

export const g12MathModule3Solutions: CourseSolution[] = specs.map(spec => {
  const suffix = String(spec.number).padStart(3, '0');

  return {
    id: `math12-s${suffix}`,
    courseId: 'grade12:math',
    moduleId: 'math12-m3',
    questionId: `math12-q${suffix}`,
    recognition: spec.recognition,
    detailedSteps: [
      { order: 1, title: 'Lập luận & tính toán', explanation: spec.calculation },
      { order: 2, title: 'Kết luận', explanation: spec.conclusion }
    ],
    finalAnswer: spec.answer,
    commonMistakes: [spec.mistake],
    reviewSuggestions: [spec.review]
  };
});
