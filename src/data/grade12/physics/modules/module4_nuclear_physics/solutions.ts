import type { CourseSolution } from '@/data/schema';

type SolutionSpec = [number, 'A' | 'B' | 'C' | 'D', string, string, string, string, string];

const specs: SolutionSpec[] = [
  // Dạng 18 (q273 - q288)
  [273, 'C', 'Thành phần cấu tạo hạt nhân.', 'Hạt nhân gồm hai loại nucleon: proton và neutron.', 'Chọn C.', 'Nhầm electron nằm bên trong hạt nhân.', 'Electron chuyển động ở lớp vỏ ngoài hạt nhân.'],
  [274, 'D', 'Đọc kí hiệu ${}_Z^A X$.', '$Z = 13$ (proton) và $A = 27$ (nucleon).', 'Chọn D.', 'Nhầm $A$ với số neutron $14$.', 'Chỉ số dưới là $Z$, chỉ số trên là $A$.'],
  [275, 'B', 'Tính $N = A - Z$.', '$N = 238 - 92 = 146$ neutron.', 'Chọn B.', 'Trả lời $238$ (tổng nucleon).', 'Luôn trừ số proton để ra neutron.'],
  [276, 'B', 'Đồng vị cùng $Z$, khác $A$.', '${}_6^{12}\\text{C}$ và ${}_6^{14}\\text{C}$ cùng $Z = 6$ nên là đồng vị.', 'Chọn B.', 'Chọn nhầm ${}_6^{14}\\text{C}$ và ${}_7^{14}\\text{N}$ (cùng $A$, khác $Z$).', 'Cùng $Z$ mới là cùng nguyên tố.'],
  [277, 'A', 'Định nghĩa đồng vị.', 'Đồng vị có cùng số proton $Z$ và khác số neutron $N$ (khác $A$).', 'Chọn A.', 'Nhầm với các hạt cùng số khối (isobar).', 'Tính chất hóa học do lớp vỏ electron ($Z$) quyết định.'],
  [278, 'A', 'Điện tích hạt nhân $q = +Ze$.', '$q = 26 \\times 1{,}6\\times 10^{-19} = +4{,}16\\times 10^{-18}\\text{ C}$.', 'Chọn A.', 'Nhân nhầm số khối $56$ thay vì $26$.', 'Neutron không mang điện nên không đóng góp điện tích.'],
  [279, 'D', 'Lực hạt nhân mạnh.', 'Lực hút hạt nhân tầm rất ngắn ($\\sim 10^{-15}\\text{ m}$) thắng lực đẩy Coulomb.', 'Chọn D.', 'Nghĩ lực hấp dẫn đủ giữ hạt nhân.', 'Lực hạt nhân không phụ thuộc điện tích.'],
  [280, 'A', 'Giải hệ $Z + N = 34,\\; N - Z = 2$.', '$Z = 16,\\; N = 18 \\Rightarrow {}_{16}^{34}\\text{X}$.', 'Chọn A.', 'Đảo $N$ và $Z$ ra ${}_{18}^{34}\\text{X}$.', 'Thử lại: $18 - 16 = 2$ và $16 + 18 = 34$.'],
  [281, 'C', 'Quy đổi $1\\text{ amu}\\cdot c^2$.', '$1\\text{ amu}\\cdot c^2 \\approx 931{,}5\\text{ MeV}$.', 'Chọn C.', 'Nhầm với năng lượng nghỉ electron $0{,}511\\text{ MeV}$.', 'Ghi nhớ hằng số chuyển đổi $931{,}5\\text{ MeV/amu}$.'],
  [282, 'B', 'Tính $A^{1/3} = 27^{1/3} = 3$.', '$R = 1{,}2\\times 10^{-15} \\times 3 = 3{,}6\\times 10^{-15}\\text{ m}$.', 'Chọn B.', 'Quên lấy căn bậc ba.', 'Chọn $A = 27$ là lập phương của $3$.'],
  [283, 'C', 'Tỉ số $R_1/R_2 = (A_1/A_2)^{1/3}$.', '$\\left(\\frac{64}{8}\\right)^{1/3} = 8^{1/3} = 2$.', 'Chọn C.', 'Không lấy căn bậc ba nên chọn $8$.', 'Kích thước tuyến tính tỉ lệ với căn bậc ba của số khối.'],
  [284, 'D', 'Thể tích hình cầu $V = \\frac{4}{3}\\pi R^3$.', 'Vì $R \\propto A^{1/3}$ nên $V \\propto R^3 \\propto A$.', 'Chọn D.', 'Chọn nhầm $A^{1/3}$.', 'Mỗi nucleon chiếm một phần thể tích gần như cố định.'],
  [285, 'D', 'Khối lượng riêng $\\rho = m/V$.', 'Cả $m$ và $V$ đều tỉ lệ thuận với $A$ nên $A$ triệt tiêu → xấp xỉ nhau.', 'Chọn D.', 'Nghĩ hạt nhân nặng đặc hơn nhiều.', 'Độ đặc vật chất hạt nhân rất đồng đều ($\\sim 2{,}3\\times 10^{17}\\text{ kg/m}^3$).'],
  [286, 'C', 'Nhân $931{,}5\\text{ MeV/amu}$.', '$E = 0{,}02 \\times 931{,}5 = 18{,}63\\text{ MeV}$.', 'Chọn C.', 'Lệch dấu phẩy thập phân.', 'Nhẩm nhanh $2 \\times 931{,}5 = 1863$ rồi chia $100$.'],
  [287, 'B', '$12\\text{ g}$ là đúng $1\\text{ mol}$ ${}^{12}\\text{C}$.', '$N = 1 \\times N_A = 6{,}02 \\times 10^{23}$ nguyên tử.', 'Chọn B.', 'Nhân nhầm $12$ vào $N_A$.', 'Theo định nghĩa số mol, $n = m/M = 12/12 = 1$.'],
  [288, 'A', 'Kết luận thí nghiệm Rutherford.', 'Hạt $\\alpha$ đi xuyên thẳng dễ dàng chứng tỏ nguyên tử rỗng phần lớn.', 'Chọn A.', 'Nghĩ hạt nhân to bằng cả nguyên tử.', 'Một số ít hạt bật ngược lại mới chứng tỏ hạt nhân đặc và tích điện dương.'],

  // Dạng 19 (q289 - q304)
  [289, 'D', 'Dùng $E_{\\text{lk}} = \\Delta m\\cdot c^2$.', '$E_{\\text{lk}} = 0{,}030 \\times 931{,}5 \\approx 27{,}9\\text{ MeV}$.', 'Chọn D.', 'Chia nhầm cho $A = 4$ (ra liên kết riêng).', 'Đọc rõ "năng lượng liên kết" hay "liên kết riêng".'],
  [290, 'C', 'Dùng $\\varepsilon = E_{\\text{lk}}/A$.', '$\\varepsilon = \\frac{92{,}16}{12} = 7{,}68\\text{ MeV/nucleon}$.', 'Chọn C.', 'Chia nhầm cho $Z = 6$ thay vì $A = 12$.', 'Luôn chia cho tổng số nucleon $A$.'],
  [291, 'D', 'So sánh năng lượng liên kết riêng.', '$\\varepsilon_B = 492/56 \\approx 8{,}79 > \\varepsilon_A = 1786/235 \\approx 7{,}60$ nên $B$ bền hơn.', 'Chọn D.', 'So sánh $E_{\\text{lk}}$ tổng.', 'Nhóm sắt–niken ($A \\approx 56$) có độ bền cao nhất.'],
  [292, 'B', '$\\Delta m = (m_p + m_n) - m_{\\text{D}}$.', '$\\Delta m = (1{,}0073 + 1{,}0087) - 2{,}0136 = 0{,}0024\\text{ amu}$.', 'Chọn B.', 'Trừ sót $m_n$.', 'Đơteri gồm đúng $1$ proton và $1$ neutron.'],
  [293, 'B', 'Đỉnh đường cong năng lượng liên kết riêng.', 'Hạt nhân trung bình ($A \\approx 50$–$70$) bền vững nhất.', 'Chọn B.', 'Nghĩ hạt nhân rất nặng (như U) bền nhất.', 'Đó là lí do phân hạch (nặng → TB) và nhiệt hạch (nhẹ → TB) đều tỏa năng lượng.'],
  [294, 'A', 'Tính $E_{\\text{lk}}$ rồi chia $16$.', '$\\varepsilon = \\frac{0{,}1369 \\times 931{,}5}{16} \\approx 7{,}97\\text{ MeV/nucleon}$.', 'Chọn A.', 'Quên chia số khối $16$.', 'Các hạt nhân bền phổ biến có $\\varepsilon \\approx 7$–$8{,}8\\text{ MeV/nucleon}$.'],
  [295, 'A', 'Năng lượng tách hạt chính là $E_{\\text{lk}}$.', '$\\varepsilon = 39{,}2 / 7 = 5{,}6\\text{ MeV/nucleon}$.', 'Chọn A.', 'Chia nhầm cho $Z = 3$ hoặc $N = 4$.', 'Tổng nucleon của ${}_3^7\\text{Li}$ là $7$.'],
  [296, 'C', 'Sắp xếp giảm dần theo $\\varepsilon$.', '$8{,}5 > 7{,}6 > 7{,}1 \\Rightarrow Y, Z, X$.', 'Chọn C.', 'Sắp nhầm theo thứ tự tăng dần.', 'Kiểm tra lại từ khóa "giảm dần".'],
  [297, 'B', '4 định luật bảo toàn phản ứng hạt nhân.', 'Số neutron $N$ có thể biến đổi (như trong phóng xạ $\\beta^-$).', 'Chọn B.', 'Nhầm $N$ với tổng số nucleon $A$.', 'Chỉ bảo toàn $A, Z$, động lượng và năng lượng toàn phần.'],
  [298, 'C', 'Bảo toàn $A, Z$.', '$Z_X = 4 + 2 - 6 = 0$; $A_X = 9 + 4 - 12 = 1 \\Rightarrow {}_0^1\\text{n}$.', 'Chọn C.', 'Nhầm sang proton ${}_1^1\\text{p}$.', 'Viết rõ hàng trên ($A$) và hàng dưới ($Z$).'],
  [299, 'D', 'Bảo toàn $A, Z$ phóng xạ $\\alpha$.', '$Z_X = 92 - 2 = 90$; $A_X = 238 - 4 = 234 \\Rightarrow {}_{90}^{234}\\text{Th}$.', 'Chọn D.', 'Cộng thay vì trừ $2$ và $4$.', 'Mỗi phân rã $\\alpha$ làm $Z$ giảm $2$ và $A$ giảm $4$.'],
  [300, 'D', 'Tính $\\Delta E = (m_{\\text{tr}} - m_{\\text{s}})c^2$.', '$\\Delta m = -0{,}004\\text{ amu} \\Rightarrow \\Delta E = -0{,}004 \\times 931{,}5 \\approx -3{,}73\\text{ MeV}$ (thu năng lượng).', 'Chọn D.', 'Kết luận nhầm là tỏa năng lượng.', 'Khối lượng sau tăng lên nghĩa là phản ứng THU năng lượng.'],
  [301, 'C', 'Nhân $931{,}5\\text{ MeV/amu}$.', '$\\Delta E = 0{,}0189 \\times 931{,}5 \\approx 17{,}6\\text{ MeV}$.', 'Chọn C.', 'Nhầm với năng lượng phân hạch uranium $200\\text{ MeV}$.', 'Đây chính là phản ứng nhiệt hạch D–T nổi tiếng tỏa $17{,}6\\text{ MeV}$.'],
  [302, 'A', 'Lập hệ bảo toàn $A$ và $Z$.', 'Số hạt $\\alpha$: $(238 - 206)/4 = 8$. Số hạt $\\beta^-$: $82 - (92 - 2\\cdot 8) = 6$.', 'Chọn A.', 'Hoán đổi số hạt $\\alpha$ và $\\beta^-$.', 'Luôn tìm số $\\alpha$ trước từ $\\Delta A / 4$.'],
  [303, 'B', 'Tính $\\Delta E$ theo năng lượng liên kết.', 'Sản phẩm bền hơn tỏa năng lượng nên $Q = \\sum E_{\\text{lk sau}} - \\sum E_{\\text{lk trước}}$.', 'Chọn B.', 'Nhầm thứ tự trừ giống công thức khối lượng.', 'Nhớ: Khối lượng (trước − sau); Liên kết (sau − trước).'],
  [304, 'A', 'Bảo toàn $A, Z$ phóng xạ $\\beta^-$.', '$Z_X = 6 - (-1) = 7$; $A_X = 14 \\Rightarrow {}_7^{14}\\text{N}$.', 'Chọn A.', 'Trừ nhầm $6 - 1 = 5$.', 'Phóng xạ $\\beta^-$ làm tăng số proton $Z$ thêm $1$.'],

  // Dạng 20 (q305 - q320)
  [305, 'A', 'Bản chất tia $\\alpha$.', 'Tia $\\alpha$ là dòng hạt nhân heli ${}_2^4\\text{He}$ mang điện $+2e$.', 'Chọn A.', 'Nhầm với tia $\\beta^-$.', 'Nhớ nhanh: $\\alpha$ (+2e, nặng), $\\beta^-$ (−e, nhẹ), $\\gamma$ (không điện).'],
  [306, 'B', 'So sánh khả năng đâm xuyên.', 'Tia $\\gamma$ năng lượng cao, không mang điện nên đâm xuyên mạnh nhất.', 'Chọn B.', 'Chọn nhầm tia $\\alpha$.', 'Tia $\\alpha$ ion hóa mạnh nhất nhưng đâm xuyên kém nhất.'],
  [307, 'C', 'Điều kiện chịu lực điện $\\vec{F} = q\\vec{E}$.', 'Tia $\\gamma$ không mang điện ($q = 0$) nên đi thẳng.', 'Chọn C.', 'Nghĩ tia nặng như $\\alpha$ không bị lệch.', 'Mọi hạt mang điện bay vuông góc $\\vec{E}$ đều bị lệch.'],
  [308, 'A', 'Dấu điện tích quyết định chiều lệch.', 'Tia $\\alpha$ ($+2e$) hút về bản âm; tia $\\beta^-$ ($-e$) hút về bản dương.', 'Chọn A.', 'Đảo ngược hai dấu điện tích.', 'Trái dấu hút nhau trong điện trường.'],
  [309, 'D', 'Tính chất tự phát của phóng xạ.', 'Chu kì bán rã $T$ hoàn toàn không phụ thuộc nhiệt độ, áp suất hay trạng thái hóa học.', 'Chọn D.', 'Tưởng đun nóng tăng tốc độ phân rã giống phản ứng hóa học.', 'Phóng xạ xảy ra sâu bên trong hạt nhân.'],
  [310, 'A', 'Ion hóa phụ thuộc điện tích lớn và tốc độ chậm.', 'Tia $\\alpha$ mang điện $+2e$ và khối lượng lớn nên ion hóa không khí mạnh nhất.', 'Chọn A.', 'Nghĩ tia đâm xuyên mạnh thì ion hóa mạnh.', 'Đâm xuyên mạnh và ion hóa mạnh là hai tính chất ngược chiều nhau.'],
  [311, 'D', 'Độ xuyên thấu rất yếu của $\\alpha$.', 'Một tờ giấy hoặc vài cm không khí đủ chặn tia $\\alpha$.', 'Chọn D.', 'Nghĩ phải dùng chì dày mới chặn được $\\alpha$.', 'Chì dày dùng cho tia X và $\\gamma$.'],
  [312, 'A', 'Bản chất tia $\\beta^+$.', 'Positron (${}_{+1}^0\\text{e}$) là phản hạt của electron, mang điện $+e$.', 'Chọn A.', 'Nhầm positron với proton.', 'Số khối của positron bằng $0$.'],
  [313, 'B', 'Tính $m = m_0 2^{-t/T}$.', '$t/T = 30/10 = 3 \\Rightarrow m = 80 \\cdot 2^{-3} = 10\\text{ g}$.', 'Chọn B.', 'Chia tuyến tính $80/3$.', 'Nhẩm qua từng chu kì: $80 \\to 40 \\to 20 \\to 10\\text{ g}$.'],
  [314, 'C', 'Phân biệt phần còn lại và đã phân rã.', 'Sau $2T$ còn $100/4 = 25\\text{ g}$, nên phần ĐÃ phân rã là $100 - 25 = 75\\text{ g}$.', 'Chọn C.', 'Chọn nhầm phần còn lại $25\\text{ g}$.', 'Đọc thật kỹ từ khóa "đã phân rã" hay "còn lại".'],
  [315, 'D', 'Dạng đồ thị hàm mũ suy giảm.', '$N(t) = N_0 2^{-t/T}$ giảm tiệm cận trục thời gian.', 'Chọn D.', 'Nghĩ hàm bậc nhất cắt trục hoành tại $2T$.', 'Hàm mũ không bao giờ chạm đúng $0$.'],
  [316, 'B', 'Giải $2^{-t/T} = 1/16 = 2^{-4}$.', '$t = 4T = 4 \\times 8 = 32$ ngày.', 'Chọn B.', 'Nhầm $16 = 2^3$.', '$2^4 = 16$ ứng $4$ chu kì bán rã.'],
  [317, 'C', 'Dùng $\\lambda = \\ln 2 / T$.', '$\\lambda = \\frac{0{,}693}{100} = 6{,}93 \\times 10^{-3}\\text{ s}^{-1}$.', 'Chọn C.', 'Dùng $1/T$ quên nhân $\\ln 2$.', 'Kiểm tra lại đơn vị $\\text{s}^{-1}$.'],
  [318, 'B', '$H/H_0 = 25\\% = 1/4 = 2^{-2}$.', '$t = 2T = 2 \\times 5730 = 11460$ năm.', 'Chọn B.', 'Lấy nhầm $1$ chu kì $5730$ năm.', 'Còn $1/4$ ứng với $2$ lần bán rã.'],
  [319, 'C', 'Áp dụng $H = \\lambda N$.', '$H = 2\\times 10^{-4} \\times 10^{16} = 2\\times 10^{12}\\text{ Bq}$.', 'Chọn C.', 'Chia nhầm $N / \\lambda$.', '$1\\text{ Bq} = 1$ phân rã/giây.'],
  [320, 'D', 'Đếm số lần giảm đôi từ $640$ xuống $80$.', '$640/80 = 8 = 2^3 \\Rightarrow 3T = 6$ giờ $\\Rightarrow T = 2$ giờ.', 'Chọn D.', 'Lấy $6/8$ thay vì $6/3$.', 'Nhẩm: $640 \\to 320 \\to 160 \\to 80$ (3 bước trong 6h).'],

  // Dạng 21 (q321 - q336)
  [321, 'D', 'Định nghĩa phân hạch.', 'Hạt nhân nặng (như U, Pu) vỡ thành hai hạt nhân trung bình kèm $2$–$3$ neutron.', 'Chọn D.', 'Nhầm với phản ứng nhiệt hạch.', 'Phân = tách vỡ; Nhiệt = nung tổng hợp.'],
  [322, 'B', 'Bản chất năng lượng Mặt Trời.', 'Tổng hợp hạt nhân nhẹ thành nặng hơn ở nhiệt độ rất cao gọi là nhiệt hạch.', 'Chọn B.', 'Cho rằng Mặt Trời cháy bằng oxy hoặc phân hạch.', 'Mặt Trời chuyển hóa hiđrô thành heli.'],
  [323, 'A', 'Nguyên lí nhà máy điện hạt nhân.', 'Năng lượng tỏa ra từ phân hạch dây chuyền có kiểm soát dùng đun sôi nước quay tuabin.', 'Chọn A.', 'Nghĩ uranium bị đốt hóa học.', 'Nhà máy điện hạt nhân không thải khí $\\text{CO}_2$ trực tiếp từ lò.'],
  [324, 'C', 'Điều kiện phản ứng dây chuyền tự duy trì ổn định.', 'Hệ số nhân neutron $k = 1$ đảm bảo số phân hạch mỗi giây không đổi.', 'Chọn C.', 'Chọn $k > 2$ (bùng nổ thành bom) hoặc $k < 1$ (tắt dần).', 'Thanh điều khiển liên tục duy trì $k = 1$.'],
  [325, 'A', 'Vai trò chất làm chậm neutron.', 'Neutron chậm mới dễ bị hạt nhân ${}^{235}\\text{U}$ hấp thụ gây phân hạch.', 'Chọn A.', 'Nhầm chất làm chậm với thanh điều khiển.', 'Thanh điều khiển hấp thụ neutron; chất làm chậm chỉ hãm bớt tốc độ.'],
  [326, 'A', 'Đổi MeV sang jun rồi nhân số phân hạch/giây.', '$P = 10^{19} \\times 200 \\times 1{,}6\\times 10^{-13} = 3{,}2\\times 10^8\\text{ W} = 320\\text{ MW}$.', 'Chọn A.', 'Sai số mũ khi đổi W sang MW ($10^6$).', 'Nhẩm mũ: $19 + 2 - 13 = 8$.'],
  [327, 'C', 'Công suất nhiệt toàn phần $P_{\\text{nhiệt}} = P_{\\text{điện}} / \\eta$.', '$P_{\\text{nhiệt}} = \\frac{640}{0{,}4} = 1600\\text{ MW}$.', 'Chọn C.', 'Nhân $640 \\times 0{,}4$ ra công suất nhỏ hơn điện phát ra.', 'Công suất nhiệt vào luôn lớn hơn công suất điện ra.'],
  [328, 'D', 'Ưu thế của năng lượng nhiệt hạch.', 'Nguồn nhiên liệu hiđrô/đơteri dồi dào và sạch hơn nhiều so với chất thải phân hạch.', 'Chọn D.', 'Nghĩ nhiệt hạch thực hiện được ở nhiệt độ phòng.', 'Khó khăn hiện nay là giam giữ plasma ở hàng trăm triệu độ.'],
  [329, 'B', 'Quy tắc bảo vệ bức xạ ALARA.', 'Giảm thời gian, tăng khoảng cách, tăng che chắn.', 'Chọn B.', 'Đảo ngược các tiêu chí an toàn.', 'Đây là quy tắc cơ bản trong y tế và công nghiệp hạt nhân.'],
  [330, 'C', 'Vật liệu che chắn bức xạ đâm xuyên mạnh.', 'Vật liệu mật độ cao, số hiệu nguyên tử lớn như chì hoặc bê tông dày cản tia X/$\\gamma$ tốt.', 'Chọn C.', 'Nghĩ giấy hay nhựa đủ chặn tia $\\gamma$.', 'Chì có $Z = 82$ hấp thụ bức xạ ion hóa rất mạnh.'],
  [331, 'A', 'Ứng dụng y học hạt nhân.', 'Đồng vị phóng xạ dùng chẩn đoán hình ảnh (PET/SPECT) và xạ trị ung thư.', 'Chọn A.', 'Nhầm với máy đo huyết áp cơ.', 'Chọn đồng vị chu kì bán rã ngắn để giảm liều dư trong cơ thể.'],
  [332, 'D', 'Kiểm tra không phá hủy (NDT).', 'Chụp ảnh bằng tia $\\gamma$ phát hiện rỗ khí, nứt gãy bên trong mối hàn kim loại.', 'Chọn D.', 'Nghĩ chiếu tia làm bay vết nứt.', 'Tia $\\gamma$ xuyên qua chỗ nứt mạnh hơn tạo vệt rõ trên phim dò.'],
  [333, 'B', 'Thực hành an toàn bức xạ cho nhân viên y tế.', 'Khoảng cách xa và vách chì làm giảm đáng kể liều chiếu tích lũy qua nhiều ca mỗi ngày.', 'Chọn B.', 'Nghĩ để tránh tiếng ồn.', 'Nhân viên X-quang phải đeo liều kế cá nhân để theo dõi.'],
  [334, 'B', 'Chiếu xạ bảo quản thực phẩm.', 'Bức xạ liều kiểm soát tiêu diệt vi sinh vật mà không làm thực phẩm trở nên phóng xạ.', 'Chọn B.', 'Hiểu nhầm thực phẩm chiếu xạ bị nhiễm xạ.', 'Bức xạ đi qua giống ánh sáng khử trùng, không lưu lại đồng vị phóng xạ.'],
  [335, 'C', 'Định luật bình phương nghịch đảo.', '$r$ tăng $3$ lần $\\Rightarrow I$ giảm $3^2 = 9$ lần.', 'Chọn C.', 'Nhầm giảm tuyến tính $3$ lần.', 'Vì thế tăng khoảng cách luôn rất hiệu quả trong an toàn bức xạ.'],
  [336, 'D', 'Phương pháp định tuổi radiocarbon.', 'Đồng vị phóng xạ ${}^{14}\\text{C}$ ($T \\approx 5730$ năm) dùng định tuổi cổ vật hữu cơ.', 'Chọn D.', 'Chọn nhầm đồng vị bền ${}^{12}\\text{C}$.', 'Sinh vật ngừng trao đổi chất thì lượng ${}^{14}\\text{C}$ bắt đầu giảm dần theo hàm mũ.']
];

export const g12PhysicsModule4Solutions: CourseSolution[] = specs.map(
  ([num, answer, recognition, calculation, conclusion, mistake, review]) => {
    const suffix = String(num).padStart(3, '0');
    return {
      id: `phy12-s${suffix}`,
      courseId: 'grade12:physics',
      moduleId: 'phy12-m4',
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
