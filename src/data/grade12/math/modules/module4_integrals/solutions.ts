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
  // Dạng 11: q161 - q176
  s(
    161,
    'A',
    'Áp dụng công thức $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ cho từng hạng tử của đa thức.',
    '$\\int (3x^2 - 4x + 5)\\,dx = 3\\cdot\\frac{x^3}{3} - 4\\cdot\\frac{x^2}{2} + 5x + C = x^3 - 2x^2 + 5x + C$.',
    'Họ nguyên hàm là $x^3 - 2x^2 + 5x + C$, chọn phương án A.',
    'Lấy nhầm đạo hàm thành $6x - 4 + C$ hoặc quên chia cho số mũ mới.',
    'Luôn kiểm tra lại bằng cách lấy đạo hàm kết quả xem có khớp $f(x)$ không.'
  ),
  s(
    162,
    'B',
    'Trên $(0; +\\infty)$, có $\\ln|x| = \\ln x$ và $\\int \\cos x\\,dx = \\sin x + C$.',
    '$\\int \\left(2\\cos x - \\frac{3}{x}\\right)\\,dx = 2\\sin x - 3\\ln x + C$.',
    'Họ nguyên hàm là $2\\sin x - 3\\ln x + C$, chọn phương án B.',
    'Nhầm nguyên hàm $\\cos x$ thành $-\\sin x$ hoặc lấy đạo hàm $\\frac{3}{x}$ thành $-\\frac{3}{x^2}$.',
    'Ôn kĩ cặp công thức lượng giác $\\int \\cos x\\,dx = \\sin x + C$ và $\\int \\frac{1}{x}\\,dx = \\ln|x| + C$.'
  ),
  s(
    163,
    'C',
    'Kiểm tra từng đẳng thức bằng cách lấy đạo hàm vế phải.',
    'Ta có $(\\cos x)^{\\prime} = -\\sin x \\ne \\sin x$, công thức đúng phải là $\\int \\sin x\\,dx = -\\cos x + C$.',
    'Khẳng định sai là phương án C.',
    'Nhầm dấu nguyên hàm $\\sin x$ với đạo hàm $(\\sin x)^{\\prime} = \\cos x$.',
    'Ghi nhớ mẹo: từ $sin \\to cos$ theo chiều đạo hàm giữ nguyên dấu, chiều nguyên hàm đổi dấu.'
  ),
  s(
    164,
    'A',
    'Sử dụng $\\int a^x\\,dx = \\frac{a^x}{\\ln a} + C$ và $\\int \\frac{1}{\\sin^2 x}\\,dx = -\\cot x + C$.',
    '$\\int \\left(3^x + \\frac{2}{\\sin^2 x}\\right)\\,dx = \\frac{3^x}{\\ln 3} - 2\\cot x + C$.',
    'Biểu thức đúng là $\\frac{3^x}{\\ln 3} - 2\\cot x + C$, chọn phương án A.',
    'Nhân $\\ln 3$ thay vì chia $\\ln 3$, hoặc quên dấu trừ của nguyên hàm $\\frac{1}{\\sin^2 x}$.',
    'Phân biệt $(3^x)^{\\prime} = 3^x\\ln 3$ còn $\\int 3^x\\,dx = \\frac{3^x}{\\ln 3} + C$.'
  ),
  s(
    165,
    'A',
    'Đưa biểu thức căn về lũy thừa: $x\\sqrt{x} = x^{1 + \\frac{1}{2}} = x^{\\frac{3}{2}}$.',
    '$\\int x^{\\frac{3}{2}}\\,dx = \\frac{x^{\\frac{5}{2}}}{\\frac{5}{2}} + C = \\frac{2}{5}x^2\\sqrt{x} + C$.',
    'Họ nguyên hàm là $\\frac{2}{5}x^2\\sqrt{x} + C$, chọn phương án A.',
    'Lấy đạo hàm $\\frac{3}{2}\\sqrt{x}$ hoặc quên nghịch đảo phân số $\\frac{5}{2}$ thành $\\frac{2}{5}$.',
    'Chuyển mọi căn thức về số mũ hữu tỉ trước khi cộng số mũ thêm $1$.'
  ),
  s(
    166,
    'B',
    'Chia từng hạng tử tử thức cho $x$: $g(x) = x + \\frac{3}{x}$.',
    'Trên $(0; +\\infty)$, $\\int \\left(x + \\frac{3}{x}\\right)\\,dx = \\frac{x^2}{2} + 3\\ln x + C$; chọn $C = 0$ được $\\frac{x^2}{2} + 3\\ln x$.',
    'Một nguyên hàm là $\\frac{x^2}{2} + 3\\ln x$, chọn phương án B.',
    'Quên chia $\\frac{1}{2}$ ở nguyên hàm của $x$ hoặc nhầm sang đạo hàm.',
    'Với phân thức có mẫu đơn thức, luôn tách thành tổng lũy thừa đơn giản.'
  ),
  s(
    167,
    'C',
    'Áp dụng công thức hàm hợp bậc nhất $\\int (ax + b)^n\\,dx = \\frac{1}{a}\\cdot\\frac{(ax + b)^{n+1}}{n + 1} + C$.',
    '$\\int (2x + 1)^4\\,dx = \\frac{1}{2}\\cdot\\frac{(2x + 1)^5}{5} + C = \\frac{(2x + 1)^5}{10} + C$.',
    'Kết quả là $\\frac{(2x + 1)^5}{10} + C$, chọn phương án C.',
    'Quên chia cho hệ số $a = 2$ nên ra $\\frac{(2x+1)^5}{5} + C$.',
    'Luôn đặt $\\frac{1}{a}$ ngay đầu dòng khi thấy biểu thức chứa $(ax + b)$.'
  ),
  s(
    168,
    'D',
    'Viết $\\frac{2}{x^2} = 2x^{-2}$ và dùng $\\int e^{ax+b}\\,dx = \\frac{1}{a}e^{ax+b} + C$.',
    '$\\int 2x^{-2}\\,dx = 2\\cdot\\frac{x^{-1}}{-1} = -\\frac{2}{x}$ và $\\int e^{2x-1}\\,dx = \\frac{1}{2}e^{2x-1}$. Cộng lại được $-\\frac{2}{x} + \\frac{1}{2}e^{2x-1} + C$.',
    'Đáp án đúng là phương án D.',
    'Nhầm $\\int \\frac{2}{x^2}\\,dx$ thành $2\\ln(x^2)$ (chỉ đúng với mẫu bậc $1$).',
    'Chỉ $\\frac{1}{x}$ mới cho nguyên hàm $\\ln|x|$; từ $x^{-2}$ trở lên dùng quy tắc lũy thừa.'
  ),
  s(
    169,
    'C',
    'Tìm họ nguyên hàm $F(x)$, dùng $F(1) = 6$ giải hằng số $C$, rồi thay $x = 2$.',
    '$F(x) = x^2 + 3x + C$. Từ $F(1) = 1 + 3 + C = 6 \\Rightarrow C = 2$. Do đó $F(2) = 2^2 + 3\\cdot 2 + 2 = 12$.',
    'Giá trị $F(2)$ bằng $12$, chọn phương án C.',
    'Tính ra $x^2 + 3x$ rồi quên cộng hằng số $C = 2$ khi thế $x = 2$.',
    'Luôn viết rõ $F(x)$ đầy đủ gồm hằng số $C$ trước khi tính giá trị tại điểm mới.'
  ),
  s(
    170,
    'B',
    'Trên $(1; +\\infty)$, $x - 1 > 0$ nên $F(x) = \\ln(x - 1) + C$.',
    'Thay $x = 2$: $F(2) = \\ln 1 + C = 3 \\Rightarrow C = 3$. Suy ra $F(5) = \\ln(5 - 1) + 3 = 3 + \\ln 4 = 3 + 2\\ln 2$.',
    'Giá trị $F(5) = 3 + 2\\ln 2$, chọn phương án B.',
    'Rút gọn nhầm $\\ln 4 = \\ln 2$ hoặc quên $\\ln 1 = 0$.',
    'Dùng quy tắc $\\ln(2^2) = 2\\ln 2$ để đưa về dạng tối giản.'
  ),
  s(
    171,
    'A',
    'Lấy nguyên hàm $f\'(x)$ có chú ý dấu $\\sin 2x$ và hệ số $\\frac{1}{2}$, sau đó thế $f(0) = \\frac{3}{2}$.',
    '$f(x) = -\\frac{1}{2}\\cos 2x + x + C$. Vì $f(0) = -\\frac{1}{2}\\cos 0 + 0 + C = \\frac{3}{2} \\Rightarrow C = 2$. Vậy $f(x) = -\\frac{1}{2}\\cos 2x + x + 2$.',
    'Hàm số cần tìm là phương án A.',
    'Cho $\\cos 0 = 0$ nên lấy luôn $C = \\frac{3}{2}$, hoặc quên dấu âm của nguyên hàm $\\sin 2x$.',
    'Kiểm tra giá trị lượng giác tại $0$: $\\cos 0 = 1$, $\\sin 0 = 0$.'
  ),
  s(
    172,
    'D',
    'Vận tốc $v(t)$ là nguyên hàm của gia tốc $a(t)$ với $v(0) = 5$.',
    '$v(t) = \\int (6t - 4)\\,dt = 3t^2 - 4t + C$. Từ $v(0) = 5 \\Rightarrow C = 5$. Tại $t = 3$: $v(3) = 3(9) - 4(3) + 5 = 20\\text{ m/s}$.',
    'Vận tốc đạt $20\\text{ m/s}$, chọn phương án D.',
    'Quên cộng vận tốc ban đầu $v(0) = 5$ nên chỉ ra $15\\text{ m/s}$.',
    'Hằng số $C$ trong bài toán cơ học chính là vận tốc lúc $t = 0$.'
  ),
  s(
    173,
    'C',
    'Tìm $F(x) = e^x + x^2 + C$, dùng $F(0) = \\frac{5}{2}$ và lưu ý $e^0 = 1$.',
    '$F(0) = e^0 + 0 + C = 1 + C = \\frac{5}{2} \\Rightarrow C = \\frac{3}{2}$. Khi đó $F(1) = e^1 + 1^2 + \\frac{3}{2} = e + \\frac{5}{2}$.',
    'Giá trị $F(1) = e + \\frac{5}{2}$, chọn phương án C.',
    'Tưởng $e^0 = 0$ dẫn đến $C = \\frac{5}{2}$ và $F(1) = e + \\frac{7}{2}$.',
    'Nhớ mọi lũy thừa cơ số dương mũ $0$ đều bằng $1$.'
  ),
  s(
    174,
    'B',
    'Số lượng vi khuẩn $P(t)$ là nguyên hàm của tốc độ tăng $P\'(t)$ thỏa $P(0) = 10\\,000$.',
    '$P(t) = \\frac{200}{0{,}05}e^{0{,}05t} + C = 4000e^{0{,}05t} + C$. Với $P(0) = 4000 + C = 10\\,000 \\Rightarrow C = 6000$.',
    'Công thức đúng là $4000e^{0{,}05t} + 6000$, chọn phương án B.',
    'Quên trừ $4000e^0 = 4000$ khỏi $10\\,000$ khi tìm $C$, hoặc lấy $200 \\cdot 0{,}05 = 10$.',
    'Luôn thay chính xác $t = 0$ vào số hạng mũ $e^{0{,}05 \\cdot 0} = 1$.'
  ),
  s(
    175,
    'C',
    'Lấy đạo hàm $F\'(x)$ theo quy tắc nhân rồi đồng nhất hệ số với $f(x) = (2x + 5)e^x$.',
    '$F\'(x) = a e^x + (ax + b)e^x = [ax + (a + b)]e^x$. Đồng nhất: $a = 2$ và $a + b = 5 \\Rightarrow b = 3$. Vậy $ab = 6$.',
    'Tích $ab = 6$, chọn phương án C.',
    'Đồng nhất trực tiếp $b = 5$ do quên cộng thêm $a$ khi đạo hàm $(ax+b)e^x$.',
    'Với dạng kiểm chứng nguyên hàm, đạo hàm ngược từ $F(x)$ là cách nhanh và chính xác nhất.'
  ),
  s(
    176,
    'C',
    'Tích phân hai lần liên tiếp: từ $f\'\'(x)$ tìm $f\'(x)$ qua $f\'(0) = 1$, rồi tìm $f(x)$ qua $f(1) = 4$.',
    '$f\'(x) = 6x^2 + 2x + 1$ (vì $f\'(0) = 1$). Tiếp tục lấy nguyên hàm: $f(x) = 2x^3 + x^2 + x + C$. Từ $f(1) = 2 + 1 + 1 + C = 4 \\Rightarrow C = 0$. Vậy $f(2) = 16 + 4 + 2 = 22$.',
    'Giá trị $f(2) = 22$, chọn phương án C.',
    'Quên hằng số $1$ của $f\'(x)$ khi lấy nguyên hàm lần hai hoặc giải sai $C$.',
    'Giải rõ hằng số ở từng bậc nguyên hàm trước khi chuyển sang bước tiếp theo.'
  ),

  // Dạng 12: q177 - q192
  s(
    177,
    'D',
    'Sử dụng tính chất tuyến tính tách tích phân tổng hiệu và đưa hằng số ra ngoài.',
    '$I = 2\\int_1^3 f(x)\\,dx - 3\\int_1^3 g(x)\\,dx = 2\\cdot 4 - 3\\cdot(-2) = 8 + 6 = 14$.',
    'Giá trị tích phân bằng $14$, chọn phương án D.',
    'Nhầm dấu khi trừ số âm: $8 - 6 = 2$ thay vì $8 - (-6) = 14$.',
    'Đặt ngoặc rõ ràng khi thay giá trị âm vào biểu thức tuyến tính.'
  ),
  s(
    178,
    'B',
    'Áp dụng công thức cộng tính theo cận trung gian $c = 2$.',
    '$\\int_0^6 f(x)\\,dx = \\int_0^2 f(x)\\,dx + \\int_2^6 f(x)\\,dx = 5 + (-3) = 2$.',
    'Tích phân bằng $2$, chọn phương án B.',
    'Trừ nhầm $5 - (-3) = 8$.',
    'Vẽ nhanh trục số các cận $0 \\to 2 \\to 6$ để ghép đúng dấu cộng.'
  ),
  s(
    179,
    'A',
    'Đảo hai cận tích phân từ $[1; 4]$ thành $[4; 1]$ làm giá trị tích phân đổi dấu.',
    '$\\int_4^1 2f(x)\\,dx = -2\\int_1^4 f(x)\\,dx = -2\\cdot 7 = -14$.',
    'Kết quả là $-14$, chọn phương án A.',
    'Không để ý thứ tự cận bị đảo ngược nên chọn $+14$.',
    'Kiểm tra kĩ cận dưới và cận trên ở tích phân đề hỏi trước khi bấm số.'
  ),
  s(
    180,
    'B',
    'Tách $\\int_0^3 [f(x) + 2x]\\,dx = \\int_0^3 f(x)\\,dx + \\int_0^3 2x\\,dx$.',
    'Tính $\\int_0^3 2x\\,dx = \\left.x^2\\right|_0^3 = 9$. Suy ra $\\int_0^3 f(x)\\,dx = 15 - 9 = 6$.',
    'Tích phân cần tìm bằng $6$, chọn phương án B.',
    'Quên tính tích phân của $2x$ trên $[0; 3]$ (chỉ thế $2\\cdot 3 = 6$).',
    'Tách riêng tích phân phần hàm đã biết để tính chính xác bằng Newton–Leibniz.'
  ),
  s(
    181,
    'C',
    'Xét $x - 1 = 0 \\Leftrightarrow x = 1 \\in (0; 3)$ để phá trị tuyệt đối trên hai đoạn $[0; 1]$ và $[1; 3]$.',
    '$I = \\int_0^1 (1 - x)\\,dx + \\int_1^3 (x - 1)\\,dx = \\left.\\left(x - \\frac{x^2}{2}\\right)\\right|_0^1 + \\left.\\left(\\frac{x^2}{2} - x\\right)\\right|_1^3 = \\frac{1}{2} + \\left(\\frac{3}{2} + \\frac{1}{2}\\right) = \\frac{5}{2}$.',
    'Giá trị tích phân bằng $\\frac{5}{2}$, chọn phương án C.',
    'Bỏ thẳng trị tuyệt đối thành $\\left|\\int_0^3 (x - 1)\\,dx\\right| = \\frac{3}{2}$.',
    'Với $\\int |g(x)|\\,dx$, luôn tìm nghiệm của $g(x) = 0$ trong đoạn lấy tích phân.'
  ),
  s(
    182,
    'C',
    'Hàm đổi công thức tại $x = 1$, nên chèn cận $c = 1$ để tách $[0; 2] = [0; 1] \\cup [1; 2]$.',
    '$\\int_0^2 f(x)\\,dx = \\int_0^1 3x^2\\,dx + \\int_1^2 (2x + 1)\\,dx = \\left.x^3\\right|_0^1 + \\left.(x^2 + x)\\right|_1^2 = 1 + (6 - 2) = 5$.',
    'Kết quả bằng $5$, chọn phương án C.',
    'Thế toàn bộ đoạn $[0; 2]$ vào một nhánh hoặc quên trừ cận dưới $x = 1$ ở nhánh thứ hai.',
    'Với hàm ghép nhánh, mỗi nhánh công thức chỉ dùng đúng trên miền xác định của nó.'
  ),
  s(
    183,
    'B',
    'Tách tuyến tính biểu thức bên trái và tính trực tiếp $\\int_0^{\\frac{\\pi}{2}} \\cos x\\,dx$.',
    'Ta có $\\int_0^{\\frac{\\pi}{2}} \\cos x\\,dx = \\left.\\sin x\\right|_0^{\\frac{\\pi}{2}} = 1$. Do đó $3\\int_0^{\\frac{\\pi}{2}} f(x)\\,dx - 1 = 5 \\Rightarrow \\int_0^{\\frac{\\pi}{2}} f(x)\\,dx = 2$.',
    'Giá trị tích phân bằng $2$, chọn phương án B.',
    'Chuyển vế nhầm dấu thành $5 - 1 = 4 \\Rightarrow \\frac{4}{3}$.',
    'Thay kết quả cụ thể của hàm sơ cấp rồi giải phương trình bậc nhất theo tích phân ẩn.'
  ),
  s(
    184,
    'B',
    'Trước hết dùng tính chất cộng tính tìm $\\int_0^2 f(x)\\,dx$, sau đó đổi biến $u = 2x$ trong tích phân cần tính.',
    '$\\int_0^2 f(x)\\,dx = \\int_0^6 f(x)\\,dx - \\int_2^6 f(x)\\,dx = 12 - 4 = 8$. Đặt $u = 2x \\Rightarrow dx = \\frac{du}{2}$, khi $x = 0 \\to u = 0$, $x = 1 \\to u = 2$: $I = \\frac{1}{2}\\int_0^2 f(u)\\,du = 4$.',
    'Giá trị $I = 4$, chọn phương án B.',
    'Quên nhân hệ số $\\frac{1}{2}$ khi đổi biến từ $f(2x)\\,dx$ sang $f(u)\\,du$.',
    'Nhớ quy tắc tỉ lệ cận tuyến tính: $\\int_a^b f(kx)\\,dx = \\frac{1}{k}\\int_{ka}^{kb} f(u)\\,du$.'
  ),
  s(
    185,
    'C',
    'Tìm nguyên hàm $x^3 + x$ rồi áp dụng Newton–Leibniz trên $[0; 2]$.',
    '$I = \\left.(x^3 + x)\\right|_0^2 = (8 + 2) - 0 = 10$.',
    'Giá trị $I = 10$, chọn phương án C.',
    'Quên lấy nguyên hàm số $1$ thành $x$ hoặc tính $2^3 = 6$.',
    'Kiểm tra từng số hạng nguyên hàm của đa thức trước khi thế hai cận.'
  ),
  s(
    186,
    'A',
    'Nguyên hàm của $\\frac{2}{x}$ trên $[1; e]$ là $2\\ln x$.',
    '$J = \\left.2\\ln x\\right|_1^e = 2(\\ln e - \\ln 1) = 2(1 - 0) = 2$.',
    'Giá trị tích phân bằng $2$, chọn phương án A.',
    'Nhầm $\\ln e = e$ dẫn đến kết quả $2e$.',
    'Nhớ các giá trị cơ bản: $\\ln 1 = 0$, $\\ln e = 1$.'
  ),
  s(
    187,
    'A',
    'Nguyên hàm của $\\sin x$ là $-\\cos x$; cẩn thận khi thế cận dưới $0$.',
    '$\\int_0^{\\frac{\\pi}{3}} \\sin x\\,dx = \\left.(-\\cos x)\\right|_0^{\\frac{\\pi}{3}} = -\\cos\\frac{\\pi}{3} - (-\\cos 0) = -\\frac{1}{2} + 1 = \\frac{1}{2}$.',
    'Kết quả là $\\frac{1}{2}$, chọn phương án A.',
    'Quên dấu trừ của $-\\cos x$ nên ra $-\\frac{1}{2}$, hoặc bỏ quên $-\\cos 0 = -1$.',
    'Luôn tính đầy đủ hai ngoặc $F(b) - F(a)$ với biểu thức lượng giác.'
  ),
  s(
    188,
    'D',
    'Dùng công thức $\\int e^{2x}\\,dx = \\frac{1}{2}e^{2x}$ và nhớ $e^0 = 1$.',
    '$K = \\left.\\frac{1}{2}e^{2x}\\right|_0^1 = \\frac{1}{2}(e^2 - e^0) = \\frac{e^2 - 1}{2}$.',
    'Giá trị tích phân là $\\frac{e^2 - 1}{2}$, chọn phương án D.',
    'Quên hệ số $\\frac{1}{2}$ hoặc quên trừ $e^0 = 1$ ở cận dưới.',
    'Mũ $e^0 = 1$ không bao giờ triệt tiêu bằng $0$ khi thay cận dưới.'
  ),
  s(
    189,
    'B',
    'Xác định thời điểm dừng hẳn $v(t) = 0$ để làm cận trên của tích phân quãng đường.',
    'Xe dừng khi $12 - 3t = 0 \\Leftrightarrow t = 4\\text{ s}$. Quãng đường là $S = \\int_0^4 (12 - 3t)\\,dt = \\left.\\left(12t - \\frac{3}{2}t^2\\right)\\right|_0^4 = 48 - 24 = 24\\text{ m}$.',
    'Quãng đường đi thêm là $24\\text{ m}$, chọn phương án B.',
    'Không tìm cận $t = 4$ mà tính nhầm $12 \\cdot 4 = 48\\text{ m}$.',
    'Với bài toán phanh xe đến khi dừng, bước đầu tiên luôn là giải $v(t) = 0$.'
  ),
  s(
    190,
    'C',
    'Chia tử cho mẫu $\\frac{2x + 1}{x + 1} = 2 - \\frac{1}{x + 1}$ để lấy nguyên hàm dễ dàng.',
    '$\\int_0^2 \\left(2 - \\frac{1}{x + 1}\\right)\\,dx = \\left.[2x - \\ln(x + 1)]\\right|_0^2 = (4 - \\ln 3) - (0 - \\ln 1) = 4 - \\ln 3$. Do đó $a = 4, b = 3$, suy ra $a + b = 7$.',
    'Tổng $a + b = 7$, chọn phương án C.',
    'Tách sai tử số thành $2 + \\frac{1}{x+1}$ hoặc nhầm $a = 2$.',
    'Phép tách $\\frac{2(x+1) - 1}{x+1}$ giúp chuyển phân thức bậc $1$ trên bậc $1$ về tổng hằng số và phân thức cơ bản.'
  ),
  s(
    191,
    'C',
    'Tổng lượng nước chảy vào bể từ $t = 2$ đến $t = 5$ là tích phân của lưu lượng $r(t)$ trên $[2; 5]$.',
    '$\\Delta Q = \\int_2^5 (10 + 4t)\\,dt = \\left.(10t + 2t^2)\\right|_2^5 = (50 + 50) - (20 + 8) = 100 - 28 = 72$ lít.',
    'Lượng nước thu được là $72$ lít, chọn phương án C.',
    'Tính cận dưới $0$ thay vì $t = 2$ nên ra $100$ lít, hoặc nguyên hàm sai $4t$ thành $4t^2$.',
    'Đọc kĩ khoảng thời gian đề bài hỏi (từ phút $2$ đến phút $5$).'
  ),
  s(
    192,
    'B',
    'Tính tích phân theo biến $m$ bằng Newton–Leibniz rồi giải phương trình ẩn $m > 0$.',
    '$\\int_0^m (3x^2 - 2x)\\,dx = \\left.(x^3 - x^2)\\right|_0^m = m^3 - m^2 = 4$. Thử hoặc phân tích $(m - 2)(m^2 + m + 2) = 0$ được nghiệm thực dương duy nhất $m = 2$.',
    'Giá trị $m = 2$, chọn phương án B.',
    'Giải nhầm biểu thức $3m^2 - 2m = 4$ mà quên lấy nguyên hàm.',
    'Khi cận trên là tham số $m$, cứ tính bình thường theo $m$ rồi lập phương trình.'
  ),

  // Dạng 13: q193 - q208
  s(
    193,
    'B',
    'Vì $x^2 \\ge 0$ trên $[1; 3]$, diện tích hình thang cong là $\\int_1^3 x^2\\,dx$.',
    '$S = \\left.\\frac{x^3}{3}\\right|_1^3 = \\frac{27 - 1}{3} = \\frac{26}{3}$.',
    'Diện tích bằng $\\frac{26}{3}$, chọn phương án B.',
    'Quên trừ cận dưới $\\frac{1}{3}$ nên chọn $9$.',
    'Với hình phẳng giới hạn bởi $y = f(x) \\ge 0$ và trục $Ox$, không cần nhân hệ số $\\pi$.'
  ),
  s(
    194,
    'A',
    'Vì $e^x > 0$ với mọi $x \\in [0; 2]$, diện tích bằng $\\int_0^2 e^x\\,dx$.',
    '$S = \\left.e^x\\right|_0^2 = e^2 - e^0 = e^2 - 1$.',
    'Diện tích bằng $e^2 - 1$, chọn phương án A.',
    'Quên giá trị $e^0 = 1$ ở cận dưới nên chọn $e^2$.',
    'Nhớ $\\left.e^x\\right|_0^b = e^b - 1$.'
  ),
  s(
    195,
    'C',
    'Tìm các giao điểm với $Ox$: $x^3 - x = 0 \\Leftrightarrow x \\in \\{-1, 0, 1\\}$; phải có dấu giá trị tuyệt đối trong tích phân.',
    '$S = \\int_{-1}^0 (x^3 - x)\\,dx + \\int_0^1 (x - x^3)\\,dx = 2\\int_0^1 (x - x^3)\\,dx = 2\\left.\\left(\\frac{x^2}{2} - \\frac{x^4}{4}\\right)\\right|_0^1 = \\frac{1}{2}$.',
    'Tổng diện tích bằng $\\frac{1}{2}$, chọn phương án C.',
    'Bỏ dấu giá trị tuyệt đối nên hai phần đối xứng triệt tiêu nhau bằng $0$.',
    'Hàm lẻ trên miền đối xứng luôn có diện tích gấp đôi tích phân trên $[0; a]$, không phải $0$.'
  ),
  s(
    196,
    'B',
    'Giải phương trình hoành độ giao điểm tìm hai cận, sau đó dùng công thức $\\int_a^b |f(x) - g(x)|\\,dx$.',
    '$x^2 - 2x = x \\Leftrightarrow x = 0$ hoặc $x = 3$. Trên $[0; 3]$ có $3x \\ge x^2$, nên $S = \\int_0^3 (3x - x^2)\\,dx = \\left.\\left(\\frac{3x^2}{2} - \\frac{x^3}{3}\\right)\\right|_0^3 = \\frac{27}{2} - 9 = \\frac{9}{2}$.',
    'Diện tích bằng $\\frac{9}{2}$, chọn phương án B.',
    'Tìm nhầm nghiệm giao điểm $x = 1$ hoặc lấy sai hiệu thành $x^2 - x$.',
    'Với hai hàm bậc hai và bậc nhất cắt nhau tại $x_1 < x_2$, có thể kiểm tra nhanh bằng $\\frac{|a|}{6}(x_2 - x_1)^3 = \\frac{27}{6} = \\frac{9}{2}$.'
  ),
  s(
    197,
    'D',
    'Trên $[0; \\pi]$ thì $\\sin x \\ge 0$, áp dụng tích phân trực tiếp.',
    '$S = \\int_0^\\pi \\sin x\\,dx = \\left.(-\\cos x)\\right|_0^\\pi = -(-1) - (-1) = 2$.',
    'Diện tích bằng $2$, chọn phương án D.',
    'Thay dấu trừ nhầm ra $0$ hoặc $1$.',
    'Một vòm sóng $\\sin x$ trên $[0; \\pi]$ luôn có diện tích đẹp bằng đúng $2$.'
  ),
  s(
    198,
    'C',
    'Áp dụng công thức diện tích với hàm $\\frac{4}{x} > 0$ trên $[1; e]$.',
    '$S = \\int_1^e \\frac{4}{x}\\,dx = \\left.4\\ln x\\right|_1^e = 4(1 - 0) = 4$.',
    'Diện tích bằng $4$, chọn phương án C.',
    'Lấy nguyên hàm sai thành $-\\frac{4}{x^2}$ rồi thế cận ra $4 - \\frac{4}{e}$.',
    'Nhớ $\\int_1^e \\frac{1}{x}\\,dx = 1$ nên kết quả chỉ bằng hệ số tử số.'
  ),
  s(
    199,
    'B',
    'Tìm hai chân cổng trên mặt đất $y = 0$: $4 - x^2 = 0 \\Leftrightarrow x = \\pm 2$.',
    '$S = \\int_{-2}^2 (4 - x^2)\\,dx = 2\\int_0^2 (4 - x^2)\\,dx = 2\\left.\\left(4x - \\frac{x^3}{3}\\right)\\right|_0^2 = 2\\left(8 - \\frac{8}{3}\\right) = \\frac{32}{3}\\text{ m}^2$.',
    'Diện tích mặt thoáng là $\\frac{32}{3}\\text{ m}^2$, chọn phương án B.',
    'Chỉ tính từ $0$ đến $2$ mà quên nhân đôi hai nửa đối xứng nên ra $\\frac{16}{3}\\text{ m}^2$.',
    'Kiểm tra lại chiều rộng toàn cổng từ $-2$ đến $2$ (rộng $4\\text{ m}$, cao $4\\text{ m}$).'
  ),
  s(
    200,
    'B',
    'Tìm giao điểm $x = 0$ và $x = m$ ($m > 0$), biểu diễn diện tích theo $m$ rồi giải phương trình.',
    '$S = \\int_0^m (mx - x^2)\\,dx = \\left.\\left(\\frac{mx^2}{2} - \\frac{x^3}{3}\\right)\\right|_0^m = \\frac{m^3}{6}$. Đặt $\\frac{m^3}{6} = \\frac{4}{3} \\Rightarrow m^3 = 8 \\Rightarrow m = 2$.',
    'Giá trị $m = 2$, chọn phương án B.',
    'Tính ra $m^3 = 4$ do quên mẫu số chung $6$.',
    'Quy đồng $\\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$ để không sai hệ số $m^3$.'
  ),
  s(
    201,
    'C',
    'Khối tròn xoay quanh trục $Ox$ có công thức $V = \\pi \\int_a^b f^2(x)\\,dx$.',
    '$V = \\pi \\int_0^4 (\\sqrt{x})^2\\,dx = \\pi \\int_0^4 x\\,dx = \\pi\\left.\\frac{x^2}{2}\\right|_0^4 = 8\\pi$.',
    'Thể tích bằng $8\\pi$, chọn phương án C.',
    'Quên hệ số $\\pi$ nên chọn $8$, hoặc quên bình phương $\\sqrt{x}$.',
    'Luôn viết đủ hai chữ $\\pi$ và bình phương $f^2(x)$ ngay dòng công thức đầu.'
  ),
  s(
    202,
    'B',
    'Đối chiếu chuẩn công thức tròn xoay quanh $Ox$: $V = \\pi \\int_a^b [f(x)]^2\\,dx$.',
    'Với $f(x) = 2x + 1$ trên $[0; 1]$, thể tích là $V = \\pi \\int_0^1 (2x + 1)^2\\,dx$.',
    'Biểu thức đúng là phương án B.',
    'Thiếu hằng số $\\pi$ ở phương án A hoặc thiếu bình phương ở phương án C.',
    'Phân biệt rõ công thức diện tích $\\int |f(x)|\\,dx$ với thể tích tròn xoay $\\pi\\int f^2(x)\\,dx$.'
  ),
  s(
    203,
    'A',
    'Quay $y = e^x$ quanh $Ox$ cho $(e^x)^2 = e^{2x}$, lấy nguyên hàm $\\frac{1}{2}e^{2x}$.',
    '$V = \\pi \\int_0^1 e^{2x}\\,dx = \\pi\\left.\\frac{e^{2x}}{2}\\right|_0^1 = \\frac{\\pi(e^2 - 1)}{2}$.',
    'Thể tích là $\\frac{\\pi(e^2 - 1)}{2}$, chọn phương án A.',
    'Quên chia $\\frac{1}{2}$ ở nguyên hàm $e^{2x}$ hoặc quên số $1$ của $e^0$.',
    'Chú ý $(e^x)^2 = e^{2x}$ (không phải $e^{x^2}$).'
  ),
  s(
    204,
    'D',
    'Vật thể bất kì có diện tích thiết diện $S(x)$ thì $V = \\int_a^b S(x)\\,dx$ (không có $\\pi$).',
    'Diện tích thiết diện vuông cạnh $\\sqrt{x + 1}$ là $S(x) = (\\sqrt{x + 1})^2 = x + 1$. Suy ra $V = \\int_0^3 (x + 1)\\,dx = \\left.\\left(\\frac{x^2}{2} + x\\right)\\right|_0^3 = \\frac{9}{2} + 3 = \\frac{15}{2}$.',
    'Thể tích vật thể bằng $\\frac{15}{2}$, chọn phương án D.',
    'Nhầm sang khối tròn xoay rồi nhân thêm $\\pi$ thành $\\frac{15}{2}\\pi$.',
    'Thiết diện hình vuông chỉ lấy bình phương cạnh, không nhân hệ số $\\pi$ của hình tròn.'
  ),
  s(
    205,
    'B',
    'Bình phương $y = \\frac{1}{x}$ thu được $\\frac{1}{x^2}$, nguyên hàm là $-\\frac{1}{x}$.',
    '$V = \\pi \\int_1^2 \\frac{1}{x^2}\\,dx = \\pi\\left.\\left(-\\frac{1}{x}\\right)\\right|_1^2 = \\pi\\left(-\\frac{1}{2} + 1\\right) = \\frac{\\pi}{2}$.',
    'Thể tích bằng $\\frac{\\pi}{2}$, chọn phương án B.',
    'Quên bình phương $\\frac{1}{x}$ dẫn đến nguyên hàm $\\ln x$ và đáp án $\\pi\\ln 2$.',
    'Kiểm tra lũy thừa $(1/x)^2 = 1/x^2$ trước khi tìm nguyên hàm.'
  ),
  s(
    206,
    'B',
    'Bình phương $y = \\sqrt{\\cos x}$ ra $\\cos x$ trên $[0; \\frac{\\pi}{2}]$.',
    '$V = \\pi \\int_0^{\\frac{\\pi}{2}} \\cos x\\,dx = \\pi\\left.\\sin x\\right|_0^{\\frac{\\pi}{2}} = \\pi(1 - 0) = \\pi$.',
    'Thể tích bằng $\\pi$, chọn phương án B.',
    'Nhầm $\\int_0^{\\frac{\\pi}{2}} \\cos x\\,dx = \\frac{1}{2}$ hoặc quên hệ số $\\pi$.',
    'Bình phương làm triệt tiêu dấu căn bậc hai rất gọn trước khi tính tích phân.'
  ),
  s(
    207,
    'C',
    'Miền kẹp giữa hai đồ thị cùng nằm phía trên $Ox$ ($x \\in [0; 2]$) dùng hiệu bình phương $f^2(x) - g^2(x)$.',
    'Hai đường cắt nhau tại $x = 0$ và $x = 2$; trên $[0; 2]$ có $2x \\ge x^2 \\ge 0$. Do đó $V = \\pi \\int_0^2 [(2x)^2 - (x^2)^2]\\,dx = \\pi \\int_0^2 (4x^2 - x^4)\\,dx = \\pi\\left.\\left(\\frac{4x^3}{3} - \\frac{x^5}{5}\\right)\\right|_0^2 = \\pi\\left(\\frac{32}{3} - \\frac{32}{5}\\right) = \\frac{64\\pi}{15}$.',
    'Thể tích khối tròn xoay là $\\frac{64\\pi}{15}$, chọn phương án C.',
    'Bình phương hiệu $\\pi \\int_0^2 (2x - x^2)^2\\,dx$ ra sai $\\frac{16\\pi}{15}$.',
    'Luôn hiểu bản chất: lấy thể tích khối ngoài trừ thể tích lõi trong $\\pi R_{\\text{ngoài}}^2 - \\pi r_{\\text{trong}}^2$.'
  ),
  s(
    208,
    'B',
    'Từ phương trình elip $\\frac{x^2}{9} + \\frac{y^2}{4} = 1$, rút $y^2 = 4\\left(1 - \\frac{x^2}{9}\\right)$ trên $[-3; 3]$.',
    '$V = \\pi \\int_{-3}^3 4\\left(1 - \\frac{x^2}{9}\\right)\\,dx = 8\\pi \\int_0^3 \\left(1 - \\frac{x^2}{9}\\right)\\,dx = 8\\pi\\left.\\left(x - \\frac{x^3}{27}\\right)\\right|_0^3 = 8\\pi(3 - 1) = 16\\pi$.',
    'Thể tích bằng $16\\pi$, chọn phương án B.',
    'Lấy nhầm cận $[-2; 2]$ thay vì $[-3; 3]$, hoặc quên nhân $2$ tính đối xứng.',
    'Mẹo kiểm tra nhanh khối ellipsoid tròn xoay quanh trục lớn $a = 3, b = 2$: $V = \\frac{4}{3}\\pi a b^2 = 16\\pi$.'
  )
];

export const g12MathModule4Solutions: CourseSolution[] = specs.map(spec => {
  const suffix = String(spec.number).padStart(3, '0');

  return {
    id: `math12-s${suffix}`,
    courseId: 'grade12:math',
    moduleId: 'math12-m4',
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
