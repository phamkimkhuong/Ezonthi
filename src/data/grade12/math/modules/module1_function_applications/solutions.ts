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
  // Dạng 1: q001 - q016
  s(
    1,
    'A',
    'Tính đạo hàm của hàm bậc ba rồi xét dấu $y^{\\prime} < 0$.',
    '$y^{\\prime} = 3x^2 - 3 = 0 \\Leftrightarrow x = \\pm 1$. Vì $a = 3 > 0$ nên $y^{\\prime} < 0$ khi $-1 < x < 1$.',
    'Hàm số nghịch biến trên khoảng $(-1; 1)$, chọn phương án A.',
    'Nhầm khoảng trong hai nghiệm của tam thức bậc hai thành đồng biến.',
    'Ôn lại quy tắc "trong trái, ngoài cùng" xét dấu tam thức bậc hai.'
  ),
  s(
    2,
    'B',
    'Tìm tập xác định rồi tính đạo hàm hàm phân thức bậc nhất trên bậc nhất.',
    'Tập xác định $D = \\mathbb{R} \\setminus \\{-1\\}$. Đạo hàm $y^{\\prime} = \\frac{2\\cdot 1 - (-1)\\cdot 1}{(x + 1)^2} = \\frac{3}{(x + 1)^2} > 0, \\forall x \\ne -1$.',
    'Phải tách riêng hai khoảng đồng biến $(-\\infty; -1)$ và $(-1; +\\infty)$, chọn B.',
    'Dùng ký hiệu hợp $\\cup$ hoặc kết luận đồng biến trên cả $\\mathbb{R} \\setminus \\{-1\\}$.',
    'Ôn nguyên tắc kết luận tính đơn điệu của hàm có điểm gián đoạn.'
  ),
  s(
    3,
    'C',
    'Xác định nghiệm đơn (bội lẻ) và nghiệm bội chẵn của biểu thức $f^{\\prime}(x)$.',
    'Nhân tử $(x + 2)^2 \\ge 0$ không đổi dấu qua $-2$. Dấu của $f^{\\prime}(x)$ phụ thuộc vào $(x - 1)(x - 3)$, âm khi $1 < x < 3$.',
    'Hàm số $f(x)$ nghịch biến trên khoảng $(1; 3)$, chọn phương án C.',
    'Đổi dấu cả qua nghiệm bội chẵn $x = -2$.',
    'Ôn quy tắc đan dấu qua nghiệm bội lẻ của đạo hàm.'
  ),
  s(
    4,
    'A',
    'Hàm bậc ba có hệ số $a < 0$, tìm khoảng $y^{\\prime} > 0$.',
    '$y^{\\prime} = -3x^2 + 6x = -3x(x - 2)$. Tam thức bậc hai hệ số âm dương ở giữa hai nghiệm $x = 0$ và $x = 2$.',
    'Hàm số đồng biến trên $(0; 2)$, chọn phương án A.',
    'Quên dấu trừ ở $-3x^2$ nên chọn nhầm hai khoảng ngoài.',
    'Ôn xét dấu đạo hàm hàm bậc ba khi $a < 0$.'
  ),
  s(
    5,
    'B',
    'Tìm điều kiện xác định của căn thức trước khi tính đạo hàm.',
    'Tập xác định $D = [-2; 2]$. Trên $(-2; 2)$ có $y^{\\prime} = \\frac{-x}{\\sqrt{4 - x^2}} < 0 \\Leftrightarrow x > 0$.',
    'Kết hợp tập xác định, hàm số nghịch biến trên $(0; 2)$, chọn B.',
    'Quên điều kiện $x \\le 2$ nên chọn $(0; +\\infty)$ hoặc $(2; +\\infty)$.',
    'Luôn tìm tập xác định của căn thức trước khi lập bảng biến thiên.'
  ),
  s(
    6,
    'B',
    'Giải bất phương trình $y^{\\prime} < 0$ rồi đếm số nguyên thuộc khoảng tìm được.',
    '$y^{\\prime} = x^2 - 2x - 3 < 0 \\Leftrightarrow -1 < x < 3$. Các số nguyên thuộc $(-1; 3)$ là $0, 1, 2$.',
    'Có tất cả $3$ số nguyên thỏa mãn, chọn phương án B.',
    'Đếm cả hai đầu mút $-1$ và $3$ vào khoảng mở $(-1; 3)$.',
    'Ôn cách đếm phần tử nguyên trong khoảng mở $(a; b)$.'
  ),
  s(
    7,
    'D',
    'Tính đạo hàm trên $\\mathbb{R} \\setminus \\{0\\}$ và xét dấu tử thức.',
    '$y^{\\prime} = 1 - \\frac{4}{x^2} = \\frac{x^2 - 4}{x^2} > 0 \\Leftrightarrow x^2 > 4 \\Leftrightarrow x < -2$ hoặc $x > 2$.',
    'Trong các phương án đã cho, hàm số đồng biến trên $(2; +\\infty)$, chọn D.',
    'Bỏ qua mẫu số nên nhầm khoảng đồng biến chứa cả điểm gián đoạn $x = 0$.',
    'Ôn tính đơn điệu của hàm dạng $y = x + \\frac{k}{x}$.'
  ),
  s(
    8,
    'C',
    'Hàm bậc ba có $a = \\frac{1}{3} > 0$ đồng biến trên $\\mathbb{R}$ khi $y^{\\prime} \\ge 0$ với mọi $x \\in \\mathbb{R}$.',
    '$y^{\\prime} = x^2 + 2mx + 4 \\ge 0, \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta^{\\prime} = m^2 - 4 \\le 0 \\Leftrightarrow -2 \\le m \\le 2$.',
    'Các giá trị nguyên $m \\in \\{-2, -1, 0, 1, 2\\}$, có $5$ giá trị, chọn C.',
    'Dùng điều kiện $\\Delta^{\\prime} < 0$ mà bỏ sót dấu bằng tại $m = \\pm 2$.',
    'Ôn điều kiện tham số để hàm bậc ba đồng biến trên $\\mathbb{R}$.'
  ),
  s(
    9,
    'A',
    'Phân biệt câu hỏi "điểm cực đại của hàm số" là hoành độ $x_0$.',
    '$y^{\\prime} = 3x^2 - 6x = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$. Với $y^{\\prime\\prime} = 6x - 6$, có $y^{\\prime\\prime}(0) = -6 < 0$.',
    'Điểm cực đại của hàm số là $x = 0$, chọn phương án A.',
    'Chọn nhầm giá trị cực đại $y = 4$ hoặc tọa độ điểm đồ thị $(0; 4)$.',
    'Đọc kỹ câu hỏi về cực trị hàm số và cực trị đồ thị.'
  ),
  s(
    10,
    'B',
    'Tính nghiệm $y^{\\prime} = 0$, tìm điểm cực tiểu rồi thế vào hàm số $y$.',
    '$y^{\\prime} = x^2 - 4x + 3 = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$. Vì $y^{\\prime\\prime}(3) = 2 > 0$ nên $x_{\\text{CT}} = 3$, tính $y(3) = 9 - 18 + 9 + 1 = 1$.',
    'Giá trị cực tiểu của hàm số bằng $1$, chọn phương án B.',
    'Trả lời nhầm hoành độ $x = 3$ thay vì giá trị cực tiểu $y(3)$.',
    'Ôn cách dùng đạo hàm cấp hai tìm cực trị.'
  ),
  s(
    11,
    'B',
    'Số điểm cực trị bằng số nghiệm bội lẻ của $f^{\\prime}(x) = 0$ khi hàm liên tục trên $\\mathbb{R}$.',
    'Các nghiệm đơn/bội lẻ là $x = 0$ (bội $1$) và $x = -3$ (bội $3$); nghiệm $x = 1$ bội $2$ không làm đổi dấu $f^{\\prime}(x)$.',
    'Hàm số có $2$ điểm cực trị, chọn phương án B.',
    'Đếm cả nghiệm bội chẵn $x = 1$ vào số điểm cực trị.',
    'Ôn quy tắc đếm cực trị qua số mũ của nhân tử trong $f^{\\prime}(x)$.'
  ),
  s(
    12,
    'B',
    'Kiểm tra điều kiện hàm số xác định và liên tục tại nơi đạo hàm đổi dấu.',
    'Tại $x = -2$, hàm số liên tục và $f^{\\prime}$ đổi dấu nên là $1$ cực trị. Tại $x = 1$, hàm không xác định nên không thể đạt cực trị.',
    'Tổng số điểm cực trị là $1$, chọn phương án B.',
    'Đếm cả $x = 1$ vì thấy đạo hàm đổi dấu qua $1$.',
    'Ôn điều kiện cần thiết: điểm cực trị bắt buộc thuộc tập xác định.'
  ),
  s(
    13,
    'B',
    'Tính đạo hàm hàm phân thức, giải $y^{\\prime} = 0$ và xét dấu qua điểm không xác định.',
    'Với $x \\ne -1$: $y^{\\prime} = \\frac{x^2 + 2x - 3}{(x + 1)^2} = 0 \\Leftrightarrow x = -3$ hoặc $x = 1$. Tại $x = 1$, $y^{\\prime}$ đổi dấu từ âm sang dương và $y(1) = \\frac{4}{2} = 2$.',
    'Điểm cực tiểu của đồ thị là $(1; 2)$, chọn phương án B.',
    'Nhầm với điểm cực đại $(-3; -6)$ hoặc quên xét dấu qua mẫu số.',
    'Ôn tìm cực trị của hàm phân thức bậc hai trên bậc nhất.'
  ),
  s(
    14,
    'A',
    'Tìm tọa độ hai điểm cực trị rồi tính độ dài đoạn thẳng nối chúng.',
    '$y^{\\prime} = 3x^2 - 3 = 0 \\Leftrightarrow x = \\pm 1$. Hai điểm cực trị là $A(1; 0)$ và $B(-1; 4)$, suy ra $AB = \\sqrt{(-2)^2 + 4^2} = \\sqrt{20} = 2\\sqrt{5}$.',
    'Khoảng cách cần tìm bằng $2\\sqrt{5}$, chọn phương án A.',
    'Tính hiệu hoành độ nhưng quên bình phương hoặc tính nhầm tung độ.',
    'Ôn công thức khoảng cách giữa hai điểm trên mặt phẳng tọa độ.'
  ),
  s(
    15,
    'B',
    'Sử dụng điều kiện đạt cực đại: $y^{\\prime}(x_0) = 0$ và $y^{\\prime\\prime}(x_0) < 0$.',
    '$y^{\\prime}(3) = 9 - 6m + m^2 - 4 = m^2 - 6m + 5 = 0 \\Leftrightarrow m = 1$ hoặc $m = 5$. Thử $y^{\\prime\\prime}(3) = 6 - 2m$: chỉ $m = 5$ cho $y^{\\prime\\prime}(3) = -4 < 0$.',
    'Giá trị duy nhất thỏa mãn là $m = 5$, chọn phương án B.',
    'Không thử lại điều kiện cực đại nên lấy cả $m = 1$ (cực tiểu).',
    'Luôn kiểm tra dấu $y^{\\prime\\prime}(x_0)$ khi tìm tham số cực đại/cực tiểu.'
  ),
  s(
    16,
    'C',
    'Hàm bậc nhất trên bậc nhất nghịch biến trên từng khoảng xác định khi tử số đạo hàm âm ngặt.',
    '$y^{\\prime} = \\frac{m\\cdot 1 - (-2)\\cdot 1}{(x + 1)^2} = \\frac{m + 2}{(x + 1)^2} < 0 \\Leftrightarrow m + 2 < 0 \\Leftrightarrow m < -2$.',
    'Điều kiện đúng là $m < -2$, chọn phương án C.',
    'Lấy thêm dấu bằng $m = -2$, khi đó hàm trở thành hàm hằng $y = -2$.',
    'Nhớ kỹ hàm bậc nhất trên bậc nhất không lấy dấu bằng tại $ad - bc = 0$.'
  ),

  // Dạng 2: q017 - q032
  s(
    17,
    'C',
    'Áp dụng quy trình tìm GTLN trên đoạn đóng $[0; 2]$.',
    '$y^{\\prime} = 3x^2 - 3 = 0 \\Leftrightarrow x = 1 \\in (0; 2)$ (loại $x = -1$). Ta có $y(0) = 2$, $y(1) = 0$, $y(2) = 4$.',
    'Giá trị lớn nhất trên $[0; 2]$ bằng $4$, chọn phương án C.',
    'Thay cả nghiệm $-1$ ngoài đoạn $[0; 2]$ vào so sánh.',
    'Ôn lại quy trình 3 bước tìm GTLN trên đoạn.'
  ),
  s(
    18,
    'A',
    'Kiểm tra tính đơn điệu của hàm phân thức trên đoạn $[2; 4]$ không chứa tiệm cận đứng $x = 1$.',
    'Đạo hàm $y^{\\prime} = \\frac{-3}{(x - 1)^2} < 0$ trên $[2; 4]$ nên hàm nghịch biến, đạt GTNN tại $x = 4$: $y(4) = \\frac{9}{3} = 3$.',
    'Giá trị nhỏ nhất bằng $3$, chọn phương án A.',
    'Nhầm hàm đồng biến nên chọn nhầm giá trị tại đầu mút trái $y(2) = 5$.',
    'Khi hàm đơn điệu trên đoạn $[a; b]$, GTLN và GTNN nằm ở hai đầu mút.'
  ),
  s(
    19,
    'B',
    'Tìm các nghiệm của $y^{\\prime} = 0$ thuộc khoảng $(-2; 1)$ và tính giá trị tại biên cùng điểm tới hạn.',
    '$y^{\\prime} = 4x^3 - 4x = 0 \\Leftrightarrow x \\in \\{-1, 0, 1\\}$. Tính $y(-2) = 11$, $y(-1) = 2$, $y(0) = 3$, $y(1) = 2$. Do đó $M = 11, m = 2$.',
    'Tổng $M + m = 11 + 2 = 13$, chọn phương án B.',
    'Quên tính giá trị tại đầu mút $x = -2$.',
    'Luôn liệt kê đầy đủ hai đầu mút và mọi điểm tới hạn trong $(a; b)$.'
  ),
  s(
    20,
    'C',
    'Tìm nghiệm $y^{\\prime} = 0$ thuộc $(1; 3)$ và so sánh với hai đầu mút.',
    '$y^{\\prime} = 1 - \\frac{4}{x^2} = 0 \\Leftrightarrow x = 2 \\in (1; 3)$. Có $y(1) = 5$, $y(2) = 4$, $y(3) = \\frac{13}{3}$.',
    'Giá trị lớn nhất trên đoạn $[1; 3]$ là $5$, chọn phương án C.',
    'Cho rằng điểm cực tiểu $x = 2$ là nơi đạt GTLN hoặc chọn $\\frac{13}{3}$.',
    'Lưu ý không nhầm điểm cực tiểu $y(2) = 4$ thành giá trị lớn nhất.'
  ),
  s(
    21,
    'B',
    'Đọc GTNN của $f(x)$ từ bảng biến thiên rồi cộng thêm hằng số $3$.',
    'Từ bảng biến thiên trên $[-1; 3]$, giá trị nhỏ nhất của $f(x)$ đạt tại $x = 1$ với $f(1) = -2$. Suy ra $\\min g(x) = -2 + 3 = 1$.',
    'Giá trị nhỏ nhất của $g(x)$ là $1$, chọn phương án B.',
    'Chỉ lấy $f(1) = -2$ mà quên cộng $3$.',
    'Ôn tính chất tịnh tiến GTLN, GTNN khi cộng thêm hằng số.'
  ),
  s(
    22,
    'B',
    'Kiểm tra giá trị tại hai đầu mút của tập xác định $[0; 2]$ và điểm cực trị ở giữa.',
    '$y^{\\prime} = \\frac{1}{2\\sqrt{x}} - \\frac{1}{2\\sqrt{2 - x}} = 0 \\Leftrightarrow x = 1$. Tính $y(0) = \\sqrt{2}$, $y(1) = 2$, $y(2) = \\sqrt{2}$.',
    'Giá trị nhỏ nhất của hàm số bằng $\\sqrt{2}$, chọn phương án B.',
    'Thấy $x = 1$ cho $y(1) = 2$ mà quên kiểm tra hai đầu mút $0$ và $2$.',
    'Ôn cách tìm GTLN, GTNN hàm chứa căn thức trên đoạn xác định.'
  ),
  s(
    23,
    'B',
    'Tính đạo hàm hàm mũ $y = e^x - x$ và so sánh tại $x = -1, 0, 2$.',
    '$y^{\\prime} = e^x - 1 = 0 \\Leftrightarrow x = 0 \\in (-1; 2)$. Ta có $y(0) = 1$, $y(-1) = e^{-1} + 1 > 1$, $y(2) = e^2 - 2 > 1$.',
    'Giá trị nhỏ nhất trên $[-1; 2]$ bằng $1$, chọn phương án B.',
    'Thế nhầm $x = 0$ cho $e^0 = 0$.',
    'Nhớ $e^0 = 1$ và $e > 2,71$.'
  ),
  s(
    24,
    'A',
    'Vì hàm phân thức bậc nhất trên bậc nhất đơn điệu trên $[0; 2]$, GTLN đạt tại $x = 0$ hoặc $x = 2$.',
    'Ta có $y(0) = m$, $y(2) = \\frac{2 + m}{3}$. Nếu $y(0) = 3 \\Rightarrow m = 3$, khi đó $y(2) = \\frac{5}{3} < 3$ (thỏa mãn). Nếu $y(2) = 3 \\Rightarrow m = 7$, khi đó $y(0) = 7 > 3$ (loại).',
    'Chỉ có duy nhất $m = 3$ thỏa mãn đề bài, chọn phương án A.',
    'Không thử lại điều kiện so sánh hai đầu mút nên lấy luôn $m = 7$.',
    'Khi tìm tham số cho GTLN trên đoạn $[a; b]$, luôn kiểm tra ngược lại đầu mút kia.'
  ),
  s(
    25,
    'B',
    'Lập bảng biến thiên trên khoảng mở $(0; +\\infty)$ để tìm cực tiểu tuyệt đối.',
    '$y^{\\prime} = 1 - \\frac{9}{x^2} = 0 \\Leftrightarrow x = 3$ (vì $x > 0$). Đạo hàm đổi dấu từ âm sang dương qua $x = 3$, nên $\\min_{(0; +\\infty)} y = y(3) = 6$.',
    'Giá trị nhỏ nhất là $6$, chọn phương án B.',
    'Trả lời nhầm $x = 3$ hoặc tính nhầm $y(3) = 9$.',
    'Ôn lại cách kết luận cực tiểu trên khoảng $(0; +\\infty)$ qua bảng biến thiên.'
  ),
  s(
    26,
    'D',
    'Kiểm tra xem hàm số có đạt tới giá trị biên trên khoảng mở $(0; 2)$ hay không.',
    'Hàm $y = x^2 + 1$ đồng biến ngặt trên $(0; 2)$ nên $1 < y < 5$ nhưng không tồn tại $x \\in (0; 2)$ nào cho $y = 1$ hoặc $y = 5$.',
    'Hàm số không có GTNN và không có GTLN trên $(0; 2)$, chọn D.',
    'Ngộ nhận giá trị giới hạn tại $x = 0$ và $x = 2$ là GTNN và GTLN.',
    'Ghi nhớ điều kiện dấu bằng đạt được tại điểm thuộc đúng miền xét.'
  ),
  s(
    27,
    'B',
    'Xét chiều biến thiên trên $(0; +\\infty)$ kèm giới hạn khi $x \\to +\\infty$.',
    '$y^{\\prime} = -3x^2 + 3 = 0 \\Leftrightarrow x = 1$ (do $x > 0$). Trên $(0; 1)$ hàm tăng từ $1$ lên $3$, trên $(1; +\\infty)$ hàm giảm xuống $-\\infty$.',
    'Giá trị lớn nhất trên $(0; +\\infty)$ đạt tại $x = 1$ bằng $3$, chọn B.',
    'Nghĩ khoảng vô hạn $(0; +\\infty)$ luôn không có GTLN.',
    'Lập bảng biến thiên đầy đủ trên khoảng mở để kết luận chính xác.'
  ),
  s(
    28,
    'B',
    'Biến đổi hàm phân thức theo biến $t = x + 1 > 0$ hoặc dùng đạo hàm trên $(-1; +\\infty)$.',
    '$y = (x + 1) + \\frac{4}{x + 1}$. Với $x > -1$, giải $y^{\\prime} = 1 - \\frac{4}{(x + 1)^2} = 0 \\Leftrightarrow x = 1$. BBT cho cực tiểu duy nhất $y(1) = 4$.',
    'Giá trị nhỏ nhất trên $(-1; +\\infty)$ bằng $4$, chọn phương án B.',
    'Chọn nhầm $x = 1$ hoặc $2$ thay vì tính $y(1) = 4$.',
    'Ôn dạng hàm $t + \\frac{k}{t}$ trên miền $t > 0$.'
  ),
  s(
    29,
    'C',
    'Tìm điểm tới hạn trong $(0; +\\infty)$ và kiểm tra giá trị tại $x = 0$ cùng giới hạn vô cực.',
    '$y^{\\prime} = (1 - x)e^{-x} = 0 \\Leftrightarrow x = 1$. Hàm tăng từ $y(0) = 0$ lên $y(1) = \\frac{1}{e}$ rồi giảm về $0$ khi $x \\to +\\infty$.',
    'Giá trị lớn nhất bằng $\\frac{1}{e}$, chọn phương án C.',
    'Tính sai đạo hàm của tích $x e^{-x}$ dẫn đến kết quả $1$ hoặc $e$.',
    'Ôn đạo hàm hàm tích chứa hàm mũ.'
  ),
  s(
    30,
    'B',
    'Tìm điểm tới hạn trên $(0; +\\infty)$ bằng đạo hàm của $\\ln x$.',
    '$y^{\\prime} = 1 - \\frac{2}{x} = 0 \\Leftrightarrow x = 2$. Vì $y^{\\prime} < 0$ trên $(0; 2)$ và $y^{\\prime} > 0$ trên $(2; +\\infty)$, GTNN là $y(2) = 2 - 2\\ln 2$.',
    'Chọn phương án B.',
    'Quên nhân hệ số $2$ trước $\\ln 2$ hoặc viết nhầm dấu cộng.',
    'Ôn đạo hàm $(\\ln x)^{\\prime} = \\frac{1}{x}$ và cách lập bảng biến thiên.'
  ),
  s(
    31,
    'A',
    'Xét cực trị trên $\\mathbb{R}$ kèm giới hạn ở $\\pm\\infty$ hoặc nhận xét tính lẻ.',
    '$y^{\\prime} = \\frac{4(1 - x^2)}{(x^2 + 1)^2} = 0 \\Leftrightarrow x = \\pm 1$. Do $\\lim_{x\\to\\pm\\infty} y = 0$, hàm đạt $\\max = y(1) = 2$ và $\\min = y(-1) = -2$.',
    'Tổng $M + m = 2 + (-2) = 0$, chọn phương án A.',
    'Tính thiếu một cực trị hoặc bỏ qua hàm lẻ.',
    'Ôn tìm GTLN–GTNN trên toàn $\\mathbb{R}$ của hàm phân thức có giới hạn $0$ tại vô cực.'
  ),
  s(
    32,
    'B',
    'Biến đổi về $y = (x - 1) + \\frac{m}{x - 1} + 1$ với $x - 1 > 0$.',
    'Đạo hàm $y^{\\prime} = 1 - \\frac{m}{(x - 1)^2} = 0 \\Leftrightarrow x - 1 = \\sqrt{m}$ (do $x > 1, m > 0$). Khi đó $\\min_{(1;+\\infty)} y = 2\\sqrt{m} + 1 = 5 \\Leftrightarrow \\sqrt{m} = 2 \\Leftrightarrow m = 4$.',
    'Giá trị cần tìm là $m = 4$, chọn phương án B.',
    'Quên cộng thêm hằng số $1$ khi tính $\\min$, dẫn tới $2\\sqrt{m}=5$ hoặc $m=2$.',
    'Ôn cách tìm tham số cho GTNN trên khoảng.'
  ),

  // Dạng 3: q033 - q048
  s(
    33,
    'A',
    'Hàm bậc nhất trên bậc nhất $y = \\frac{ax+b}{cx+d}$ có TCĐ $x = -\\frac{d}{c}$ và TCN $y = \\frac{a}{c}$.',
    'Mẫu số $x + 1 = 0 \\Leftrightarrow x = -1$ (TCĐ). Giới hạn khi $x \\to \\pm\\infty$ bằng $2$ nên TCN là $y = 2$.',
    'Hai đường tiệm cận là $x = -1$ và $y = 2$, chọn phương án A.',
    'Đổi nhầm vị trí $x$ và $y$ giữa TCĐ và TCN.',
    'Nhớ TCĐ là đường thẳng đứng $x = x_0$, TCN là đường nằm ngang $y = y_0$.'
  ),
  s(
    34,
    'B',
    'Chú ý thứ tự số hạng chứa $x$ trên tử khi tính hệ số góc giới hạn vô cực.',
    '$\\lim_{x\\to\\pm\\infty} \\frac{-3x + 5}{2x + 1} = -\\frac{3}{2}$, do đó tiệm cận ngang là $y = -\\frac{3}{2}$.',
    'Chọn phương án B.',
    'Lấy hệ số đứng đầu $\\frac{5}{2}$ do không để ý $-3x$ viết sau số $5$.',
    'Luôn sắp xếp đa thức theo lũy thừa giảm dần của $x$ trước khi chia hệ số.'
  ),
  s(
    35,
    'B',
    'Kiểm tra xem tử và mẫu có nhân tử chung để rút gọn trước khi kết luận TCĐ hay không.',
    'Với $x \\ne \\pm 2$: $y = \\frac{x - 2}{(x - 2)(x + 2)} = \\frac{1}{x + 2}$. Do $\\lim_{x\\to 2} y = \\frac{1}{4}$ hữu hạn nên $x = 2$ không là TCĐ; chỉ có TCĐ $x = -2$ và TCN $y = 0$.',
    'Đồ thị có tất cả $2$ đường tiệm cận, chọn phương án B.',
    'Đếm cả $x = 2$ thành $2$ TCĐ cộng $1$ TCN ra $3$ đường.',
    'Luôn phân tích tử và mẫu thành nhân tử để loại nghiệm triệt tiêu.'
  ),
  s(
    36,
    'C',
    'Đếm số giá trị giới hạn hữu hạn khi $x \\to \\pm\\infty$ và kiểm tra điều kiện một bên vô cực tại điểm loại.',
    'Khi $x \\to -\\infty$ giới hạn là $1$ và khi $x \\to +\\infty$ là $3$ nên có $2$ TCN ($y=1, y=3$). Tại $x = 0$, giới hạn trái là $-\\infty$ nên $x = 0$ là $1$ TCĐ.',
    'Tổng cộng có $3$ đường tiệm cận, chọn phương án C.',
    'Nghĩ một đồ thị chỉ có tối đa $1$ TCN hoặc đòi cả hai giới hạn tại $0$ phải cùng ra vô cực.',
    'Ôn định nghĩa chính xác bằng giới hạn của TCN và TCĐ.'
  ),
  s(
    37,
    'C',
    'Khi đưa $x$ ra khỏi $\\sqrt{x^2}$ ở hai đầu $+\\infty$ và $-\\infty$, cần giữ dấu giá trị tuyệt đối $|x|$.',
    'Khi $x \\to +\\infty$: $|x| = x$ nên $\\lim y = 1$. Khi $x \\to -\\infty$: $|x| = -x$ nên $\\lim y = -1$.',
    'Đồ thị có $2$ đường tiệm cận ngang là $y = 1$ và $y = -1$, chọn C.',
    'Nhầm $\\sqrt{x^2} = x$ cho cả khi $x \\to -\\infty$ nên chỉ đếm $1$ TCN.',
    'Nhớ $\\sqrt{x^2} = -x$ khi $x < 0$.'
  ),
  s(
    38,
    'C',
    'Xác định miền xác định của căn thức và kiểm tra giới hạn tại mọi nghiệm mẫu thuộc biên/trong miền.',
    'Điều kiện: $x > 1$ và $x \\ne 2$. Tại $x \\to 1^+$: $y = \\frac{1}{\\sqrt{x - 1}(x - 2)} \\to -\\infty$; tại $x \\to 2^+$: $y \\to +\\infty$.',
    'Cả $x = 1$ và $x = 2$ đều là tiệm cận đứng, có $2$ TCĐ, chọn C.',
    'Tưởng $x = 1$ là nghiệm của tử nên rút gọn hết hoàn toàn với mẫu.',
    'So sánh bậc của $\\sqrt{x-1}$ (bậc $\\frac{1}{2}$) với $x - 1$ (bậc $1$) ở mẫu.'
  ),
  s(
    39,
    'A',
    'Tìm phương trình TCĐ và TCN của đồ thị hàm bậc nhất trên bậc nhất.',
    'TCĐ là $x = 2$; TCN là $y = \\frac{3}{2}$. Giao điểm của hai đường thẳng là $I\\left(2; \\frac{3}{2}\\right)$.',
    'Chọn phương án A.',
    'Viết ngược tọa độ $(y_0; x_0)$ hoặc sai dấu mẫu số.',
    'Ôn tọa độ giao điểm tiệm cận (tâm đối xứng) của hàm phân thức.'
  ),
  s(
    40,
    'B',
    'Để đồ thị có $2$ TCĐ, mẫu thức bậc hai phải có hai nghiệm phân biệt đều khác nghiệm tử $x = -1$.',
    'Mẫu $x^2 - 2x + m = 0$ có $2$ nghiệm phân biệt $\\Leftrightarrow \\Delta^{\\prime} = 1 - m > 0 \\Leftrightarrow m < 1$, đồng thời $x = -1$ không là nghiệm mẫu $\\Leftrightarrow 1 + 2 + m \\ne 0 \\Leftrightarrow m \\ne -3$. Với $m \\in [-5; 5] \\cap \\mathbb{Z}$ nhận $m \\in \\{-5, -4, -2, -1, 0\\}$.',
    'Có $5$ giá trị nguyên của $m$, chọn phương án B.',
    'Quên điều kiện $m \\ne -3$ khiến tử và mẫu triệt tiêu nhân tử $(x + 1)$.',
    'Luôn kiểm tra nghiệm tử khi đặt điều kiện số đường tiệm cận đứng.'
  ),
  s(
    41,
    'A',
    'Dạng phân tích $y = ax + b + \\frac{k}{cx + d}$ cho thấy ngay phần thương là tiệm cận xiên.',
    'Vì $\\lim_{x\\to\\pm\\infty} \\left[y - (2x - 1)\\right] = \\lim_{x\\to\\pm\\infty} \\frac{3}{x + 2} = 0$, đường thẳng $y = 2x - 1$ là TCX.',
    'Chọn phương án A.',
    'Nhầm TCĐ $x = -2$ hoặc cộng sai số dư $3$.',
    'Ôn nhận biết nhanh TCX từ biểu thức đã tách phần phân thức thực sự.'
  ),
  s(
    42,
    'B',
    'Chia đa thức tử cho mẫu thức để tách dạng $y = ax + b + \\frac{r}{x + 1}$.',
    'Ta có $x^2 + 3x - 1 = (x + 1)(x + 2) - 3$, suy ra $y = x + 2 - \\frac{3}{x + 1}$.',
    'Tiệm cận xiên là đường thẳng $y = x + 2$, chọn phương án B.',
    'Chia sai dấu hệ số tự do trong phép chia đa thức.',
    'Kiểm tra lại phép chia bằng cách nhân ngược $(x+1)(x+2)-3$.'
  ),
  s(
    43,
    'B',
    'Tìm phương trình tiệm cận xiên rồi thử tọa độ các điểm vào phương trình.',
    '$2x^2 - 5x + 4 = (x - 2)(2x - 1) + 2$, nên TCX là $y = 2x - 1$. Thay $x = 1$ được $y = 1$.',
    'Đường tiệm cận xiên đi qua điểm $(1; 1)$, chọn phương án B.',
    'Chia nhầm thương thành $2x + 1$ hoặc thay nhầm tọa độ.',
    'Ôn phép chia đa thức và cách thử điểm thuộc đường thẳng.'
  ),
  s(
    44,
    'B',
    'Tính phần thương $y = ax + b$ khi chia tử cho mẫu của từng phương án.',
    'Với B: $x^2 - x - 1 = (x + 1)(x - 2) + 1$, suy ra $y = x - 2 + \\frac{1}{x + 1}$, có TCX $y = x - 2$.',
    'Hàm số đúng là phương án B.',
    'Thấy $x - 2$ ở tử hoặc mẫu của phương án C/D rồi chọn nhầm.',
    'Phải thực hiện chia đa thức bậc hai cho bậc nhất để tìm thương.'
  ),
  s(
    45,
    'A',
    'Áp dụng công thức giới hạn tìm hệ số $a$ và $b$ của tiệm cận xiên $y = ax + b$.',
    'Ta có $a = \\lim_{x\\to+\\infty} \\frac{f(x)}{x} = 3$ và $b = \\lim_{x\\to+\\infty} [f(x) - 3x] = -4$.',
    'Phương trình tiệm cận xiên là $y = 3x - 4$, chọn phương án A.',
    'Đổi ngược vị trí của $a$ và $b$ thành $y = -4x + 3$.',
    'Ôn công thức định nghĩa tổng quát của đường tiệm cận xiên.'
  ),
  s(
    46,
    'B',
    'Tách thương tìm TCX rồi áp dụng công thức khoảng cách từ điểm đến đường thẳng.',
    'Chia tử cho $4x$: $y = -\\frac{3}{4}x + \\frac{5}{2} + \\frac{1}{4x}$, suy ra TCX là $3x + 4y - 10 = 0$. Khoảng cách từ $O(0; 0)$ là $d = \\frac{|-10|}{\\sqrt{3^2 + 4^2}} = \\frac{10}{5} = 2$.',
    'Khoảng cách bằng $2$, chọn phương án B.',
    'Quên lấy căn của $3^2 + 4^2$ ở mẫu công thức khoảng cách.',
    'Ôn công thức khoảng cách từ $O(0; 0)$ đến đường thẳng $Ax + By + C = 0$.'
  ),
  s(
    47,
    'A',
    'Tìm TCX và hai giao điểm $A, B$ của TCX với hai trục $Ox, Oy$.',
    'Chia đa thức: $y = x + 1 + \\frac{2}{x + 1}$, nên TCX là $y = x + 1$. Giao $Ox$ tại $A(-1; 0)$ và $Oy$ tại $B(0; 1)$, diện tích $S = \\frac{1}{2} \\cdot OA \\cdot OB = \\frac{1}{2} \\cdot 1 \\cdot 1 = \\frac{1}{2}$.',
    'Diện tích tam giác bằng $\\frac{1}{2}$, chọn phương án A.',
    'Quên hệ số $\\frac{1}{2}$ trong công thức diện tích tam giác vuông.',
    'Ôn công thức diện tích tam giác tạo bởi đường thẳng với hai trục tọa độ.'
  ),
  s(
    48,
    'A',
    'Tìm phương trình TCX phụ thuộc $m$, xác định giao điểm với hai trục rồi giải phương trình diện tích.',
    '$mx^2 + (m - 2)x + 5 = (x + 1)(mx - 2) + 7$, nên TCX là $y = mx - 2$. Giao với $Oy$ tại $(0; -2)$ ($OB = 2$) và với $Ox$ tại $\\left(\\frac{2}{m}; 0\\right)$ ($OA = \\frac{2}{m}$ vì $m > 0$). Do đó $S = \\frac{1}{2}\\cdot 2\\cdot \\frac{2}{m} = \\frac{2}{m} = 4 \\Leftrightarrow m = \\frac{1}{2}$.',
    'Giá trị đúng là $m = \\frac{1}{2}$, chọn phương án A.',
    'Quên trị tuyệt đối độ dài hoặc chia sai hệ số $\\frac{1}{2}$.',
    'Rèn kỹ năng tách phần thương chứa tham số khi chia đa thức.'
  ),

  // Dạng 4: q049 - q064
  s(
    49,
    'A',
    'Dựa vào giới hạn khi $x \\to +\\infty$ suy ra dấu của $a$; dựa vào tung độ giao trục $Oy$ suy ra dấu của $d$.',
    'Nhánh phải đi xuống ($\\lim_{x\\to+\\infty} y = -\\infty$) nên $a < 0$. Đồ thị cắt $Oy$ tại $(0; d)$ phía trên $Ox$ nên $d > 0$.',
    'Kết luận $a < 0$ và $d > 0$, chọn phương án A.',
    'Nhìn nhánh bên trái thay vì nhánh ngoài cùng bên phải.',
    'Ôn quy tắc đọc dấu $a$ và $d$ trên đồ thị hàm bậc ba.'
  ),
  s(
    50,
    'A',
    'Tâm đối xứng của đồ thị hàm bậc ba là điểm uốn thỏa $y^{\\prime\\prime} = 0$.',
    '$y^{\\prime} = 3x^2 - 12x + 9$, $y^{\\prime\\prime} = 6x - 12 = 0 \\Leftrightarrow x = 2$. Thay $x = 2$ được $y(2) = 8 - 24 + 18 - 2 = 0$.',
    'Tâm đối xứng là $I(2; 0)$, chọn phương án A.',
    'Nhầm dấu trừ thành $x_I = \\frac{b}{3a} = -2$.',
    'Nhớ $x_I = -\\frac{b}{3a}$ là nghiệm của đạo hàm cấp hai $y^{\\prime\\prime} = 0$.'
  ),
  s(
    51,
    'A',
    'Sử dụng điều kiện $y^{\\prime}(\\pm 1) = 0$ và đi qua hai điểm cực trị $(-1; 3)$, $(1; -1)$.',
    'Từ $y^{\\prime}(\\pm 1) = 0$ suy ra $y^{\\prime} = 3a(x^2 - 1) \\Rightarrow b = 0, c = -3a$. Thay $y(-1) = 2a + d = 3$ và $y(1) = -2a + d = -1$ giải được $a = 1, d = 1$.',
    'Hàm số là $y = x^3 - 3x + 1$, chọn phương án A.',
    'Xác định nhầm dấu của $a$ khi thấy $y(-1) > y(1)$.',
    'Ôn cách dựng hàm bậc ba từ tọa độ hai điểm cực trị.'
  ),
  s(
    52,
    'B',
    'Dùng định lí Vi-ét cho hai nghiệm dương của $y^{\\prime} = 3ax^2 + 2bx + c = 0$.',
    'Hai nghiệm thỏa $0 < x_1 < x_2$ nên tổng $x_1 + x_2 = -\\frac{2b}{3a} > 0$ và tích $x_1 x_2 = \\frac{c}{3a} > 0$. Vì $a > 0$, suy ra $b < 0$ và $c > 0$.',
    'Chọn phương án B.',
    'Quên dấu trừ trong $x_1 + x_2 = -\\frac{2b}{3a}$ nên chọn $b > 0$.',
    'Ôn kỹ quy tắc đọc dấu hệ số $b, c$ của hàm bậc ba bằng định lí Vi-ét.'
  ),
  s(
    53,
    'D',
    'Lập phương trình hoành độ giao điểm và đếm số nghiệm thực phân biệt.',
    'Giải $x^3 - 3x + 1 = 1 \\Leftrightarrow x(x^2 - 3) = 0 \\Leftrightarrow x \\in \\{0, \\sqrt{3}, -\\sqrt{3}\\}$.',
    'Có $3$ giao điểm phân biệt, chọn phương án D.',
    'Quên nghiệm âm $-\\sqrt{3}$ hoặc nhầm $x^2 - 3 = 0$ vô nghiệm.',
    'Ôn bài toán tương giao giữa đồ thị bậc ba và đường thẳng nằm ngang.'
  ),
  s(
    54,
    'A',
    'Tìm hoành độ tâm đối xứng từ $y^{\\prime\\prime} = 0$, sau đó tính hệ số góc $k = y^{\\prime}(x_I)$.',
    '$y^{\\prime} = 3x^2 - 6x$, $y^{\\prime\\prime} = 6x - 6 = 0 \\Leftrightarrow x_I = 1$. Hệ số góc $k = y^{\\prime}(1) = 3 - 6 = -3$.',
    'Hệ số góc tiếp tuyến bằng $-3$, chọn phương án A.',
    'Tính nhầm tung độ $y(1)$ thay cho đạo hàm $y^{\\prime}(1)$.',
    'Ôn tính chất tiếp tuyến tại tâm đối xứng (điểm uốn) của hàm bậc ba.'
  ),
  s(
    55,
    'D',
    'Nhẩm nghiệm đẹp $x = 1$ để phân tích đa thức bậc ba thành nhân tử.',
    '$x^3 - 3x^2 + 2 = (x - 1)(x^2 - 2x - 2) = 0$. Tam thức $x^2 - 2x - 2 = 0$ có $\\Delta^{\\prime} = 3 > 0$ và hai nghiệm khác $1$.',
    'Có $3$ giao điểm phân biệt với $Ox$, chọn phương án D.',
    'Cho rằng nghiệm của nhân tử bậc hai trùng với $x = 1$.',
    'Ôn phương pháp chia Hoocne / tách nhân tử đếm giao điểm với $Ox$.'
  ),
  s(
    56,
    'A',
    'Hai điểm cực trị nằm về hai phía của trục tung $Oy$ khi $y^{\\prime} = 0$ có hai nghiệm trái dấu.',
    'Đạo hàm $y^{\\prime} = 3(x^2 - 2mx + m^2 - 1) = 0$ có hai nghiệm trái dấu $\\Leftrightarrow m^2 - 1 < 0 \\Leftrightarrow -1 < m < 1$. Vì $m \\in \\mathbb{Z}$ nên chỉ có $m = 0$.',
    'Có duy nhất $1$ giá trị nguyên ($m = 0$), chọn phương án A.',
    'Cho lấy dấu bằng $m^2 - 1 \\le 0$ dẫn tới $m = \\pm 1$ (có một cực trị nằm trên $Oy$).',
    'Hai phía của $Oy$ đòi hỏi $x_1 < 0 < x_2$, tức là $x_1 x_2 < 0$ nghiêm ngặt.'
  ),
  s(
    57,
    'A',
    'Từ TCĐ, TCN và điểm đi qua trên trục $Oy$ để loại đáp án và chốt công thức.',
    'TCĐ $x = 1$ cho mẫu $x - 1$; TCN $y = -2$ cho tử $-2x + b$. Thay $(0; 1)$: $\\frac{b}{-1} = 1 \\Rightarrow b = -1$.',
    'Hàm số cần tìm là $y = \\frac{-2x - 1}{x - 1}$, chọn phương án A.',
    'Thay $x = 0$ vào tính nhầm dấu của $\\frac{b}{-1}$.',
    'Ôn nhận dạng công thức hàm phân thức bậc nhất trên bậc nhất.'
  ),
  s(
    58,
    'A',
    'Xác định $a, c$ từ tiệm cận, rồi dùng điều kiện đạo hàm âm để ràng buộc $b$.',
    'TCĐ $x = 2 \\Rightarrow c = -2$; TCN $y = 1 \\Rightarrow a = 1$. Khi đó $y^{\\prime} = \\frac{-2 - b}{(x - 2)^2} < 0 \\Leftrightarrow b > -2$.',
    'Điều kiện đúng là $b > -2$, chọn phương án A.',
    'Xác định sai dấu $c = 2$ khiến bất phương trình đạo hàm đảo chiều.',
    'Luôn thay lại giá trị vào mẫu số kiểm tra TCĐ trước khi tính đạo hàm.'
  ),
  s(
    59,
    'B',
    'Tâm đối xứng của đồ thị hàm bậc hai trên bậc nhất là giao điểm của TCĐ và TCX.',
    'Chia đa thức: $y = x + 1 + \\frac{5}{x - 2}$. TCĐ là $x = 2$, TCX là $y = x + 1$. Thay $x = 2$ vào TCX được $y = 3$.',
    'Tâm đối xứng là $I(2; 3)$, chọn phương án B.',
    'Lấy tung độ hệ số tự do $1$ của TCX để ghép nhầm thành $(2; 1)$.',
    'Ôn tính chất tâm đối xứng của đồ thị hàm $\\frac{ax^2+bx+c}{px+q}$.'
  ),
  s(
    60,
    'A',
    'Giải phương trình hoành độ giao điểm với điều kiện mẫu khác $0$.',
    'Với $x \\ne -1$: $\\frac{x^2 + 3x + 5}{x + 1} = 4 \\Leftrightarrow x^2 - x + 1 = 0$, có $\\Delta = -3 < 0$ (vô nghiệm).',
    'Đồ thị và đường thẳng có $0$ giao điểm, chọn phương án A.',
    'Chuyển vế sai dấu thành $x^2 - x - 1 = 0$ nên kết luận có $2$ giao điểm.',
    'Ôn giải phương trình hoành độ giao điểm của hàm phân thức.'
  ),
  s(
    61,
    'A',
    'Dựng hàm từ tiệm cận xiên $y = 3x - 2$ và tiệm cận đứng $x = 1$: $y = 3x - 2 + \\frac{k}{x - 1}$.',
    'Vì đồ thị qua $(2; 6)$: $6 = 3(2) - 2 + \\frac{k}{2 - 1} \\Rightarrow k = 2$. Quy đồng được $y = \\frac{(3x - 2)(x - 1) + 2}{x - 1} = \\frac{3x^2 - 5x + 4}{x - 1}$.',
    'Hàm số cần tìm là phương án A.',
    'Quy đồng bỏ quên hệ số hoặc nhầm dấu phép nhân $(3x-2)(x-1)$.',
    'Có thể kiểm tra ngược nhanh bằng cách thế $x = 2$ và chia lấy TCX.'
  ),
  s(
    62,
    'C',
    'Đặt điều kiện mẫu khác $0$, giải phương trình hoành độ giao điểm rồi cộng các nghiệm.',
    'Với $x \\ne -1$: $\\frac{3x - 1}{x + 1} = x - 1 \\Leftrightarrow 3x - 1 = x^2 - 1 \\Leftrightarrow x^2 - 3x = 0 \\Leftrightarrow x = 0$ hoặc $x = 3$ (đều thỏa $x \\ne -1$).',
    'Tổng hoành độ bằng $0 + 3 = 3$, chọn phương án C.',
    'Tìm ra $x = 3$ mà quên nghiệm $x = 0$ hoặc quên kiểm tra điều kiện mẫu.',
    'Luôn đối chiếu nghiệm với điều kiện mẫu số trước khi cộng.'
  ),
  s(
    63,
    'C',
    'Tính đạo hàm trên tập xác định $x \\ne 1$ và đếm số nghiệm đơn của $y^{\\prime} = 0$.',
    '$y^{\\prime} = \\frac{x^2 - 2x - 3}{(x - 1)^2} = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$. Cả hai nghiệm đều thuộc tập xác định và đổi dấu.',
    'Đồ thị có $2$ điểm cực trị, chọn phương án C.',
    'Nhầm rằng phân thức không có cực trị như hàm bậc nhất trên bậc nhất.',
    'Nhớ hàm bậc hai trên bậc nhất có thể có $0$ hoặc $2$ điểm cực trị.'
  ),
  s(
    64,
    'C',
    'Biểu diễn khoảng cách từ $M(x_0; y_0)$ đến hai đường tiệm cận theo $x_0 > 1$.',
    'TCĐ là $x = 1$, TCN là $y = 1$. Với $x_0 > 1$: $d(M, \\text{TCĐ}) = x_0 - 1$ và $d(M, \\text{TCN}) = \\left|\\frac{x_0 + 2}{x_0 - 1} - 1\\right| = \\frac{3}{x_0 - 1}$. Theo đề: $x_0 - 1 = \\frac{9}{x_0 - 1} \\Rightarrow x_0 = 4$ và $y_0 = 2$.',
    'Tổng $x_0 + y_0 = 4 + 2 = 6$, chọn phương án C.',
    'Đặt tỉ lệ gấp $3$ lần ngược vế giữa TCĐ và TCN.',
    'Ôn ứng dụng khoảng cách tới tiệm cận trên đồ thị hàm phân thức.'
  ),

  // Dạng 5: q065 - q080
  s(
    65,
    'C',
    'Rào $3$ cạnh hình chữ nhật gồm hai cạnh rộng $x$ và một cạnh dài $40 - 2x$.',
    'Diện tích $S(x) = x(40 - 2x) = 40x - 2x^2$ với $0 < x < 20$. Giải $S^{\\prime}(x) = 40 - 4x = 0 \\Leftrightarrow x = 10$, suy ra $S_{\\max} = 10 \\cdot 20 = 200$.',
    'Diện tích lớn nhất bằng $200\\text{ m}^2$, chọn phương án C.',
    'Chia đều cả $4$ cạnh lấy $x = 10$ thành hình vuông $10\\times 10$ quên cạnh tựa tường.',
    'Ôn mô hình hóa bài toán chu vi/diện tích có ràng buộc biên tự do.'
  ),
  s(
    66,
    'B',
    'Thiết lập thể tích hộp không nắp theo cạnh góc vuông cắt đi $x \\in (0; 6)$.',
    'Đáy hình vuông cạnh $12 - 2x$, chiều cao $x$, nên $V(x) = x(12 - 2x)^2 = 4x(6 - x)^2$. Có $V^{\\prime}(x) = 4(6 - x)(6 - 3x) = 0 \\Leftrightarrow x = 2$ (vì $x < 6$).',
    'Cần cắt cạnh $x = 2\\text{ cm}$, chọn phương án B.',
    'Quên điều kiện $x < 6$ hoặc chia nhầm $12 - 2x$ thành $12 - x$.',
    'Nhớ kết quả tổng quát đẹp: cắt hình vuông cạnh $a$ đạt max tại $x = \\frac{a}{6}$.'
  ),
  s(
    67,
    'C',
    'Biểu diễn chiều cao $h$ theo cạnh đáy $x$ từ thể tích $V = x^2 h = 32$.',
    '$h = \\frac{32}{x^2}$. Diện tích 5 mặt: $S(x) = x^2 + 4xh = x^2 + \\frac{128}{x}$. Giải $S^{\\prime}(x) = 2x - \\frac{128}{x^2} = 0 \\Leftrightarrow x^3 = 64 \\Leftrightarrow x = 4$.',
    'Cạnh đáy bằng $4\\text{ cm}$, chọn phương án C.',
    'Tính diện tích toàn phần $2x^2 + 4xh$ của hộp có $2$ đáy.',
    'Đọc kỹ đề phân biệt hộp có nắp ($2$ đáy) với hộp không nắp ($1$ đáy).'
  ),
  s(
    68,
    'B',
    'Liên hệ bán kính đáy $r$, chiều cao $h$ của trụ nội tiếp cầu $R = \\sqrt{3}$ qua định lí Pythagore.',
    '$r^2 + \\left(\\frac{h}{2}\\right)^2 = 3 \\Rightarrow r = \\sqrt{3 - \\frac{h^2}{4}}$. Diện tích xung quanh $S_{\\text{xq}} = 2\\pi r h = 2\\pi\\sqrt{3h^2 - \\frac{h^4}{4}}$ đạt max khi đạo hàm dưới căn $6h - h^3 = 0 \\Leftrightarrow h = \\sqrt{6}$.',
    'Chiều cao bằng $\\sqrt{6}$, chọn phương án B.',
    'Viết $r^2 + h^2 = R^2$ mà quên chia đôi chiều cao $h/2$.',
    'Vẽ mặt cắt qua trục mặt cầu và hình trụ để tìm đúng tam giác vuông.'
  ),
  s(
    69,
    'B',
    'Đặt chiều rộng đáy $x$, chiều dài $2x$, rút chiều cao $h$ theo thể tích $288\\text{ dm}^3$.',
    'Từ $2x^2 h = 288 \\Rightarrow h = \\frac{144}{x^2}$. Diện tích 5 mặt bể không nắp: $S(x) = 2x^2 + 2(x + 2x)h = 2x^2 + \\frac{864}{x}$. Giải $S^{\\prime}(x) = 4x - \\frac{864}{x^2} = 0 \\Leftrightarrow x^3 = 216 \\Leftrightarrow x = 6$.',
    'Chiều rộng đáy bể bằng $6\\text{ dm}$, chọn phương án B.',
    'Tính thiếu mặt đáy hoặc lấy nhầm chu vi đáy khi nhân chiều cao.',
    'Rèn thiết lập hàm tổng diện tích cho bể hình hộp chữ nhật.'
  ),
  s(
    70,
    'B',
    'Lon kín hai đáy nên diện tích toàn phần gồm hai đáy $2\\pi r^2$ cộng mặt xung quanh $2\\pi r h$.',
    'Từ $\\pi r^2 h = 250\\pi \\Rightarrow h = \\frac{250}{r^2}$. Suy ra $S_{\\text{tp}}(r) = 2\\pi r^2 + \\frac{500\\pi}{r}$, giải $S^{\\prime}_{\\text{tp}}(r) = 4\\pi r - \\frac{500\\pi}{r^2} = 0 \\Leftrightarrow r^3 = 125 \\Leftrightarrow r = 5$.',
    'Bán kính tối ưu là $5\\text{ cm}$, chọn phương án B.',
    'Chỉ tính $1$ đáy $1\\pi r^2$ dẫn tới $r^3 = 250$ không ra số nguyên.',
    'Ôn lại bài toán tối ưu hình trụ kín hai đáy ($h = 2r$).'
  ),
  s(
    71,
    'B',
    'Điểm $M(x; x^2)$ trên parabol; cực tiểu hóa $MA^2$ theo biến $x$.',
    '$MA^2 = x^2 + \\left(x^2 - \\frac{5}{2}\\right)^2 = x^4 - 4x^2 + \\frac{25}{4}$. Đạo hàm $4x^3 - 8x = 0$ với $x > 0$ cho $x_0 = \\sqrt{2}$.',
    'Hoành độ điểm gần nhất là $\\sqrt{2}$, chọn phương án B.',
    'Giải ra $x^2 = 2$ rồi chọn luôn $2$ mà quên lấy căn.',
    'Thay dấu bình phương độ dài bằng $g(x) = MA^2$ để tránh đạo hàm dấu căn.'
  ),
  s(
    72,
    'B',
    'Xác định chu vi đáy hình trụ bằng $a = 18 - b$, rút bán kính đáy theo $b$.',
    'Chu vi chữ nhật $2(a + b) = 36 \\Rightarrow a = 18 - b$. Ta có $2\\pi r = 18 - b \\Rightarrow V(b) = \\pi r^2 b = \\frac{1}{4\\pi}b(18 - b)^2$. Đạo hàm trên $(0; 18)$ cho $b = 6$.',
    'Giá trị của $b$ để thể tích lớn nhất là $6\\text{ cm}$, chọn phương án B.',
    'Nhầm chiều cao $b$ với bán kính hoặc lấy $b = 9$ theo tính đối xứng diện tích.',
    'Phân biệt bài toán tối ưu diện tích và tối ưu thể tích hình trụ.'
  ),
  s(
    73,
    'C',
    'Tính hàm vận tốc $v(t) = s^{\\prime}(t)$ rồi tìm GTLN của $v(t)$ trên đoạn $[0; 5]$.',
    '$v(t) = s^{\\prime}(t) = -3t^2 + 12t + 5$. Đạo hàm $v^{\\prime}(t) = -6t + 12 = 0 \\Leftrightarrow t = 2 \\in [0; 5]$. Tính $v(0) = 5, v(2) = 17, v(5) = -10$.',
    'Vận tốc lớn nhất bằng $17\\text{ m/s}$, chọn phương án C.',
    'Giải nhầm $s^{\\prime}(t) = 0$ thay vì $v^{\\prime}(t) = 0$.',
    'Nhớ vận tốc là đạo hàm của quãng đường, cực trị vận tốc xét đạo hàm bậc hai.'
  ),
  s(
    74,
    'C',
    'Tại độ cao cực đại, vận tốc theo phương thẳng đứng $v(t) = h^{\\prime}(t) = 0$.',
    '$h^{\\prime}(t) = 29,4 - 9,8t = 0 \\Leftrightarrow t = 3\\text{ s}$. Thế vào được $h(3) = 29,4 \\cdot 3 - 4,9 \\cdot 9 = 44,1\\text{ m}$.',
    'Độ cao cực đại là $44,1\\text{ m}$, chọn phương án C.',
    'Quên nhân $t^2 = 9$ khi thay $t = 3$ vào hàm $h(t)$.',
    'Ôn ứng dụng đạo hàm trong bài toán chuyển động ném đứng.'
  ),
  s(
    75,
    'B',
    'Thiết lập hàm lợi nhuận $P(x) = \\text{Doanh thu} - \\text{Chi phí} = 20x - C(x)$.',
    '$P(x) = 20x - (x^2 - 12x + 100) = -x^2 + 32x - 100$. Giải $P^{\\prime}(x) = -2x + 32 = 0 \\Leftrightarrow x = 16$.',
    'Cần sản xuất $16$ sản phẩm mỗi ngày, chọn phương án B.',
    'Tối ưu ngược dấu chi phí hoặc nhầm dấu trừ phá ngoặc trước $-12x$.',
    'Luôn đổi dấu mọi số hạng bên trong ngoặc $C(x)$ khi tính lợi nhuận.'
  ),
  s(
    76,
    'C',
    'Gọi số lần tăng $0,2$ triệu là $x$, thiết lập doanh thu $R(x)$ và chú ý đề hỏi giá thuê.',
    '$R(x) = (4 + 0,2x)(50 - x) = 200 + 6x - 0,2x^2$. Giải $R^{\\prime}(x) = 6 - 0,4x = 0 \\Leftrightarrow x = 15$. Giá thuê tương ứng là $4 + 0,2 \\cdot 15 = 7$ triệu đồng/tháng.',
    'Giá thuê tối ưu là $7$ triệu đồng/tháng, chọn phương án C.',
    'Tìm ra $x = 15$ rồi chọn luôn phương án $15$ mà quên quy đổi sang giá thuê.',
    'Luôn đọc kỹ câu hỏi cuối cùng: hỏi biến $x$ hay giá trị đại lượng mới.'
  ),
  s(
    77,
    'B',
    'Viết hàm chi phí trung bình $\\overline{C}(x) = \\frac{C(x)}{x}$ và khảo sát trên $[1; 20]$.',
    '$\\overline{C}(x) = \\frac{1}{2}x + 3 + \\frac{50}{x}$. Đạo hàm $\\overline{C}^{\\prime}(x) = \\frac{1}{2} - \\frac{50}{x^2} = 0 \\Leftrightarrow x^2 = 100 \\Leftrightarrow x = 10 \\in [1; 20]$.',
    'Sản lượng tối ưu là $10\\text{ tấn}$, chọn phương án B.',
    'Đạo hàm trực tiếp $C(x)$ mà quên chia cho $x$ trước khi đạo hàm.',
    'Phân biệt tổng chi phí $C(x)$ và chi phí trung bình $\\overline{C}(x) = \\frac{C(x)}{x}$.'
  ),
  s(
    78,
    'C',
    'Áp dụng quy tắc đạo hàm thương tìm điểm cực đại của $C(t)$ với $t \\ge 0$.',
    '$C^{\\prime}(t) = \\frac{4(9 - t^2)}{(t^2 + 9)^2} = 0 \\Leftrightarrow t = 3$ (do $t \\ge 0$). BBT đổi dấu dương sang âm qua $t = 3$.',
    'Nồng độ đạt đỉnh sau $3$ giờ, chọn phương án C.',
    'Nhầm sang giá trị cực đại hoặc quên lấy căn của $9$.',
    'Ôn lại đạo hàm phân thức bậc nhất trên bậc hai.'
  ),
  s(
    79,
    'A',
    'Tìm điểm $t \\ge 0$ làm $N^{\\prime}(t) = 0$ rồi thế ngược lại tính $N(t)$.',
    '$N^{\\prime}(t) = \\frac{300(4 - t^2)}{(t^2 + 4)^2} = 0 \\Leftrightarrow t = 2$. Giá trị $N(2) = 1000 + \\frac{600}{8} = 1075$ ngàn con.',
    'Đạt cực đại vào ngày thứ $2$ với $1075$ ngàn con, chọn phương án A.',
    'Quên cộng hằng số $1000$ hoặc chia nhầm mẫu số $2^2 + 4$.',
    'Kiểm tra từng phần hạng tử hằng số khi tính giá trị cực đại.'
  ),
  s(
    80,
    'A',
    'Tổng thời gian bằng thời gian chèo đoạn $\\sqrt{x^2 + 9}$ chia $3$ cộng thời gian chạy $8 - x$ chia $5$.',
    'Hàm thời gian $T(x) = \\frac{\\sqrt{x^2 + 9}}{3} + \\frac{8 - x}{5}$ trên $[0; 8]$. Giải $T^{\\prime}(x) = \\frac{x}{3\\sqrt{x^2 + 9}} - \\frac{1}{5} = 0 \\Leftrightarrow 5x = 3\\sqrt{x^2 + 9} \\Leftrightarrow 16x^2 = 81 \\Leftrightarrow x = \\frac{9}{4} = 2,25\\text{ km}$.',
    'Giá trị tối ưu là $x = 2,25\\text{ km}$, chọn phương án A.',
    'Nhân chéo sai vận tốc của hai chặng hoặc bình phương thiếu vế.',
    'Ôn lại dạng bài tối ưu thời gian đường đi qua hai môi trường vận tốc khác nhau.'
  )
];

export const g12MathModule1Solutions: CourseSolution[] = specs.map(spec => {
  const suffix = String(spec.number).padStart(3, '0');

  return {
    id: `math12-s${suffix}`,
    courseId: 'grade12:math',
    moduleId: 'math12-m1',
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
