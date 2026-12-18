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
  // Dạng 14: q209 - q224
  s(
    209,
    'B',
    'Mặt phẳng $Ax + By + Cz + D = 0$ có một vectơ pháp tuyến là $(A; B; C)$.',
    'Từ $(P): 2x - 5y + z - 7 = 0$, đọc bộ hệ số trước $x, y, z$ là $(2; -5; 1)$.',
    'Vectơ pháp tuyến là $(2; -5; 1)$, chọn phương án B.',
    'Lấy nhầm hằng số tự do $-7$ vào làm tọa độ vectơ pháp tuyến.',
    'Chỉ lấy hệ số của $x, y, z$, không lấy hệ số tự do $D$.'
  ),
  s(
    210,
    'A',
    'Áp dụng công thức $A(x - x_0) + B(y - y_0) + C(z - z_0) = 0$.',
    '$2(x - 1) + 1(y + 2) - 4(z - 3) = 0 \\Leftrightarrow 2x - 2 + y + 2 - 4z + 12 = 0 \\Leftrightarrow 2x + y - 4z + 12 = 0$.',
    'Phương trình là $2x + y - 4z + 12 = 0$, chọn phương án A.',
    'Nhầm dấu khi trừ tọa độ âm $y_0 = -2$ hoặc khai triển $-4(-3) = -12$.',
    'Kiểm tra lại bằng cách thay điểm $M(1; -2; 3)$ vào phương trình vừa tìm: $2 - 2 - 12 + 12 = 0$.'
  ),
  s(
    211,
    'C',
    'Mặt phẳng cắt ba trục tại $A(a; 0; 0), B(0; b; 0), C(0; 0; c)$ ($abc \\ne 0$) có phương trình đoạn chắn vế phải bằng $1$.',
    'Thay $a = 2, b = -3, c = 4$: $\\frac{x}{2} + \\frac{y}{-3} + \\frac{z}{4} = 1$.',
    'Phương trình đúng là phương án C.',
    'Viết vế phải bằng $0$ hoặc đổi dấu sai thành $+3$.',
    'Thử thay lại $(0; -3; 0)$ vào vế trái xem có đúng bằng $1$ hay không.'
  ),
  s(
    212,
    'B',
    'Mặt phẳng trung trực của $AB$ đi qua trung điểm $I$ của $AB$ và nhận $\\overrightarrow{AB}$ làm VTPT.',
    'Trung điểm $I(2; 1; 2)$ và $\\overrightarrow{AB} = (2; -2; 6) \\Rightarrow \\vec{n} = (1; -1; 3)$. Phương trình: $1(x - 2) - (y - 1) + 3(z - 2) = 0 \\Leftrightarrow x - y + 3z - 7 = 0$.',
    'Phương trình là $x - y + 3z - 7 = 0$, chọn phương án B.',
    'Thay điểm $A$ thay vì trung điểm $I$ hoặc tính sai dấu $-7$.',
    'Luôn thử tọa độ trung điểm $I$ vào phương trình sau khi rút gọn.'
  ),
  s(
    213,
    'C',
    'Mặt phẳng song song với $(Q): 3x - y + 2z - 5 = 0$ có dạng $3x - y + 2z + D = 0$ ($D \\ne -5$).',
    'Thay $M(1; 1; 2)$: $3(1) - 1 + 2(2) + D = 0 \\Rightarrow 6 + D = 0 \\Rightarrow D = -6$.',
    'Phương trình là $3x - y + 2z - 6 = 0$, chọn phương án C.',
    'Giải nhầm chuyển vế $6 + D = 0$ thành $D = +6$.',
    'Lấy hai mặt phẳng cùng vectơ pháp tuyến, đổi mỗi hằng số $D$.'
  ),
  s(
    214,
    'A',
    'Vectơ pháp tuyến của $(ABC)$ bằng tích có hướng $[\\overrightarrow{AB}, \\overrightarrow{AC}]$.',
    '$\\overrightarrow{AB} = (1; 1; -2)$ và $\\overrightarrow{AC} = (-1; -1; -1)$. Tính $[\\overrightarrow{AB}, \\overrightarrow{AC}] = (-1 - 2;\\; 2 + 1;\\; -1 + 1) = (-3; 3; 0)$, chia $-3$ được $(1; -1; 0)$.',
    'Một VTPT của $(ABC)$ là $(1; -1; 0)$, chọn phương án A.',
    'Tính sai hoành độ hoặc tung độ của tích có hướng.',
    'Kiểm tra nhanh bằng tích vô hướng $\\vec{n}\\cdot\\overrightarrow{AB} = 0$ và $\\vec{n}\\cdot\\overrightarrow{AC} = 0$.'
  ),
  s(
    215,
    'B',
    'Mặt phẳng $(P)$ nhận $\\overrightarrow{AB}$ và $\\vec{n}_Q$ làm cặp vectơ chỉ phương, nên $\\vec{n}_P = [\\overrightarrow{AB}, \\vec{n}_Q]$.',
    'Với $\\overrightarrow{AB} = (1; 1; 2)$ và $\\vec{n}_Q = (1; 1; -1)$, tích có hướng là $(-3; 3; 0)$, rút gọn $\\vec{n}_P = (1; -1; 0)$. Qua $A(1; 0; 1)$ được $x - y - 1 = 0$.',
    'Phương trình của $(P)$ là $x - y - 1 = 0$, chọn phương án B.',
    'Cộng trực tiếp hai vectơ thay vì lấy tích có hướng.',
    'Kiểm tra $A, B \\in (P)$ và $\\vec{n}_P \\cdot \\vec{n}_Q = 0$ ngay khi ra đáp án.'
  ),
  s(
    216,
    'D',
    'Trọng tâm $M$ của tam giác $ABC$ nằm trên các trục tọa độ có $x_A = 3x_M, y_B = 3y_M, z_C = 3z_M$.',
    'Suy ra $A(3; 0; 0), B(0; 6; 0), C(0; 0; 3)$. Phương trình đoạn chắn $\\frac{x}{3} + \\frac{y}{6} + \\frac{z}{3} = 1 \\Leftrightarrow 2x + y + 2z - 6 = 0$.',
    'Phương trình là $2x + y + 2z - 6 = 0$, chọn phương án D.',
    'Quên nhân $3$ tọa độ trọng tâm hoặc viết vế phải bằng $2$.',
    'Kiểm tra lại trung bình cộng tọa độ $A, B, C$: $\\left(\\frac{3}{3}; \\frac{6}{3}; \\frac{3}{3}\\right) = (1; 2; 1)$.'
  ),
  s(
    217,
    'B',
    'Áp dụng trực tiếp công thức $d(M, (P)) = \\frac{|Ax_M + By_M + Cz_M + D|}{\\sqrt{A^2 + B^2 + C^2}}$.',
    '$d(M, (P)) = \\frac{|2(1) - 2(-1) + 2 - 5|}{\\sqrt{2^2 + (-2)^2 + 1^2}} = \\frac{|1|}{3} = \\frac{1}{3}$.',
    'Khoảng cách bằng $\\frac{1}{3}$, chọn phương án B.',
    'Quên lấy căn ở mẫu số dẫn đến kết quả $\\frac{1}{9}$.',
    'Nhớ mẫu số công thức khoảng cách là $\\sqrt{A^2 + B^2 + C^2}$, không bỏ dấu căn.'
  ),
  s(
    218,
    'C',
    'Đưa hai phương trình song song về cùng bộ hệ số $(2; 1; -2)$ rồi dùng công thức $\\frac{|D_1 - D_2|}{\\sqrt{A^2 + B^2 + C^2}}$.',
    'Chia phương trình $(Q)$ cho $2$ được $2x + y - 2z - 6 = 0$. Khoảng cách $d((P), (Q)) = \\frac{|3 - (-6)|}{\\sqrt{4 + 1 + 4}} = \\frac{9}{3} = 3$.',
    'Khoảng cách giữa hai mặt phẳng bằng $3$, chọn phương án C.',
    'Không đồng nhất hệ số của $(P)$ và $(Q)$ mà lấy luôn $|3 - (-12)|$.',
    'Chỉ được trừ trực tiếp $D_1 - D_2$ sau khi hệ số của $x, y, z$ ở hai mặt phẳng đã bằng nhau hoàn toàn.'
  ),
  s(
    219,
    'D',
    'Kiểm tra tỉ số của tất cả $4$ hệ số $(A, B, C, D)$ giữa hai mặt phẳng.',
    'Nhận thấy $\\frac{2}{-4} = \\frac{-1}{2} = \\frac{3}{-6} = \\frac{-4}{8} = -\\frac{1}{2}$, mọi hệ số tỉ lệ với $-2$ nên hai mặt phẳng trùng nhau.',
    'Hai mặt phẳng trùng nhau, chọn phương án D.',
    'Thấy hai VTPT cùng phương đã vội kết luận song song mà không kiểm tra $D$.',
    'Khi $\\vec{n}_1 = k\\vec{n}_2$, luôn so sánh thêm $D_1$ và $kD_2$ để tách song song với trùng.'
  ),
  s(
    220,
    'A',
    'Hai mặt phẳng vuông góc khi và chỉ khi tích vô hướng hai VTPT bằng $0$.',
    '$\\vec{n}_P = (1; m; -2)$ và $\\vec{n}_Q = (4; 2; 1)$. Điều kiện: $1\\cdot 4 + m\\cdot 2 + (-2)\\cdot 1 = 0 \\Leftrightarrow 2m + 2 = 0 \\Leftrightarrow m = -1$.',
    'Giá trị $m = -1$, chọn phương án A.',
    'Nhầm dấu khi tính $4 + 2m - 2$ thành $m = 1$.',
    'Thử lại: $(1; -1; -2)\\cdot(4; 2; 1) = 4 - 2 - 2 = 0$.'
  ),
  s(
    221,
    'C',
    'Điểm trên tia dương $Ox$ có dạng $M(a; 0; 0)$ với $a > 0$; thay vào phương trình khoảng cách bằng $3$.',
    '$\\frac{|2a + 1|}{\\sqrt{4 + 1 + 4}} = 3 \\Leftrightarrow |2a + 1| = 9$. Giải ra $a = 4$ (nhận) hoặc $a = -5$ (loại do $a > 0$).',
    'Tọa độ điểm $M(4; 0; 0)$, chọn phương án C.',
    'Bỏ quên điều kiện $a > 0$ hoặc không nhân mẫu số $\\sqrt{9} = 3$ lên vế phải.',
    'Thử lại điểm $M(4; 0; 0)$ vào công thức khoảng cách: $\\frac{|8 + 1|}{3} = 3$.'
  ),
  s(
    222,
    'B',
    'Hai mặt phẳng song song (phân biệt) khi hệ số $x, y, z$ tỉ lệ nhưng hằng số tự do không cùng tỉ lệ đó.',
    'Hệ số của $(Q)$ gấp $2$ lần $(P)$, nên cần $-2m \\ne 2\\cdot(-3) \\Leftrightarrow m \\ne 3$.',
    'Điều kiện là $m \\ne 3$, chọn phương án B.',
    'Nhầm thành $m = 3$ (làm hai mặt phẳng trùng nhau).',
    'Song song phân biệt đồng nghĩa hệ số tự do không được tỉ lệ theo cùng hệ số $k$.'
  ),
  s(
    223,
    'B',
    'Khoảng cách ngắn nhất từ điểm $S$ đến mặt phẳng $(P)$ chính là độ dài đoạn vuông góc hạ từ $S$ xuống $(P)$.',
    '$d(S, (P)) = \\frac{|2(1) + (-2) - 2(3) + 12|}{\\sqrt{4 + 1 + 4}} = \\frac{|6|}{3} = 2\\text{ m}$.',
    'Khoảng cách ngắn nhất bằng $2\\text{ m}$, chọn phương án B.',
    'Thay nhầm tọa độ $S$ hoặc tính sai $2 - 2 - 6 + 12$.',
    'Đoạn vuông góc luôn là đoạn ngắn nhất từ một điểm ngoài mặt phẳng tới mặt phẳng.'
  ),
  s(
    224,
    'C',
    'Viết phương trình mặt đáy $(ABC)$ theo đoạn chắn rồi tính chiều cao $SH = d(S, (ABC))$.',
    'Mặt đáy $(ABC)$: $\\frac{x}{2} + \\frac{y}{4} + \\frac{z}{4} = 1 \\Leftrightarrow 2x + y + z - 4 = 0$. Khi đó $SH = \\frac{|2(2) + 2 + 4 - 4|}{\\sqrt{4 + 1 + 1}} = \\frac{6}{\\sqrt{6}} = \\sqrt{6}$.',
    'Chiều cao bằng $\\sqrt{6}$, chọn phương án C.',
    'Quên chuyển số $1$ từ vế phải sang trái thành $-4$ (tưởng $D = 0$).',
    'Dạng đoạn chắn vế phải là $1$, khi chuyển vế sang tổng quát luôn thành $-1$ trước khi quy đồng.'
  ),

  // Dạng 15: q225 - q240
  s(
    225,
    'C',
    'Trong phương trình tham số $x = x_0 + at,\\; y = y_0 + bt,\\; z = z_0 + ct$, bộ hệ số của $t$ là một VTCP.',
    'Hệ số đứng trước tham số $t$ lần lượt là $(-2; 1; 4)$.',
    'Vectơ chỉ phương là $(-2; 1; 4)$, chọn phương án C.',
    'Đọc nhầm bộ số hạng tự do $(1; 3; -5)$ (tọa độ điểm đi qua).',
    'Hệ số nhân với $t$ là VTCP; số hạng không chứa $t$ là tọa độ điểm thuộc đường thẳng.'
  ),
  s(
    226,
    'B',
    'Đường thẳng $AB$ nhận vectơ $\\overrightarrow{AB} = (x_B - x_A;\\; y_B - y_A;\\; z_B - z_A)$ làm vectơ chỉ phương.',
    '$\\overrightarrow{AB} = (6 - 1;\\; -4 - (-2);\\; 5 - 3) = (5; -2; 2)$.',
    'Vectơ chỉ phương là $(5; -2; 2)$, chọn phương án B.',
    'Cộng hai tọa độ $A + B$ hoặc trừ nhầm dấu $-4 - (-2) = -6$.',
    'Luôn lấy tọa độ điểm sau trừ tọa độ điểm trước.'
  ),
  s(
    227,
    'A',
    'Áp dụng công thức $\\frac{x - x_0}{a} = \\frac{y - y_0}{b} = \\frac{z - z_0}{c}$ với $a, b, c \\ne 0$.',
    'Thay $M(-1; 2; 0)$ và $\\vec{u} = (3; -2; 5)$ được $\\frac{x + 1}{3} = \\frac{y - 2}{-2} = \\frac{z}{5}$.',
    'Phương trình chính tắc đúng là phương án A.',
    'Giữ nguyên dấu $x - 1$ và $y + 2$ thay vì trừ $x_0 = -1, y_0 = 2$.',
    'Thử thay điểm $M(-1; 2; 0)$ làm cả ba tử số đồng thời bằng $0$ để kiểm chứng.'
  ),
  s(
    228,
    'D',
    'Vì thành phần thứ nhất của $\\vec{u} = (0; 1; -2)$ bằng $0$, tuyệt đối không viết mẫu $0$ ở phương trình chính tắc mà viết phương trình tham số.',
    'Thay $A(1; -1; 2)$ và $\\vec{u} = (0; 1; -2)$: $x = 1 + 0t = 1,\\; y = -1 + t,\\; z = 2 - 2t$.',
    'Phương trình đúng là phương án D.',
    'Viết chia cho $0$ ở phương án A hoặc đặt sai dấu điểm $A$.',
    'Thành phần VTCP nào bằng $0$ thì tọa độ tương ứng giữ nguyên không đổi dọc theo đường thẳng.'
  ),
  s(
    229,
    'A',
    'Đường thẳng vuông góc với $(P)$ nhận vectơ pháp tuyến của $(P)$ làm vectơ chỉ phương.',
    'VTPT của $(P)$ là $\\vec{n}_P = (2; -1; 3)$ (cả 3 số khác $0$). Đường thẳng đi qua $M(2; 0; -1)$ có PTCT: $\\frac{x - 2}{2} = \\frac{y}{-1} = \\frac{z + 1}{3}$.',
    'Phương trình đúng là phương án A.',
    'Lấy nhầm hệ số tự do $+5$ hoặc đổi ngược dấu tử số.',
    'Kiểm tra lại ba số mẫu là $(2; -1; 3)$ và tại $M$ ba tử đều bằng $0$.'
  ),
  s(
    230,
    'B',
    'Thế tọa độ từng điểm vào 3 biểu thức ở phương trình chính tắc; điểm thuộc $d$ làm cả 3 tỉ số bằng nhau.',
    'Thay $(0; 1; 1)$: $\\frac{0 - 1}{2} = -\\frac{1}{2}$, $\\frac{1 + 1}{-4} = -\\frac{1}{2}$, $\\frac{1 - 3}{4} = -\\frac{1}{2}$. Cả ba đều bằng $-\\frac{1}{2}$.',
    'Điểm thuộc $d$ là $(0; 1; 1)$, chọn phương án B.',
    'Đọc nhầm bộ số dưới mẫu $(2; -4; 4)$ làm tọa độ điểm đi qua.',
    'Số dưới mẫu là vectơ chỉ phương; số bị trừ trên tử $(1; -1; 3)$ mới là tọa độ điểm đi qua gốc.'
  ),
  s(
    231,
    'C',
    'Thay phương trình tham số của $d$ trực tiếp vào phương trình $(P)$ để giải $t$.',
    '$2(1 + t) + (2 - t) - 3t - 2 = 0 \\Leftrightarrow 2 - 2t = 0 \\Leftrightarrow t = 1$. Thay $t = 1$ vào $d$ được điểm $(2; 1; 3)$.',
    'Giao điểm có tọa độ $(2; 1; 3)$, chọn phương án C.',
    'Giải sai phương trình bậc nhất theo $t$ hoặc thay nhầm vào tọa độ $z = 3t$.',
    'Kiểm tra điểm tìm được có thỏa $2(2) + 1 - 3 - 2 = 0$ trong mặt phẳng $(P)$.'
  ),
  s(
    232,
    'A',
    'Tham số hóa điểm $H \\in d$ theo $t$ rồi giải điều kiện vuông góc $\\overrightarrow{AH}\\cdot\\vec{u}_d = 0$.',
    'Đặt $H(1 + t;\\; t;\\; -1 + 2t)$, khi đó $\\overrightarrow{AH} = (t - 2;\\; t;\\; 2t - 2)$. Điều kiện vuông góc: $(t - 2)\\cdot 1 + t\\cdot 1 + (2t - 2)\\cdot 2 = 0 \\Leftrightarrow 6t - 6 = 0 \\Leftrightarrow t = 1$. Suy ra $H(2; 1; 1)$.',
    'Hình chiếu vuông góc là $H(2; 1; 1)$, chọn phương án A.',
    'Quên lấy $H - A$ khi lập vectơ $\\overrightarrow{AH}$ mà lấy luôn tọa độ $H$ nhân với $\\vec{u}_d$.',
    'Thử lại: $\\overrightarrow{AH} = (-1; 1; 0)$ nhân vô hướng $\\vec{u}_d = (1; 1; 2)$ bằng $0$.'
  ),
  s(
    233,
    'B',
    'So sánh hai VTCP trước; nếu cùng phương thì kiểm tra xem điểm thuộc $d_1$ có nằm trên $d_2$ không.',
    '$\\vec{u}_1 = (2; -1; 3)$ và $\\vec{u}_2 = (-4; 2; -6) = -2\\vec{u}_1$ cùng phương. Thay $M_1(1; -1; 0) \\in d_1$ vào $d_2$: $3 - 4t = 1 \\Rightarrow t = \\frac{1}{2}$, khi đó $y = 2(\\frac{1}{2}) = 1 \\ne -1$, nên $M_1 \\notin d_2$.',
    'Hai đường thẳng song song, chọn phương án B.',
    'Kết luận trùng nhau mà không thay thử tọa độ điểm $M_1$ vào đường thẳng còn lại.',
    'Cùng phương chỉ cho biết hoặc song song hoặc trùng; bắt buộc thử 1 điểm mới phân biệt được.'
  ),
  s(
    234,
    'D',
    'Xét $\\vec{u}_1 = (1; -1; 2)$ và $\\vec{u}_2 = (2; -2; 4) = 2\\vec{u}_1$, sau đó kiểm tra điểm $M_2(3; 0; 7) \\in d_2$.',
    'Tìm $t$ để $d_1$ đi qua $M_2$: $1 + t = 3 \\Rightarrow t = 2$; thay $t = 2$ vào $d_1$ cho $y = 2 - 2 = 0$ và $z = 3 + 2(2) = 7$ khớp hoàn toàn.',
    'Hai đường thẳng trùng nhau, chọn phương án D.',
    'Thấy điểm gốc $(1; 2; 3) \\ne (3; 0; 7)$ đã vội kết luận song song.',
    'Hai điểm mốc ghi trong phương trình khác nhau vẫn có thể cùng thuộc một đường thẳng.'
  ),
  s(
    235,
    'C',
    'Cho ba tọa độ tương ứng của $d_1$ (tham số $t$) và $d_2$ (tham số $s$) bằng nhau để lập hệ.',
    'Từ phương trình $z$: $3 - t = 2 \\Rightarrow t = 1$. Khi đó trên $d_1$ được điểm $(2; 3; 2)$. Kiểm tra $d_2$ với $s = 1$: $(1 + 1;\\; 1 + 2;\\; 2) = (2; 3; 2)$.',
    'Giao điểm của hai đường thẳng là $(2; 3; 2)$, chọn phương án C.',
    'Thay nhầm hai chữ tham số cùng là $t$ ở hai đường thẳng.',
    'Hai đường thẳng độc lập luôn phải đặt hai chữ tham số khác nhau ($t$ và $s$) khi giải giao điểm.'
  ),
  s(
    236,
    'A',
    'Kiểm tra hai VTCP $(1; 1; -1)$ và $(2; 1; 1)$ thấy không cùng phương, rồi xét hệ tọa độ giao điểm.',
    'Giải $1 + t = 2s$ và $t = 1 + s$ được $s = 2, t = 3$. Kiểm tra phương trình $z$: vế trái $2 - 3 = -1 \\ne 2 = s$, hệ vô nghiệm.',
    'Hai đường thẳng chéo nhau, chọn phương án A.',
    'Thấy hai VTCP không cùng phương đã kết luận cắt nhau.',
    'Trong không gian $Oxyz$, hai đường thẳng không cùng phương có thể cắt nhau hoặc chéo nhau.'
  ),
  s(
    237,
    'B',
    'Hai đường thẳng vuông góc khi tích vô hướng hai vectơ chỉ phương bằng $0$.',
    '$\\vec{u}_1 = (2; m; -2)$ và $\\vec{u}_2 = (1; 1; 2)$. Tích vô hướng: $2(1) + m(1) + (-2)(2) = m - 2 = 0 \\Leftrightarrow m = 2$.',
    'Giá trị $m = 2$, chọn phương án B.',
    'Tính nhầm tích $(-2)(2)$ thành $+4$ hoặc chia tỉ lệ đồng phẳng.',
    'Hai đường thẳng chéo nhau vẫn có thể vuông góc với nhau miễn là $\\vec{u}_1\\cdot\\vec{u}_2 = 0$.'
  ),
  s(
    238,
    'C',
    'Đường thẳng $d$ song song với $(P)$ khi $\\vec{u}_d \\perp \\vec{n}_P$ ($\\vec{u}_d\\cdot\\vec{n}_P = 0$) và điểm gốc $M_0 \\notin (P)$.',
    '$\\vec{u}_d = (2; m; -1)$ và $\\vec{n}_P = (2; -1; 1)$. Có $2(2) + m(-1) + (-1)(1) = 3 - m = 0 \\Leftrightarrow m = 3$. Điểm $M_0(1; -1; 3)$ thay vào $(P)$ cho $2 + 1 + 3 + 1 = 7 \\ne 0$, thỏa mãn.',
    'Giá trị $m = 3$, chọn phương án C.',
    'Nhầm điều kiện song song của đường và mặt là $\\vec{u}_d$ cùng phương $\\vec{n}_P$.',
    'Nhớ VTPT vuông góc mặt phẳng, nên đường song song mặt phẳng thì $\\vec{u}_d$ phải vuông góc $\\vec{n}_P$.'
  ),
  s(
    239,
    'C',
    'Từ độ cao $z = 15$ tìm thời gian $t$, sau đó tính độ dài đoạn thẳng di chuyển $|AM|$ hoặc tốc độ nhân $t$.',
    '$3t = 15 \\Rightarrow t = 5\\text{ s}$. Tọa độ lúc đó là $M(11; 32; 15)$, quãng đường $AM = \\sqrt{10^2 + 30^2 + 15^2} = \\sqrt{1225} = 35\\text{ m}$.',
    'Quãng đường đi được là $35\\text{ m}$, chọn phương án C.',
    'Nhầm cao độ $z = 15$ thành tổng quãng đường di chuyển.',
    'Tính nhanh hơn bằng tốc độ $|\\vec{v}| = \\sqrt{2^2 + 6^2 + 3^2} = 7\\text{ m/s}$, nhân $5\\text{ s}$ được $35\\text{ m}$.'
  ),
  s(
    240,
    'C',
    'Chuyển $d_1$ về dạng tham số $s$, giải $x$ và $z$ tìm $(s, t)$, rồi thế vào phương trình $y$ tìm $m$.',
    'Với $d_1: x = 1 + 2s,\\; y = 1 + s,\\; z = 2 - s$. Giải $1 + 2s = 3 + t$ và $2 - s = 1 - t$ được $s = 1, t = 0$. Thế vào $y$: $1 + 1 = m + 2(0) \\Rightarrow m = 2$. Hai VTCP không cùng phương nên cắt nhau.',
    'Giá trị $m = 2$, chọn phương án C.',
    'Đặt hai đường cùng tham số $t$ rồi giải phương trình hoành độ không đồng nhất.',
    'Luôn giải 2 phương trình không chứa tham số $m$ trước để tìm $(s, t)$, sau đó thay thẳng vào phương trình chứa $m$.'
  ),

  // Dạng 16: q241 - q256
  s(
    241,
    'A',
    'Áp dụng công thức $\\cos(d_1, d_2) = \\frac{|\\vec{u}_1\\cdot\\vec{u}_2|}{|\\vec{u}_1|\\cdot|\\vec{u}_2|}$.',
    '$|\\vec{u}_1\\cdot\\vec{u}_2| = |1(2) + 2(-1) + (-2)(2)| = |-4| = 4$. Độ dài $|\\vec{u}_1| = 3$, $|\\vec{u}_2| = 3$, nên $\\cos(d_1, d_2) = \\frac{4}{9}$.',
    'Giá trị cosin là $\\frac{4}{9}$, chọn phương án A.',
    'Quên dấu giá trị tuyệt đối ở tử số nên ra kết quả âm $-\\frac{4}{9}$.',
    'Góc giữa hai đường thẳng không âm nên $\\cos(d_1, d_2) \\ge 0$.'
  ),
  s(
    242,
    'B',
    'Rút VTCP $\\vec{u}_1 = (1; 1; 0)$ và $\\vec{u}_2 = (0; 1; 1)$ từ hai phương trình tham số.',
    '$\\cos(d_1, d_2) = \\frac{|1\\cdot 0 + 1\\cdot 1 + 0\\cdot 1|}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2}$, suy ra góc bằng $60^\\circ$.',
    'Số đo góc bằng $60^\\circ$, chọn phương án B.',
    'Nhầm $\\cos 30^\\circ = \\frac{1}{2}$ thay vì $60^\\circ$.',
    'Ôn nhanh bảng góc đặc biệt: $\\cos 60^\\circ = \\frac{1}{2}$, $\\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$, $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$.'
  ),
  s(
    243,
    'C',
    'Góc giữa đường thẳng $d$ và mặt phẳng $(P)$ tính theo công thức $\\sin\\alpha = \\frac{|\\vec{u}_d\\cdot\\vec{n}_P|}{|\\vec{u}_d|\\cdot|\\vec{n}_P|}$.',
    'Có $\\vec{u}_d = (2; 1; -2)$ ($|\\vec{u}_d| = 3$) và $\\vec{n}_P = (1; -2; 2)$ ($|\\vec{n}_P| = 3$). Suy ra $\\sin\\alpha = \\frac{|2 - 2 - 4|}{3\\cdot 3} = \\frac{4}{9}$.',
    'Giá trị $\\sin\\alpha = \\frac{4}{9}$, chọn phương án C.',
    'Tính $\\cos\\alpha = \\frac{4}{9}$ rồi đổi sang $\\sin\\alpha = \\frac{\\sqrt{65}}{9}$, hoặc bỏ mất trị tuyệt đối.',
    'Công thức tích vô hướng $|\\vec{u}_d\\cdot\\vec{n}_P| / (|\\vec{u}_d||\\vec{n}_P|)$ cho trực tiếp giá trị $\\sin\\alpha$, không phải $\\cos\\alpha$.'
  ),
  s(
    244,
    'A',
    'Mặt phẳng $(Oyz): x = 0$ có vectơ pháp tuyến $\\vec{i} = (1; 0; 0)$; đường thẳng $d$ có $\\vec{u} = (1; \\sqrt{2}; 1)$.',
    '$\\sin\\alpha = \\frac{|1|}{\\sqrt{1 + 2 + 1}\\cdot 1} = \\frac{1}{2} \\Rightarrow \\alpha = 30^\\circ$.',
    'Góc bằng $30^\\circ$, chọn phương án A.',
    'Dùng nhầm $\\cos\\alpha = \\frac{1}{2}$ dẫn đến đáp án sai $60^\\circ$.',
    'Đường với mặt luôn lấy $\\sin\\alpha$; kiểm chứng nhanh $\\sin 30^\\circ = \\frac{1}{2}$.'
  ),
  s(
    245,
    'B',
    'Mặt phẳng $(Oxy): z = 0$ có vectơ pháp tuyến $\\vec{k} = (0; 0; 1)$.',
    '$\\sin(d, (Oxy)) = \\frac{|\\sqrt{2}|}{\\sqrt{1 + 1 + 2}\\cdot 1} = \\frac{\\sqrt{2}}{2} \\Rightarrow (d, (Oxy)) = 45^\\circ$.',
    'Góc bằng $45^\\circ$, chọn phương án B.',
    'Tính sai độ dài vectơ $\\sqrt{1 + 1 + 2} = 2$ thành $\\sqrt{2}$.',
    'Chú ý bình phương $(\\sqrt{2})^2 = 2$ khi tính độ dài vectơ chỉ phương.'
  ),
  s(
    246,
    'C',
    'Xác định $\\overrightarrow{AC\'} = (1; 1; 1)$ và VTPT mặt đáy $(ABCD)$ chính là $\\vec{k} = (0; 0; 1)$.',
    '$\\sin(AC\', (ABCD)) = \\frac{|1|}{\\sqrt{1 + 1 + 1}\\cdot 1} = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$.',
    'Giá trị $\\sin$ bằng $\\frac{\\sqrt{3}}{3}$, chọn phương án C.',
    'Nhầm sang góc đường chéo hình vuông đáy hoặc tính sai độ dài $\\overrightarrow{AC\'} = \\sqrt{3}$.',
    'Kiểm tra hình học thuần túy: $CC\' = 1, AC = \\sqrt{2}, AC\' = \\sqrt{3} \\Rightarrow \\sin\\widehat{C\'AC} = \\frac{1}{\\sqrt{3}}$.'
  ),
  s(
    247,
    'B',
    'Góc nghiêng so với mặt đất $(Oxy)$ là góc giữa đường thẳng có VTCP $\\vec{u} = (1; \\sqrt{3}; 2)$ và mặt phẳng có VTPT $\\vec{k} = (0; 0; 1)$.',
    '$\\sin\\alpha = \\frac{|2|}{\\sqrt{1 + 3 + 4}\\cdot 1} = \\frac{2}{2\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\Rightarrow \\alpha = 45^\\circ$.',
    'Góc nghiêng bằng $45^\\circ$, chọn phương án B.',
    'Tính nhầm $|\\vec{u}| = 4$ thay vì $\\sqrt{8} = 2\\sqrt{2}$.',
    'Khi mặt đất nằm ngang $(Oxy)$, tỉ số $\\sin$ của góc nghiêng luôn bằng $\\frac{|z_{\\vec{u}}|}{|\\vec{u}|}$.'
  ),
  s(
    248,
    'B',
    'Thiết lập phương trình theo công thức $\\sin 30^\\circ = \\frac{|\\vec{u}_d\\cdot\\vec{n}_P|}{|\\vec{u}_d|\\cdot|\\vec{n}_P|}$ với $\\vec{u}_d = (1; m; -1)$ và $\\vec{n}_P = (1; -1; 0)$.',
    '$\\frac{1}{2} = \\frac{|1 - m|}{\\sqrt{m^2 + 2}\\cdot\\sqrt{2}} \\Leftrightarrow 2|1 - m| = \\sqrt{2(m^2 + 2)} \\Leftrightarrow 4(m - 1)^2 = 2(m^2 + 2) \\Leftrightarrow 2m^2 - 4m + 2 = m^2 + 2 \\Leftrightarrow m^2 - 4m = 0$. Vì $m > 0$ nên $m = 4$.',
    'Giá trị cần tìm là $m = 4$, chọn phương án B.',
    'Quên bình phương hệ số $2$ ở vế trái hoặc bỏ sót nhân $\\sqrt{2}$ của $\\vec{n}_P$.',
    'Thay $m = 4$ lại vào công thức để thử nhanh: $\\frac{|1 - 4|}{\\sqrt{18}\\cdot\\sqrt{2}} = \\frac{3}{6} = \\frac{1}{2}$.'
  ),
  s(
    249,
    'B',
    'Áp dụng công thức $\\cos((P), (Q)) = \\frac{|\\vec{n}_P\\cdot\\vec{n}_Q|}{|\\vec{n}_P|\\cdot|\\vec{n}_Q|}$.',
    '$|\\vec{n}_P\\cdot\\vec{n}_Q| = |2(1) + (-1)(2) + 2(-2)| = |-4| = 4$. Hai VTPT đều có độ dài $3$, nên $\\cos((P), (Q)) = \\frac{4}{9}$.',
    'Giá trị cosin là $\\frac{4}{9}$, chọn phương án B.',
    'Quên dấu giá trị tuyệt đối hoặc cộng sai dấu khi nhân vô hướng.',
    'Góc giữa hai mặt phẳng luôn nằm trong $[0^\\circ; 90^\\circ]$ nên $\\cos \\ge 0$.'
  ),
  s(
    250,
    'C',
    'Rút hai vectơ pháp tuyến $\\vec{n}_P = (1; -1; 0)$ và $\\vec{n}_Q = (0; 1; 1)$.',
    '$\\cos((P), (Q)) = \\frac{|1\\cdot 0 + (-1)\\cdot 1 + 0\\cdot 1|}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2} \\Rightarrow ((P), (Q)) = 60^\\circ$.',
    'Góc bằng $60^\\circ$, chọn phương án C.',
    'Đọc nhầm số hạng tự do $1$ và $-3$ làm tọa độ của VTPT.',
    'Hai mặt phẳng đều khuyết một ẩn nên mỗi VTPT có một tọa độ bằng $0$.'
  ),
  s(
    251,
    'C',
    'Dù tích vô hướng âm ($-1$), góc giữa hai mặt phẳng luôn dùng giá trị tuyệt đối ở tử số.',
    '$\\vec{n}_P = (1; -1; 0)$, $\\vec{n}_Q = (-1; 0; 1)$, $\\cos((P), (Q)) = \\frac{|-1|}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2} \\Rightarrow ((P), (Q)) = 60^\\circ$.',
    'Số đo góc bằng $60^\\circ$, chọn phương án C.',
    'Quên lấy trị tuyệt đối nên ra $\\cos = -\\frac{1}{2}$ và chọn nhầm $120^\\circ$.',
    'Góc giữa hai mặt phẳng không bao giờ là góc tù.'
  ),
  s(
    252,
    'B',
    'Tính $\\cos$ góc giữa $\\vec{n}_P = (\\sqrt{2}; 1; 1)$ và $\\vec{k} = (0; 0; 1)$.',
    '$\\cos((P), (Oxy)) = \\frac{|1|}{\\sqrt{2 + 1 + 1}\\cdot 1} = \\frac{1}{2} \\Rightarrow ((P), (Oxy)) = 60^\\circ$.',
    'Góc tạo bởi hai mặt phẳng bằng $60^\\circ$, chọn phương án B.',
    'Nhầm công thức sang $\\sin$ như bài toán đường thẳng với mặt phẳng.',
    'Hai mặt phẳng luôn tính bằng hàm $\\cos$; ở đây $\\cos\\varphi = \\frac{1}{2} \\Rightarrow 60^\\circ$.'
  ),
  s(
    253,
    'C',
    'Lập phương trình $(ABC)$ theo đoạn chắn $x + y + z - 1 = 0$, nên $\\vec{n}_{ABC} = (1; 1; 1)$.',
    '$\\cos((ABC), (Oxy)) = \\frac{|1|}{\\sqrt{1 + 1 + 1}\\cdot 1} = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$.',
    'Giá trị cosin là $\\frac{\\sqrt{3}}{3}$, chọn phương án C.',
    'Quên trục căn thức hoặc nhầm với góc đường thẳng.',
    'Thế $3$ điểm lên ba trục tọa độ tạo ngay VTPT rất đối xứng $(1; 1; 1)$.'
  ),
  s(
    254,
    'A',
    'Hai mặt phẳng hợp với nhau góc $90^\\circ$ khi tích vô hướng hai VTPT bằng $0$.',
    '$\\vec{n}_P\\cdot\\vec{n}_Q = 1(m) + m(-2) + 1(1) = -m + 1 = 0 \\Leftrightarrow m = 1$.',
    'Giá trị $m = 1$, chọn phương án A.',
    'Giải sai dấu phương trình bậc nhất $-m + 1 = 0$.',
    'Thay lại $m = 1$: $(1; 1; 1)\\cdot(1; -2; 1) = 1 - 2 + 1 = 0$.'
  ),
  s(
    255,
    'B',
    'Độ dốc mái nhà là góc giữa mặt phẳng $(P): x + y + \\sqrt{2}z - 6 = 0$ và mặt sàn $(Oxy): z = 0$.',
    'Có $\\vec{n}_P = (1; 1; \\sqrt{2})$ ($|\\vec{n}_P| = 2$) và $\\vec{k} = (0; 0; 1)$. Suy ra $\\cos\\varphi = \\frac{|\\sqrt{2}|}{2\\cdot 1} = \\frac{\\sqrt{2}}{2} \\Rightarrow \\varphi = 45^\\circ$.',
    'Độ dốc mái nhà bằng $45^\\circ$, chọn phương án B.',
    'Cộng thiếu bình phương hệ số $\\sqrt{2}$ hoặc nhầm $45^\\circ$ với $30^\\circ$.',
    'Công thức góc giữa hai mặt phẳng ứng dụng trực tiếp để đo độ nghiêng mái, địa hình.'
  ),
  s(
    256,
    'C',
    'Viết phương trình đoạn chắn $(ABC)$ theo $c$ để rút VTPT, sau đó giải phương trình $\\cos 60^\\circ = \\frac{1}{2}$.',
    '$(ABC): \\frac{x}{2} + \\frac{y}{2} + \\frac{z}{c} = 1 \\Leftrightarrow cx + cy + 2z - 2c = 0$, nên $\\vec{n} = (c; c; 2)$. Có $\\frac{2}{\\sqrt{2c^2 + 4}} = \\frac{1}{2} \\Leftrightarrow \\sqrt{2c^2 + 4} = 4 \\Leftrightarrow 2c^2 = 12 \\Leftrightarrow c = \\sqrt{6}$ (do $c > 0$).',
    'Giá trị $c = \\sqrt{6}$, chọn phương án C.',
    'Nhầm VTPT thành $(2; 2; c)$ dẫn đến hệ số nghịch đảo sai.',
    'Khi quy đồng mẫu chung $2c$ cho $\\frac{x}{2} + \\frac{y}{2} + \\frac{z}{c} = 1$, hệ số đi với $x, y$ là $c$, đi với $z$ là $2$.'
  ),

  // Dạng 17: q257 - q272
  s(
    257,
    'B',
    'So sánh với dạng chính tắc $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$ để đọc tâm và căn bậc hai vế phải tìm bán kính.',
    'Tâm $I(2; -3; 0)$ (vì $y + 3 = y - (-3)$, $z = z - 0$) và bán kính $R = \\sqrt{16} = 4$.',
    'Tâm $I(2; -3; 0)$ và $R = 4$, chọn phương án B.',
    'Quên khai căn $16$ nên chọn $R = 16$, hoặc đọc ngược dấu tọa độ tâm.',
    'Vế phải của phương trình mặt cầu là $R^2$, luôn phải lấy căn bậc hai mới ra $R$.'
  ),
  s(
    258,
    'A',
    'Chia các hệ số của $x, y, z$ cho $-2$ để lấy tâm $I(a; b; c)$, rồi tính $R = \\sqrt{a^2 + b^2 + c^2 - d}$.',
    '$a = 2, b = -3, c = 1$ và $d = -2$. Khi đó $R = \\sqrt{4 + 9 + 1 - (-2)} = \\sqrt{16} = 4$.',
    'Tâm $I(2; -3; 1)$ và $R = 4$, chọn phương án A.',
    'Quên dấu trừ trước $d$ (tính $14 - 2 = 12$) hoặc quên đổi dấu khi chia $2$.',
    'Nhớ dấu công thức $R^2 = a^2 + b^2 + c^2 - d$ để luôn trừ đúng $d = -2$.'
  ),
  s(
    259,
    'C',
    'Phương trình tổng quát biểu diễn mặt cầu khi và chỉ khi $a^2 + b^2 + c^2 - d > 0$.',
    'Từ các hệ số suy ra $a = 1, b = -2, c = 3, d = m$. Điều kiện: $1^2 + (-2)^2 + 3^2 - m > 0 \\Leftrightarrow 14 - m > 0 \\Leftrightarrow m < 14$.',
    'Điều kiện là $m < 14$, chọn phương án C.',
    'Lấy dấu $\\le 14$ (khi $R = 0$ suy biến thành một điểm) hoặc quên chia $-2$.',
    'Bán kính mặt cầu phải dương thực sự ($R > 0$), nên dấu bất đẳng thức luôn nghiêm ngặt.'
  ),
  s(
    260,
    'D',
    'Xác định tâm $(a; b; c)$ theo $m$ và đặt $a^2 + b^2 + c^2 - d = R^2 = 4$.',
    'Chia hệ số $x, y, z$ cho $-2$ được $a = -m, b = 1, c = 2$ và $d = 2$. Phương trình: $(-m)^2 + 1^2 + 2^2 - 2 = 4 \\Leftrightarrow m^2 + 3 = 4 \\Leftrightarrow m^2 = 1 \\Leftrightarrow m = \\pm 1$.',
    'Tập giá trị là $m = \\pm 1$, chọn phương án D.',
    'Bỏ sót nghiệm âm $m = -1$ khi giải $m^2 = 1$.',
    'Với hai dấu nghiệm đối xứng của phương trình bậc hai theo $m$, luôn lấy đủ cả hai giá trị.'
  ),
  s(
    261,
    'A',
    'Tính khoảng cách $IA$ từ tâm $I(1; 0; -2)$ tới điểm $A(3; 2; 0)$ rồi so với $R = 4$.',
    '$IA = \\sqrt{(3 - 1)^2 + (2 - 0)^2 + (0 + 2)^2} = \\sqrt{4 + 4 + 4} = 2\\sqrt{3} \\approx 3{,}46 < 4 = R$.',
    'Điểm $A$ nằm bên trong mặt cầu $(S)$, chọn phương án A.',
    'Quên bình phương hoặc quên khai căn $R^2 = 16$ để so sánh.',
    'Cách nhanh không cần căn bậc hai: so trực tiếp $IA^2 = 12$ với $R^2 = 16$.'
  ),
  s(
    262,
    'C',
    'Tìm bán kính $R$ của mặt cầu rồi dùng công thức $S = 4\\pi R^2$.',
    'Tâm $I(3; -1; -2)$ và $d = 5 \\Rightarrow R^2 = 3^2 + (-1)^2 + (-2)^2 - 5 = 9 \\Rightarrow R = 3$. Diện tích mặt cầu $S = 4\\pi\\cdot 9 = 36\\pi$.',
    'Diện tích bằng $36\\pi$, chọn phương án C.',
    'Dùng nhầm công thức diện tích hình tròn $\\pi R^2 = 9\\pi$ thay vì $4\\pi R^2$.',
    'Mặt cầu luôn có hệ số $4\\pi R^2$ cho diện tích bề mặt.'
  ),
  s(
    263,
    'C',
    'Tính khoảng cách $d = d(I, (P))$ rồi áp dụng định lí Pythagore $r = \\sqrt{R^2 - d^2}$.',
    'Mặt cầu có $I(1; -1; 0)$ và $R = 5$. Tính $d = \\frac{|2(1) - 2(-1) + 0 + 5|}{\\sqrt{4 + 4 + 1}} = \\frac{9}{3} = 3$. Vậy bán kính giao tuyến $r = \\sqrt{5^2 - 3^2} = 4$.',
    'Bán kính đường tròn giao tuyến bằng $4$, chọn phương án C.',
    'Lấy cộng $R^2 + d^2$ thay vì trừ $R^2 - d^2$.',
    'Trong tam giác vuông tại tâm đường tròn giao tuyến, $R$ luôn là cạnh huyền.'
  ),
  s(
    264,
    'D',
    'Với điểm $M$ nằm ngoài mặt cầu $(S)$ tâm $I$ bán kính $R$, khoảng cách lớn nhất từ $M$ đến $N \\in (S)$ bằng $IM + R$.',
    'Có $I(1; 2; -2)$ và $R = 3$. Khoảng cách $IM = \\sqrt{(4 - 1)^2 + (6 - 2)^2 + (-2 + 2)^2} = \\sqrt{9 + 16} = 5$. Vậy $MN_{\\max} = 5 + 3 = 8$.',
    'Độ dài lớn nhất bằng $8$, chọn phương án D.',
    'Dừng ở $IM = 5$ mà quên cộng thêm bán kính $R = 3$.',
    'Minh họa bằng đường thẳng qua $I$ và $M$ cắt mặt cầu tại hai điểm, điểm xa hơn cách $M$ đúng $IM + R$.'
  ),
  s(
    265,
    'C',
    'Thế trực tiếp tâm $I(a; b; c)$ và bán kính $R$ vào $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$.',
    '$(x - 1)^2 + (y - (-2))^2 + (z - 3)^2 = 5^2 \\Leftrightarrow (x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 25$.',
    'Phương trình đúng là phương án C.',
    'Quên bình phương vế phải ($= 5$) hoặc đổi nhầm dấu $y + 2$ thành $y - 2$.',
    'Chú ý dấu trừ ở công thức chuẩn: tọa độ âm $-2$ khi trừ thành $+2$.'
  ),
  s(
    266,
    'A',
    'Bán kính mặt cầu chính bằng khoảng cách $IA$ giữa tâm $I$ và điểm đi qua $A$.',
    '$R^2 = IA^2 = (3 - 2)^2 + (1 + 1)^2 + (2 - 4)^2 = 1 + 4 + 4 = 9$. Suy ra $(x - 2)^2 + (y + 1)^2 + (z - 4)^2 = 9$.',
    'Phương trình mặt cầu là phương án A.',
    'Lấy điểm $A(3; 1; 2)$ làm tâm thay vì $I(2; -1; 4)$, hoặc viết nhầm vế phải là $3$.',
    'Đọc kĩ giả thiết đâu là tâm mặt cầu và đâu là điểm nằm trên mặt cầu.'
  ),
  s(
    267,
    'B',
    'Tâm $I$ là trung điểm của đường kính $AB$ và $R^2 = IA^2 = IB^2$.',
    'Trung điểm $I(2; 1; 1)$. Tính $R^2 = IA^2 = (1 - 2)^2 + (-2 - 1)^2 + (0 - 1)^2 = 1 + 9 + 1 = 11$. Phương trình là $(x - 2)^2 + (y - 1)^2 + (z - 1)^2 = 11$.',
    'Phương trình mặt cầu là phương án B.',
    'Tính $AB^2 = 44$ rồi đặt thẳng làm vế phải mà quên chia $4$.',
    'Mặt cầu đường kính $AB$ có bán kính bằng một nửa $AB$, tức $R^2 = \\frac{AB^2}{4}$.'
  ),
  s(
    268,
    'D',
    'Mặt cầu tiếp xúc mặt phẳng $(Oxy)$ thì bán kính bằng khoảng cách từ tâm tới $(Oxy)$ ($z = 0$).',
    'Bán kính $R = |z_I| = |-4| = 4$, nên $R^2 = 16$. Phương trình là $(x + 2)^2 + (y - 3)^2 + (z + 4)^2 = 16$.',
    'Phương trình đúng là phương án D.',
    'Lấy nhầm giá trị $|x_I| = 2$ hoặc quên bình phương $R = 4$.',
    'Tiếp xúc với mặt phẳng tọa độ nào thì lấy trị tuyệt đối của tọa độ bị khuyết trong tên mặt phẳng đó.'
  ),
  s(
    269,
    'A',
    'Điều kiện mặt cầu tiếp xúc mặt phẳng $(P)$ là $R = d(I, (P))$.',
    '$R = \\frac{|2(1) - 2 + 2(-1) - 7|}{\\sqrt{4 + 1 + 4}} = \\frac{|-9|}{3} = 3$, suy ra $R^2 = 9$. Phương trình là $(x - 1)^2 + (y - 2)^2 + (z + 1)^2 = 9$.',
    'Phương trình là phương án A.',
    'Quên bình phương $R = 3$ ở vế phải hoặc dùng sai công thức khoảng cách.',
    'Tính rõ $R$ xong phải bình phương lên làm vế phải phương trình mặt cầu.'
  ),
  s(
    270,
    'B',
    'Mặt cầu đi qua $O(0; 0; 0)$ có hệ số tự do $d = 0$, và ba điểm trên các trục cho trực tiếp tâm $I\\left(\\frac{x_A}{2}; \\frac{y_B}{2}; \\frac{z_C}{2}\\right)$.',
    'Tâm $I(1; -2; 3)$, suy ra $-2a = -2,\\; -2b = 4,\\; -2c = -6$ và $d = 0$. Khai triển: $x^2 + y^2 + z^2 - 2x + 4y - 6z = 0$.',
    'Phương trình là $x^2 + y^2 + z^2 - 2x + 4y - 6z = 0$, chọn phương án B.',
    'Trừ thêm $-R^2 = -14$ vào vế trái dù đang viết ở dạng khai triển tổng quát ($d = 0$).',
    'Kiểm chứng nhanh bằng cách thế $O(0;0;0)$ và $A, B, C$ vào phương trình xem vế trái có triệt tiêu bằng $0$.'
  ),
  s(
    271,
    'C',
    'Ranh giới vùng phủ sóng hình cầu chính là phương trình chính tắc mặt cầu với tâm $I(10; 20; 30)$ và $R = 50$.',
    'Vế phải là $R^2 = 50^2 = 2500$, nên phương trình là $(x - 10)^2 + (y - 20)^2 + (z - 30)^2 = 2500$.',
    'Phương trình đúng là phương án C.',
    'Viết $50$ ở vế phải thay vì $50^2 = 2500$, hoặc dùng sai $OI^2 = 1400$.',
    'Luôn bình phương bán kính thực tế khi chuyển sang phương trình chính tắc.'
  ),
  s(
    272,
    'B',
    'Gọi tâm $I(0; b; 0) \\in Oy$, giải điều kiện $IA^2 = IB^2$ tìm $b$, từ đó tính $R^2 = IA^2$.',
    '$IA^2 = 1^2 + b^2 + 2^2 = b^2 + 5$ và $IB^2 = 0 + (b - 2)^2 + 3^2 = b^2 - 4b + 13$. Đặt $b^2 + 5 = b^2 - 4b + 13 \\Leftrightarrow 4b = 8 \\Leftrightarrow b = 2$. Tâm $I(0; 2; 0)$, $R^2 = 2^2 + 5 = 9$. Phương trình: $x^2 + (y - 2)^2 + z^2 = 9$.',
    'Phương trình mặt cầu là phương án B.',
    'Quên bình phương vế phải ($= 3$) hoặc nhầm tọa độ điểm thuộc $Oy$ thành $(b; 0; 0)$.',
    'Điểm trên trục $Oy$ có hoành độ và cao độ bằng $0$, chỉ có tung độ $b$ thay đổi.'
  )
];

export const g12MathModule5Solutions: CourseSolution[] = specs.map(spec => {
  const suffix = String(spec.number).padStart(3, '0');

  return {
    id: `math12-s${suffix}`,
    courseId: 'grade12:math',
    moduleId: 'math12-m5',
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
