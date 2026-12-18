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
  // Dạng 18: q273 - q288
  s(
    273,
    'B',
    'Áp dụng định nghĩa xác suất có điều kiện $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$.',
    '$P(A \\mid B) = \\frac{0{,}2}{0{,}5} = 0{,}4$.',
    'Xác suất $P(A \\mid B) = 0{,}4$, chọn phương án B.',
    'Nhân $0{,}2 \\cdot 0{,}5 = 0{,}1$ hoặc cộng hai xác suất thay vì chia.',
    'Biến cố đứng sau dấu gạch đứng luôn nằm ở mẫu số.'
  ),
  s(
    274,
    'A',
    'Sử dụng công thức nhân xác suất $P(A \\cap B) = P(A)\\cdot P(B \\mid A)$.',
    '$P(A \\cap B) = 0{,}4 \\cdot 0{,}3 = 0{,}12$.',
    'Xác suất $P(A \\cap B) = 0{,}12$, chọn phương án A.',
    'Chia nhầm $\\frac{0{,}3}{0{,}4} = 0{,}75$.',
    'Xác suất đồng thời xảy ra hai biến cố là tích $P(A)\\cdot P(B \\mid A)$.'
  ),
  s(
    275,
    'C',
    'Tìm xác suất giao $P(A \\cap B)$ từ công thức cộng trước, sau đó chia cho $P(B)$.',
    '$P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0{,}4 + 0{,}5 - 0{,}65 = 0{,}25$. Suy ra $P(A \\mid B) = \\frac{0{,}25}{0{,}5} = 0{,}5$.',
    'Giá trị $P(A \\mid B) = 0{,}5$, chọn phương án C.',
    'Chia nhầm cho $P(A) = 0{,}4$ ra $0{,}625$ (đó là $P(B \\mid A)$), hoặc dừng ở $P(A \\cap B) = 0{,}25$.',
    'Ghi nhớ công thức hợp: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.'
  ),
  s(
    276,
    'B',
    'Tính $P(A \\cap B) = P(A)\\cdot P(B \\mid A)$ rồi chia cho $P(B)$ để đảo chiều điều kiện sang $P(A \\mid B)$.',
    '$P(A \\cap B) = 0{,}6 \\cdot 0{,}5 = 0{,}3$. Khi đó $P(A \\mid B) = \\frac{0{,}3}{0{,}75} = 0{,}4$.',
    'Giá trị $P(A \\mid B) = 0{,}4$, chọn phương án B.',
    'Đánh đồng $P(A \\mid B)$ bằng $P(B \\mid A) = 0{,}5$.',
    'Chiều điều kiện quyết định biến cố nào ở mẫu số.'
  ),
  s(
    277,
    'B',
    'Hai biến cố $A$ và $\\overline{A}$ đối nhau trên cùng điều kiện $B$ nên tổng xác suất có điều kiện bằng $1$.',
    '$P(A \\mid B) = 1 - P(\\overline{A} \\mid B) = 1 - \\frac{7}{12} = \\frac{5}{12}$.',
    'Giá trị $P(A \\mid B) = \\frac{5}{12}$, chọn phương án B.',
    'Nhân thêm cho $P(B) = 0{,}6$ một cách không cần thiết.',
    'Trong không gian mẫu thu gọn $B$, tính chất $P(A \\mid B) + P(\\overline{A} \\mid B) = 1$ luôn đúng.'
  ),
  s(
    278,
    'C',
    'Vì $A$ và $B$ độc lập nên việc $B$ xảy ra không ảnh hưởng tới xác suất xảy ra $A$.',
    '$P(A \\mid B) = P(A) = 0{,}6$.',
    'Xác suất $P(A \\mid B) = 0{,}6$, chọn phương án C.',
    'Tính $P(A \\cap B) = 0{,}24$ rồi điền nhầm kết quả giao biến cố.',
    'Độc lập $\\Leftrightarrow P(A \\mid B) = P(A)$ (khác với $P(A \\cap B) = P(A)P(B)$).'
  ),
  s(
    279,
    'A',
    'Đây là hai lần rút liên tiếp không hoàn lại; biến cố ở lần 2 phụ thuộc kết quả lần 1.',
    'Xác suất lần 1 trúng thưởng là $\\frac{6}{10}$; sau đó còn $9$ phiếu gồm $4$ phiếu trắng nên xác suất lần 2 rút phiếu trắng là $\\frac{4}{9}$. Áp dụng quy tắc nhân: $\\frac{6}{10}\\cdot\\frac{4}{9} = \\frac{24}{90} = \\frac{4}{15}$.',
    'Xác suất cần tìm là $\\frac{4}{15}$, chọn phương án A.',
    'Quên trừ $1$ ở mẫu số lần rút thứ hai (lấy nhầm $\\frac{6}{10}\\cdot\\frac{4}{10} = \\frac{6}{25}$).',
    'Rút không hoàn lại luôn làm giảm tổng số phần tử ở bước sau đi $1$.'
  ),
  s(
    280,
    'C',
    'Dùng định luật De Morgan $P(\\overline{A} \\cap \\overline{B}) = 1 - P(A \\cup B)$ và chia cho $P(\\overline{B})$.',
    '$P(A \\cap B) = 0{,}5\\cdot 0{,}6 = 0{,}3$, nên $P(A \\cup B) = 0{,}5 + 0{,}6 - 0{,}3 = 0{,}8$. Suy ra $P(\\overline{A} \\cap \\overline{B}) = 1 - 0{,}8 = 0{,}2$ và $P(\\overline{B}) = 1 - 0{,}6 = 0{,}4$. Do đó $P(\\overline{A} \\mid \\overline{B}) = \\frac{0{,}2}{0{,}4} = \\frac{1}{2}$.',
    'Giá trị bằng $\\frac{1}{2}$, chọn phương án C.',
    'Cho rằng $P(\\overline{A} \\mid \\overline{B}) = 1 - P(A \\mid B)$ (chỉ đúng khi đảo điều kiện ở biến cố trước dấu $|$, không đảo ở biến cố điều kiện phía sau).',
    'Vẽ biểu đồ Ven chia 4 vùng $(A\\cap B), (A\\cap\\overline{B}), (\\overline{A}\\cap B), (\\overline{A}\\cap\\overline{B})$ để tính không bao giờ nhầm.'
  ),
  s(
    281,
    'C',
    'Biến cố điều kiện là "học sinh nam", nên thu gọn bảng số liệu chỉ xét nhóm học sinh nam.',
    'Tổng số học sinh nam là $40 + 20 = 60$; số nam tham gia câu lạc bộ Tin học là $40$. Xác suất bằng $\\frac{40}{60} = \\frac{2}{3}$.',
    'Xác suất là $\\frac{2}{3}$, chọn phương án C.',
    'Chia nhầm cho tổng $100$ học sinh toàn khối nên ra $\\frac{2}{5}$.',
    'Mẫu số trong xác suất có điều kiện qua bảng số liệu chỉ tính trên đúng nhóm điều kiện đã biết.'
  ),
  s(
    282,
    'B',
    'Thu gọn mẫu về đúng nhóm nhân viên "đã đạt chuẩn ngoại ngữ".',
    'Tổng số người đạt chuẩn ngoại ngữ là $25 + 15 = 40$, trong đó có $15$ người từ $30$ tuổi trở lên. Xác suất bằng $\\frac{15}{40} = \\frac{3}{8}$.',
    'Xác suất bằng $\\frac{3}{8}$, chọn phương án B.',
    'Chia cho $80$ tổng nhân viên toàn công ty ra $\\frac{3}{16}$.',
    'Xác định rõ biến cố điều kiện đứng sau chữ "trong số..." hoặc "biết rằng..." để cộng đúng mẫu số.'
  ),
  s(
    283,
    'D',
    'Thu hẹp không gian mẫu về tập hợp các kết quả chẵn $B = \\{2, 4, 6\\}$.',
    'Trong $3$ kết quả chẵn $\\{2, 4, 6\\}$, chỉ có duy nhất $1$ kết quả chia hết cho $3$ là $6$. Vậy xác suất là $\\frac{1}{3}$.',
    'Xác suất là $\\frac{1}{3}$, chọn phương án D.',
    'Vẫn chia cho $6$ mặt của xúc xắc ban đầu nên chọn $\\frac{1}{6}$.',
    'Kiến thức điều kiện làm thu hẹp số phần tử không gian mẫu từ $6$ xuống $3$.'
  ),
  s(
    284,
    'B',
    'Điều kiện đã biết là "sản phẩm bị lỗi", nên chỉ đếm trên cột sản phẩm lỗi.',
    'Tổng số sản phẩm lỗi của cả hai phân xưởng là $5 + 3 = 8$, trong đó Phân xưởng I có $5$ chiếc. Xác suất là $\\frac{5}{8}$.',
    'Xác suất là $\\frac{5}{8}$, chọn phương án B.',
    'Chia cho $50$ của riêng Phân xưởng I hoặc chia cho $80$ toàn bộ sản phẩm.',
    'Khi lấy biến cố có điều kiện ở bảng số liệu, lập bảng $2\\times 2$ rồi khoanh đúng hàng hoặc cột điều kiện.'
  ),
  s(
    285,
    'A',
    'Đặt $B$ là "giỏi Toán" ($P(B) = 0{,}5$), $A$ là "giỏi Tiếng Anh"; đề cho $P(A \\cap B) = 0{,}1$.',
    '$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0{,}1}{0{,}5} = 0{,}2$.',
    'Xác suất bằng $0{,}2$, chọn phương án A.',
    'Chia nhầm cho $P(A) = 0{,}4$ ra $0{,}25$.',
    'Đọc kĩ câu hỏi "nếu chọn được bạn giỏi Toán" để đặt đúng $P(\\text{giỏi Toán})$ xuống mẫu số.'
  ),
  s(
    286,
    'C',
    'Tổng hai số chẵn xảy ra khi chọn được $2$ thẻ cùng chẵn hoặc $2$ thẻ cùng lẻ.',
    'Số cách chọn $2$ thẻ có tổng chẵn là $C_6^2 + C_4^2 = 15 + 6 = 21$. Số cách chọn cả $2$ thẻ mang số lẻ là $C_4^2 = 6$. Xác suất điều kiện bằng $\\frac{6}{21} = \\frac{2}{7}$.',
    'Xác suất bằng $\\frac{2}{7}$, chọn phương án C.',
    'Chia cho toàn bộ không gian mẫu $C_{10}^2 = 45$ nên ra sai $\\frac{2}{15}$.',
    'Đếm số phần tử của tập điều kiện $n(B) = 21$ làm mẫu số mới thay cho $n(\\Omega) = 45$.'
  ),
  s(
    287,
    'B',
    'Không gian mẫu thu gọn về các hồ sơ đã "đạt vòng lọc".',
    'Tổng số hồ sơ đạt vòng lọc là $40 + 50 = 90$, trong đó $40$ hồ sơ thuộc nhóm có kinh nghiệm. Xác suất bằng $\\frac{40}{90} = \\frac{4}{9}$.',
    'Xác suất là $\\frac{4}{9}$, chọn phương án B.',
    'Chia cho $200$ tổng số hồ sơ ban đầu hoặc chia cho $60$ hồ sơ nhóm có kinh nghiệm.',
    'Cụm từ "trong số các hồ sơ đã đạt vòng lọc" chỉ rõ mẫu số cần dùng là $90$.'
  ),
  s(
    288,
    'B',
    'Liệt kê đủ $4$ kết quả có thứ tự $\\Omega = \\{\\text{NN}, \\text{NS}, \\text{SN}, \\text{SS}\\}$, rồi giữ lại các trường hợp có ít nhất $1$ mặt ngửa.',
    'Tập điều kiện $B = \\{\\text{NN}, \\text{NS}, \\text{SN}\\}$ có $3$ kết quả đồng khả năng; chỉ $1$ kết quả có cả hai mặt ngửa là $\\text{NN}$. Do đó xác suất bằng $\\frac{1}{3}$.',
    'Xác suất bằng $\\frac{1}{3}$, chọn phương án B.',
    'Nghĩ trực giác đồng xu còn lại có hai mặt nên chọn $\\frac{1}{2}$ (bỏ sót việc không phân biệt đồng xu thứ nhất hay thứ hai ngửa).',
    'Luôn liệt kê rõ cặp thứ tự $(\\text{xu } 1, \\text{xu } 2)$ để đếm đúng biến cố đối xứng.'
  ),

  // Dạng 19: q289 - q304
  s(
    289,
    'C',
    'Áp dụng công thức xác suất toàn phần cho cặp biến cố đối lập $(A, \\overline{A})$ với $P(\\overline{A}) = 1 - P(A) = 0{,}6$.',
    '$P(B) = 0{,}4\\cdot 0{,}5 + 0{,}6\\cdot 0{,}2 = 0{,}20 + 0{,}12 = 0{,}32$.',
    'Giá trị $P(B) = 0{,}32$, chọn phương án C.',
    'Cộng thẳng $0{,}5 + 0{,}2 = 0{,}70$ mà bỏ qua trọng số phân hoạch $P(A)$ và $P(\\overline{A})$.',
    'Kiểm tra lại tổng các trọng số nhánh đầu luôn bằng $1$: $0{,}4 + 0{,}6 = 1$.'
  ),
  s(
    290,
    'B',
    'Gọi $A_1, A_2$ là biến cố sản phẩm từ dây chuyền I, II; dùng công thức xác suất toàn phần.',
    '$P(H) = 0{,}60\\cdot 0{,}01 + 0{,}40\\cdot 0{,}05 = 0{,}006 + 0{,}020 = 0{,}026$.',
    'Xác suất gặp sản phẩm lỗi là $0{,}026$, chọn phương án B.',
    'Nhầm phần trăm thành $0{,}1$ hoặc cộng trực tiếp $1\\% + 5\\% = 6\\%$.',
    'Chuyển mọi tỉ lệ phần trăm về số thập phân cẩn thận ($1\\% = 0{,}01$, $5\\% = 0{,}05$).'
  ),
  s(
    291,
    'A',
    'Xác suất chọn mỗi lô là $0{,}5$; tính xác suất toàn phần qua hai nhánh lô I và lô II.',
    '$P(L) = 0{,}5\\cdot 0{,}18 + 0{,}5\\cdot 0{,}08 = 0{,}09 + 0{,}04 = 0{,}13$.',
    'Xác suất lấy được linh kiện lỗi là $0{,}13$, chọn phương án A.',
    'Cộng hai tỉ lệ phế phẩm $0{,}18 + 0{,}08 = 0{,}26$ mà quên nhân trọng số $0{,}5$ chọn lô.',
    'Tỉ lệ lỗi chung luôn phải nằm giữa $8\\%$ và $18\\%$, tức $0{,}13$ hợp lí ngay bằng trực giác.'
  ),
  s(
    292,
    'D',
    'Phân tích theo 2 khả năng của viên bi chuyển từ hộp I ($8$ xanh, $2$ vàng) sang hộp II ($6$ xanh, $3$ vàng $\\to$ thành $10$ bi).',
    'Nếu chuyển xanh (XS $0{,}8$), hộp II có $7$ xanh trong $10$ bi (XS rút xanh $0{,}7$). Nếu chuyển vàng (XS $0{,}2$), hộp II có $6$ xanh trong $10$ bi (XS rút xanh $0{,}6$). Tổng $P = 0{,}8\\cdot 0{,}7 + 0{,}2\\cdot 0{,}6 = 0{,}56 + 0{,}12 = 0{,}68$.',
    'Xác suất rút được bi xanh ở hộp II là $0{,}68$, chọn phương án D.',
    'Quên cộng thêm $1$ bi vào tổng số bi ở hộp II ($9 + 1 = 10$ viên).',
    'Vẽ cây hai tầng: tầng 1 chọn màu bi chuyển từ hộp I; tầng 2 cập nhật đúng số lượng mới ở hộp II.'
  ),
  s(
    293,
    'B',
    'Chia theo kết quả lượt ném đầu tiên: trúng lượt 1 ($0{,}75$) và trượt lượt 1 ($0{,}25$).',
    '$P(\\text{trúng 2}) = 0{,}75\\cdot 0{,}6 + 0{,}25\\cdot 0{,}4 = 0{,}45 + 0{,}10 = 0{,}55$.',
    'Xác suất trúng lượt thứ hai bằng $0{,}55$, chọn phương án B.',
    'Chỉ tính $0{,}75 \\cdot 0{,}6 = 0{,}45$ mà bỏ qua trường hợp lượt 1 trượt nhưng lượt 2 vẫn trúng.',
    'Xác suất toàn phần luôn cộng đủ xác suất tất cả các đường đi dẫn tới kết quả quan tâm.'
  ),
  s(
    294,
    'C',
    'Áp dụng công thức xác suất toàn phần mở rộng cho $3$ phân khu xung khắc bao phủ $100\\%$ diện tích.',
    '$P(Q) = 0{,}5\\cdot 0{,}4 + 0{,}3\\cdot 0{,}2 + 0{,}2\\cdot 0{,}1 = 0{,}20 + 0{,}06 + 0{,}02 = 0{,}28$.',
    'Xác suất bằng $0{,}28$, chọn phương án C.',
    'Cộng trung bình giản đơn $(0{,}4 + 0{,}2 + 0{,}1)/3 \\approx 0{,}23$ mà quên tỉ lệ diện tích từng vùng.',
    'Hệ phân hoạch có bao nhiêu vùng thì công thức toàn phần lấy tổng từng cặp $P(A_i)P(B \\mid A_i)$ tương ứng.'
  ),
  s(
    295,
    'C',
    'Kết quả dương tính gồm $2$ trường hợp: người bệnh dương tính thật và người khỏe dương tính giả.',
    '$P(+) = 0{,}05\\cdot 0{,}90 + 0{,}95\\cdot 0{,}04 = 0{,}045 + 0{,}038 = 0{,}083$.',
    'Xác suất nhận kết quả dương tính là $0{,}083$, chọn phương án C.',
    'Chỉ tính nhánh người mắc bệnh $0{,}05\\cdot 0{,}90 = 0{,}045$ hoặc lấy $0{,}05\\cdot 0{,}04$ ở nhánh người khỏe.',
    'Nhóm không mắc bệnh chiếm $1 - 5\\% = 95\\%$ dân số, phần lớn đóng góp ca dương tính giả.'
  ),
  s(
    296,
    'C',
    'Thay trực tiếp các giá trị đã biết vào phương trình xác suất toàn phần $P(B) = P(A)P(B \\mid A) + P(\\overline{A})P(B \\mid \\overline{A})$.',
    '$0{,}48 = 0{,}4\\cdot 0{,}75 + 0{,}6\\cdot P(B \\mid \\overline{A}) \\Leftrightarrow 0{,}48 = 0{,}30 + 0{,}6\\cdot P(B \\mid \\overline{A}) \\Leftrightarrow P(B \\mid \\overline{A}) = \\frac{0{,}18}{0{,}6} = 0{,}30$.',
    'Giá trị $P(B \\mid \\overline{A}) = 0{,}30$, chọn phương án C.',
    'Dừng ở $0{,}18 = P(\\overline{A} \\cap B)$ mà quên chia lại cho $P(\\overline{A}) = 0{,}6$.',
    'Xác suất có điều kiện nhánh $\\overline{A}$ bằng hiệu $P(B) - P(A \\cap B)$ chia cho $P(\\overline{A})$.'
  ),
  s(
    297,
    'B',
    'Tính xác suất hỏng toàn phần $P(H)$ rồi dùng công thức Bayes $P(B \\mid H) = \\frac{P(B)P(H \\mid B)}{P(H)}$.',
    '$P(H) = 0{,}6\\cdot 0{,}02 + 0{,}4\\cdot 0{,}05 = 0{,}012 + 0{,}020 = 0{,}032$. Khi đó $P(B \\mid H) = \\frac{0{,}020}{0{,}032} = \\frac{5}{8} = 0{,}625$.',
    'Xác suất linh kiện hỏng thuộc xưởng $B$ là $0{,}625$, chọn phương án B.',
    'Trả lời theo tỉ lệ sản lượng ban đầu $0{,}4$ hoặc chia ngược $0{,}012/0{,}032 = 0{,}375$ (của xưởng $A$).',
    'Dù xưởng $B$ chiếm sản lượng ít hơn ($40\\%$), tỉ lệ lỗi cao hơn hẳn ($5\\%$) khiến đa số hàng hỏng xuất phát từ xưởng $B$.'
  ),
  s(
    298,
    'B',
    'Thay trực tiếp vào dạng rút gọn của công thức Bayes $P(A \\mid B) = \\frac{P(A)\\cdot P(B \\mid A)}{P(B)}$.',
    '$P(A \\mid B) = \\frac{0{,}4\\cdot 0{,}75}{0{,}6} = \\frac{0{,}3}{0{,}6} = 0{,}5$.',
    'Giá trị $P(A \\mid B) = 0{,}5$, chọn phương án B.',
    'Quên nhân $P(A)$ nên tính $\\frac{0{,}75}{0{,}6}$, hoặc chỉ lấy $P(A \\cap B) = 0{,}3$.',
    'Ghi nhớ công thức đối xứng: $P(A)\\cdot P(B \\mid A) = P(B)\\cdot P(A \\mid B)$.'
  ),
  s(
    299,
    'A',
    'Tính xác suất lấy hộp lỗi từ từng thùng ($P(I) = P(II) = 0{,}5$) rồi áp dụng công thức Bayes.',
    'Xác suất chọn thùng I và gặp lỗi là $0{,}5\\cdot 0{,}2 = 0{,}1$; chọn thùng II và gặp lỗi là $0{,}5\\cdot 0{,}4 = 0{,}2$. Tổng $P(L) = 0{,}3$. Suy ra $P(I \\mid L) = \\frac{0{,}1}{0{,}3} = \\frac{1}{3}$.',
    'Xác suất hộp lỗi thuộc thùng I bằng $\\frac{1}{3}$, chọn phương án A.',
    'Lấy nhầm tỉ lệ lỗi riêng của thùng I là $0{,}2$, hoặc nhầm $0{,}5$ khi chọn thùng ban đầu.',
    'So sánh đóng góp lỗi tương đối: thùng II lỗi gấp đôi thùng I nên chiếm $\\frac{2}{3}$, thùng I chiếm $\\frac{1}{3}$.'
  ),
  s(
    300,
    'C',
    'Tìm tỉ trọng gói tin lỗi của trạm $A$ trong tổng lượng gói tin lỗi toàn hệ thống theo công thức Bayes.',
    'Nhánh trạm $A$ lỗi: $0{,}75\\cdot 0{,}02 = 0{,}015$; nhánh trạm $B$ lỗi: $0{,}25\\cdot 0{,}04 = 0{,}010$. Tổng $P(\\text{lỗi}) = 0{,}025$. Vậy $P(A \\mid \\text{lỗi}) = \\frac{0{,}015}{0{,}025} = 0{,}60$.',
    'Xác suất gói tin lỗi từ trạm $A$ là $0{,}60$, chọn phương án C.',
    'Nhầm với tỉ lệ lưu lượng ban đầu của trạm $A$ là $0{,}75$.',
    'Tính rõ hai nhánh lỗi $0{,}015$ và $0{,}010$ giúp kiểm chứng nhanh tổng bằng $0{,}025$.'
  ),
  s(
    301,
    'D',
    'Phân chia nhóm khám có triệu chứng thành hai nhánh: nhiễm ($0{,}1$) và không nhiễm ($0{,}9$), rồi dùng công thức Bayes.',
    'Nhánh dương tính thật: $0{,}1\\cdot 0{,}90 = 0{,}090$; nhánh dương tính giả: $0{,}9\\cdot 0{,}05 = 0{,}045$. Tổng $P(+) = 0{,}135$. Xác suất nhiễm thật khi dương tính: $P(B \\mid +) = \\frac{0{,}090}{0{,}135} = \\frac{2}{3}$.',
    'Xác suất thực sự nhiễm virus là $\\frac{2}{3}$, chọn phương án D.',
    'Lấy độ nhạy $90\\%$ làm xác suất mắc bệnh thực sự, hoặc chia sai $0{,}045 / 0{,}135 = \\frac{1}{3}$.',
    'Công thức Bayes giải thích vì sao kết quả xét nghiệm dương tính vẫn phụ thuộc rất mạnh vào tỉ lệ nền.'
  ),
  s(
    302,
    'C',
    'Cập nhật xác suất thực sự là spam khi biết thư bị gắn cờ bằng công thức Bayes.',
    'Thư spam bị gắn cờ: $0{,}25\\cdot 0{,}9 = 0{,}225$; thư thường bị gắn nhầm: $0{,}75\\cdot 0{,}1 = 0{,}075$. Tổng $P(\\text{cờ}) = 0{,}300$. Vậy $P(\\text{spam} \\mid \\text{cờ}) = \\frac{0{,}225}{0{,}300} = 0{,}75$.',
    'Xác suất là thư quảng cáo bằng $0{,}75$, chọn phương án C.',
    'Nhầm $0{,}90$ (tỉ lệ bắt trúng trên tập spam) hoặc giữ nguyên $0{,}25$ (tỉ lệ spam ban đầu).',
    'Lập bảng 2 nhánh nhân từng cặp số phần trăm cho thấy rõ lượng thư bị đánh cờ tổng cộng là $30\\%$.'
  ),
  s(
    303,
    'A',
    'Ba hộp đồng khả năng $P(H_i) = \\frac{1}{3}$; xác suất rút được bi vàng ở hộp 1, 2, 3 lần lượt là $1$, $\\frac{1}{2}$, $0$.',
    'Xác suất toàn phần lấy được bi vàng: $P(V) = \\frac{1}{3}\\cdot 1 + \\frac{1}{3}\\cdot\\frac{1}{2} + \\frac{1}{3}\\cdot 0 = \\frac{1}{2}$. Theo công thức Bayes: $P(H_1 \\mid V) = \\frac{\\frac{1}{3}\\cdot 1}{\\frac{1}{2}} = \\frac{2}{3}$.',
    'Xác suất viên bi vàng thuộc hộp 1 bằng $\\frac{2}{3}$, chọn phương án A.',
    'Nghĩ trong hộp 1 và hộp 2 đều có bi vàng nên chia đều $\\frac{1}{2}$ (bỏ quên hộp 1 chứa $100\\%$ bi vàng).',
    'Hộp 1 có $4$ bi vàng còn hộp 2 chỉ có $2$ bi vàng, tổng cộng có $6$ viên bi vàng đồng khả năng trong đó $4$ viên thuộc hộp 1: $\\frac{4}{6} = \\frac{2}{3}$.'
  ),
  s(
    304,
    'C',
    'Đặt $G$ là biến cố biết giải ($P(G) = 0{,}6$, $P(D \\mid G) = 1$) và $\\overline{G}$ là đoán bừa ($P(\\overline{G}) = 0{,}4$, $P(D \\mid \\overline{G}) = \\frac{1}{4} = 0{,}25$).',
    'Xác suất chọn đúng đáp án: $P(D) = 0{,}6\\cdot 1 + 0{,}4\\cdot 0{,}25 = 0{,}6 + 0{,}1 = 0{,}7$. Theo công thức Bayes: $P(G \\mid D) = \\frac{0{,}6}{0{,}7} = \\frac{6}{7}$.',
    'Xác suất học sinh thực sự biết giải là $\\frac{6}{7}$, chọn phương án C.',
    'Dừng ở $P(D) = \\frac{7}{10}$ hoặc nhầm sang $P(G) = \\frac{3}{5}$.',
    'Nhờ câu trắc nghiệm $4$ lựa chọn có xác suất đoán đúng $25\\%$, $40\\%$ nhóm đoán bừa chỉ đóng góp $0{,}1$ vào tỉ lệ làm đúng.'
  )
];

export const g12MathModule6Solutions: CourseSolution[] = specs.map(spec => {
  const suffix = String(spec.number).padStart(3, '0');

  return {
    id: `math12-s${suffix}`,
    courseId: 'grade12:math',
    moduleId: 'math12-m6',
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
