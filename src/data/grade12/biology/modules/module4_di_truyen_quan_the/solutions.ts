import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  [209, 'D', 'Công thức tần số allele.', '$p_A = 0{,}4 + 0{,}4/2 = 0{,}6$; $q_a = 0{,}2 + 0{,}4/2 = 0{,}4$.', 'Chọn D.', 'Lấy thẳng $d = 0{,}4$ quên cộng $h/2$.', 'Luôn cộng một nửa tần số dị hợp vào mỗi đồng hợp.'],
  [210, 'B', 'Áp dụng $h / 2^n$.', '$Aa_3 = \\frac{1}{2^3} = \\frac{1}{8} = 12{,}5\\%$.', 'Chọn B.', 'Chia 3 thay vì chia $2^3$.', 'Mỗi thế hệ tự phối làm dị hợp GIẢM đi một nửa.'],
  [211, 'A', 'Tự phối tăng đều đồng hợp.', '$Aa_2 = 0{,}6/4 = 0{,}15$. Phần giảm $= 0{,}6 - 0{,}15 = 0{,}45$. Chia đôi cộng vào $aa$: $0{,}2 + 0{,}225 = 0{,}425$.', 'Chọn A.', 'Cộng toàn bộ $0{,}45$ vào $aa$ quên chia 2 cho $AA$.', 'Phần $Aa$ giảm luôn chia đều $50/50$ cho $AA$ và $aa$.'],
  [212, 'B', 'Bẫy tự phối có đổi tần số allele không.', 'Tự phối chỉ phân bố lại kiểu gene (chuyển dị hợp thành đồng hợp), tổng $p_A$ và $q_a$ giữ nguyên không đổi.', 'Chọn B.', 'Nghĩ $aa$ tăng nghĩa là allele $a$ tăng.', 'Tự phối KHÔNG làm đổi tần số allele $p, q$!'],
  [213, 'B', 'Đổi số cá thể sang tần số trước.', 'Tổng $= 1000$ cây ⇒ $d = 0{,}2, h = 0{,}4, r = 0{,}4$. $q_a = 0{,}4 + 0{,}2 = 0{,}6$.', 'Chọn B.', 'Quên chia cho tổng 1000 hoặc lấy $400/1000 = 0{,}4$.', 'Tổng allele $a = 2(400) + 400 = 1200$ trên $2000$ allele $= 0{,}6$.'],
  [214, 'D', 'Xu hướng tiến hóa quần thể tự phối.', 'Tự phối liên tục đẩy $h \\to 0$, quần thể giàu các dòng thuần $AA$ và $aa$.', 'Chọn D.', 'Nhầm tự phối với ngẫu phối.', 'Tự phối → phân hóa thành các dòng thuần đồng hợp.'],
  [215, 'C', 'Tự phối kèm chọn lọc loại bỏ $aa$.', 'Ở $F_1$ ban đầu: $0{,}55\\,AA : 0{,}30\\,Aa : 0{,}15\\,aa$. Loại bỏ $aa$, còn lại $0{,}85$ ⇒ $Aa = 0{,}30/0{,}85 = 6/17 \\approx 0{,}353$.', 'Chọn C.', 'Lấy nguyên $0{,}30$ không chuẩn hóa lại mẫu số.', 'Khi có kiểu gene bị chết/loại bỏ, luôn CHIA LẠI cho tổng phần sống sót!'],
  [216, 'B', 'Tìm số thế hệ giảm $Aa$ xuống ngưỡng.', 'Từ $F_2 = 0{,}1$: thêm 1 thế hệ còn $0{,}05$ (>0,03); thêm 2 thế hệ còn $0{,}025$ (<0,03).', 'Chọn B.', 'Nhầm tính lại từ $P$.', 'Cứ mỗi thế hệ tự phối tiếp lại chia đôi $Aa$ hiện tại.'],
  [217, 'D', 'Tính $2pq$.', '$q = 1 - 0{,}8 = 0{,}2 \\Rightarrow Aa = 2pq = 2(0{,}8)(0{,}2) = 0{,}32$.', 'Chọn D.', 'Quên nhân 2 nên chọn $0{,}16$.', 'Dị hợp luôn là $2pq$, KHÔNG phải $pq$.'],
  [218, 'A', 'Khai căn $q^2$.', '$q^2 = 0{,}04 \\Rightarrow q = \\sqrt{0{,}04} = 0{,}2$.', 'Chọn A.', 'Lấy thẳng $q = 0{,}04$.', 'Tỉ lệ kiểu hình lặn $aa$ chính là $q^2$ (phải lấy căn bậc 2!).'],
  [219, 'A', 'Kiểm tra $h^2 = 4dr$.', '$0{,}50^2 = 0{,}25$ và $4(0{,}25)(0{,}25) = 0{,}25$ ⇒ cân bằng.', 'Chọn A.', 'Nhìn tổng bằng 1 rồi tưởng cân bằng.', 'Công thức test nhanh nhất: $h^2 = 4dr$ (hoặc $\\sqrt{d}+\\sqrt{r}=1$).'],
  [220, 'C', 'Tốc độ đạt cân bằng Hardy–Weinberg.', 'Chỉ cần ĐÚNG 1 thế hệ giao phối ngẫu nhiên là tần số kiểu gene chuyển sang $p^2 : 2pq : q^2$ (0,36 : 0,48 : 0,16).', 'Chọn C.', 'Tưởng phải mất nhiều thế hệ.', 'Ngẫu phối đạt cân bằng ngay ở $F_1$ (nếu tần số p, q hai giới bằng nhau).'],
  [221, 'C', '5 điều kiện Hardy–Weinberg.', 'Chọn lọc tự nhiên làm thay đổi tần số allele nên phá vỡ cân bằng Hardy–Weinberg.', 'Chọn C.', 'Đọc sót từ phủ định KHÔNG.', '5 KHÔNG/ĐỦ: lớn, ngẫu phối, không đột biến, không CLTN, không di–nhập.'],
  [222, 'D', 'Áp dụng cho bệnh hiếm thực tế.', '$q = \\sqrt{10^{-4}} = 0{,}01 \\Rightarrow p = 0{,}99 \\Rightarrow 2pq = 2(0{,}99)(0{,}01) = 0{,}0198 = 1{,}98\\%$.', 'Chọn D.', 'Nhầm $Aa$ hiếm như bệnh $aa$.', 'Bệnh càng hiếm thì số người mang ẩn $Aa$ vẫn cao gấp ~200 lần số người bệnh!'],
  [223, 'C', 'Xác suất dị hợp trong nhóm trội.', 'Lặn $aa = 1 - 0{,}84 = 0{,}16 \\Rightarrow q = 0{,}4, p = 0{,}6 \\Rightarrow Aa = 0{,}48$. Tỉ lệ trong nhóm trội $= 0{,}48 / 0{,}84 = 4/7$.', 'Chọn C.', 'Trả lời $0{,}48$ (tỉ lệ trong toàn quần thể).', 'Đọc cụm "Trong số các cá thể mang kiểu hình trội" ⇒ chia cho $(1 - q^2)$.'],
  [224, 'A', 'Cân bằng Hardy–Weinberg trên NST X.', 'Giới nữ ($50\\%$) lặn $X^a X^a = q^2 = 0{,}09$; giới đực ($50\\%$) lặn $X^a Y = q = 0{,}30$. Tổng lặn $= 0{,}5(0{,}09) + 0{,}5(0{,}30) = 0{,}195 = 19{,}5\\%$.', 'Chọn A.', 'Chỉ lấy $q^2 = 9\\%$ quên giới XY.', 'Trên X: nữ có $p^2:2pq:q^2$, còn nam chỉ có $p:q$!']
];

export const g12BiologyModule4Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `bio12-s${suffix}`,
      courseId: 'grade12:biology',
      moduleId: 'bio12-m4',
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
