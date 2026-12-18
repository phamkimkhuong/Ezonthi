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
  // Dạng 6: q081 - q096
  s(
    81,
    'A',
    'Ba vectơ $\\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AA^{\\prime}}$ xuất phát cùng đỉnh $A$ của hình hộp.',
    'Theo quy tắc hình hộp: $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA^{\\prime}} = \\overrightarrow{AC} + \\overrightarrow{CC^{\\prime}} = \\overrightarrow{AC^{\\prime}}$.',
    'Vectơ tổng bằng $\\overrightarrow{AC^{\\prime}}$, chọn phương án A.',
    'Nhầm sang đường chéo mặt đáy $\\overrightarrow{AC}$ hoặc đường chéo ngược $\\overrightarrow{CA^{\\prime}}$.',
    'Ôn lại quy tắc hình hộp cho ba cạnh chung một đỉnh.'
  ),
  s(
    82,
    'B',
    'Chèn điểm trọng tâm $G$ vào bốn vectơ và sử dụng tính chất $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\vec{0}$.',
    '$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = 4\\overrightarrow{OG} + (\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD}) = 4\\overrightarrow{OG}$.',
    'Đáp án đúng là $4\\overrightarrow{OG}$, chọn phương án B.',
    'Nhầm hệ số của tam giác ($3$) sang tứ diện ($4$) hoặc viết ngược hướng $\\overrightarrow{GO}$.',
    'Nhớ trọng tâm tứ diện có $4$ đỉnh nên tổng hệ số là $4$.'
  ),
  s(
    83,
    'C',
    'Kiểm tra đồng thời cả độ dài và hướng của từng cặp vectơ trong hình lập phương.',
    'Hai đường chéo đáy $AC$ và $BD$ bằng nhau về độ dài ($a\\sqrt{2}$) nhưng vuông góc nên không cùng hướng, do đó $\\overrightarrow{AC} \\ne \\overrightarrow{BD}$.',
    'Khẳng định sai là phương án C.',
    'Thấy $AC = BD$ nên tưởng $\\overrightarrow{AC} = \\overrightarrow{BD}$.',
    'Hai vectơ bằng nhau bắt buộc phải cùng hướng và cùng độ dài.'
  ),
  s(
    84,
    'A',
    'Biểu diễn $\\overrightarrow{MN}$ qua hai đường khép kín khác nhau rồi cộng vế theo vế để khử cặp trung điểm.',
    '$\\overrightarrow{MN} = \\overrightarrow{MA} + \\overrightarrow{AB} + \\overrightarrow{BN}$ và $\\overrightarrow{MN} = \\overrightarrow{MC} + \\overrightarrow{CD} + \\overrightarrow{DN}$. Vì $M, N$ là trung điểm nên $\\overrightarrow{MA} + \\overrightarrow{MC} = \\vec{0}$ và $\\overrightarrow{BN} + \\overrightarrow{DN} = \\vec{0}$, cộng lại được $2\\overrightarrow{MN} = \\overrightarrow{AB} + \\overrightarrow{CD}$.',
    'Suy ra $\\overrightarrow{MN} = \\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{CD})$, chọn A.',
    'Viết dấu trừ thay cho dấu cộng hoặc đảo ngược chiều thành $\\overrightarrow{DC}$.',
    'Ôn lại tính chất đường trung bình mở rộng cho tứ diện.'
  ),
  s(
    85,
    'B',
    'Thu gọn tổng ba cạnh chung đỉnh thành vectơ đường chéo $\\overrightarrow{AC^{\\prime}}$ rồi tính độ dài trong hình hộp chữ nhật.',
    'Ta có $|\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA^{\\prime}}| = |\\overrightarrow{AC^{\\prime}}| = \\sqrt{3^2 + 4^2 + 12^2} = \\sqrt{169} = 13$.',
    'Độ dài bằng $13$, chọn phương án B.',
    'Cộng trực tiếp độ dài $3 + 4 + 12 = 19$ thay vì áp dụng công thức đường chéo.',
    'Ôn công thức tính độ dài đường chéo hình hộp chữ nhật $\\sqrt{a^2 + b^2 + c^2}$.'
  ),
  s(
    86,
    'A',
    'Chèn điểm $A$ vào $\\overrightarrow{MB}$ và $\\overrightarrow{MC}$ để quy hết về gốc $A$.',
    '$\\overrightarrow{MA} + 2(\\overrightarrow{MA} + \\overrightarrow{AB}) - (\\overrightarrow{MA} + \\overrightarrow{AC}) = \\vec{0} \\Leftrightarrow 2\\overrightarrow{MA} + 2\\overrightarrow{AB} - \\overrightarrow{AC} = \\vec{0} \\Leftrightarrow 2\\overrightarrow{AM} = 2\\overrightarrow{AB} - \\overrightarrow{AC}$.',
    'Chia $2$ thu được $\\overrightarrow{AM} = \\overrightarrow{AB} - \\frac{1}{2}\\overrightarrow{AC}$, chọn A.',
    'Chuyển vế nhầm dấu giữa $\\overrightarrow{MA}$ và $\\overrightarrow{AM}$.',
    'Kiểm tra lại bằng cách thay biểu thức vừa tìm vào đẳng thức ban đầu.'
  ),
  s(
    87,
    'D',
    'Gom cặp đỉnh đối của đáy hình vuông $A, C$ và $B, D$ qua tâm $O$.',
    'Vì $O$ là trung điểm của cả $AC$ và $BD$, ta có $\\overrightarrow{SA} + \\overrightarrow{SC} = 2\\overrightarrow{SO}$ và $\\overrightarrow{SB} + \\overrightarrow{SD} = 2\\overrightarrow{SO}$. Vậy tổng là $4\\overrightarrow{SO}$ có độ dài $4 \\cdot 2a = 8a$.',
    'Giá trị cần tìm là $8a$, chọn phương án D.',
    'Chỉ tính $2\\overrightarrow{SO}$ mà quên cộng cả hai đường chéo.',
    'Ôn lại quy tắc trung điểm: $\\overrightarrow{SA} + \\overrightarrow{SC} = 2\\overrightarrow{SO}$.'
  ),
  s(
    88,
    'A',
    'Tách $\\overrightarrow{MN} = \\overrightarrow{MC} + \\overrightarrow{CB} + \\overrightarrow{BN}$ theo các đường song song với cạnh đỉnh $A$.',
    'Vì $M$ là trung điểm $CC^{\\prime}$ nên $\\overrightarrow{MC} = -\\frac{1}{2}\\overrightarrow{AA^{\\prime}}$; $\\overrightarrow{CB} = -\\overrightarrow{AD}$; và $AN = \\frac{1}{3}AB$ cho $\\overrightarrow{BN} = -\\frac{2}{3}\\overrightarrow{AB}$.',
    'Suy ra $\\overrightarrow{MN} = -\\frac{2}{3}\\overrightarrow{AB} - \\overrightarrow{AD} - \\frac{1}{2}\\overrightarrow{AA^{\\prime}}$, chọn A.',
    'Viết ngược $\\overrightarrow{BN} = \\frac{2}{3}\\overrightarrow{AB}$ hoặc nhầm $AN = \\frac{1}{3}AB$ với $BN = \\frac{1}{3}AB$.',
    'Kiểm tra lại theo hiệu tọa độ gốc $A$: $\\overrightarrow{MN} = \\overrightarrow{AN} - \\overrightarrow{AM}$.'
  ),
  s(
    89,
    'A',
    'Áp dụng trực tiếp công thức định nghĩa $\\vec{u}\\cdot\\vec{v} = |\\vec{u}|\\cdot|\\vec{v}|\\cos(\\vec{u}, \\vec{v})$.',
    '$\\vec{u}\\cdot\\vec{v} = 4 \\cdot 5 \\cdot \\cos 60^\\circ = 20 \\cdot \\frac{1}{2} = 10$.',
    'Tích vô hướng bằng $10$, chọn phương án A.',
    'Nhầm $\\cos 60^\\circ = \\frac{\\sqrt{3}}{2}$ với $\\sin 60^\\circ$.',
    'Ôn bảng giá trị lượng giác của các góc đặc biệt $30^\\circ, 45^\\circ, 60^\\circ, 120^\\circ$.'
  ),
  s(
    90,
    'D',
    'Hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{BC}$ nối tiếp nhau nên cần dời về cùng điểm gốc $B$.',
    'Tam giác $ABC$ đều có $\\widehat{ABC} = 60^\\circ$. Góc giữa hai vectơ $(\\overrightarrow{AB}, \\overrightarrow{BC})$ bằng góc bù $180^\\circ - 60^\\circ = 120^\\circ$.',
    'Góc giữa hai vectơ là $120^\\circ$, chọn phương án D.',
    'Lấy thẳng góc trong tam giác đều $60^\\circ$ mà quên kiểm tra gốc vectơ.',
    'Luôn kiểm tra hai vectơ đã chung gốc hay chưa trước khi kết luận góc.'
  ),
  s(
    91,
    'B',
    'Phân tích $\\overrightarrow{AC^{\\prime}}$ theo ba cạnh vuông góc tại đỉnh $A$.',
    '$\\overrightarrow{AB} \\cdot \\overrightarrow{AC^{\\prime}} = \\overrightarrow{AB}\\cdot(\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA^{\\prime}}) = |\\overrightarrow{AB}|^2 + 0 + 0 = a^2$.',
    'Tích vô hướng bằng $a^2$, chọn phương án B.',
    'Lấy tích hai độ dài $a \\cdot a\\sqrt{3}$ mà quên nhân $\\cos\\varphi$.',
    'Phân tích qua bộ ba vectơ đôi một vuông góc tại đỉnh là cách tính nhanh nhất.'
  ),
  s(
    92,
    'D',
    'Dời vectơ $\\overrightarrow{DA^{\\prime}}$ về điểm $C$ bằng $\\overrightarrow{CB^{\\prime}}$ rồi xét tam giác $ACB^{\\prime}$.',
    'Vì $ABCD.A^{\\prime}B^{\\prime}C^{\\prime}D^{\\prime}$ là hình lập phương cạnh $a$ nên $\\overrightarrow{DA^{\\prime}} = \\overrightarrow{CB^{\\prime}}$ và $AC = CB^{\\prime} = AB^{\\prime} = a\\sqrt{2}$, tức $\\Delta ACB^{\\prime}$ đều có $\\widehat{ACB^{\\prime}} = 60^\\circ$. Góc $(\\overrightarrow{AC}, \\overrightarrow{CB^{\\prime}}) = 180^\\circ - 60^\\circ = 120^\\circ$.',
    'Góc cần tìm bằng $120^\\circ$, chọn phương án D.',
    'Quên lấy góc bù giữa $\\overrightarrow{AC}$ (hướng vào $C$) và $\\overrightarrow{CB^{\\prime}}$ (hướng ra khỏi $C$).',
    'Chú ý chiều mũi tên hai vectơ tại giao điểm $C$.'
  ),
  s(
    93,
    'C',
    'Bình phương hai vế của $|\\vec{a} + \\vec{b}| = \\sqrt{19}$ để tìm $\\vec{a}\\cdot\\vec{b}$.',
    'Ta có $19 = |\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 + 2\\vec{a}\\cdot\\vec{b} = 4 + 9 + 2\\vec{a}\\cdot\\vec{b} \\Rightarrow \\vec{a}\\cdot\\vec{b} = 3$. Do đó $\\cos(\\vec{a}, \\vec{b}) = \\frac{3}{2\\cdot 3} = \\frac{1}{2}$.',
    'Góc giữa hai vectơ bằng $60^\\circ$, chọn phương án C.',
    'Quên nhân hệ số $2$ trước $\\vec{a}\\cdot\\vec{b}$ khi khai triển bình phương.',
    'Ôn hằng đẳng thức vectơ $(\\vec{a}+\\vec{b})^2 = |\\vec{a}|^2 + |\\vec{b}|^2 + 2\\vec{a}\\cdot\\vec{b}$.'
  ),
  s(
    94,
    'B',
    'Áp dụng công thức tính công cơ học $A = \\vec{F}\\cdot\\vec{d} = F\\cdot d\\cdot\\cos\\varphi$.',
    'Công sinh ra: $A = 80 \\cdot 50 \\cdot \\cos 60^\\circ = 4000 \\cdot \\frac{1}{2} = 2000\\text{ J}$.',
    'Kết quả là $2000\\text{ J}$, chọn phương án B.',
    'Nhân với $\\sin 60^\\circ$ thay vì $\\cos 60^\\circ$.',
    'Ghi nhớ tích vô hướng dùng hàm côsin của góc giữa vectơ lực và vectơ dịch chuyển.'
  ),
  s(
    95,
    'A',
    'Phân tích $\\overrightarrow{CD} = \\overrightarrow{AD} - \\overrightarrow{AC}$ về đỉnh $A$.',
    '$\\overrightarrow{AB}\\cdot\\overrightarrow{CD} = \\overrightarrow{AB}\\cdot\\overrightarrow{AD} - \\overrightarrow{AB}\\cdot\\overrightarrow{AC} = a^2\\cos 60^\\circ - a^2\\cos 60^\\circ = 0$.',
    'Tích vô hướng bằng $0$, chọn phương án A.',
    'Tưởng dữ kiện $\\widehat{CAD} = 90^\\circ$ làm góc kẹp xuất hiện $\\cos 90^\\circ$ ở chỗ sai.',
    'Khai triển qua điểm chung $A$ sẽ thấy rõ sự triệt tiêu ngay lập tức.'
  ),
  s(
    96,
    'B',
    'Thay $\\overrightarrow{BC} = \\overrightarrow{AD}$ để đưa góc $(\\overrightarrow{SA}, \\overrightarrow{BC})$ về tam giác đều $SAD$.',
    'Do đáy là hình vuông nên $\\overrightarrow{BC} = \\overrightarrow{AD}$. Tam giác $SAD$ có ba cạnh đều bằng $a$ nên $\\widehat{SAD} = 60^\\circ$. Vì $\\overrightarrow{SA}$ hướng vào $A$ còn $\\overrightarrow{AD}$ hướng ra khỏi $A$, góc $(\\overrightarrow{SA}, \\overrightarrow{AD}) = 180^\\circ - 60^\\circ = 120^\\circ$, suy ra $\\cos = -\\frac{1}{2}$.',
    'Giá trị cần tìm là $-\\frac{1}{2}$, chọn phương án B.',
    'Lấy dấu dương $\\frac{1}{2}$ do không đổi chiều về cùng gốc $A$.',
    'Chuyển về một tam giác đều cùng gốc là chìa khóa xác định dấu của côsin.'
  ),

  // Dạng 7: q097 - q112
  s(
    97,
    'A',
    'Hình chiếu vuông góc lên $(Oxy)$ giữ nguyên $x, y$ và cho $z = 0$.',
    'Chiếu $M(3; -2; 5)$ xuống $(Oxy)$ được $M^{\\prime}(3; -2; 0)$.',
    'Tọa độ hình chiếu là $(3; -2; 0)$, chọn phương án A.',
    'Giữ $z = 5$ và cho hai tọa độ kia bằng $0$.',
    'Nhớ quy tắc hình chiếu: tên mặt có trục nào thì giữ trục đó.'
  ),
  s(
    98,
    'C',
    'Hình chiếu vuông góc lên trục $Oz$ chỉ giữ lại cao độ $z$, cho $x = 0, y = 0$.',
    'Chiếu $A(-1; 4; 7)$ lên $Oz$ thu được $(0; 0; 7)$.',
    'Chọn phương án C.',
    'Chiếu nhầm lên mặt $(Oyz)$ thành $(0; 4; 7)$.',
    'Phân biệt chiếu lên một trục ($1$ tọa độ khác $0$) với chiếu lên một mặt ($2$ tọa độ).'
  ),
  s(
    99,
    'B',
    'Đối xứng qua mặt phẳng $(Oxz)$ giữ nguyên $x, z$ và đổi dấu $y$.',
    'Đổi dấu tung độ $y = -5$ thành $5$ trong khi giữ $x = 2, z = 1$, được $(2; 5; 1)$.',
    'Tọa độ cần tìm là $(2; 5; 1)$, chọn phương án B.',
    'Đổi dấu cả $x$ và $z$ giống quy tắc đối xứng qua trục $Oy$.',
    'Nhớ rõ: đối xứng qua một mặt phẳng chỉ đổi dấu duy nhất tọa độ khuyết.'
  ),
  s(
    100,
    'D',
    'Đối xứng qua trục $Ox$ giữ nguyên hoành độ $x$, đổi dấu cả $y$ và $z$.',
    'Giữ $x = 1$, đổi dấu $y = -3 \\to 3$ và $z = 4 \\to -4$, thu được $(1; 3; -4)$.',
    'Chọn phương án D.',
    'Chỉ đổi dấu một tọa độ thay vì hai tọa độ còn lại.',
    'Ôn lại bảng đối xứng qua ba trục tọa độ và qua gốc $O$.'
  ),
  s(
    101,
    'A',
    'Trong hình bình hành $ABCD$, hai vectơ cạnh đối cùng chiều $\\overrightarrow{AB} = \\overrightarrow{DC}$.',
    '$\\overrightarrow{AB} = (2; -1; 2)$. Từ $C - D = \\overrightarrow{AB} \\Rightarrow D = C - \\overrightarrow{AB} = (2 - 2; 2 - (-1); 1 - 2) = (0; 3; -1)$.',
    'Tọa độ đỉnh $D$ là $(0; 3; -1)$, chọn phương án A.',
    'Đặt $\\overrightarrow{AB} = \\overrightarrow{CD}$ làm sai dấu vectơ.',
    'Luôn vẽ nháp bốn đỉnh theo thứ tự vòng tròn $A-B-C-D$ trước khi lập đẳng thức.'
  ),
  s(
    102,
    'C',
    'Sử dụng quy tắc hình hộp từ đỉnh $A(0; 0; 0)$: $\\overrightarrow{AC^{\\prime}} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA^{\\prime}}$.',
    '$\\overrightarrow{AC^{\\prime}} = (2; 0; 0) + (0; 2; 0) + (0; 0; 2) = (2; 2; 2)$. Vì $A$ trùng gốc $O$, đỉnh $C^{\\prime}$ có tọa độ $(2; 2; 2)$.',
    'Chọn phương án C.',
    'Quên một trong ba cạnh khi cộng tọa độ đỉnh đối.',
    'Ôn cách gắn hệ trục $Oxyz$ lên hình lập phương và hình hộp chữ nhật.'
  ),
  s(
    103,
    'B',
    'Đèn ở chính giữa trần nhà nên hoành độ bằng nửa chiều dài, tung độ bằng nửa chiều rộng và cao độ bằng chiều cao trần.',
    'Hoành độ $x = \\frac{6}{2} = 3$, tung độ $y = \\frac{4}{2} = 2$, cao độ $z = 3$.',
    'Tọa độ chiếc đèn là $(3; 2; 3)$, chọn phương án B.',
    'Lấy cao độ chia đôi thành $\\frac{3}{2}$ hoặc đặt ở mặt sàn $z = 0$.',
    'Đọc kỹ xem điểm gắn ở mặt trần ($z = h$) hay ở tâm cả căn phòng.'
  ),
  s(
    104,
    'A',
    'Trong hình hộp $ABCD.A^{\\prime}B^{\\prime}C^{\\prime}D^{\\prime}$ ta có $\\overrightarrow{AA^{\\prime}} = \\overrightarrow{CC^{\\prime}}$ và $C = B + D - A$.',
    'Tìm $C = B + D - A = (2+1-1; 1-1-0; 2+1-1) = (2; 0; 2)$. Từ đó $\\overrightarrow{CC^{\\prime}} = (4-2; 5-0; -5-2) = (2; 5; -7)$. Vậy $A^{\\prime} = A + \\overrightarrow{CC^{\\prime}} = (3; 5; -6)$.',
    'Tọa độ $A^{\\prime}$ là $(3; 5; -6)$, chọn phương án A.',
    'Lấy nhầm $A^{\\prime} = C^{\\prime} + A - B - D$ thiếu hệ số $2$ của $A$.',
    'Tính qua điểm trung gian $C$ là cách chắc chắn nhất để tránh nhầm dấu.'
  ),
  s(
    105,
    'B',
    'Sắp xếp đúng thứ tự hệ cơ sở $(\\vec{i}, \\vec{j}, \\vec{k})$ trước khi lấy tọa độ.',
    'Viết lại $\\vec{a} = 2\\vec{i} + 1\\vec{j} - 3\\vec{k}$, suy ra $\\vec{a} = (2; 1; -3)$.',
    'Chọn phương án B.',
    'Đọc theo thứ tự xuất hiện trong đề thành $(2; -3; 1)$.',
    'Luôn viết lại biểu thức theo đúng thứ tự $\\vec{i}, \\vec{j}, \\vec{k}$ trước khi chọn đáp án.'
  ),
  s(
    106,
    'C',
    'Tọa độ vectơ $\\overrightarrow{AB}$ bằng tọa độ điểm cuối $B$ trừ tọa độ điểm đầu $A$.',
    '$\\overrightarrow{AB} = (4 - 1; 1 - (-2); -2 - 3) = (3; 3; -5)$.',
    'Tọa độ cần tìm là $(3; 3; -5)$, chọn phương án C.',
    'Lấy $A - B$ ra vectơ đối $(-3; -3; 5)$ hoặc tính $1 - 2 = -1$.',
    'Luôn nhớ công thức "sau trừ trước": $\\overrightarrow{AB} = x_B - x_A$.'
  ),
  s(
    107,
    'A',
    'Chuyển từ bộ ba tọa độ $(x; y; z)$ sang tổ hợp $x\\vec{i} + y\\vec{j} + z\\vec{k}$.',
    'Với $(-4; 0; 5)$, hệ số trước $\\vec{j}$ bằng $0$, suy ra $\\vec{u} = -4\\vec{i} + 5\\vec{k}$.',
    'Chọn phương án A.',
    'Nhầm thành phần bằng $0$ thành $z$ hoặc đổi hệ số của $\\vec{k}$ sang $\\vec{j}$.',
    'Kiểm tra xem trục nào có tọa độ $0$ thì vectơ đơn vị trục đó vắng mặt.'
  ),
  s(
    108,
    'C',
    'Tọa độ vectơ vị trí $\\overrightarrow{OM}$ và $\\overrightarrow{ON}$ chính là tọa độ hai điểm $M$ và $N$.',
    'Ta có $M(3; -1; 2)$, $N(-1; 2; 4)$, nên $\\overrightarrow{MN} = (-1 - 3; 2 - (-1); 4 - 2) = (-4; 3; 2)$.',
    'Chọn phương án C.',
    'Tính $\\overrightarrow{MN} = \\overrightarrow{OM} - \\overrightarrow{ON}$ ngược quy tắc.',
    'Nhớ $\\overrightarrow{MN} = \\overrightarrow{ON} - \\overrightarrow{OM}$.'
  ),
  s(
    109,
    'B',
    'Đọc tọa độ $M(0; a; -4)$ và dùng công thức khoảng cách $OM = \\sqrt{x^2 + y^2 + z^2}$.',
    '$OM = \\sqrt{0^2 + a^2 + (-4)^2} = 5 \\Leftrightarrow a^2 + 16 = 25 \\Leftrightarrow a^2 = 9$. Vì $a > 0$, chọn $a = 3$.',
    'Giá trị $a = 3$, chọn phương án B.',
    'Quên bình phương hoặc trừ nhầm $5 - 4 = 1$.',
    'Ôn công thức tính độ dài vectơ vị trí $\\overrightarrow{OM}$.'
  ),
  s(
    110,
    'A',
    'Từ $\\overrightarrow{AB} = B - A$ suy ra tọa độ điểm $B = A + \\overrightarrow{AB}$.',
    '$B = (-1 + 2; 3 + (-1); 0 + 4) = (1; 2; 4)$.',
    'Tọa độ điểm $B$ là $(1; 2; 4)$, chọn phương án A.',
    'Lấy $A - \\overrightarrow{AB}$ thay vì cộng vào điểm gốc $A$.',
    'Kiểm tra nhanh lại bằng cách lấy $B - A$ đối chiếu với $\\overrightarrow{AB}$.'
  ),
  s(
    111,
    'D',
    'Độ dài đường bay chính là độ dài vectơ $\\vec{d} = (300; 400; 1200)$.',
    '$OP = |\\vec{d}| = \\sqrt{300^2 + 400^2 + 1200^2} = 100\\sqrt{9 + 16 + 144} = 100 \\cdot 13 = 1300\\text{ m}$.',
    'Khoảng cách cần tìm là $1300\\text{ m}$, chọn phương án D.',
    'Cộng trực tiếp từng cạnh hoặc chỉ tính trong mặt phẳng $Oxy$ ra $500\\text{ m}$.',
    'Đặt nhân tử chung $100$ ra ngoài dấu căn giúp nhẩm cực nhanh bộ ba Pythagore.'
  ),
  s(
    112,
    'C',
    'Sử dụng quy tắc ba điểm $\\overrightarrow{OC} = \\overrightarrow{OA} + \\overrightarrow{AB} + \\overrightarrow{BC}$.',
    '$\\overrightarrow{OC} = (2; -1; 3) + (1; 2; -1) + (-3; 4; 2) = (0; 5; 4)$.',
    'Tọa độ $\\overrightarrow{OC}$ là $(0; 5; 4)$, chọn phương án C.',
    'Cộng nhầm dấu thành phần hoặc quên điểm đầu $A$.',
    'Viết phép cộng thành hàng dọc từng tọa độ $x, y, z$ để tránh sai sót.'
  ),

  // Dạng 8: q113 - q128
  s(
    113,
    'B',
    'Thực hiện nhân từng tọa độ của $\\vec{a}$ với $2$ rồi trừ đi từng tọa độ tương ứng của $\\vec{b}$.',
    '$2\\vec{a} = (2; -4; 6)$, suy ra $2\\vec{a} - \\vec{b} = (2 - 2; -4 - 4; 6 - (-1)) = (0; -8; 7)$.',
    'Tọa độ là $(0; -8; 7)$, chọn phương án B.',
    'Tính nhầm phép trừ $6 - (-1) = 5$ do quên đổi dấu.',
    'Luôn đổi dấu rõ ràng khi trừ cho số âm.'
  ),
  s(
    114,
    'A',
    'Trung điểm $I$ có tọa độ bằng trung bình cộng tọa độ hai đầu mút $A$ và $B$.',
    '$I = \\left(\\frac{2 + 4}{2}; \\frac{-4 + 2}{2}; \\frac{1 + (-5)}{2}\\right) = (3; -1; -2)$.',
    'Chọn phương án A.',
    'Lấy hiệu tọa độ chia đôi thay vì tổng.',
    'Ôn công thức tọa độ trung điểm đoạn thẳng trong $Oxyz$.'
  ),
  s(
    115,
    'C',
    'Trọng tâm $G$ của tam giác có tọa độ bằng trung bình cộng tọa độ ba đỉnh chia cho $3$.',
    '$G = \\left(\\frac{1 + 2 + 0}{3}; \\frac{2 - 1 + 5}{3}; \\frac{-1 + 3 + 4}{3}\\right) = (1; 2; 2)$.',
    'Tọa độ trọng tâm là $(1; 2; 2)$, chọn phương án C.',
    'Quên chia cho $3$ hoặc tính nhầm $2 - 1 + 5$.',
    'Ôn công thức tọa độ trọng tâm tam giác và tứ diện.'
  ),
  s(
    116,
    'D',
    'Hai vectơ $\\vec{u}, \\vec{v}$ cùng phương khi tồn tại tỉ số đồng nhất giữa các tọa độ tương ứng.',
    'Từ $\\frac{2}{-4} = -\\frac{1}{2}$, cho $\\frac{m}{6} = -\\frac{1}{2} \\Rightarrow m = -3$ và $\\frac{-1}{n} = -\\frac{1}{2} \\Rightarrow n = 2$. Khi đó $m + n = -3 + 2 = -1$.',
    'Tổng $m + n = -1$, chọn phương án D.',
    'Giải nhầm dấu của $n = -2$ hoặc đổi ngược tử và mẫu một vế.',
    'Kiểm tra lại xem $\\vec{v} = -2\\vec{u}$ đã khớp cả ba thành phần chưa.'
  ),
  s(
    117,
    'B',
    'Sử dụng hệ thức trọng tâm tứ diện $G = \\frac{A + B + C + D}{4} \\Rightarrow D = 4G - (A + B + C)$.',
    'Tính $A + B + C = (1+3-2; 0+2+1; 2-1+3) = (2; 3; 4)$, còn $4G = (4; 4; 4)$. Vậy $D = (2; 1; 0)$.',
    'Đỉnh $D$ là $(2; 1; 0)$, chọn phương án B.',
    'Nhân $G$ với $3$ thay vì $4$ như trọng tâm tam giác.',
    'Ghi nhớ tứ diện có $4$ đỉnh nên $D = 4G - A - B - C$.'
  ),
  s(
    118,
    'A',
    'Điểm $M$ thuộc $(Oxy)$ có $z_M = 0$; đồng thời $A, B, M$ thẳng hàng nên $\\overrightarrow{AM} = k\\overrightarrow{AB}$.',
    '$\\overrightarrow{AB} = (2; -2; -4)$. Đặt $M = A + k\\overrightarrow{AB} = (1 + 2k; 2 - 2k; 2 - 4k)$. Vì $M \\in (Oxy)$ nên $2 - 4k = 0 \\Leftrightarrow k = \\frac{1}{2}$, suy ra $M = (2; 1; 0)$.',
    'Tọa độ điểm $M$ là $(2; 1; 0)$, chọn phương án A.',
    'Cho $x_M = 0$ hoặc $y_M = 0$ thay vì $z_M = 0$.',
    'Ôn điều kiện điểm nằm trên mặt phẳng tọa độ kết hợp thẳng hàng.'
  ),
  s(
    119,
    'B',
    'Vì $M$ nằm trên đoạn thẳng $AB$ và $MB = 2MA$, nên $M$ nằm giữa $A, B$ và $AM = \\frac{1}{3}AB$.',
    '$\\overrightarrow{AB} = (6; 6; -6) \\Rightarrow \\overrightarrow{AM} = \\frac{1}{3}\\overrightarrow{AB} = (2; 2; -2)$. Suy ra $M = A + \\overrightarrow{AM} = (1+2; -2+2; 3-2) = (3; 0; 1)$.',
    'Tọa độ điểm $M$ là $(3; 0; 1)$, chọn phương án B.',
    'Lấy $\\overrightarrow{AM} = \\frac{2}{3}\\overrightarrow{AB}$ (nhầm vị trí gần $B$ hơn $A$).',
    'Ghi nhớ tỉ số $MB = 2MA$ nghĩa là đoạn $AM$ bằng một phần ba đoạn $AB$.'
  ),
  s(
    120,
    'A',
    'Áp dụng định lí đường phân giác trong tam giác: $\\frac{DB}{DC} = \\frac{AB}{AC}$ và $D$ nằm trên đoạn $BC$.',
    '$AB = \\sqrt{2^2 + 2^2 + 1^2} = 3$ và $AC = \\sqrt{2^2 + (-4)^2 + 4^2} = 6$, nên $\\frac{DB}{DC} = \\frac{1}{2} \\Rightarrow \\overrightarrow{DC} = 2\\overrightarrow{BD} \\Rightarrow D = \\frac{2B + C}{3} = \\frac{(4; 4; 2) + (2; -4; 4)}{3} = (2; 0; 2)$.',
    'Chân đường phân giác $D$ là $(2; 0; 2)$, chọn phương án A.',
    'Gán nhầm hệ số $B$ với $C$ thành $\\frac{B + 2C}{3}$.',
    'Mẹo nhớ: đỉnh nào có cạnh kề dài hơn thì trọng số đỉnh đối diện điều chỉnh ngược tỉ lệ để $D$ gần đỉnh tạo cạnh ngắn hơn.'
  ),
  s(
    121,
    'C',
    'Áp dụng biểu thức tọa độ $\\vec{a}\\cdot\\vec{b} = x_1x_2 + y_1y_2 + z_1z_2$.',
    '$\\vec{a}\\cdot\\vec{b} = 1\\cdot 2 + (-2)\\cdot 5 + 3\\cdot 1 = 2 - 10 + 3 = -5$.',
    'Giá trị tích vô hướng bằng $-5$, chọn phương án C.',
    'Tính nhầm dấu ở tích $(-2)\\cdot 5$ hoặc cộng sai.',
    'Ôn lại biểu thức tọa độ của tích vô hướng.'
  ),
  s(
    122,
    'B',
    'Khoảng cách $AB$ bằng độ dài vectơ $\\overrightarrow{AB}$.',
    '$\\overrightarrow{AB} = (2; 2; -1)$, suy ra $AB = \\sqrt{2^2 + 2^2 + (-1)^2} = \\sqrt{9} = 3$.',
    'Khoảng cách bằng $3$, chọn phương án B.',
    'Quên bình phương hoặc quên lấy căn bậc hai của $9$.',
    'Ôn công thức khoảng cách giữa hai điểm trong $Oxyz$.'
  ),
  s(
    123,
    'D',
    'Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$.',
    '$\\vec{u}\\cdot\\vec{v} = 2\\cdot 1 + m\\cdot(-2) + (-3)\\cdot 4 = 0 \\Leftrightarrow 2 - 2m - 12 = 0 \\Leftrightarrow -2m = 10 \\Leftrightarrow m = -5$.',
    'Giá trị cần tìm là $m = -5$, chọn phương án D.',
    'Đổi dấu sai khi chuyển $-2m = 10$ thành $m = 5$.',
    'Kiểm tra lại tích vô hướng $2 + (-5)(-2) - 12 = 0$ sau khi giải.'
  ),
  s(
    124,
    'A',
    'Áp dụng công thức $\\cos(\\vec{a}, \\vec{b}) = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\cdot|\\vec{b}|}$.',
    'Tử số $\\vec{a}\\cdot\\vec{b} = 1\\cdot 2 + 2\\cdot(-1) + 2\\cdot 2 = 4$. Độ dài $|\\vec{a}| = \\sqrt{1 + 4 + 4} = 3$ và $|\\vec{b}| = \\sqrt{4 + 1 + 4} = 3$. Vậy $\\cos = \\frac{4}{3\\cdot 3} = \\frac{4}{9}$.',
    'Chọn phương án A.',
    'Quên chia cho tích hai độ dài hoặc tính thiếu một hạng tử bình phương.',
    'Ôn công thức góc giữa hai vectơ trong $Oxyz$.'
  ),
  s(
    125,
    'B',
    'Góc $\\widehat{ABC}$ là góc giữa hai vectơ chung gốc $\\overrightarrow{BA}$ và $\\overrightarrow{BC}$.',
    '$\\overrightarrow{BA} = (1; -1; 0)$, $\\overrightarrow{BC} = (0; -1; 1)$. Có $\\cos B = \\frac{0 + 1 + 0}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2} \\Rightarrow \\widehat{ABC} = 60^\\circ$.',
    'Số đo góc $\\widehat{ABC}$ bằng $60^\\circ$, chọn phương án B.',
    'Dùng cặp vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{BC}$ nên ra $\\cos = -\\frac{1}{2}$ và chọn nhầm $120^\\circ$.',
    'Luôn viết hai vectơ xuất phát từ đỉnh góc cần tính.'
  ),
  s(
    126,
    'C',
    'Gọi $M(0; 0; z) \\in Oz$ rồi giải phương trình $MA^2 = MB^2$.',
    '$MA^2 = 1 + 4 + (z + 1)^2 = z^2 + 2z + 6$; $MB^2 = 9 + 16 + (z - 1)^2 = z^2 - 2z + 26$. Cho $MA^2 = MB^2 \\Leftrightarrow 4z = 20 \\Leftrightarrow z = 5$.',
    'Tọa độ điểm cần tìm là $(0; 0; 5)$, chọn phương án C.',
    'Bình phương nhầm $(z+1)^2$ hoặc không khử đúng $z^2$.',
    'Dùng $MA^2 = MB^2$ để tránh dấu căn bậc hai.'
  ),
  s(
    127,
    'C',
    'Hai điểm $A(1; 2; 3)$ và $B(5; 5; 9)$ có cao độ cùng dương nên nằm cùng phía mặt phẳng $(Oxy)$.',
    'Lấy điểm đối xứng của $B$ qua $(Oxy)$ là $B^{\\prime}(5; 5; -9)$. Với mọi $M \\in (Oxy)$ có $MB = MB^{\\prime}$, nên $MA + MB = MA + MB^{\\prime} \\ge AB^{\\prime} = \\sqrt{(5-1)^2 + (5-2)^2 + (-9-3)^2} = \\sqrt{16 + 9 + 144} = 13$.',
    'Tổng quãng đường ngắn nhất bằng $13\\text{ m}$, chọn phương án C.',
    'Tính trực tiếp $AB = \\sqrt{4^2 + 3^2 + 6^2}$ mà quên phản xạ đối xứng qua $(Oxy)$.',
    'Nhớ kiểm tra vị trí cùng phía hay khác phía mặt phẳng tọa độ trước khi tìm cực trị tổng hai đoạn thẳng.'
  ),
  s(
    128,
    'B',
    'Cộng tọa độ ba lực thành phần để tìm vectơ hợp lực $\\vec{F}$ rồi tính độ lớn $|\\vec{F}|$.',
    '$\\vec{F} = (4 + 2 + 0; 2 - 5 + 3; -1 + 3 + 6) = (6; 0; 8)$, suy ra $|\\vec{F}| = \\sqrt{6^2 + 0^2 + 8^2} = \\sqrt{100} = 10\\text{ N}$.',
    'Độ lớn hợp lực bằng $10\\text{ N}$, chọn phương án B.',
    'Cộng độ lớn từng lực thay vì cộng vectơ hợp lực trước.',
    'Hợp lực trong vật lí luôn tuân theo quy tắc cộng vectơ tọa độ.'
  )
];

export const g12MathModule2Solutions: CourseSolution[] = specs.map(spec => {
  const suffix = String(spec.number).padStart(3, '0');

  return {
    id: `math12-s${suffix}`,
    courseId: 'grade12:math',
    moduleId: 'math12-m2',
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
